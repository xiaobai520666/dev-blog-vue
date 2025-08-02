import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      '@': '/src', // 设置 '@' 别名指向 'src' 目录
      '@components': '/src/components', // 可以设置更多别名
      '@services': '/src/services',
      '@views': '/src/views',
      '@search': '/src/search',
    },
  },
});