import { defineConfig } from "vite";
import vueJsxPlugin from "@vitejs/plugin-vue-jsx";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        vueJsxPlugin(),
        tailwindcss(),
    ],
    server: {
        port: 8080,
    },
    build: {
        sourcemap: true,
        minify: false,
    },
});