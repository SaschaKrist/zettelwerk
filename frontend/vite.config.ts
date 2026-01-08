import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import path from 'path';

export default defineConfig({
    resolve: {
        alias: {
            '@components': path.resolve(__dirname, 'app/components'),
            '@hooks': path.resolve(__dirname, 'app/hooks'),
            '@constants': path.resolve(__dirname, 'app/constants'),
            '@routes': path.resolve(__dirname, 'app/routes'),
            '@typins': path.resolve(__dirname, 'app/types'),
        },
    },
    plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
});
