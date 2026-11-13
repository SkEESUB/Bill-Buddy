import { L as isPromise } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createMiddleware } from "./createMiddleware-BmOGS6w2.mjs";
import { r as supabase } from "./client-CkEDgvEB.mjs";
import { t as createCsrfMiddleware } from "./createCsrfMiddleware-BacXKV0m.mjs";
import { t as renderErrorPage } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/start-yA3ORiGs.js
function dedupeSerializationAdapters(deduped, serializationAdapters) {
  for (let i = 0, len = serializationAdapters.length; i < len; i++) {
    const current = serializationAdapters[i];
    if (!deduped.has(current)) {
      deduped.add(current);
      if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
    }
  }
}
function dedupeOptions(options) {
  if (options.serializationAdapters) {
    const deduped = /* @__PURE__ */ new Set();
    dedupeSerializationAdapters(deduped, options.serializationAdapters);
    options.serializationAdapters = Array.from(deduped);
  }
  return options;
}
var createStart = (getOptions) => {
  return {
    getOptions: () => {
      const options = getOptions();
      return isPromise(options)
        ? Promise.resolve(options).then(dedupeOptions)
        : dedupeOptions(options);
    },
    createMiddleware,
  };
};
var attachSupabaseAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});
var errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) throw error;
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});
var csrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var startInstance = createStart(() => ({
  functionMiddleware: [attachSupabaseAuth],
  requestMiddleware: [errorMiddleware, csrfMiddleware],
}));
//#endregion
export { startInstance };
