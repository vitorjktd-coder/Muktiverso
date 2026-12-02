// Capture desktop and mobile evidence with the preinstalled Playwright runtime.
import { createRequire } from 'node:module'
import { readFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')

const url = process.env.CAPTURE_URL
const output = process.env.CAPTURE_DIR
if (!url || !output) {
  console.error('CAPTURE_URL and CAPTURE_DIR are required.')
  process.exit(1)
}

const configPath = join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json')
const config = JSON.parse(readFileSync(configPath, 'utf8'))
if (process.platform === 'linux') {
  process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
}

const transient = (error) => Object.assign(error, { exitCode: 75 })
const transientStatus = (status) => !status || [408, 425, 429, 500, 502, 503, 504].includes(status)
const views = [
  ['desktop', 1440, 900],
  ['mobile', 390, 844],
]

mkdirSync(output, { recursive: true })

let browser
try {
  try {
    browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 })
  } catch (error) {
    throw transient(error)
  }

  for (const [name, width, height] of views) {
    const page = await browser
      .newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
      .catch((error) => { throw transient(error) })
    page.setDefaultTimeout(45000)

    const pageErrors = []
    const failedResources = []
    page.on('pageerror', (error) => pageErrors.push(error.message))
    page.on('response', (response) => {
      try {
        if (response.status() >= 400 && new URL(response.url()).origin === new URL(url).origin) {
          failedResources.push(`HTTP ${response.status()} ${response.url()}`)
        }
      } catch { /* Ignore malformed or non-HTTP responses. */ }
    })

    let response
    try {
      response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    } catch (error) {
      throw transient(error)
    }
    if (!response) throw transient(new Error(`No response from ${url}`))
    if (!response.ok()) {
      const message = `HTTP ${response.status()} loading ${url}`
      if (transientStatus(response.status())) throw transient(new Error(message))
      throw new Error(message)
    }

    // The loader is hidden only after both fighter GLBs are prepared and the menu opens.
    await page.locator('#menu').waitFor({ state: 'visible', timeout: 30000 })
    await page
      .waitForFunction(() => {
        const loader = document.querySelector('#loader')
        if (!loader) return true
        const style = getComputedStyle(loader)
        return (
          loader.classList.contains('is-hidden') ||
          style.display === 'none' ||
          style.visibility === 'hidden' ||
          Number(style.opacity) === 0
        )
      }, null, { timeout: 45000 })

    await page
      .waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 15000 })
      .catch(() => { /* Font readiness is a nicety; the UI check above is authoritative. */ })

    // Let the showcase camera settle and a few animation frames render.
    await page.waitForTimeout(1500)

    const canvas = page.locator('#game-canvas')
    await canvas.waitFor({ state: 'visible', timeout: 15000 })
    const dimensions = await canvas.evaluate((element) => ({
      width: element.width,
      height: element.height,
      renderer: element.getContext('webgl2') || element.getContext('webgl') ? 'webgl' : 'none',
    }))
    if (!dimensions.width || !dimensions.height || dimensions.renderer === 'none') {
      throw new Error('The game canvas is not rendering a WebGL scene.')
    }

    if (pageErrors.length) throw new Error(`Page error: ${pageErrors.join('; ')}`)
    if (failedResources.length) throw new Error(`Failed resource: ${failedResources.join('; ')}`)

    const path = join(output, `final-${name}.png`)
    try {
      await page.screenshot({ path, timeout: 30000 })
    } catch (error) {
      if (error.name === 'TimeoutError' || !browser.isConnected()) throw transient(error)
      throw error
    }
    console.log(`[capture] ${name} ${width}x${height} -> ${path}`)

    await page.close()
  }
} catch (error) {
  console.error(error)
  process.exitCode = error.exitCode || 1
} finally {
  if (browser) {
    try {
      await browser.close()
    } catch (error) {
      console.error(error)
      process.exitCode ||= 75
    }
  }
}
