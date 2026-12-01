import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import fs from 'node:fs';
import path from 'node:path';

function fileProtocolClassicScript(): Plugin {
  return {
    name: 'file-protocol-classic-script',
    apply: 'build',
    closeBundle() {
      const htmlPath = path.resolve(__dirname, 'dist-local/index.html');
      if (!fs.existsSync(htmlPath)) return;
      let out = fs.readFileSync(htmlPath, 'utf8')
        .replace(/<link[^>]*rel=["']manifest["'][^>]*>\s*/gi, '')
        .replace(/<style\s+rel="stylesheet"\s+crossorigin>/gi, '<style rel="stylesheet">');

      const startTagMatch = out.match(/<script\s+type="module"(?:\s+crossorigin)?\s*>/i);
      if (startTagMatch && startTagMatch.index !== undefined) {
        const tagStart = startTagMatch.index;
        const codeStart = tagStart + startTagMatch[0].length;
        const closeTag = '</script>';
        const closeIdx = out.lastIndexOf(closeTag);
        if (closeIdx > codeStart) {
          const jsCode = out.slice(codeStart, closeIdx);
          out = out.slice(0, tagStart) + out.slice(closeIdx + closeTag.length);
          out = out.replace('</body>', `  <script>${jsCode}</script>\n  </body>`);
        }
      }
      fs.writeFileSync(htmlPath, out, 'utf8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile({ removeViteModuleLoader: true }),
    fileProtocolClassicScript(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist-local',
    emptyOutDir: true,
    sourcemap: false,
    assetsInlineLimit: 100_000_000,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
