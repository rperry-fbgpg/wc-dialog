import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/wc-dialog.ts',
      name: 'WcDialog',
      fileName: 'wc-dialog',
      formats: ['es'],
    },
  },
});
