import { defineConfig } from 'vite';

export default defineConfig({
  // 상대 경로로 빌드해서 dist/를 어느 하위 폴더(예: GitHub Pages)에 올려도 동작하게 한다.
  base: './',
  server: {
    open: false,
  },
});
