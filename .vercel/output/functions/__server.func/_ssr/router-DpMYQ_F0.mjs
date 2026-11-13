import { i as __toESM } from "../_runtime.mjs";
import {
  S as useRouter,
  _ as createFileRoute,
  d as Scripts,
  f as HeadContent,
  g as lazyRouteComponent,
  h as Outlet,
  m as createRouter,
  v as createRootRouteWithContext,
  y as Link,
} from "../_libs/@tanstack/react-router+[...].mjs";
import {
  a as require_jsx_runtime,
  o as require_react,
  r as QueryClientProvider,
} from "../_libs/react+tanstack__react-query.mjs";
import { t as PreferencesProvider } from "./preferences-BVbsg6VO.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DpMYQ_F0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    },
    ...props,
  });
};
var ICONS = {
  auth: "📧",
  bill: "💰",
  payment: "💳",
  data: "🔵",
  ui: "🎨",
};
function stamp() {
  return /* @__PURE__ */ new Date().toISOString().slice(11, 23);
}
var log = {
  info(channel, message, details) {
    console.log(`${ICONS[channel]} [${stamp()}] ${message}`, details ?? "");
  },
  success(message, details) {
    console.log(`✅ [${stamp()}] ${message}`, details ?? "");
  },
  error(message, details) {
    console.error(`❌ [${stamp()}] ${message}`, details ?? "");
  },
  warn(message, details) {
    console.warn(`⚠️ [${stamp()}] ${message}`, details ?? "");
  },
};
/** Catches render-time React errors anywhere in the tree and shows a recovery screen. */
var ErrorBoundary = class extends import_react.Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    log.error("React error boundary caught an error", {
      error,
      info,
    });
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "flex min-h-screen items-center justify-center bg-background px-4",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "card w-full max-w-md p-8 text-center",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className:
              "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FCEAED] text-3xl",
            children: "⚠️",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "mt-4 text-xl font-bold text-text-primary",
            children: "Something went wrong",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "mt-2 text-sm text-text-secondary",
            children: "The app hit an unexpected error. Reloading usually fixes it.",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
            className:
              "mt-4 max-h-32 overflow-auto rounded-xl bg-muted p-3 text-left text-xs text-text-secondary",
            children: error.message,
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
            type: "button",
            className: "btn btn-primary mt-5 w-full",
            onClick: () => window.location.reload(),
            children: "Reload app",
          }),
        ],
      }),
    });
  }
};
var styles_default = "/assets/styles-BGh-5I_9.css";
var STORAGE_KEY = "billbuddy.theme";
function getSystemTheme() {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function applyTheme(theme) {
  if (typeof document === "undefined") return;
  const resolved = theme === "system" ? getSystemTheme() : theme;
  const root = document.documentElement;
  if (resolved === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}
function getSavedTheme() {
  if (typeof localStorage === "undefined") return "system";
  return localStorage.getItem(STORAGE_KEY) ?? "system";
}
function initTheme() {
  applyTheme(getSavedTheme());
  if (typeof window !== "undefined")
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (getSavedTheme() === "system") applyTheme("system");
    });
}
if (typeof window !== "undefined") initTheme();
function NotFoundComponent() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-7xl font-bold text-foreground",
          children: "404",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mt-4 text-xl font-semibold text-foreground",
          children: "Page not found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "The page you're looking for doesn't exist or has been moved.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/",
            className:
              "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            children: "Go home",
          }),
        }),
      ],
    }),
  });
}
function ErrorComponent({ error, reset }) {
  console.error("[BillBuddy Error Boundary]:", error);
  const router = useRouter();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-xl font-semibold tracking-tight text-foreground",
          children: "This page didn't load",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "Something went wrong on our end. You can try refreshing or head back home.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 flex flex-wrap justify-center gap-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: () => {
                router.invalidate();
                reset();
              },
              className:
                "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
              children: "Try again",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
              href: "/",
              className:
                "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
              children: "Go home",
            }),
          ],
        }),
      ],
    }),
  });
}
var Route$6 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover",
      },
      { title: "BillBuddy — Smart Bill & Payment Manager" },
      {
        name: "description",
        content: "Track bills, due dates and payments in one bright, simple dashboard.",
      },
      {
        name: "author",
        content: "BillBuddy",
      },
      {
        property: "og:title",
        content: "BillBuddy — Smart Bill & Payment Manager",
      },
      {
        property: "og:description",
        content: "Track bills, due dates and payments in one bright, simple dashboard.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:image",
        content: "/billbuddy-logo.png",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:site",
        content: "@BillBuddy",
      },
      {
        name: "twitter:image",
        content: "/billbuddy-logo.png",
      },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: styles_default,
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
function RootShell({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
    lang: "en",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
        children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})],
      }),
    ],
  });
}
function RootComponent() {
  const { queryClient } = Route$6.useRouteContext();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
    client: queryClient,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PreferencesProvider, {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
          position: "top-center",
          richColors: true,
          closeButton: true,
        }),
      ],
    }),
  });
}
var $$splitComponentImporter$1 = () => import("./routes-BVPFqZSE.mjs");
var Route$5 = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BillBuddy — Track Bills, Due Dates & Payments" },
      {
        name: "description",
        content:
          "BillBuddy keeps every bill, due date and payment in one bright dashboard with reminders and spending insights.",
      },
      {
        property: "og:title",
        content: "BillBuddy — Track Bills, Due Dates & Payments",
      },
      {
        property: "og:description",
        content: "Track bills, due dates and payments in one simple dashboard.",
      },
      {
        property: "og:image",
        content: "/billbuddy-logo.png",
      },
      {
        name: "twitter:image",
        content: "/billbuddy-logo.png",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
});
var $$splitComponentImporter = () => import("./login-YDfuVhG3.mjs");
var Route$4 = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In — BillBuddy" },
      {
        name: "description",
        content: "Sign in to manage your bills with BillBuddy.",
      },
      {
        property: "og:title",
        content: "Sign In — BillBuddy",
      },
      {
        property: "og:description",
        content: "Sign in to manage your bills with BillBuddy.",
      },
      {
        property: "og:image",
        content: "/billbuddy-logo.png",
      },
      {
        name: "twitter:image",
        content: "/billbuddy-logo.png",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
});
/**
 * Android Device Pairing Endpoint.
 *
 * Exchanged during the initial QR code handshake.
 * Authenticates the ephemeral pairingToken and provisions a hardware-stored 256-bit HMAC key.
 */
var Route$3 = createFileRoute("/api/public/devices/pair")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body = {};
        try {
          body = await request.json();
        } catch {
          return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
        const { pairingToken, deviceName, deviceFingerprint } = body;
        if (!pairingToken || !deviceFingerprint)
          return new Response(
            JSON.stringify({ error: "pairingToken and deviceFingerprint are required." }),
            {
              status: 400,
              headers: { "Content-Type": "application/json" },
            },
          );
        const clientIp =
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          request.headers.get("x-real-ip") ??
          null;
        const { completeDevicePairing } = await import("./devices.server-Dd3w5O8G.mjs");
        try {
          const result = await completeDevicePairing({
            pairingToken,
            deviceName: deviceName ?? "Android Device",
            deviceFingerprint,
            clientIp,
          });
          return new Response(
            JSON.stringify({
              success: true,
              deviceId: result.deviceId,
              hmacKey: result.hmacKey,
              deviceName: result.deviceName,
            }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            },
          );
        } catch (err) {
          const errorMsg = err instanceof Error ? err.message : "Pairing failed";
          const status = errorMsg.includes("EXPIRED") || errorMsg.includes("INVALID") ? 401 : 500;
          return new Response(JSON.stringify({ error: errorMsg }), {
            status,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
/**
 * Scheduled automation entry point, called hourly by the database scheduler.
 *
 * The work itself is idempotent and claim-locked, so an extra or retried call
 * is harmless — but the endpoint is still gated on the project API key so it
 * cannot be used as an anonymous way to make the system do work.
 */
var Route$2 = createFileRoute("/api/public/hooks/scheduler")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const presented =
          request.headers.get("apikey") ??
          request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ??
          "";
        const expected =
          process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["SUPABASE_ANON_KEY"] ?? "";
        if (!expected) {
          console.error("[jobs:scheduler] no project key configured on the server");
          return json({ error: "Scheduler not configured" }, 503);
        }
        if (!safeEqual(presented, expected)) return json({ error: "Unauthorized" }, 401);
        let body = {};
        try {
          const text = await request.text();
          if (text) body = JSON.parse(text);
        } catch {
          return json({ error: "Invalid JSON" }, 400);
        }
        const { runNotificationSweep, runNotificationRetention, processDueEmailReminders } =
          await import("./jobs.server-DjHmLZDv.mjs");
        const job =
          body.job === "retention"
            ? "retention"
            : body.job === "email_reminders"
              ? "email_reminders"
              : "sweep";
        try {
          let result;
          if (job === "retention") result = await runNotificationRetention();
          else if (job === "email_reminders") {
            const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
              .then((n) => n.t)
              .then((n) => n.t);
            result = await processDueEmailReminders(supabaseAdmin);
          } else result = await runNotificationSweep();
          return json({
            job,
            ...result,
          });
        } catch (error) {
          const { classifyFailure } = await import("./scheduler-C4t2BF6r.mjs");
          const category = classifyFailure(error);
          const message = error instanceof Error ? error.message : String(error);
          console.error(`[jobs:scheduler] ${job} ${category}:`, message);
          return json(
            {
              job,
              error: message,
              category,
            },
            category === "retryable" ? 503 : 500,
          );
        }
      },
    },
  },
});
function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
/** Length-safe constant-time-ish comparison; avoids leaking the key by timing. */
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
/**
 * Android Notification Ingestion Endpoint.
 *
 * Receives cryptographically authenticated, HMAC-signed transaction notifications
 * dispatched by the BillBuddy Android Companion application.
 */
var Route$1 = createFileRoute("/api/public/notifications/ingest")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawBody = await request.text();
        const headers = {
          deviceId: request.headers.get("x-device-id") ?? "",
          timestamp: request.headers.get("x-timestamp") ?? "",
          nonce: request.headers.get("x-nonce") ?? "",
          signature: request.headers.get("x-signature") ?? "",
          clientIp:
            request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
            request.headers.get("x-real-ip") ??
            null,
        };
        const { authenticateNotificationRequest, processNotificationPayload } =
          await import("./ingest.server-C6CgfS5d.mjs");
        let device;
        try {
          device = await authenticateNotificationRequest(headers, rawBody);
        } catch (authError) {
          const msg = authError instanceof Error ? authError.message : "Authentication failed";
          const isReplay = msg.includes("REPLAY");
          const isTimestamp = msg.includes("TIMESTAMP");
          const status = isReplay ? 409 : isTimestamp ? 400 : 401;
          return new Response(JSON.stringify({ error: msg }), {
            status,
            headers: { "Content-Type": "application/json" },
          });
        }
        let payload;
        try {
          payload = JSON.parse(rawBody);
        } catch {
          return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
        try {
          const result = await processNotificationPayload(device, payload, headers);
          return new Response(JSON.stringify(result), {
            status: result.status === "rejected" ? 400 : 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Ingestion processing error";
          return new Response(JSON.stringify({ error: msg }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
/**
 * Razorpay webhook receiver — the authoritative settlement path.
 *
 * The browser can lie or simply disappear (closed tab, dead network) after a
 * successful payment, so money is only ever recognised here or in an explicit
 * server-side reconciliation. Every request must carry a valid HMAC signature
 * over the raw body; unverified payloads are rejected before any read.
 */
var Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const raw = await request.text();
        const signature = request.headers.get("x-razorpay-signature");
        const { verifyWebhookSignature, webhookConfigured } =
          await import("./provider.server-BbXOo7CH.mjs");
        if (!webhookConfigured()) {
          console.error("[payments:webhook] RAZORPAY_WEBHOOK_SECRET is not configured");
          return new Response("Webhook not configured", { status: 503 });
        }
        if (!signature || !(await verifyWebhookSignature(raw, signature)))
          return new Response("Invalid signature", { status: 401 });
        let event;
        try {
          event = JSON.parse(raw);
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        const eventType = typeof event.event === "string" ? event.event : "";
        const paymentEntity = event.payload?.payment?.entity ?? null;
        const refundEntity = event.payload?.refund?.entity ?? null;
        const providerOrderId = paymentEntity?.order_id ?? event.payload?.order?.entity?.id ?? null;
        const eventId =
          request.headers.get("x-razorpay-event-id") ??
          `${eventType}:${paymentEntity?.id ?? refundEntity?.id ?? ""}`;
        const {
          adminDb,
          loadOrderByProviderOrderId,
          settleCapturedPayment,
          recordFailure,
          recordRefund,
          applyOrderState,
        } = await import("./settle.server-rLbrmi3h.mjs");
        const db = await adminDb();
        const { data: eventRow, error: eventError } = await db
          .from("payment_events")
          .insert({
            provider: "razorpay",
            provider_event_id: eventId,
            event_type: eventType,
            provider_payment_id: paymentEntity?.id ?? null,
            payload: event,
          })
          .select("id")
          .single();
        if (eventError) {
          if (/duplicate key|unique/i.test(eventError.message))
            return new Response("ok (duplicate)", { status: 200 });
          console.error("[payments:webhook] event insert failed", eventError.message);
          return new Response("Storage error", { status: 500 });
        }
        if (!providerOrderId) return new Response("ok (no order)", { status: 200 });
        const order = await loadOrderByProviderOrderId(db, providerOrderId);
        if (!order) {
          console.warn("[payments:webhook] no local order for", providerOrderId);
          return new Response("ok (unmatched)", { status: 200 });
        }
        if (eventRow?.id)
          await db
            .from("payment_events")
            .update({ payment_order_id: order.id })
            .eq("id", eventRow.id);
        try {
          switch (eventType) {
            case "payment.captured":
            case "order.paid":
              if (!paymentEntity) break;
              await settleCapturedPayment(db, order, {
                id: paymentEntity.id,
                order_id: paymentEntity.order_id ?? providerOrderId,
                status: "captured",
                amount: paymentEntity.amount,
                currency: paymentEntity.currency,
                method: paymentEntity.method ?? null,
                error_code: null,
                error_description: null,
              });
              break;
            case "payment.authorized":
              await applyOrderState(db, order, "AUTHORIZED");
              break;
            case "payment.failed":
              if (!paymentEntity) break;
              await recordFailure(
                db,
                order,
                {
                  id: paymentEntity.id,
                  order_id: paymentEntity.order_id ?? providerOrderId,
                  status: "failed",
                  amount: paymentEntity.amount,
                  currency: paymentEntity.currency,
                  method: paymentEntity.method ?? null,
                  error_code: paymentEntity.error_code ?? null,
                  error_description: paymentEntity.error_description ?? null,
                },
                "FAILED",
              );
              break;
            case "refund.processed":
            case "refund.created":
              if (!refundEntity) break;
              await recordRefund(db, order, {
                refundId: refundEntity.id,
                providerPaymentId: refundEntity.payment_id,
                refundedMinor: refundEntity.amount,
              });
              break;
            default:
              break;
          }
        } catch (e) {
          console.error("[payments:webhook] handler failed", eventType, e);
          if (eventRow?.id)
            await db
              .from("payment_events")
              .update({ process_error: e instanceof Error ? e.message : String(e) })
              .eq("id", eventRow.id);
          return new Response("Processing error", { status: 500 });
        }
        if (eventRow?.id)
          await db
            .from("payment_events")
            .update({
              processed: true,
              processed_at: /* @__PURE__ */ new Date().toISOString(),
            })
            .eq("id", eventRow.id);
        return new Response("ok", { status: 200 });
      },
    },
  },
});
var rootRouteChildren = {
  IndexRoute: Route$5.update({
    id: "/",
    path: "/",
    getParentRoute: () => Route$6,
  }),
  LoginRoute: Route$4.update({
    id: "/login",
    path: "/login",
    getParentRoute: () => Route$6,
  }),
  ApiPublicDevicesPairRoute: Route$3.update({
    id: "/api/public/devices/pair",
    path: "/api/public/devices/pair",
    getParentRoute: () => Route$6,
  }),
  ApiPublicHooksSchedulerRoute: Route$2.update({
    id: "/api/public/hooks/scheduler",
    path: "/api/public/hooks/scheduler",
    getParentRoute: () => Route$6,
  }),
  ApiPublicNotificationsIngestRoute: Route$1.update({
    id: "/api/public/notifications/ingest",
    path: "/api/public/notifications/ingest",
    getParentRoute: () => Route$6,
  }),
  ApiPublicPaymentsWebhookRoute: Route.update({
    id: "/api/public/payments/webhook",
    path: "/api/public/payments/webhook",
    getParentRoute: () => Route$6,
  }),
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
  return createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};
//#endregion
export { getRouter };
