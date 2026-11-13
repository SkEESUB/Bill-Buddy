//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-DJZLEpmL.js
var tsrStartManifest = () => ({
  routes: {
    __root__: {
      filePath: "C:/Users/EESUB/Downloads/Bill Buddy/src/routes/__root.tsx",
      children: [
        "/",
        "/login",
        "/api/public/devices/pair",
        "/api/public/hooks/scheduler",
        "/api/public/notifications/ingest",
        "/api/public/payments/webhook",
      ],
      preloads: ["/assets/index-9LoTXaiA.js"],
      scripts: [
        {
          attrs: {
            type: "module",
            async: !0,
            src: "/assets/index-9LoTXaiA.js",
          },
        },
      ],
    },
    "/": {
      filePath: "C:/Users/EESUB/Downloads/Bill Buddy/src/routes/index.tsx",
      children: void 0,
      preloads: ["/assets/routes-B1OCkfo2.js", "/assets/shield-check-Cbv-l6n1.js"],
    },
    "/login": {
      filePath: "C:/Users/EESUB/Downloads/Bill Buddy/src/routes/login.tsx",
      children: void 0,
      preloads: ["/assets/login-DpVGBrqm.js", "/assets/shield-check-Cbv-l6n1.js"],
    },
  },
});
//#endregion
export { tsrStartManifest };
