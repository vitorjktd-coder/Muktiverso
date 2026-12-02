import * as THREE from 'three';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function skyTexture(stops, stars = 0, glow = null) {
  const c = canvas(512, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  if (glow) {
    const [x, y, r, color] = glow;
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, color);
    rg.addColorStop(0.35, color.replace(/[\d.]+\)$/, '0.35)'));
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 512, 512);
    ctx.globalCompositeOperation = 'source-over';
  }

  if (stars) {
    let seed = 91;
    for (let i = 0; i < stars; i++) {
      seed = (seed * 16807) % 2147483647;
      const x = (seed / 2147483647) * 512;
      seed = (seed * 16807) % 2147483647;
      const y = (seed / 2147483647) * 280;
      seed = (seed * 16807) % 2147483647;
      const a = 0.2 + (seed / 2147483647) * 0.7;
      ctx.fillStyle = `rgba(200,240,255,${a})`;
      ctx.fillRect(x, y, 1.1, 1.1);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function groundTexture(kind, base, accent) {
  const c = canvas(512, 512);
  const ctx = c.getContext('2d');
  const baseHex = '#' + base.toString(16).padStart(6, '0');
  const accentHex = '#' + accent.toString(16).padStart(6, '0');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  if (kind === 'tiles') {
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      const p = i * 64;
      ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(512, p); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 512); ctx.stroke();
    }
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      if ((x + y) % 3 === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.025)';
        ctx.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
      }
    }
    // central circular seal
    ctx.strokeStyle = accentHex;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(256, 256, 150, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(256, 256, 168, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  } else if (kind === 'plates') {
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(512, i * 64); ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.07)';
      ctx.fillRect(i * 64 + 5, 4, 54, 504);
    }
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.beginPath(); ctx.arc(x * 64 + 12, y * 64 + 12, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x * 64 + 52, y * 64 + 52, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    // hazard paint
    ctx.globalAlpha = 0.14;
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 16;
    ctx.strokeRect(20, 20, 472, 472);
    ctx.globalAlpha = 1;
  } else if (kind === 'ice') {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, baseHex);
    grad.addColorStop(0.5, '#213946');
    grad.addColorStop(1, '#13242e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(180,240,255,0.25)';
    for (let i = 0; i < 34; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.lineWidth = Math.random() * 2 + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 130, y + (Math.random() - 0.5) * 130);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(256, 256, 160, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  } else if (kind === 'wood') {
    for (let i = 0; i < 16; i++) {
      const y = i * 32;
      ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.018)';
      ctx.fillRect(0, y, 512, 31);
      ctx.strokeStyle = 'rgba(0,0,0,0.38)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
      for (let j = 0; j < 4; j++) {
        ctx.strokeStyle = `rgba(0,0,0,${0.04 + Math.random() * 0.06})`;
        ctx.beginPath();
        ctx.moveTo(0, y + Math.random() * 30);
        ctx.bezierCurveTo(160, y + Math.random() * 30, 320, y + Math.random() * 30, 512, y + Math.random() * 30);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(256, 256, 150, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // weathering speckle
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.045})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 3 + 1, Math.random() * 3 + 1);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = 4;
  return tex;
}

export function signTexture(text, color = '#29f2ff', sub = '') {
  const c = canvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 128);
  ctx.font = '700 64px "Arial Narrow", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 26;
  ctx.fillStyle = color;
  ctx.fillText(text, 256, 54);
  ctx.shadowBlur = 10;
  ctx.fillText(text, 256, 54);
  if (sub) {
    ctx.shadowBlur = 0;
    ctx.font = '600 18px "Arial Narrow", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillText(sub, 256, 99);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function kanjiTexture(glyph, color = '#ff2e7e') {
  const c = canvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.font = '700 156px "Arial Narrow", "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 28;
  ctx.fillStyle = color;
  ctx.fillText(glyph, 128, 138);
  ctx.shadowBlur = 8;
  ctx.fillText(glyph, 128, 138);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function glowTexture(color = 'rgba(255,255,255,1)') {
  const c = canvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, color);
  g.addColorStop(0.3, color.replace(/[\d.]+\)$/, '0.55)'));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function particleTexture(kind = 'circle') {
  const c = canvas(64, 64);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  if (kind === 'petal') {
    ctx.translate(32, 32);
    ctx.rotate(0.5);
    const g = ctx.createLinearGradient(-18, -10, 18, 10);
    g.addColorStop(0, 'rgba(255,190,214,0.95)');
    g.addColorStop(1, 'rgba(255,94,150,0.45)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'snow') {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(220,250,255,0.85)');
    g.addColorStop(1, 'rgba(200,240,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  } else if (kind === 'spark') {
    ctx.translate(32, 32);
    ctx.fillStyle = 'rgba(255,230,180,1)';
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-1, -28, 2, 56);
    }
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 14);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,160,60,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
  } else {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 28);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.4, 'rgba(255,255,255,0.5)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function bannerTexture(text, bg = '#7d112c', fg = '#f6e8c9') {
  const c = canvas(256, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 236, 492);
  ctx.font = '700 94px "Arial Narrow", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = fg;
  const chars = text.split('');
  chars.forEach((ch, i) => ctx.fillText(ch, 128, 110 + i * 98));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
