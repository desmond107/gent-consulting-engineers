import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Split the big libraries out of the app bundle so no single file is
        // oversized and they stay cached between deploys.
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|@remix-run|scheduler)\//.test(id))
            return "react";
          if (id.includes("framer-motion")) return "motion";
          if (/node_modules\/(@chakra-ui|@emotion|@zag-js|@popperjs)\//.test(id))
            return "ui";
          return "vendor";
        },
      },
    },
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
});
