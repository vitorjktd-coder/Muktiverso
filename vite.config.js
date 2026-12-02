import { defineConfig } from 'vite';

// The preview is published through the worker tunnel, whose hostname changes
// per run. The dev/preview server is loopback-local, so accept tunneled hosts.
export default defineConfig({
  base: './',
  preview: {
    allowedHosts: true,
  },
});
