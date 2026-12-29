import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` ra thư mục dist để đưa lên hosting.
// `npm run build:mot-file` gói cả game vào một file HTML duy nhất để gửi chơi thử.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'mot-file' && viteSingleFile()],
  build: {
    outDir: mode === 'mot-file' ? 'dist-mot-file' : 'dist',
    // Cho trình duyệt lưu riêng các đề cố định khi chỉ thay đổi giao diện.
    rolldownOptions:
      mode === 'mot-file'
        ? {}
        : {
            output: { codeSplitting: { groups: [{ name: 'bo-de', test: /\/src\/data\/sets\// }] } },
          },
  },
}));
