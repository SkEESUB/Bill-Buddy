import { r as supabase } from "./client-CkEDgvEB.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/supabase-BoVBA57Z.js
/**
 * Backend (Supabase) client.
 *
 * The client is created from the project's environment variables
 * (VITE_SUPABASE_URL + the publishable/anon key) and is configured with:
 *   - auth.storage: localStorage  (session persistence)
 *   - auth.persistSession: true
 *   - auth.autoRefreshToken: true
 *
 * The generated module is the single source of truth for that config,
 * so this file just re-exports it as the app-facing import path.
 */
var supabase_exports = /* @__PURE__ */ __exportAll({ supabase: () => supabase });
if (typeof window !== "undefined")
  supabase.auth.onAuthStateChange((event, session) => {
    console.log("🔐 Auth Event:", event);
    if (session) console.log("✅ User authenticated:", session.user.email);
    else console.log("❌ No active session");
  });
//#endregion
export { supabase_exports as t };
