import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base relativo: funciona em lguimorais.github.io/portifolio/
export default defineConfig({ base: "./", plugins: [react(), tailwindcss()] });
