// @lovable.dev/vite-tanstack-config already includes tanstackStart, react, tailwind, nitro etc.
// Never set ssr.external or resolve.external. Never add compression.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Render static-site builds prerender "/" to plain HTML (RENDER is set by Render).
const isRender = !!process.env['RENDER'];

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    ...(isRender
      ? { pages: [{ path: "/" }], prerender: { enabled: true, autoStaticPathsDiscovery: false } }
      : {}),
  },
});
