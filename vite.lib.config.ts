import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import pkg from './package.json';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  define: {
    __UXIGL_VERSION__: JSON.stringify(pkg.version),
  },
  build: {
    outDir: 'dist/lib',
    copyPublicDir: false,
    lib: {
      entry: {
        uxigl: resolve(__dirname, 'src/index.ts'),
        core: resolve(__dirname, 'src/entries/core.ts'),
        landing: resolve(__dirname, 'src/entries/landing.ts'),
        'liquid-glass': resolve(__dirname, 'src/entries/liquid-glass.ts'),
        osgl: resolve(__dirname, 'src/entries/osgl.ts'),
        'theme-studio': resolve(__dirname, 'src/entries/theme-studio.ts'),
        sheet: resolve(__dirname, 'src/entries/sheet.ts'),
        fileman: resolve(__dirname, 'src/entries/fileman.ts'),
        templates: resolve(__dirname, 'src/entries/templates.ts'),
        demos: resolve(__dirname, 'src/entries/demos.ts'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) =>
        `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
      cssFileName: 'style',
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        'sheetgl',
        'filemangl',
        /^@ui-sdk\/core(\/.*)?$/,
        /^@ui-sdk\/react(\/.*)?$/,
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime',
          'lucide-react': 'LucideReact',
          sheetgl: 'SheetGL',
          filemangl: 'FileManGL',
        },
      },
    },
    sourcemap: false,
    emptyOutDir: false,
  },
});
