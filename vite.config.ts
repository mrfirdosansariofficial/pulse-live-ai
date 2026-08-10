import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  build: {
    target: "es2022",

    cssCodeSplit: true,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            return;
          }

          /*
           * Three.js ecosystem
           *
           * Keep the complete 3D runtime isolated from the normal
           * application/vendor bundles. Hero3DScene is already lazy-loaded,
           * so this prevents Three.js from being pulled into the initial
           * dashboard JavaScript.
           */
          if (
            id.includes("/three/") ||
            id.includes("\\three\\") ||
            id.includes("/@react-three/") ||
            id.includes("\\@react-three\\") ||
            id.includes("/three-stdlib/") ||
            id.includes("\\three-stdlib\\")
          ) {
            return "three-vendor";
          }

          /*
           * React runtime
           */
          if (
            id.includes("/react/") ||
            id.includes("\\react\\") ||
            id.includes("/react-dom/") ||
            id.includes("\\react-dom\\") ||
            id.includes("/react-router/") ||
            id.includes("\\react-router\\") ||
            id.includes("/react-router-dom/") ||
            id.includes("\\react-router-dom\\")
          ) {
            return "react-vendor";
          }

          /*
           * Tabler icon library
           */
          if (
            id.includes("/@tabler/icons-react/") ||
            id.includes("\\@tabler\\icons-react\\")
          ) {
            return "icons-vendor";
          }

          /*
           * Everything else from node_modules.
           */
          return "vendor";
        },
      },
    },

    /*
     * This is only the warning threshold.
     * It does NOT artificially split or reduce a library.
     */
    chunkSizeWarningLimit: 1000,
  },
});