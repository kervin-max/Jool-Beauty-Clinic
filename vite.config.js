import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        announcements: "announcements.html",
        treatments: "treatments.html",
      },
    },
  },
});
