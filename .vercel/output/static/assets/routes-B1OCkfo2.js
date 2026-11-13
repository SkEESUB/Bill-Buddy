import {
  A as e,
  C as t,
  D as n,
  E as r,
  F as i,
  I as a,
  L as o,
  M as s,
  N as c,
  O as l,
  P as u,
  R as d,
  S as f,
  T as p,
  _ as m,
  a as h,
  b as g,
  c as _,
  d as v,
  f as y,
  g as b,
  h as x,
  i as S,
  j as C,
  k as w,
  l as T,
  m as E,
  n as D,
  o as O,
  p as k,
  r as A,
  s as j,
  t as M,
  u as ee,
  v as te,
  w as N,
  x as ne,
  y as P,
  z as re,
} from "./index-9LoTXaiA.js";
import {
  a as ie,
  i as ae,
  n as oe,
  o as se,
  r as ce,
  s as F,
  t as le,
} from "./shield-check-Cbv-l6n1.js";
function ue(e) {
  if (Array.isArray(e)) return e.flatMap((e) => ue(e));
  if (typeof e != `string`) return [];
  let t = [],
    n = 0,
    r,
    i,
    a,
    o,
    s,
    c = () => {
      for (; n < e.length && /\s/.test(e.charAt(n));) n += 1;
      return n < e.length;
    },
    l = () => ((i = e.charAt(n)), i !== `=` && i !== `;` && i !== `,`);
  for (; n < e.length;) {
    for (r = n, s = !1; c();)
      if (((i = e.charAt(n)), i === `,`)) {
        for (a = n, n += 1, c(), o = n; n < e.length && l();) n += 1;
        n < e.length && e.charAt(n) === `=`
          ? ((s = !0), (n = o), t.push(e.slice(r, a)), (r = n))
          : (n = a + 1);
      } else n += 1;
    (!s || n >= e.length) && t.push(e.slice(r));
  }
  return t;
}
function de(e) {
  return e instanceof Headers
    ? e
    : Array.isArray(e) || typeof e == `object`
      ? new Headers(e)
      : null;
}
function fe(...e) {
  return e.reduce((e, t) => {
    let n = de(t);
    if (!n) return e;
    for (let [t, r] of n.entries())
      t === `set-cookie` ? ue(r).forEach((t) => e.append(`set-cookie`, t)) : e.set(t, r);
    return e;
  }, new Headers());
}
var I = re(d(), 1);
function L(e) {
  let t = C();
  return I.useCallback(
    async (...n) => {
      try {
        let t = await e(...n);
        if (u(t)) throw t;
        return t;
      } catch (e) {
        if (u(e))
          return (
            (e.options._fromLocation = t.stores.location.get()),
            t.navigate(t.resolveRedirect(e).options)
          );
        throw e;
      }
    },
    [t, e],
  );
}
function pe(e) {
  return e !== `__proto__` && e !== `constructor` && e !== `prototype`;
}
function me(e, t) {
  let n = Object.create(null);
  if (e) {
    let t = Object.keys(e);
    for (let r = 0; r < t.length; r++) {
      let i = t[r];
      pe(i) && (n[i] = e[i]);
    }
  }
  if (t && typeof t == `object`) {
    let e = Object.keys(t);
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      pe(i) && (n[i] = t[i]);
    }
  }
  return n;
}
function he(e) {
  return e ? me(e, void 0) : Object.create(null);
}
var ge = () => {
    throw Error(`createServerOnlyFn() functions can only be called on the server!`);
  },
  R = (e, t) => {
    let n = t || e || {};
    return (
      n.method === void 0 && (n.method = `GET`),
      Object.assign((e) => R(void 0, { ...n, ...e }), {
        options: n,
        middleware: (e) => {
          let t = [...(n.middleware || [])];
          e.forEach((e) => {
            o in e ? e.options.middleware && t.push(...e.options.middleware) : t.push(e);
          });
          let r = R(void 0, { ...n, middleware: t });
          return ((r[o] = !0), r);
        },
        validator: (e) => R(void 0, { ...n, validator: e }),
        handler: (...e) => {
          let [t, r] = e,
            a = { ...n, extractedFn: t, serverFn: r },
            o = [...(a.middleware || []), Se(a)];
          return (
            (t.method = n.method),
            Object.assign(
              async (e) => {
                let n = await ye(o, `client`, {
                  ...t,
                  ...a,
                  data: e?.data,
                  headers: e?.headers,
                  signal: e?.signal,
                  fetch: e?.fetch,
                  context: he(),
                });
                if (`error` in n) throw i(n.error) ?? n.error;
                return n.result;
              },
              { ...t, method: n.method, __executeServer: void 0 },
            )
          );
        },
      })
    );
  };
function _e(e, t) {
  return e === void 0 && t === void 0 ? void 0 : me(e, t);
}
function ve(e, t) {
  return e || t ? fe(e, t) : void 0;
}
async function ye(e, t, n) {
  let r = be(
      (a()?.functionMiddleware || []).concat(e),
      void 0,
      t === `server` ? new Set(ge({ throwIfNotFound: !1 })?.executedRequestMiddlewares) : void 0,
    ),
    i = 0,
    o = async (e, n) => {
      let a = e;
      n !== void 0 &&
        ((a = { ...e, ...n }),
        (a.context = me(e.context, n.context)),
        (a.sendContext = _e(e.sendContext, n.sendContext)),
        (a.headers = ve(e.headers, n.headers)),
        (a._callSiteFetch = e._callSiteFetch),
        (a.fetch = e._callSiteFetch ?? n.fetch ?? e.fetch),
        (a.result = n.result === void 0 ? (n instanceof Response ? n : e.result) : n.result));
      let s = a;
      for (; i < r.length;) {
        let e = r[i++].options,
          n = e.validator;
        n && t === `server` && (a.data = await xe(n, a.data));
        let c = t === `client` ? e.client : e.server;
        if (c) {
          if (((s = await c({ ...a, next: (e = {}) => o(a, e) })), s instanceof Response)) {
            if (u(s)) throw s;
            s = { ...a, result: s };
          } else if (!s)
            throw Error(
              `User middleware returned undefined. You must call next() or return a result in your middlewares.`,
            );
          break;
        }
      }
      if (`error` in s) throw s.error;
      return s;
    },
    s = {
      ...n,
      headers: n.headers || (t === `client` ? {} : void 0),
      sendContext: n.sendContext,
      context: n.context || he(),
      _callSiteFetch: n.fetch,
    };
  s.sendContext !== void 0 && (s.sendContext ||= {});
  try {
    return await o(s);
  } catch (e) {
    return { ...s, error: e };
  }
}
function be(e, t = 100, n = new Set()) {
  let r = [],
    i = (e, a) => {
      if (a > t)
        throw Error(
          `Middleware nesting depth exceeded maximum of ${t}. Check for circular references.`,
        );
      e.forEach((e) => {
        (e.options.middleware && i(e.options.middleware, a + 1), n.has(e) || (n.add(e), r.push(e)));
      });
    };
  return (i(e, 0), r);
}
async function xe(e, t) {
  if (e == null) return {};
  if (`~standard` in e) {
    let n = await e[`~standard`].validate(t);
    if (n.issues) throw Error(JSON.stringify(n.issues, void 0, 2));
    return n.value;
  }
  if (`parse` in e) return e.parse(t);
  if (typeof e == `function`) return e(t);
  throw Error(`Invalid validator type!`);
}
function Se(e) {
  return {
    "~types": void 0,
    options: {
      validator: e.validator,
      client: async ({ next: t, sendContext: n, fetch: r, ...i }) => {
        let a = { ...i, context: n, fetch: r };
        return t(await e.extractedFn?.(a));
      },
      server: void 0,
    },
  };
}
var Ce = class extends r {
  constructor(e, t) {
    (super(),
      (this.options = t),
      (this.#e = e),
      (this.#s = null),
      (this.#o = k()),
      this.bindMethods(),
      this.setOptions(t));
  }
  #e;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u;
  #d;
  #f;
  #p;
  #m = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      (this.#t.addObserver(this),
      Te(this.#t, this.options) ? this.#h() : this.updateResult(),
      this.#y());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return Ee(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return Ee(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    ((this.listeners = new Set()), this.#b(), this.#x(), this.#t.removeObserver(this));
  }
  setOptions(e) {
    let t = this.options,
      n = this.#t;
    if (
      ((this.options = this.#e.defaultQueryOptions(e)),
      this.options.enabled !== void 0 &&
        typeof this.options.enabled != `boolean` &&
        typeof this.options.enabled != `function` &&
        typeof P(this.options.enabled, this.#t) != `boolean`)
    )
      throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);
    (this.#S(),
      this.#t.setOptions(this.options),
      t._defaulted &&
        !ne(this.options, t) &&
        this.#e
          .getQueryCache()
          .notify({ type: `observerOptionsUpdated`, query: this.#t, observer: this }));
    let r = this.hasListeners();
    (r && De(this.#t, n, this.options, t) && this.#h(),
      this.updateResult(),
      r &&
        (this.#t !== n ||
          P(this.options.enabled, this.#t) !== P(t.enabled, this.#t) ||
          g(this.options.staleTime, this.#t) !== g(t.staleTime, this.#t)) &&
        this.#g());
    let i = this.#_();
    r &&
      (this.#t !== n ||
        P(this.options.enabled, this.#t) !== P(t.enabled, this.#t) ||
        i !== this.#p) &&
      this.#v(i);
  }
  getOptimisticResult(e) {
    let t = this.#e.getQueryCache().build(this.#e, e),
      n = this.createResult(t, e);
    return (ke(this, n) && ((this.#r = n), (this.#a = this.options), (this.#i = this.#t.state)), n);
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => (
        this.trackProp(n),
        t?.(n),
        n === `promise` &&
          (this.trackProp(`data`),
          !this.options.experimental_prefetchInRender &&
            this.#o.status === `pending` &&
            this.#o.reject(Error(`experimental_prefetchInRender feature flag is not enabled`))),
        Reflect.get(e, n)
      ),
    });
  }
  trackProp(e) {
    this.#m.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({ ...e } = {}) {
    return this.fetch({ ...e });
  }
  fetchOptimistic(e) {
    let t = this.#e.defaultQueryOptions(e),
      n = this.#e.getQueryCache().build(this.#e, t);
    return n.fetch().then(() => this.createResult(n, t));
  }
  fetch(e) {
    return this.#h({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
      () => (this.updateResult(), this.#r),
    );
  }
  #h(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    return (e?.throwOnError || (t = t.catch(m)), t);
  }
  #g() {
    this.#b();
    let e = g(this.options.staleTime, this.#t);
    if (E.isServer() || this.#r.isStale || !b(e)) return;
    let n = t(this.#r.dataUpdatedAt, e) + 1;
    this.#d = N.setTimeout(() => {
      this.#r.isStale || this.updateResult();
    }, n);
  }
  #_() {
    return (
      (typeof this.options.refetchInterval == `function`
        ? this.options.refetchInterval(this.#t)
        : this.options.refetchInterval) ?? !1
    );
  }
  #v(e) {
    (this.#x(),
      (this.#p = e),
      !(E.isServer() || P(this.options.enabled, this.#t) === !1 || !b(this.#p) || this.#p === 0) &&
        (this.#f = N.setInterval(() => {
          (this.options.refetchIntervalInBackground || p.isFocused()) && this.#h();
        }, this.#p)));
  }
  #y() {
    (this.#g(), this.#v(this.#_()));
  }
  #b() {
    this.#d !== void 0 && (N.clearTimeout(this.#d), (this.#d = void 0));
  }
  #x() {
    this.#f !== void 0 && (N.clearInterval(this.#f), (this.#f = void 0));
  }
  createResult(e, t) {
    let n = this.#t,
      r = this.options,
      i = this.#r,
      a = this.#i,
      o = this.#a,
      s = e === n ? this.#n : e.state,
      { state: c } = e,
      l = { ...c },
      u = !1,
      d;
    if (t._optimisticResults) {
      let i = this.hasListeners(),
        a = !i && Te(e, t),
        o = i && De(e, n, t, r);
      ((a || o) && (l = { ...l, ...v(c.data, e.options) }),
        t._optimisticResults === `isRestoring` && (l.fetchStatus = `idle`));
    }
    let { error: f, errorUpdatedAt: p, status: m } = l;
    d = l.data;
    let h = !1;
    if (t.placeholderData !== void 0 && d === void 0 && m === `pending`) {
      let e;
      (i?.isPlaceholderData && t.placeholderData === o?.placeholderData
        ? ((e = i.data), (h = !0))
        : (e =
            typeof t.placeholderData == `function`
              ? t.placeholderData(this.#u?.state.data, this.#u)
              : t.placeholderData),
        e !== void 0 && ((m = `success`), (d = te(i?.data, e, t)), (u = !0)));
    }
    if (t.select && d !== void 0 && !h)
      if (i && d === a?.data && t.select === this.#c) d = this.#l;
      else
        try {
          ((this.#c = t.select),
            (d = t.select(d)),
            (d = te(i?.data, d, t)),
            (this.#l = d),
            (this.#s = null));
        } catch (e) {
          this.#s = e;
        }
    this.#s && ((f = this.#s), (d = this.#l), (p = Date.now()), (m = `error`));
    let g = l.fetchStatus === `fetching`,
      _ = m === `pending`,
      y = m === `error`,
      b = _ && g,
      x = d !== void 0,
      S = {
        status: m,
        fetchStatus: l.fetchStatus,
        isPending: _,
        isSuccess: m === `success`,
        isError: y,
        isInitialLoading: b,
        isLoading: b,
        data: d,
        dataUpdatedAt: l.dataUpdatedAt,
        error: f,
        errorUpdatedAt: p,
        failureCount: l.fetchFailureCount,
        failureReason: l.fetchFailureReason,
        errorUpdateCount: l.errorUpdateCount,
        isFetched: e.isFetched(),
        isFetchedAfterMount:
          l.dataUpdateCount > s.dataUpdateCount || l.errorUpdateCount > s.errorUpdateCount,
        isFetching: g,
        isRefetching: g && !_,
        isLoadingError: y && !x,
        isPaused: l.fetchStatus === `paused`,
        isPlaceholderData: u,
        isRefetchError: y && x,
        isStale: Oe(e, t),
        refetch: this.refetch,
        promise: this.#o,
        isEnabled: P(t.enabled, e) !== !1,
      };
    if (this.options.experimental_prefetchInRender) {
      let t = S.data !== void 0,
        r = S.status === `error` && !t,
        i = (e) => {
          r ? e.reject(S.error) : t && e.resolve(S.data);
        },
        a = () => {
          let e = (this.#o = S.promise = k());
          i(e);
        },
        o = this.#o;
      switch (o.status) {
        case `pending`:
          e.queryHash === n.queryHash && i(o);
          break;
        case `fulfilled`:
          (r || S.data !== o.value) && a();
          break;
        case `rejected`:
          (!r || S.error !== o.reason) && a();
          break;
      }
    }
    return S;
  }
  updateResult() {
    let e = this.#r,
      t = this.createResult(this.#t, this.options);
    ((this.#i = this.#t.state),
      (this.#a = this.options),
      this.#i.data !== void 0 && (this.#u = this.#t),
      !ne(t, e) &&
        ((this.#r = t),
        this.#C({
          listeners: (() => {
            if (!e) return !0;
            let { notifyOnChangeProps: t } = this.options,
              n = typeof t == `function` ? t() : t;
            if (n === `all` || (!n && !this.#m.size)) return !0;
            let r = new Set(n ?? this.#m);
            return (
              this.options.throwOnError && r.add(`error`),
              Object.keys(this.#r).some((t) => {
                let n = t;
                return this.#r[n] !== e[n] && r.has(n);
              })
            );
          })(),
        })));
  }
  #S() {
    let e = this.#e.getQueryCache().build(this.#e, this.options);
    if (e === this.#t) return;
    let t = this.#t;
    ((this.#t = e),
      (this.#n = e.state),
      this.hasListeners() && (t?.removeObserver(this), e.addObserver(this)));
  }
  onQueryUpdate() {
    (this.updateResult(), this.hasListeners() && this.#y());
  }
  #C(e) {
    y.batch(() => {
      (e.listeners &&
        this.listeners.forEach((e) => {
          e(this.#r);
        }),
        this.#e.getQueryCache().notify({ query: this.#t, type: `observerResultsUpdated` }));
    });
  }
};
function we(e, t) {
  return (
    P(t.enabled, e) !== !1 &&
    e.state.data === void 0 &&
    !(e.state.status === `error` && P(t.retryOnMount, e) === !1)
  );
}
function Te(e, t) {
  return we(e, t) || (e.state.data !== void 0 && Ee(e, t, t.refetchOnMount));
}
function Ee(e, t, n) {
  if (P(t.enabled, e) !== !1 && g(t.staleTime, e) !== `static`) {
    let r = typeof n == `function` ? n(e) : n;
    return r === `always` || (r !== !1 && Oe(e, t));
  }
  return !1;
}
function De(e, t, n, r) {
  return (
    (e !== t || P(r.enabled, e) === !1) && (!n.suspense || e.state.status !== `error`) && Oe(e, n)
  );
}
function Oe(e, t) {
  return P(t.enabled, e) !== !1 && e.isStaleByTime(g(t.staleTime, e));
}
function ke(e, t) {
  return !ne(e.getCurrentResult(), t);
}
var Ae = class extends r {
    #e;
    #t = void 0;
    #n;
    #r;
    constructor(e, t) {
      (super(), (this.#e = e), this.setOptions(t), this.bindMethods(), this.#i());
    }
    bindMethods() {
      ((this.mutate = this.mutate.bind(this)), (this.reset = this.reset.bind(this)));
    }
    setOptions(e) {
      let t = this.options;
      ((this.options = this.#e.defaultMutationOptions(e)),
        ne(this.options, t) ||
          this.#e
            .getMutationCache()
            .notify({ type: `observerOptionsUpdated`, mutation: this.#n, observer: this }),
        t?.mutationKey &&
        this.options.mutationKey &&
        x(t.mutationKey) !== x(this.options.mutationKey)
          ? this.reset()
          : this.#n?.state.status === `pending` && this.#n.setOptions(this.options));
    }
    onUnsubscribe() {
      this.hasListeners() || this.#n?.removeObserver(this);
    }
    onMutationUpdate(e) {
      (this.#i(), this.#a(e));
    }
    getCurrentResult() {
      return this.#t;
    }
    reset() {
      (this.#n?.removeObserver(this), (this.#n = void 0), this.#i(), this.#a());
    }
    mutate(e, t) {
      return (
        (this.#r = t),
        this.#n?.removeObserver(this),
        (this.#n = this.#e.getMutationCache().build(this.#e, this.options)),
        this.#n.addObserver(this),
        this.#n.execute(e)
      );
    }
    #i() {
      let e = this.#n?.state ?? ee();
      this.#t = {
        ...e,
        isPending: e.status === `pending`,
        isSuccess: e.status === `success`,
        isError: e.status === `error`,
        isIdle: e.status === `idle`,
        mutate: this.mutate,
        reset: this.reset,
      };
    }
    #a(e) {
      y.batch(() => {
        if (this.#r && this.hasListeners()) {
          let t = this.#t.variables,
            n = this.#t.context,
            r = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey };
          if (e?.type === `success`) {
            try {
              this.#r.onSuccess?.(e.data, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
            try {
              this.#r.onSettled?.(e.data, null, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
          } else if (e?.type === `error`) {
            try {
              this.#r.onError?.(e.error, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
            try {
              this.#r.onSettled?.(void 0, e.error, t, n, r);
            } catch (e) {
              Promise.reject(e);
            }
          }
        }
        this.listeners.forEach((e) => {
          e(this.#t);
        });
      });
    }
  },
  je = I.createContext(!1),
  Me = () => I.useContext(je);
je.Provider;
var z = s();
function Ne() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e,
  };
}
var Pe = I.createContext(Ne()),
  Fe = () => I.useContext(Pe),
  Ie = (e, t, n) => {
    let r =
      n?.state.error && typeof e.throwOnError == `function`
        ? f(e.throwOnError, [n.state.error, n])
        : e.throwOnError;
    (e.suspense || e.experimental_prefetchInRender || r) && (t.isReset() || (e.retryOnMount = !1));
  },
  Le = (e) => {
    I.useEffect(() => {
      e.clearReset();
    }, [e]);
  },
  Re = ({ result: e, errorResetBoundary: t, throwOnError: n, query: r, suspense: i }) =>
    e.isError &&
    !t.isReset() &&
    !e.isFetching &&
    r &&
    ((i && e.data === void 0) || f(n, [e.error, r])),
  ze = (e) => {
    if (e.suspense) {
      let t = 1e3,
        n = (e) => (e === `static` ? e : Math.max(e ?? t, t)),
        r = e.staleTime;
      ((e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r)),
        typeof e.gcTime == `number` && (e.gcTime = Math.max(e.gcTime, t)));
    }
  },
  Be = (e, t) => e.isLoading && e.isFetching && !t,
  Ve = (e, t) => e?.suspense && t.isPending,
  He = (e, t, n) =>
    t.fetchOptimistic(e).catch(() => {
      n.clearReset();
    });
function Ue(e, t, n) {
  let r = Me(),
    i = Fe(),
    a = T(n),
    o = a.defaultQueryOptions(e);
  a.getDefaultOptions().queries?._experimental_beforeQuery?.(o);
  let s = a.getQueryCache().get(o.queryHash),
    c = e.subscribed !== !1;
  ((o._optimisticResults = r ? `isRestoring` : c ? `optimistic` : void 0),
    ze(o),
    Ie(o, i, s),
    Le(i));
  let l = !a.getQueryCache().get(o.queryHash),
    [u] = I.useState(() => new t(a, o)),
    d = u.getOptimisticResult(o),
    f = !r && c;
  if (
    (I.useSyncExternalStore(
      I.useCallback(
        (e) => {
          let t = f ? u.subscribe(y.batchCalls(e)) : m;
          return (u.updateResult(), t);
        },
        [u, f],
      ),
      () => u.getCurrentResult(),
      () => u.getCurrentResult(),
    ),
    I.useEffect(() => {
      u.setOptions(o);
    }, [o, u]),
    Ve(o, d))
  )
    throw He(o, u, i);
  if (
    Re({
      result: d,
      errorResetBoundary: i,
      throwOnError: o.throwOnError,
      query: s,
      suspense: o.suspense,
    })
  )
    throw d.error;
  return (
    a.getDefaultOptions().queries?._experimental_afterQuery?.(o, d),
    o.experimental_prefetchInRender &&
      !E.isServer() &&
      Be(d, r) &&
      (l ? He(o, u, i) : s?.promise)?.catch(m).finally(() => {
        u.updateResult();
      }),
    o.notifyOnChangeProps ? d : u.trackResult(d)
  );
}
function We(e, t) {
  return Ue(e, Ce, t);
}
function Ge(e, t) {
  let n = T(t),
    [r] = I.useState(() => new Ae(n, e));
  I.useEffect(() => {
    r.setOptions(e);
  }, [r, e]);
  let i = I.useSyncExternalStore(
      I.useCallback((e) => r.subscribe(y.batchCalls(e)), [r]),
      () => r.getCurrentResult(),
      () => r.getCurrentResult(),
    ),
    a = I.useCallback(
      (e, t) => {
        r.mutate(e, t).catch(m);
      },
      [r],
    );
  if (i.error && f(r.options.throwOnError, [i.error])) throw i.error;
  return { ...i, mutate: a, mutateAsync: i.mutate };
}
var Ke = F(`banknote`, [
    [`rect`, { width: `20`, height: `12`, x: `2`, y: `6`, rx: `2`, key: `9lu3g6` }],
    [`circle`, { cx: `12`, cy: `12`, r: `2`, key: `1c9p78` }],
    [`path`, { d: `M6 12h.01M18 12h.01`, key: `113zkx` }],
  ]),
  qe = F(`bell`, [
    [`path`, { d: `M10.268 21a2 2 0 0 0 3.464 0`, key: `vwvbt9` }],
    [
      `path`,
      {
        d: `M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,
        key: `11g9vi`,
      },
    ],
  ]),
  Je = F(`book-open`, [
    [`path`, { d: `M12 7v14`, key: `1akyts` }],
    [
      `path`,
      {
        d: `M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,
        key: `ruj8y`,
      },
    ],
  ]),
  Ye = F(`briefcase`, [
    [`path`, { d: `M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`, key: `jecpp` }],
    [`rect`, { width: `20`, height: `14`, x: `2`, y: `6`, rx: `2`, key: `i6l2r4` }],
  ]),
  Xe = F(`calendar`, [
    [`path`, { d: `M8 2v4`, key: `1cmpym` }],
    [`path`, { d: `M16 2v4`, key: `4m81vk` }],
    [`rect`, { width: `18`, height: `18`, x: `3`, y: `4`, rx: `2`, key: `1hopcy` }],
    [`path`, { d: `M3 10h18`, key: `8toen8` }],
  ]),
  Ze = F(`car`, [
    [
      `path`,
      {
        d: `M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2`,
        key: `5owen`,
      },
    ],
    [`circle`, { cx: `7`, cy: `17`, r: `2`, key: `u2ysq9` }],
    [`path`, { d: `M9 17h6`, key: `r8uit2` }],
    [`circle`, { cx: `17`, cy: `17`, r: `2`, key: `axvx0g` }],
  ]),
  Qe = F(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]),
  $e = F(`chevron-down`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]),
  et = F(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  tt = F(`circle-alert`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`line`, { x1: `12`, x2: `12`, y1: `8`, y2: `12`, key: `1pkeuh` }],
    [`line`, { x1: `12`, x2: `12.01`, y1: `16`, y2: `16`, key: `4dfq90` }],
  ]),
  nt = F(`circle-dot`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`circle`, { cx: `12`, cy: `12`, r: `1`, key: `41hilf` }],
  ]),
  rt = F(`circle-pause`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`line`, { x1: `10`, x2: `10`, y1: `15`, y2: `9`, key: `c1nkhi` }],
    [`line`, { x1: `14`, x2: `14`, y1: `15`, y2: `9`, key: `h65svq` }],
  ]),
  it = F(`circle-play`, [
    [
      `path`,
      {
        d: `M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z`,
        key: `kmsa83`,
      },
    ],
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
  ]),
  at = F(`clock`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
  ]),
  ot = F(`credit-card`, [
    [`rect`, { width: `20`, height: `14`, x: `2`, y: `5`, rx: `2`, key: `ynyp8z` }],
    [`line`, { x1: `2`, x2: `22`, y1: `10`, y2: `10`, key: `1b3vmo` }],
  ]),
  st = F(`droplets`, [
    [
      `path`,
      {
        d: `M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z`,
        key: `1ptgy4`,
      },
    ],
    [
      `path`,
      {
        d: `M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97`,
        key: `1sl1rz`,
      },
    ],
  ]),
  ct = F(`file-spreadsheet`, [
    [
      `path`,
      {
        d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
        key: `1oefj6`,
      },
    ],
    [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
    [`path`, { d: `M8 13h2`, key: `yr2amv` }],
    [`path`, { d: `M14 13h2`, key: `un5t4a` }],
    [`path`, { d: `M8 17h2`, key: `2yhykz` }],
    [`path`, { d: `M14 17h2`, key: `10kma7` }],
  ]),
  lt = F(`flame`, [
    [
      `path`,
      {
        d: `M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`,
        key: `1slcih`,
      },
    ],
  ]),
  ut = F(`gift`, [
    [`path`, { d: `M12 7v14`, key: `1akyts` }],
    [`path`, { d: `M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8`, key: `1sqzm4` }],
    [
      `path`,
      { d: `M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5`, key: `kc0143` },
    ],
    [`rect`, { x: `3`, y: `7`, width: `18`, height: `4`, rx: `1`, key: `1hberx` }],
  ]),
  dt = F(`heart`, [
    [
      `path`,
      {
        d: `M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,
        key: `mvr1a0`,
      },
    ],
  ]),
  ft = F(`house`, [
    [`path`, { d: `M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`, key: `5wwlr5` }],
    [
      `path`,
      {
        d: `M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,
        key: `r6nss1`,
      },
    ],
  ]),
  pt = F(`info`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 16v-4`, key: `1dtifu` }],
    [`path`, { d: `M12 8h.01`, key: `e9boi3` }],
  ]),
  mt = F(`landmark`, [
    [`path`, { d: `M10 18v-7`, key: `wt116b` }],
    [
      `path`,
      {
        d: `M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z`,
        key: `1m329m`,
      },
    ],
    [`path`, { d: `M14 18v-7`, key: `vav6t3` }],
    [`path`, { d: `M18 18v-7`, key: `aexdmj` }],
    [`path`, { d: `M3 22h18`, key: `8prr45` }],
    [`path`, { d: `M6 18v-7`, key: `1ivflk` }],
  ]),
  ht = F(`laptop`, [
    [
      `path`,
      {
        d: `M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z`,
        key: `1pdavp`,
      },
    ],
    [`path`, { d: `M20.054 15.987H3.946`, key: `14rxg9` }],
  ]),
  gt = F(`lightbulb`, [
    [
      `path`,
      {
        d: `M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,
        key: `1gvzjb`,
      },
    ],
    [`path`, { d: `M9 18h6`, key: `x1upvd` }],
    [`path`, { d: `M10 22h4`, key: `ceow96` }],
  ]),
  _t = F(`log-out`, [
    [`path`, { d: `m16 17 5-5-5-5`, key: `1bji2h` }],
    [`path`, { d: `M21 12H9`, key: `dn1m92` }],
    [`path`, { d: `M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`, key: `1uf3rs` }],
  ]),
  vt = F(`monitor-play`, [
    [
      `path`,
      {
        d: `M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z`,
        key: `vbtd3f`,
      },
    ],
    [`path`, { d: `M12 17v4`, key: `1riwvh` }],
    [`path`, { d: `M8 21h8`, key: `1ev6f3` }],
    [`rect`, { x: `2`, y: `3`, width: `20`, height: `14`, rx: `2`, key: `x3v2xh` }],
  ]),
  yt = F(`pen`, [
    [
      `path`,
      {
        d: `M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,
        key: `1a8usu`,
      },
    ],
  ]),
  bt = F(`pencil`, [
    [
      `path`,
      {
        d: `M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,
        key: `1a8usu`,
      },
    ],
    [`path`, { d: `m15 5 4 4`, key: `1mk7zo` }],
  ]),
  xt = F(`plus`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `M12 5v14`, key: `s699le` }],
  ]),
  St = F(`qr-code`, [
    [`rect`, { width: `5`, height: `5`, x: `3`, y: `3`, rx: `1`, key: `1tu5fj` }],
    [`rect`, { width: `5`, height: `5`, x: `16`, y: `3`, rx: `1`, key: `1v8r4q` }],
    [`rect`, { width: `5`, height: `5`, x: `3`, y: `16`, rx: `1`, key: `1x03jg` }],
    [`path`, { d: `M21 16h-3a2 2 0 0 0-2 2v3`, key: `177gqh` }],
    [`path`, { d: `M21 21v.01`, key: `ents32` }],
    [`path`, { d: `M12 7v3a2 2 0 0 1-2 2H7`, key: `8crl2c` }],
    [`path`, { d: `M3 12h.01`, key: `nlz23k` }],
    [`path`, { d: `M12 3h.01`, key: `n36tog` }],
    [`path`, { d: `M12 16v.01`, key: `133mhm` }],
    [`path`, { d: `M16 12h1`, key: `1slzba` }],
    [`path`, { d: `M21 12v.01`, key: `1lwtk9` }],
    [`path`, { d: `M12 21v-1`, key: `1880an` }],
  ]),
  Ct = F(`receipt`, [
    [
      `path`,
      {
        d: `M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z`,
        key: `q3az6g`,
      },
    ],
    [`path`, { d: `M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8`, key: `1h4pet` }],
    [`path`, { d: `M12 17.5v-11`, key: `1jc1ny` }],
  ]),
  wt = F(`refresh-cw`, [
    [`path`, { d: `M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`, key: `v9h5vc` }],
    [`path`, { d: `M21 3v5h-5`, key: `1q7to0` }],
    [`path`, { d: `M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`, key: `3uifl3` }],
    [`path`, { d: `M8 16H3v5`, key: `1cv678` }],
  ]),
  Tt = F(`repeat`, [
    [`path`, { d: `m17 2 4 4-4 4`, key: `nntrym` }],
    [`path`, { d: `M3 11v-1a4 4 0 0 1 4-4h14`, key: `84bu3i` }],
    [`path`, { d: `m7 22-4-4 4-4`, key: `1wqhfi` }],
    [`path`, { d: `M21 13v1a4 4 0 0 1-4 4H3`, key: `1rx37r` }],
  ]),
  Et = F(`rotate-ccw`, [
    [`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` }],
    [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }],
  ]),
  Dt = F(`shopping-bag`, [
    [`path`, { d: `M16 10a4 4 0 0 1-8 0`, key: `1ltviw` }],
    [`path`, { d: `M3.103 6.034h17.794`, key: `awc11p` }],
    [
      `path`,
      {
        d: `M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`,
        key: `o988cm`,
      },
    ],
  ]),
  Ot = F(`sliders-horizontal`, [
    [`path`, { d: `M10 5H3`, key: `1qgfaw` }],
    [`path`, { d: `M12 19H3`, key: `yhmn1j` }],
    [`path`, { d: `M14 3v4`, key: `1sua03` }],
    [`path`, { d: `M16 17v4`, key: `1q0r14` }],
    [`path`, { d: `M21 12h-9`, key: `1o4lsq` }],
    [`path`, { d: `M21 19h-5`, key: `1rlt1p` }],
    [`path`, { d: `M21 5h-7`, key: `1oszz2` }],
    [`path`, { d: `M8 10v4`, key: `tgpxqk` }],
    [`path`, { d: `M8 12H3`, key: `a7s4jb` }],
  ]),
  kt = F(`smartphone`, [
    [`rect`, { width: `14`, height: `20`, x: `5`, y: `2`, rx: `2`, ry: `2`, key: `1yt0o3` }],
    [`path`, { d: `M12 18h.01`, key: `mhygvu` }],
  ]),
  At = F(`trash-2`, [
    [`path`, { d: `M10 11v6`, key: `nco0om` }],
    [`path`, { d: `M14 11v6`, key: `outv1u` }],
    [`path`, { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` }],
    [`path`, { d: `M3 6h18`, key: `d0wm0j` }],
    [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }],
  ]),
  jt = F(`trending-up`, [
    [`path`, { d: `M16 7h6v6`, key: `box55l` }],
    [`path`, { d: `m22 7-8.5 8.5-5-5L2 17`, key: `1t1m79` }],
  ]),
  Mt = F(`triangle-alert`, [
    [
      `path`,
      {
        d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,
        key: `wmoenq`,
      },
    ],
    [`path`, { d: `M12 9v4`, key: `juzpu7` }],
    [`path`, { d: `M12 17h.01`, key: `p32p05` }],
  ]),
  Nt = F(`tv`, [
    [`path`, { d: `m17 2-5 5-5-5`, key: `16satq` }],
    [`rect`, { width: `20`, height: `15`, x: `2`, y: `7`, rx: `2`, key: `1e6viu` }],
  ]),
  Pt = F(`upload`, [
    [`path`, { d: `M12 3v12`, key: `1x0j5s` }],
    [`path`, { d: `m17 8-5-5-5 5`, key: `7q97r8` }],
    [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
  ]),
  Ft = F(`user`, [
    [`path`, { d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`, key: `975kel` }],
    [`circle`, { cx: `12`, cy: `7`, r: `4`, key: `17ys0d` }],
  ]),
  It = F(`utensils`, [
    [`path`, { d: `M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2`, key: `cjf0a3` }],
    [`path`, { d: `M7 2v20`, key: `1473qp` }],
    [`path`, { d: `M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7`, key: `j28e5` }],
  ]),
  Lt = F(`wallet`, [
    [
      `path`,
      {
        d: `M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,
        key: `18etb6`,
      },
    ],
    [`path`, { d: `M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`, key: `xoc0q4` }],
  ]),
  Rt = F(`wifi-off`, [
    [`path`, { d: `M12 20h.01`, key: `zekei9` }],
    [`path`, { d: `M8.5 16.429a5 5 0 0 1 7 0`, key: `1bycff` }],
    [`path`, { d: `M5 12.859a10 10 0 0 1 5.17-2.69`, key: `1dl1wf` }],
    [`path`, { d: `M19 12.859a10 10 0 0 0-2.007-1.523`, key: `4k23kn` }],
    [`path`, { d: `M2 8.82a15 15 0 0 1 4.177-2.643`, key: `1grhjp` }],
    [`path`, { d: `M22 8.82a15 15 0 0 0-11.288-3.764`, key: `z3jwby` }],
    [`path`, { d: `m2 2 20 20`, key: `1ooewy` }],
  ]),
  zt = F(`wifi`, [
    [`path`, { d: `M12 20h.01`, key: `zekei9` }],
    [`path`, { d: `M2 8.82a15 15 0 0 1 20 0`, key: `dnpr2z` }],
    [`path`, { d: `M5 12.859a10 10 0 0 1 14 0`, key: `1x1e6c` }],
    [`path`, { d: `M8.5 16.429a5 5 0 0 1 7 0`, key: `1bycff` }],
  ]),
  Bt = F(`x`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]);
function Vt() {
  let [e, t] = (0, I.useState)(!1),
    [n, r] = (0, I.useState)(!1);
  return (
    (0, I.useEffect)(() => {
      t(!navigator.onLine);
      let e = () => {
          (t(!1), r(!1));
        },
        n = () => {
          (t(!0), r(!1));
        };
      return (
        window.addEventListener(`online`, e),
        window.addEventListener(`offline`, n),
        () => {
          (window.removeEventListener(`online`, e), window.removeEventListener(`offline`, n));
        }
      );
    }, []),
    !e || n
      ? null
      : (0, z.jsx)(`div`, {
          className: `fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in`,
          role: `alertdialog`,
          "aria-modal": `true`,
          "aria-label": `Connection Lost`,
          children: (0, z.jsxs)(`div`, {
            className: `w-full max-w-sm rounded-[32px] border border-border-light bg-surface p-7 text-center shadow-2xl animate-scale-in`,
            children: [
              (0, z.jsx)(`div`, {
                className: `mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-rose-50 text-rose-500 border border-rose-100 shadow-md shadow-rose-500/10 dark:bg-rose-950/30 dark:border-rose-900/40`,
                children: (0, z.jsx)(Rt, { className: `h-10 w-10 stroke-[2]` }),
              }),
              (0, z.jsx)(`h2`, {
                className: `text-xl font-bold text-text-primary`,
                children: `Connection lost`,
              }),
              (0, z.jsx)(`p`, {
                className: `mt-2 text-xs text-text-secondary leading-relaxed px-2`,
                children: `Looks like you're offline, please check your internet connection.`,
              }),
              (0, z.jsxs)(`div`, {
                className: `mt-6 space-y-2.5`,
                children: [
                  (0, z.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => window.location.reload(),
                    className: `btn btn-primary w-full !min-h-12 !rounded-2xl text-xs font-bold shadow-lg shadow-primary/25 cursor-pointer flex items-center justify-center gap-2`,
                    children: [(0, z.jsx)(Et, { className: `h-4 w-4` }), ` Try Again`],
                  }),
                  (0, z.jsx)(`button`, {
                    type: `button`,
                    onClick: () => r(!0),
                    className: `btn btn-secondary w-full !min-h-12 !rounded-2xl text-xs font-semibold cursor-pointer`,
                    children: `Go to Offline Mode`,
                  }),
                ],
              }),
            ],
          }),
        })
  );
}
function Ht({ children: e }) {
  return (0, z.jsxs)(`div`, {
    className: `min-h-screen bg-gradient-to-b from-[#f2f7fd] via-[#ebf3fc] to-[#e2edf9] text-text-primary antialiased relative overflow-x-hidden flex flex-col items-center selection:bg-blue-200`,
    children: [
      (0, z.jsx)(`div`, {
        className: `pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[480px] rounded-full ambient-glow opacity-80 blur-3xl z-0`,
        "aria-hidden": `true`,
      }),
      (0, z.jsx)(`div`, {
        className: `pointer-events-none fixed top-1/3 -right-40 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl z-0`,
        "aria-hidden": `true`,
      }),
      (0, z.jsx)(`div`, {
        className: `pointer-events-none fixed bottom-10 -left-40 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl z-0`,
        "aria-hidden": `true`,
      }),
      (0, z.jsx)(`div`, {
        className: `relative z-10 w-full max-w-lg min-h-screen flex flex-col px-4 sm:px-6`,
        style: {
          paddingTop: `max(0.75rem, env(safe-area-inset-top, 0px))`,
          paddingBottom: `max(7rem, calc(5.5rem + env(safe-area-inset-bottom, 0px)))`,
        },
        children: e,
      }),
      (0, z.jsx)(Vt, {}),
    ],
  });
}
function Ut(e) {
  let t = e instanceof Error ? e.message : String(e ?? `Unknown error`),
    n = t.toLowerCase();
  return n.includes(`already marked as paid`) || n.includes(`already settled`)
    ? {
        kind: `already_settled`,
        message: `This bill has already been settled.`,
        technical: t,
        retryable: !1,
      }
    : n.includes(`cancelled or skipped`)
      ? {
          kind: `not_settleable`,
          message: `This instalment was cancelled or skipped, so it can't be paid.`,
          technical: t,
          retryable: !1,
        }
      : n.includes(`config_error`) ||
          n.includes(`invalid api key`) ||
          n.includes(`no api key`) ||
          n.includes(`apikey`) ||
          n.includes(`missing supabase environment variable`)
        ? {
            kind: `invalid_api_key`,
            message: `App configuration error.`,
            action: `Please contact support.`,
            technical: t,
            retryable: !1,
          }
        : n.includes(`pgrst205`) ||
            n.includes(`schema cache`) ||
            n.includes(`could not find the table`) ||
            (n.includes(`relation`) && n.includes(`does not exist`))
          ? (console.error(`[BillBuddy Database Error] Schema/table missing:`, t),
            {
              kind: `missing_table`,
              message: `Service temporarily unavailable.`,
              action: `Please try again in a few minutes.`,
              technical: t,
              retryable: !0,
            })
          : n.includes(`account_suspended`) || n.includes(`account suspended`)
            ? {
                kind: `account_suspended`,
                message: `Your account has been suspended.`,
                action: `Contact support for help.`,
                technical: t,
                retryable: !1,
              }
            : n.includes(`account_deactivated`) || n.includes(`account_closed`)
              ? {
                  kind: `account_deactivated`,
                  message: `Your account has been deactivated.`,
                  action: `Contact support for help.`,
                  technical: t,
                  retryable: !1,
                }
              : n.includes(`missing_account`) ||
                  n.includes(`account not found`) ||
                  n.includes(`account status could not be verified`) ||
                  n.includes(`db_error: profile lookup`)
                ? {
                    kind: `missing_account`,
                    message: `Setting up your account...`,
                    action: `Please wait a moment and refresh.`,
                    technical: t,
                    retryable: !0,
                  }
                : n.includes(`permission denied`) ||
                    n.includes(`42501`) ||
                    n.includes(`insufficient_privilege`) ||
                    n.includes(`violates row-level security`) ||
                    n.includes(`rls`)
                  ? {
                      kind: `rls_denied`,
                      message: `You do not have permission to do this.`,
                      technical: t,
                      retryable: !1,
                    }
                  : n.includes(`auth_missing`) ||
                      n.includes(`authorization header`) ||
                      n.includes(`no authorization header provided`) ||
                      n.includes(`must be signed in`)
                    ? {
                        kind: `auth_missing`,
                        message: `Please sign in to continue.`,
                        action: `Sign in`,
                        technical: t,
                        retryable: !1,
                      }
                    : n.includes(`jwt expired`) ||
                        n.includes(`token is expired`) ||
                        n.includes(`token has expired`) ||
                        n.includes(`token expired`) ||
                        n.includes(`refresh_token_not_found`) ||
                        n.includes(`auth_invalid:`)
                      ? {
                          kind: `session_expired`,
                          message: `Your session has expired.`,
                          action: `Sign in again`,
                          technical: t,
                          retryable: !1,
                        }
                      : n.includes(`rate limit`) ||
                          n.includes(`429`) ||
                          n.includes(`too many requests`)
                        ? {
                            kind: `rate_limit`,
                            message: `Too many requests.`,
                            action: `Wait a moment and try again.`,
                            technical: t,
                            retryable: !0,
                          }
                        : n.includes(`failed to fetch`) ||
                            n.includes(`network error`) ||
                            n.includes(`networkerror`) ||
                            n.includes(`econnrefused`) ||
                            n.includes(`load failed`) ||
                            n.includes(`timeout`)
                          ? {
                              kind: `network`,
                              message: `Network error.`,
                              action: `Check your connection and try again.`,
                              technical: t,
                              retryable: !0,
                            }
                          : n.includes(`validation`) ||
                              n.includes(`invalid input`) ||
                              n.includes(`must be`) ||
                              n.includes(`required`)
                            ? {
                                kind: `validation`,
                                message:
                                  t.length < 160 ? t : `Please check the details and try again.`,
                                technical: t,
                                retryable: !1,
                              }
                            : {
                                kind: `unknown`,
                                message: `Something went wrong.`,
                                action: `Please try again.`,
                                technical: t,
                                retryable: !0,
                              };
}
function Wt(e) {
  let t = Ut(e);
  return t.action ? `${t.message} ${t.action}` : t.message;
}
var Gt = [`paid`, `cancelled`, `skipped`];
function Kt(e) {
  let [t, n, r] = e.split(`-`).map(Number);
  if (!t || !n || !r) throw Error(`Invalid day string: ${e}`);
  return { year: t, month: n, date: r };
}
function qt(e, t, n) {
  return `${e}-${String(t).padStart(2, `0`)}-${String(n).padStart(2, `0`)}`;
}
function Jt(e, t) {
  return new Date(Date.UTC(e, t, 0)).getUTCDate();
}
function Yt(e = `Asia/Kolkata`, t = new Date()) {
  return new Intl.DateTimeFormat(`en-CA`, {
    timeZone: e,
    year: `numeric`,
    month: `2-digit`,
    day: `2-digit`,
  }).format(t);
}
function Xt(e, t) {
  let n = Kt(e),
    r = Kt(t),
    i = Date.UTC(r.year, r.month - 1, r.date) - Date.UTC(n.year, n.month - 1, n.date);
  return Math.round(i / 864e5);
}
function Zt(e, t) {
  let { year: n, month: r, date: i } = Kt(e),
    a = new Date(Date.UTC(n, r - 1, i + t));
  return qt(a.getUTCFullYear(), a.getUTCMonth() + 1, a.getUTCDate());
}
function Qt(e, t, n, r = 3) {
  if (
    e === `paid` ||
    e === `cancelled` ||
    e === `skipped` ||
    e === `payment_pending` ||
    e === `payment_failed`
  )
    return e;
  let i = Xt(n, t);
  return i < 0 ? `overdue` : i === 0 ? `due_today` : i <= r ? `due_soon` : `upcoming`;
}
function $t(e) {
  return {
    overdue: 0,
    due_today: 1,
    payment_failed: 2,
    due_soon: 3,
    payment_pending: 4,
    upcoming: 5,
    pending: 5,
    paid: 6,
    skipped: 7,
    cancelled: 8,
  }[e];
}
function B(e) {
  return Math.round((e + 2 ** -52) * 100) / 100;
}
function en(e) {
  let t = e.status ?? `settled`;
  return t === `completed` || t === `settled`;
}
function tn(e, t, n) {
  let r = 0;
  for (let i of e)
    en(i) &&
      ((i.type !== `expense` && i.type !== `bill_payment`) ||
        (t && i.date < t) ||
        (n && i.date > n) ||
        (r += i.amount));
  return B(r);
}
function nn(e, t, n) {
  let r = 0;
  for (let i of e)
    en(i) &&
      ((i.type !== `income` && i.type !== `refund`) ||
        (t && i.date < t) ||
        (n && i.date > n) ||
        (r += i.amount));
  return B(r);
}
function rn(e, t, n) {
  let r = 0;
  for (let i of e)
    Gt.includes(i.status) ||
      (n && i.scheduled_date > n && i.scheduled_date >= t) ||
      (r += i.actual_amount ?? i.expected_amount);
  return B(r);
}
function an(e) {
  let t = e.savingsCommitment ?? 0,
    n = B(e.available - e.reserved - t),
    r = Math.max(1, Math.floor(e.daysRemaining));
  return {
    available: B(e.available),
    reserved: B(e.reserved),
    savingsCommitment: B(t),
    safeToSpend: n,
    daysRemaining: r,
    dailySafeSpend: B(Math.max(0, n) / r),
  };
}
function on(e) {
  let { year: t, month: n, date: r } = Kt(e);
  return Jt(t, n) - r + 1;
}
function sn(e, t, n = { warning: 50, nearLimit: 80 }) {
  let r = e > 0 ? e : 0,
    i = r === 0 ? 0 : B((t / r) * 100),
    a = `healthy`;
  return (
    i >= 100
      ? (a = `over_budget`)
      : i >= n.nearLimit
        ? (a = `near_limit`)
        : i >= n.warning && (a = `warning`),
    { budget: B(r), spent: B(t), remaining: B(r - t), percentageUsed: i, status: a }
  );
}
function cn(e) {
  let { year: t, month: n } = Kt(e);
  return { start: qt(t, n, 1), end: qt(t, n, Jt(t, n)) };
}
function ln(e) {
  let { year: t, month: n } = Kt(e),
    r = n === 1 ? 12 : n - 1,
    i = n === 1 ? t - 1 : t;
  return { start: qt(i, r, 1), end: qt(i, r, Jt(i, r)) };
}
function un(e, t, n) {
  let r = new Map();
  for (let i of e) {
    if (
      !en(i) ||
      (i.type !== `expense` && i.type !== `bill_payment`) ||
      (t && i.date < t) ||
      (n && i.date > n)
    )
      continue;
    let e = i.category ?? `Uncategorised`;
    r.set(e, (r.get(e) ?? 0) + i.amount);
  }
  return [...r.entries()]
    .map(([e, t]) => ({ category: e, amount: B(t) }))
    .sort((e, t) => t.amount - e.amount);
}
function dn(e, t) {
  let n = e.status ?? `pending`,
    r = Qt(n, e.scheduled_date, t),
    i = Number(e.actual_amount ?? e.expected_amount);
  return {
    id: e.id,
    billId: e.bill_id,
    title: e.bill?.title ?? `Bill`,
    category: e.bill?.category ?? `other`,
    amount: i,
    dueDate: e.scheduled_date,
    status: r,
    storedStatus: n,
    isRecurring: (e.bill?.repeat_type ?? `none`) !== `none`,
    repeatType: e.bill?.repeat_type ?? `none`,
    upiId: e.bill?.upi_id ?? null,
    notes: e.bill?.notes ?? null,
    paidAt: e.paid_at,
    reminderDaysBefore: e.bill?.reminder_days_before ?? 3,
    reminderTime: e.bill?.reminder_time ?? `09:00`,
    reminderEmail: e.bill?.reminder_email ?? null,
    isActive: e.bill?.is_active ?? !0,
    isSettled: Gt.includes(n),
    createdAt: e.bill?.created_at ?? e.scheduled_date,
  };
}
function fn(e, t) {
  return e.map((e) => dn(e, t));
}
function pn(e, t) {
  let n = $t(e.status) - $t(t.status);
  return n === 0 ? e.dueDate.localeCompare(t.dueDate) : n;
}
function mn(e) {
  return e.filter((e) => !e.isSettled);
}
function hn(t) {
  let r = e(),
    i = C(),
    [a, o] = (0, I.useState)(null),
    [s, c] = (0, I.useState)(!0);
  (0, I.useEffect)(() => {
    let { data: e } = n.auth.onAuthStateChange((e, t) => {
      (o(t), c(!1));
    });
    return (
      n.auth.getSession().then(({ data: e }) => {
        (o(e.session), c(!1));
      }),
      () => e.subscription.unsubscribe()
    );
  }, []);
  let { redirectTo: l, when: u = `signed-out` } = t ?? {};
  (0, I.useEffect)(() => {
    s || !l || ((u === `signed-out` ? !a : a) && r({ to: l, replace: !0 }));
  }, [s, a, l, u, r]);
  let d = (0, I.useCallback)(async () => {
    (await n.auth.signOut(), await i.invalidate(), r({ to: `/login`, replace: !0 }));
  }, [r, i]);
  return { session: a, user: a?.user ?? null, loading: s, isAuthenticated: !!a, signOut: d };
}
var gn = l({ type: `function` }),
  V = l({ type: `function` }).middleware([gn]),
  _n = R({ method: `POST` })
    .middleware([V])
    .handler(c(`bd51883b8bdc04a3d1f92f5a189ab5159b6d7c5bbbe7e1ba15d91f22eb8c7c7a`)),
  vn = R({ method: `POST` })
    .middleware([V])
    .handler(c(`c0ec70a4d11699d6a8f98d4b41d01ac58198cfcf4a9669bc57c8bd7743ce5dbf`)),
  yn = R({ method: `POST` })
    .middleware([V])
    .handler(c(`bb510b492382fcdacf2f057e6c5016c45f4358942794fea686df0fc51146667a`)),
  bn = R({ method: `POST` })
    .middleware([V])
    .handler(c(`b724ab14b08d60a758c78aca2a1da587c2daf057c58af4a0b1d33e7d3421e9ed`)),
  xn = R({ method: `POST` })
    .middleware([V])
    .handler(c(`fdd2330fe72feb9a8bde572b7f9c75ae94c6df6858848d58a49dbbf6f9d2bd40`)),
  Sn = R({ method: `POST` })
    .middleware([V])
    .handler(c(`89dd2d75718ea0096023ace60767b941a5c375c3f18722c026269bceee62a804`)),
  Cn = R({ method: `POST` })
    .middleware([V])
    .handler(c(`664a205c346e20a332682aa729e1f6edf9a0c734dcb5107ad709c41c6d0b021a`)),
  H;
(function (e) {
  e.assertEqual = (e) => {};
  function t(e) {}
  e.assertIs = t;
  function n(e) {
    throw Error();
  }
  ((e.assertNever = n),
    (e.arrayToEnum = (e) => {
      let t = {};
      for (let n of e) t[n] = n;
      return t;
    }),
    (e.getValidEnumValues = (t) => {
      let n = e.objectKeys(t).filter((e) => typeof t[t[e]] != `number`),
        r = {};
      for (let e of n) r[e] = t[e];
      return e.objectValues(r);
    }),
    (e.objectValues = (t) =>
      e.objectKeys(t).map(function (e) {
        return t[e];
      })),
    (e.objectKeys =
      typeof Object.keys == `function`
        ? (e) => Object.keys(e)
        : (e) => {
            let t = [];
            for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
            return t;
          }),
    (e.find = (e, t) => {
      for (let n of e) if (t(n)) return n;
    }),
    (e.isInteger =
      typeof Number.isInteger == `function`
        ? (e) => Number.isInteger(e)
        : (e) => typeof e == `number` && Number.isFinite(e) && Math.floor(e) === e));
  function r(e, t = ` | `) {
    return e.map((e) => (typeof e == `string` ? `'${e}'` : e)).join(t);
  }
  ((e.joinValues = r),
    (e.jsonStringifyReplacer = (e, t) => (typeof t == `bigint` ? t.toString() : t)));
})((H ||= {}));
var wn;
(function (e) {
  e.mergeShapes = (e, t) => ({ ...e, ...t });
})((wn ||= {}));
var U = H.arrayToEnum([
    `string`,
    `nan`,
    `number`,
    `integer`,
    `float`,
    `boolean`,
    `date`,
    `bigint`,
    `symbol`,
    `function`,
    `undefined`,
    `null`,
    `array`,
    `object`,
    `unknown`,
    `promise`,
    `void`,
    `never`,
    `map`,
    `set`,
  ]),
  Tn = (e) => {
    switch (typeof e) {
      case `undefined`:
        return U.undefined;
      case `string`:
        return U.string;
      case `number`:
        return Number.isNaN(e) ? U.nan : U.number;
      case `boolean`:
        return U.boolean;
      case `function`:
        return U.function;
      case `bigint`:
        return U.bigint;
      case `symbol`:
        return U.symbol;
      case `object`:
        return Array.isArray(e)
          ? U.array
          : e === null
            ? U.null
            : e.then && typeof e.then == `function` && e.catch && typeof e.catch == `function`
              ? U.promise
              : typeof Map < `u` && e instanceof Map
                ? U.map
                : typeof Set < `u` && e instanceof Set
                  ? U.set
                  : typeof Date < `u` && e instanceof Date
                    ? U.date
                    : U.object;
      default:
        return U.unknown;
    }
  },
  W = H.arrayToEnum([
    `invalid_type`,
    `invalid_literal`,
    `custom`,
    `invalid_union`,
    `invalid_union_discriminator`,
    `invalid_enum_value`,
    `unrecognized_keys`,
    `invalid_arguments`,
    `invalid_return_type`,
    `invalid_date`,
    `invalid_string`,
    `too_small`,
    `too_big`,
    `invalid_intersection_types`,
    `not_multiple_of`,
    `not_finite`,
  ]),
  En = class e extends Error {
    get errors() {
      return this.issues;
    }
    constructor(e) {
      (super(),
        (this.issues = []),
        (this.addIssue = (e) => {
          this.issues = [...this.issues, e];
        }),
        (this.addIssues = (e = []) => {
          this.issues = [...this.issues, ...e];
        }));
      let t = new.target.prototype;
      (Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : (this.__proto__ = t),
        (this.name = `ZodError`),
        (this.issues = e));
    }
    format(e) {
      let t =
          e ||
          function (e) {
            return e.message;
          },
        n = { _errors: [] },
        r = (e) => {
          for (let i of e.issues)
            if (i.code === `invalid_union`) i.unionErrors.map(r);
            else if (i.code === `invalid_return_type`) r(i.returnTypeError);
            else if (i.code === `invalid_arguments`) r(i.argumentsError);
            else if (i.path.length === 0) n._errors.push(t(i));
            else {
              let e = n,
                r = 0;
              for (; r < i.path.length;) {
                let n = i.path[r];
                (r === i.path.length - 1
                  ? ((e[n] = e[n] || { _errors: [] }), e[n]._errors.push(t(i)))
                  : (e[n] = e[n] || { _errors: [] }),
                  (e = e[n]),
                  r++);
              }
            }
        };
      return (r(this), n);
    }
    static assert(t) {
      if (!(t instanceof e)) throw Error(`Not a ZodError: ${t}`);
    }
    toString() {
      return this.message;
    }
    get message() {
      return JSON.stringify(this.issues, H.jsonStringifyReplacer, 2);
    }
    get isEmpty() {
      return this.issues.length === 0;
    }
    flatten(e = (e) => e.message) {
      let t = {},
        n = [];
      for (let r of this.issues)
        if (r.path.length > 0) {
          let n = r.path[0];
          ((t[n] = t[n] || []), t[n].push(e(r)));
        } else n.push(e(r));
      return { formErrors: n, fieldErrors: t };
    }
    get formErrors() {
      return this.flatten();
    }
  };
En.create = (e) => new En(e);
var Dn = (e, t) => {
    let n;
    switch (e.code) {
      case W.invalid_type:
        n =
          e.received === U.undefined
            ? `Required`
            : `Expected ${e.expected}, received ${e.received}`;
        break;
      case W.invalid_literal:
        n = `Invalid literal value, expected ${JSON.stringify(e.expected, H.jsonStringifyReplacer)}`;
        break;
      case W.unrecognized_keys:
        n = `Unrecognized key(s) in object: ${H.joinValues(e.keys, `, `)}`;
        break;
      case W.invalid_union:
        n = `Invalid input`;
        break;
      case W.invalid_union_discriminator:
        n = `Invalid discriminator value. Expected ${H.joinValues(e.options)}`;
        break;
      case W.invalid_enum_value:
        n = `Invalid enum value. Expected ${H.joinValues(e.options)}, received '${e.received}'`;
        break;
      case W.invalid_arguments:
        n = `Invalid function arguments`;
        break;
      case W.invalid_return_type:
        n = `Invalid function return type`;
        break;
      case W.invalid_date:
        n = `Invalid date`;
        break;
      case W.invalid_string:
        typeof e.validation == `object`
          ? `includes` in e.validation
            ? ((n = `Invalid input: must include "${e.validation.includes}"`),
              typeof e.validation.position == `number` &&
                (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`))
            : `startsWith` in e.validation
              ? (n = `Invalid input: must start with "${e.validation.startsWith}"`)
              : `endsWith` in e.validation
                ? (n = `Invalid input: must end with "${e.validation.endsWith}"`)
                : H.assertNever(e.validation)
          : (n = e.validation === `regex` ? `Invalid` : `Invalid ${e.validation}`);
        break;
      case W.too_small:
        n =
          e.type === `array`
            ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `more than`} ${e.minimum} element(s)`
            : e.type === `string`
              ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `over`} ${e.minimum} character(s)`
              : e.type === `number` || e.type === `bigint`
                ? `Number must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${e.minimum}`
                : e.type === `date`
                  ? `Date must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(e.minimum))}`
                  : `Invalid input`;
        break;
      case W.too_big:
        n =
          e.type === `array`
            ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `less than`} ${e.maximum} element(s)`
            : e.type === `string`
              ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `under`} ${e.maximum} character(s)`
              : e.type === `number`
                ? `Number must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                : e.type === `bigint`
                  ? `BigInt must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                  : e.type === `date`
                    ? `Date must be ${e.exact ? `exactly` : e.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(e.maximum))}`
                    : `Invalid input`;
        break;
      case W.custom:
        n = `Invalid input`;
        break;
      case W.invalid_intersection_types:
        n = `Intersection results could not be merged`;
        break;
      case W.not_multiple_of:
        n = `Number must be a multiple of ${e.multipleOf}`;
        break;
      case W.not_finite:
        n = `Number must be finite`;
        break;
      default:
        ((n = t.defaultError), H.assertNever(e));
    }
    return { message: n };
  },
  On = Dn;
function kn() {
  return On;
}
var An = (e) => {
  let { data: t, path: n, errorMaps: r, issueData: i } = e,
    a = [...n, ...(i.path || [])],
    o = { ...i, path: a };
  if (i.message !== void 0) return { ...i, path: a, message: i.message };
  let s = ``,
    c = r
      .filter((e) => !!e)
      .slice()
      .reverse();
  for (let e of c) s = e(o, { data: t, defaultError: s }).message;
  return { ...i, path: a, message: s };
};
function G(e, t) {
  let n = kn(),
    r = An({
      issueData: t,
      data: e.data,
      path: e.path,
      errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, n, n === Dn ? void 0 : Dn].filter(
        (e) => !!e,
      ),
    });
  e.common.issues.push(r);
}
var K = class e {
    constructor() {
      this.value = `valid`;
    }
    dirty() {
      this.value === `valid` && (this.value = `dirty`);
    }
    abort() {
      this.value !== `aborted` && (this.value = `aborted`);
    }
    static mergeArray(e, t) {
      let n = [];
      for (let r of t) {
        if (r.status === `aborted`) return q;
        (r.status === `dirty` && e.dirty(), n.push(r.value));
      }
      return { status: e.value, value: n };
    }
    static async mergeObjectAsync(t, n) {
      let r = [];
      for (let e of n) {
        let t = await e.key,
          n = await e.value;
        r.push({ key: t, value: n });
      }
      return e.mergeObjectSync(t, r);
    }
    static mergeObjectSync(e, t) {
      let n = {};
      for (let r of t) {
        let { key: t, value: i } = r;
        if (t.status === `aborted` || i.status === `aborted`) return q;
        (t.status === `dirty` && e.dirty(),
          i.status === `dirty` && e.dirty(),
          t.value !== `__proto__` && (i.value !== void 0 || r.alwaysSet) && (n[t.value] = i.value));
      }
      return { status: e.value, value: n };
    }
  },
  q = Object.freeze({ status: `aborted` }),
  jn = (e) => ({ status: `dirty`, value: e }),
  J = (e) => ({ status: `valid`, value: e }),
  Mn = (e) => e.status === `aborted`,
  Nn = (e) => e.status === `dirty`,
  Pn = (e) => e.status === `valid`,
  Fn = (e) => typeof Promise < `u` && e instanceof Promise,
  Y;
(function (e) {
  ((e.errToObj = (e) => (typeof e == `string` ? { message: e } : e || {})),
    (e.toString = (e) => (typeof e == `string` ? e : e?.message)));
})((Y ||= {}));
var In = class {
    constructor(e, t, n, r) {
      ((this._cachedPath = []),
        (this.parent = e),
        (this.data = t),
        (this._path = n),
        (this._key = r));
    }
    get path() {
      return (
        this._cachedPath.length ||
          (Array.isArray(this._key)
            ? this._cachedPath.push(...this._path, ...this._key)
            : this._cachedPath.push(...this._path, this._key)),
        this._cachedPath
      );
    }
  },
  Ln = (e, t) => {
    if (Pn(t)) return { success: !0, data: t.value };
    if (!e.common.issues.length) throw Error(`Validation failed but no issues detected.`);
    return {
      success: !1,
      get error() {
        if (this._error) return this._error;
        let t = new En(e.common.issues);
        return ((this._error = t), this._error);
      },
    };
  };
function X(e) {
  if (!e) return {};
  let { errorMap: t, invalid_type_error: n, required_error: r, description: i } = e;
  if (t && (n || r))
    throw Error(
      `Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`,
    );
  return t
    ? { errorMap: t, description: i }
    : {
        errorMap: (t, i) => {
          let { message: a } = e;
          return t.code === `invalid_enum_value`
            ? { message: a ?? i.defaultError }
            : i.data === void 0
              ? { message: a ?? r ?? i.defaultError }
              : t.code === `invalid_type`
                ? { message: a ?? n ?? i.defaultError }
                : { message: i.defaultError };
        },
        description: i,
      };
}
var Z = class {
    get description() {
      return this._def.description;
    }
    _getType(e) {
      return Tn(e.data);
    }
    _getOrReturnCtx(e, t) {
      return (
        t || {
          common: e.parent.common,
          data: e.data,
          parsedType: Tn(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent,
        }
      );
    }
    _processInputParams(e) {
      return {
        status: new K(),
        ctx: {
          common: e.parent.common,
          data: e.data,
          parsedType: Tn(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent,
        },
      };
    }
    _parseSync(e) {
      let t = this._parse(e);
      if (Fn(t)) throw Error(`Synchronous parse encountered promise.`);
      return t;
    }
    _parseAsync(e) {
      let t = this._parse(e);
      return Promise.resolve(t);
    }
    parse(e, t) {
      let n = this.safeParse(e, t);
      if (n.success) return n.data;
      throw n.error;
    }
    safeParse(e, t) {
      let n = {
        common: { issues: [], async: t?.async ?? !1, contextualErrorMap: t?.errorMap },
        path: t?.path || [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: Tn(e),
      };
      return Ln(n, this._parseSync({ data: e, path: n.path, parent: n }));
    }
    "~validate"(e) {
      let t = {
        common: { issues: [], async: !!this[`~standard`].async },
        path: [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: Tn(e),
      };
      if (!this[`~standard`].async)
        try {
          let n = this._parseSync({ data: e, path: [], parent: t });
          return Pn(n) ? { value: n.value } : { issues: t.common.issues };
        } catch (e) {
          (e?.message?.toLowerCase()?.includes(`encountered`) && (this[`~standard`].async = !0),
            (t.common = { issues: [], async: !0 }));
        }
      return this._parseAsync({ data: e, path: [], parent: t }).then((e) =>
        Pn(e) ? { value: e.value } : { issues: t.common.issues },
      );
    }
    async parseAsync(e, t) {
      let n = await this.safeParseAsync(e, t);
      if (n.success) return n.data;
      throw n.error;
    }
    async safeParseAsync(e, t) {
      let n = {
          common: { issues: [], contextualErrorMap: t?.errorMap, async: !0 },
          path: t?.path || [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data: e,
          parsedType: Tn(e),
        },
        r = this._parse({ data: e, path: n.path, parent: n });
      return Ln(n, await (Fn(r) ? r : Promise.resolve(r)));
    }
    refine(e, t) {
      let n = (e) =>
        typeof t == `string` || t === void 0 ? { message: t } : typeof t == `function` ? t(e) : t;
      return this._refinement((t, r) => {
        let i = e(t),
          a = () => r.addIssue({ code: W.custom, ...n(t) });
        return typeof Promise < `u` && i instanceof Promise
          ? i.then((e) => (e ? !0 : (a(), !1)))
          : i
            ? !0
            : (a(), !1);
      });
    }
    refinement(e, t) {
      return this._refinement((n, r) =>
        e(n) ? !0 : (r.addIssue(typeof t == `function` ? t(n, r) : t), !1),
      );
    }
    _refinement(e) {
      return new Br({
        schema: this,
        typeName: Q.ZodEffects,
        effect: { type: `refinement`, refinement: e },
      });
    }
    superRefine(e) {
      return this._refinement(e);
    }
    constructor(e) {
      ((this.spa = this.safeParseAsync),
        (this._def = e),
        (this.parse = this.parse.bind(this)),
        (this.safeParse = this.safeParse.bind(this)),
        (this.parseAsync = this.parseAsync.bind(this)),
        (this.safeParseAsync = this.safeParseAsync.bind(this)),
        (this.spa = this.spa.bind(this)),
        (this.refine = this.refine.bind(this)),
        (this.refinement = this.refinement.bind(this)),
        (this.superRefine = this.superRefine.bind(this)),
        (this.optional = this.optional.bind(this)),
        (this.nullable = this.nullable.bind(this)),
        (this.nullish = this.nullish.bind(this)),
        (this.array = this.array.bind(this)),
        (this.promise = this.promise.bind(this)),
        (this.or = this.or.bind(this)),
        (this.and = this.and.bind(this)),
        (this.transform = this.transform.bind(this)),
        (this.brand = this.brand.bind(this)),
        (this.default = this.default.bind(this)),
        (this.catch = this.catch.bind(this)),
        (this.describe = this.describe.bind(this)),
        (this.pipe = this.pipe.bind(this)),
        (this.readonly = this.readonly.bind(this)),
        (this.isNullable = this.isNullable.bind(this)),
        (this.isOptional = this.isOptional.bind(this)),
        (this[`~standard`] = { version: 1, vendor: `zod`, validate: (e) => this[`~validate`](e) }));
    }
    optional() {
      return Vr.create(this, this._def);
    }
    nullable() {
      return Hr.create(this, this._def);
    }
    nullish() {
      return this.nullable().optional();
    }
    array() {
      return xr.create(this);
    }
    promise() {
      return zr.create(this, this._def);
    }
    or(e) {
      return wr.create([this, e], this._def);
    }
    and(e) {
      return Or.create(this, e, this._def);
    }
    transform(e) {
      return new Br({
        ...X(this._def),
        schema: this,
        typeName: Q.ZodEffects,
        effect: { type: `transform`, transform: e },
      });
    }
    default(e) {
      let t = typeof e == `function` ? e : () => e;
      return new Ur({ ...X(this._def), innerType: this, defaultValue: t, typeName: Q.ZodDefault });
    }
    brand() {
      return new Kr({ typeName: Q.ZodBranded, type: this, ...X(this._def) });
    }
    catch(e) {
      let t = typeof e == `function` ? e : () => e;
      return new Wr({ ...X(this._def), innerType: this, catchValue: t, typeName: Q.ZodCatch });
    }
    describe(e) {
      let t = this.constructor;
      return new t({ ...this._def, description: e });
    }
    pipe(e) {
      return qr.create(this, e);
    }
    readonly() {
      return Jr.create(this);
    }
    isOptional() {
      return this.safeParse(void 0).success;
    }
    isNullable() {
      return this.safeParse(null).success;
    }
  },
  Rn = /^c[^\s-]{8,}$/i,
  zn = /^[0-9a-z]+$/,
  Bn = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
  Vn = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
  Hn = /^[a-z0-9_-]{21}$/i,
  Un = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
  Wn =
    /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
  Gn = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
  Kn = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,
  qn,
  Jn =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Yn =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  Xn =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
  Zn =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Qn = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  $n = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  er = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`,
  tr = RegExp(`^${er}$`);
function nr(e) {
  let t = `[0-5]\\d`;
  e.precision ? (t = `${t}\\.\\d{${e.precision}}`) : (e.precision ?? (t = `${t}(\\.\\d+)?`));
  let n = e.precision ? `+` : `?`;
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`;
}
function rr(e) {
  return RegExp(`^${nr(e)}$`);
}
function ir(e) {
  let t = `${er}T${nr(e)}`,
    n = [];
  return (
    n.push(e.local ? `Z?` : `Z`),
    e.offset && n.push(`([+-]\\d{2}:?\\d{2})`),
    (t = `${t}(${n.join(`|`)})`),
    RegExp(`^${t}$`)
  );
}
function ar(e, t) {
  return !!(((t === `v4` || !t) && Jn.test(e)) || ((t === `v6` || !t) && Xn.test(e)));
}
function or(e, t) {
  if (!Un.test(e)) return !1;
  try {
    let [n] = e.split(`.`);
    if (!n) return !1;
    let r = n
        .replace(/-/g, `+`)
        .replace(/_/g, `/`)
        .padEnd(n.length + ((4 - (n.length % 4)) % 4), `=`),
      i = JSON.parse(atob(r));
    return !(
      typeof i != `object` ||
      !i ||
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && i.alg !== t)
    );
  } catch {
    return !1;
  }
}
function sr(e, t) {
  return !!(((t === `v4` || !t) && Yn.test(e)) || ((t === `v6` || !t) && Zn.test(e)));
}
var cr = class e extends Z {
  _parse(e) {
    if ((this._def.coerce && (e.data = String(e.data)), this._getType(e) !== U.string)) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.string, received: t.parsedType }), q);
    }
    let t = new K(),
      n;
    for (let r of this._def.checks)
      if (r.kind === `min`)
        e.data.length < r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          G(n, {
            code: W.too_small,
            minimum: r.value,
            type: `string`,
            inclusive: !0,
            exact: !1,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `max`)
        e.data.length > r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          G(n, {
            code: W.too_big,
            maximum: r.value,
            type: `string`,
            inclusive: !0,
            exact: !1,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `length`) {
        let i = e.data.length > r.value,
          a = e.data.length < r.value;
        (i || a) &&
          ((n = this._getOrReturnCtx(e, n)),
          i
            ? G(n, {
                code: W.too_big,
                maximum: r.value,
                type: `string`,
                inclusive: !0,
                exact: !0,
                message: r.message,
              })
            : a &&
              G(n, {
                code: W.too_small,
                minimum: r.value,
                type: `string`,
                inclusive: !0,
                exact: !0,
                message: r.message,
              }),
          t.dirty());
      } else if (r.kind === `email`)
        Gn.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          G(n, { validation: `email`, code: W.invalid_string, message: r.message }),
          t.dirty());
      else if (r.kind === `emoji`)
        ((qn ||= new RegExp(Kn, `u`)),
          qn.test(e.data) ||
            ((n = this._getOrReturnCtx(e, n)),
            G(n, { validation: `emoji`, code: W.invalid_string, message: r.message }),
            t.dirty()));
      else if (r.kind === `uuid`)
        Vn.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          G(n, { validation: `uuid`, code: W.invalid_string, message: r.message }),
          t.dirty());
      else if (r.kind === `nanoid`)
        Hn.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          G(n, { validation: `nanoid`, code: W.invalid_string, message: r.message }),
          t.dirty());
      else if (r.kind === `cuid`)
        Rn.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          G(n, { validation: `cuid`, code: W.invalid_string, message: r.message }),
          t.dirty());
      else if (r.kind === `cuid2`)
        zn.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          G(n, { validation: `cuid2`, code: W.invalid_string, message: r.message }),
          t.dirty());
      else if (r.kind === `ulid`)
        Bn.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          G(n, { validation: `ulid`, code: W.invalid_string, message: r.message }),
          t.dirty());
      else if (r.kind === `url`)
        try {
          new URL(e.data);
        } catch {
          ((n = this._getOrReturnCtx(e, n)),
            G(n, { validation: `url`, code: W.invalid_string, message: r.message }),
            t.dirty());
        }
      else
        r.kind === `regex`
          ? ((r.regex.lastIndex = 0),
            r.regex.test(e.data) ||
              ((n = this._getOrReturnCtx(e, n)),
              G(n, { validation: `regex`, code: W.invalid_string, message: r.message }),
              t.dirty()))
          : r.kind === `trim`
            ? (e.data = e.data.trim())
            : r.kind === `includes`
              ? e.data.includes(r.value, r.position) ||
                ((n = this._getOrReturnCtx(e, n)),
                G(n, {
                  code: W.invalid_string,
                  validation: { includes: r.value, position: r.position },
                  message: r.message,
                }),
                t.dirty())
              : r.kind === `toLowerCase`
                ? (e.data = e.data.toLowerCase())
                : r.kind === `toUpperCase`
                  ? (e.data = e.data.toUpperCase())
                  : r.kind === `startsWith`
                    ? e.data.startsWith(r.value) ||
                      ((n = this._getOrReturnCtx(e, n)),
                      G(n, {
                        code: W.invalid_string,
                        validation: { startsWith: r.value },
                        message: r.message,
                      }),
                      t.dirty())
                    : r.kind === `endsWith`
                      ? e.data.endsWith(r.value) ||
                        ((n = this._getOrReturnCtx(e, n)),
                        G(n, {
                          code: W.invalid_string,
                          validation: { endsWith: r.value },
                          message: r.message,
                        }),
                        t.dirty())
                      : r.kind === `datetime`
                        ? ir(r).test(e.data) ||
                          ((n = this._getOrReturnCtx(e, n)),
                          G(n, {
                            code: W.invalid_string,
                            validation: `datetime`,
                            message: r.message,
                          }),
                          t.dirty())
                        : r.kind === `date`
                          ? tr.test(e.data) ||
                            ((n = this._getOrReturnCtx(e, n)),
                            G(n, {
                              code: W.invalid_string,
                              validation: `date`,
                              message: r.message,
                            }),
                            t.dirty())
                          : r.kind === `time`
                            ? rr(r).test(e.data) ||
                              ((n = this._getOrReturnCtx(e, n)),
                              G(n, {
                                code: W.invalid_string,
                                validation: `time`,
                                message: r.message,
                              }),
                              t.dirty())
                            : r.kind === `duration`
                              ? Wn.test(e.data) ||
                                ((n = this._getOrReturnCtx(e, n)),
                                G(n, {
                                  validation: `duration`,
                                  code: W.invalid_string,
                                  message: r.message,
                                }),
                                t.dirty())
                              : r.kind === `ip`
                                ? ar(e.data, r.version) ||
                                  ((n = this._getOrReturnCtx(e, n)),
                                  G(n, {
                                    validation: `ip`,
                                    code: W.invalid_string,
                                    message: r.message,
                                  }),
                                  t.dirty())
                                : r.kind === `jwt`
                                  ? or(e.data, r.alg) ||
                                    ((n = this._getOrReturnCtx(e, n)),
                                    G(n, {
                                      validation: `jwt`,
                                      code: W.invalid_string,
                                      message: r.message,
                                    }),
                                    t.dirty())
                                  : r.kind === `cidr`
                                    ? sr(e.data, r.version) ||
                                      ((n = this._getOrReturnCtx(e, n)),
                                      G(n, {
                                        validation: `cidr`,
                                        code: W.invalid_string,
                                        message: r.message,
                                      }),
                                      t.dirty())
                                    : r.kind === `base64`
                                      ? Qn.test(e.data) ||
                                        ((n = this._getOrReturnCtx(e, n)),
                                        G(n, {
                                          validation: `base64`,
                                          code: W.invalid_string,
                                          message: r.message,
                                        }),
                                        t.dirty())
                                      : r.kind === `base64url`
                                        ? $n.test(e.data) ||
                                          ((n = this._getOrReturnCtx(e, n)),
                                          G(n, {
                                            validation: `base64url`,
                                            code: W.invalid_string,
                                            message: r.message,
                                          }),
                                          t.dirty())
                                        : H.assertNever(r);
    return { status: t.value, value: e.data };
  }
  _regex(e, t, n) {
    return this.refinement((t) => e.test(t), {
      validation: t,
      code: W.invalid_string,
      ...Y.errToObj(n),
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  email(e) {
    return this._addCheck({ kind: `email`, ...Y.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: `url`, ...Y.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: `emoji`, ...Y.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: `uuid`, ...Y.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: `nanoid`, ...Y.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: `cuid`, ...Y.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: `cuid2`, ...Y.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: `ulid`, ...Y.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: `base64`, ...Y.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({ kind: `base64url`, ...Y.errToObj(e) });
  }
  jwt(e) {
    return this._addCheck({ kind: `jwt`, ...Y.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: `ip`, ...Y.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: `cidr`, ...Y.errToObj(e) });
  }
  datetime(e) {
    return typeof e == `string`
      ? this._addCheck({ kind: `datetime`, precision: null, offset: !1, local: !1, message: e })
      : this._addCheck({
          kind: `datetime`,
          precision: e?.precision === void 0 ? null : e?.precision,
          offset: e?.offset ?? !1,
          local: e?.local ?? !1,
          ...Y.errToObj(e?.message),
        });
  }
  date(e) {
    return this._addCheck({ kind: `date`, message: e });
  }
  time(e) {
    return typeof e == `string`
      ? this._addCheck({ kind: `time`, precision: null, message: e })
      : this._addCheck({
          kind: `time`,
          precision: e?.precision === void 0 ? null : e?.precision,
          ...Y.errToObj(e?.message),
        });
  }
  duration(e) {
    return this._addCheck({ kind: `duration`, ...Y.errToObj(e) });
  }
  regex(e, t) {
    return this._addCheck({ kind: `regex`, regex: e, ...Y.errToObj(t) });
  }
  includes(e, t) {
    return this._addCheck({
      kind: `includes`,
      value: e,
      position: t?.position,
      ...Y.errToObj(t?.message),
    });
  }
  startsWith(e, t) {
    return this._addCheck({ kind: `startsWith`, value: e, ...Y.errToObj(t) });
  }
  endsWith(e, t) {
    return this._addCheck({ kind: `endsWith`, value: e, ...Y.errToObj(t) });
  }
  min(e, t) {
    return this._addCheck({ kind: `min`, value: e, ...Y.errToObj(t) });
  }
  max(e, t) {
    return this._addCheck({ kind: `max`, value: e, ...Y.errToObj(t) });
  }
  length(e, t) {
    return this._addCheck({ kind: `length`, value: e, ...Y.errToObj(t) });
  }
  nonempty(e) {
    return this.min(1, Y.errToObj(e));
  }
  trim() {
    return new e({ ...this._def, checks: [...this._def.checks, { kind: `trim` }] });
  }
  toLowerCase() {
    return new e({ ...this._def, checks: [...this._def.checks, { kind: `toLowerCase` }] });
  }
  toUpperCase() {
    return new e({ ...this._def, checks: [...this._def.checks, { kind: `toUpperCase` }] });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === `datetime`);
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === `date`);
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === `time`);
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === `duration`);
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === `email`);
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === `url`);
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === `emoji`);
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === `uuid`);
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === `nanoid`);
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === `cuid`);
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === `cuid2`);
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === `ulid`);
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === `ip`);
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === `cidr`);
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === `base64`);
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === `base64url`);
  }
  get minLength() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
};
cr.create = (e) => new cr({ checks: [], typeName: Q.ZodString, coerce: e?.coerce ?? !1, ...X(e) });
function lr(e, t) {
  let n = (e.toString().split(`.`)[1] || ``).length,
    r = (t.toString().split(`.`)[1] || ``).length,
    i = n > r ? n : r;
  return (
    (Number.parseInt(e.toFixed(i).replace(`.`, ``)) %
      Number.parseInt(t.toFixed(i).replace(`.`, ``))) /
    10 ** i
  );
}
var ur = class e extends Z {
  constructor() {
    (super(...arguments),
      (this.min = this.gte),
      (this.max = this.lte),
      (this.step = this.multipleOf));
  }
  _parse(e) {
    if ((this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== U.number)) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.number, received: t.parsedType }), q);
    }
    let t,
      n = new K();
    for (let r of this._def.checks)
      r.kind === `int`
        ? H.isInteger(e.data) ||
          ((t = this._getOrReturnCtx(e, t)),
          G(t, {
            code: W.invalid_type,
            expected: `integer`,
            received: `float`,
            message: r.message,
          }),
          n.dirty())
        : r.kind === `min`
          ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
            ((t = this._getOrReturnCtx(e, t)),
            G(t, {
              code: W.too_small,
              minimum: r.value,
              type: `number`,
              inclusive: r.inclusive,
              exact: !1,
              message: r.message,
            }),
            n.dirty())
          : r.kind === `max`
            ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
              ((t = this._getOrReturnCtx(e, t)),
              G(t, {
                code: W.too_big,
                maximum: r.value,
                type: `number`,
                inclusive: r.inclusive,
                exact: !1,
                message: r.message,
              }),
              n.dirty())
            : r.kind === `multipleOf`
              ? lr(e.data, r.value) !== 0 &&
                ((t = this._getOrReturnCtx(e, t)),
                G(t, { code: W.not_multiple_of, multipleOf: r.value, message: r.message }),
                n.dirty())
              : r.kind === `finite`
                ? Number.isFinite(e.data) ||
                  ((t = this._getOrReturnCtx(e, t)),
                  G(t, { code: W.not_finite, message: r.message }),
                  n.dirty())
                : H.assertNever(r);
    return { status: n.value, value: e.data };
  }
  gte(e, t) {
    return this.setLimit(`min`, e, !0, Y.toString(t));
  }
  gt(e, t) {
    return this.setLimit(`min`, e, !1, Y.toString(t));
  }
  lte(e, t) {
    return this.setLimit(`max`, e, !0, Y.toString(t));
  }
  lt(e, t) {
    return this.setLimit(`max`, e, !1, Y.toString(t));
  }
  setLimit(t, n, r, i) {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: t, value: n, inclusive: r, message: Y.toString(i) }],
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  int(e) {
    return this._addCheck({ kind: `int`, message: Y.toString(e) });
  }
  positive(e) {
    return this._addCheck({ kind: `min`, value: 0, inclusive: !1, message: Y.toString(e) });
  }
  negative(e) {
    return this._addCheck({ kind: `max`, value: 0, inclusive: !1, message: Y.toString(e) });
  }
  nonpositive(e) {
    return this._addCheck({ kind: `max`, value: 0, inclusive: !0, message: Y.toString(e) });
  }
  nonnegative(e) {
    return this._addCheck({ kind: `min`, value: 0, inclusive: !0, message: Y.toString(e) });
  }
  multipleOf(e, t) {
    return this._addCheck({ kind: `multipleOf`, value: e, message: Y.toString(t) });
  }
  finite(e) {
    return this._addCheck({ kind: `finite`, message: Y.toString(e) });
  }
  safe(e) {
    return this._addCheck({
      kind: `min`,
      inclusive: !0,
      value: -(2 ** 53 - 1),
      message: Y.toString(e),
    })._addCheck({ kind: `max`, inclusive: !0, value: 2 ** 53 - 1, message: Y.toString(e) });
  }
  get minValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find(
      (e) => e.kind === `int` || (e.kind === `multipleOf` && H.isInteger(e.value)),
    );
  }
  get isFinite() {
    let e = null,
      t = null;
    for (let n of this._def.checks)
      if (n.kind === `finite` || n.kind === `int` || n.kind === `multipleOf`) return !0;
      else
        n.kind === `min`
          ? (t === null || n.value > t) && (t = n.value)
          : n.kind === `max` && (e === null || n.value < e) && (e = n.value);
    return Number.isFinite(t) && Number.isFinite(e);
  }
};
ur.create = (e) => new ur({ checks: [], typeName: Q.ZodNumber, coerce: e?.coerce || !1, ...X(e) });
var dr = class e extends Z {
  constructor() {
    (super(...arguments), (this.min = this.gte), (this.max = this.lte));
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== U.bigint) return this._getInvalidInput(e);
    let t,
      n = new K();
    for (let r of this._def.checks)
      r.kind === `min`
        ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
          ((t = this._getOrReturnCtx(e, t)),
          G(t, {
            code: W.too_small,
            type: `bigint`,
            minimum: r.value,
            inclusive: r.inclusive,
            message: r.message,
          }),
          n.dirty())
        : r.kind === `max`
          ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
            ((t = this._getOrReturnCtx(e, t)),
            G(t, {
              code: W.too_big,
              type: `bigint`,
              maximum: r.value,
              inclusive: r.inclusive,
              message: r.message,
            }),
            n.dirty())
          : r.kind === `multipleOf`
            ? e.data % r.value !== BigInt(0) &&
              ((t = this._getOrReturnCtx(e, t)),
              G(t, { code: W.not_multiple_of, multipleOf: r.value, message: r.message }),
              n.dirty())
            : H.assertNever(r);
    return { status: n.value, value: e.data };
  }
  _getInvalidInput(e) {
    let t = this._getOrReturnCtx(e);
    return (G(t, { code: W.invalid_type, expected: U.bigint, received: t.parsedType }), q);
  }
  gte(e, t) {
    return this.setLimit(`min`, e, !0, Y.toString(t));
  }
  gt(e, t) {
    return this.setLimit(`min`, e, !1, Y.toString(t));
  }
  lte(e, t) {
    return this.setLimit(`max`, e, !0, Y.toString(t));
  }
  lt(e, t) {
    return this.setLimit(`max`, e, !1, Y.toString(t));
  }
  setLimit(t, n, r, i) {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: t, value: n, inclusive: r, message: Y.toString(i) }],
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  positive(e) {
    return this._addCheck({ kind: `min`, value: BigInt(0), inclusive: !1, message: Y.toString(e) });
  }
  negative(e) {
    return this._addCheck({ kind: `max`, value: BigInt(0), inclusive: !1, message: Y.toString(e) });
  }
  nonpositive(e) {
    return this._addCheck({ kind: `max`, value: BigInt(0), inclusive: !0, message: Y.toString(e) });
  }
  nonnegative(e) {
    return this._addCheck({ kind: `min`, value: BigInt(0), inclusive: !0, message: Y.toString(e) });
  }
  multipleOf(e, t) {
    return this._addCheck({ kind: `multipleOf`, value: e, message: Y.toString(t) });
  }
  get minValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
};
dr.create = (e) => new dr({ checks: [], typeName: Q.ZodBigInt, coerce: e?.coerce ?? !1, ...X(e) });
var fr = class extends Z {
  _parse(e) {
    if ((this._def.coerce && (e.data = !!e.data), this._getType(e) !== U.boolean)) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.boolean, received: t.parsedType }), q);
    }
    return J(e.data);
  }
};
fr.create = (e) => new fr({ typeName: Q.ZodBoolean, coerce: e?.coerce || !1, ...X(e) });
var pr = class e extends Z {
  _parse(e) {
    if ((this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== U.date)) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.date, received: t.parsedType }), q);
    }
    if (Number.isNaN(e.data.getTime()))
      return (G(this._getOrReturnCtx(e), { code: W.invalid_date }), q);
    let t = new K(),
      n;
    for (let r of this._def.checks)
      r.kind === `min`
        ? e.data.getTime() < r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          G(n, {
            code: W.too_small,
            message: r.message,
            inclusive: !0,
            exact: !1,
            minimum: r.value,
            type: `date`,
          }),
          t.dirty())
        : r.kind === `max`
          ? e.data.getTime() > r.value &&
            ((n = this._getOrReturnCtx(e, n)),
            G(n, {
              code: W.too_big,
              message: r.message,
              inclusive: !0,
              exact: !1,
              maximum: r.value,
              type: `date`,
            }),
            t.dirty())
          : H.assertNever(r);
    return { status: t.value, value: new Date(e.data.getTime()) };
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  min(e, t) {
    return this._addCheck({ kind: `min`, value: e.getTime(), message: Y.toString(t) });
  }
  max(e, t) {
    return this._addCheck({ kind: `max`, value: e.getTime(), message: Y.toString(t) });
  }
  get minDate() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e == null ? null : new Date(e);
  }
  get maxDate() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e == null ? null : new Date(e);
  }
};
pr.create = (e) => new pr({ checks: [], coerce: e?.coerce || !1, typeName: Q.ZodDate, ...X(e) });
var mr = class extends Z {
  _parse(e) {
    if (this._getType(e) !== U.symbol) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.symbol, received: t.parsedType }), q);
    }
    return J(e.data);
  }
};
mr.create = (e) => new mr({ typeName: Q.ZodSymbol, ...X(e) });
var hr = class extends Z {
  _parse(e) {
    if (this._getType(e) !== U.undefined) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.undefined, received: t.parsedType }), q);
    }
    return J(e.data);
  }
};
hr.create = (e) => new hr({ typeName: Q.ZodUndefined, ...X(e) });
var gr = class extends Z {
  _parse(e) {
    if (this._getType(e) !== U.null) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.null, received: t.parsedType }), q);
    }
    return J(e.data);
  }
};
gr.create = (e) => new gr({ typeName: Q.ZodNull, ...X(e) });
var _r = class extends Z {
  constructor() {
    (super(...arguments), (this._any = !0));
  }
  _parse(e) {
    return J(e.data);
  }
};
_r.create = (e) => new _r({ typeName: Q.ZodAny, ...X(e) });
var vr = class extends Z {
  constructor() {
    (super(...arguments), (this._unknown = !0));
  }
  _parse(e) {
    return J(e.data);
  }
};
vr.create = (e) => new vr({ typeName: Q.ZodUnknown, ...X(e) });
var yr = class extends Z {
  _parse(e) {
    let t = this._getOrReturnCtx(e);
    return (G(t, { code: W.invalid_type, expected: U.never, received: t.parsedType }), q);
  }
};
yr.create = (e) => new yr({ typeName: Q.ZodNever, ...X(e) });
var br = class extends Z {
  _parse(e) {
    if (this._getType(e) !== U.undefined) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.void, received: t.parsedType }), q);
    }
    return J(e.data);
  }
};
br.create = (e) => new br({ typeName: Q.ZodVoid, ...X(e) });
var xr = class e extends Z {
  _parse(e) {
    let { ctx: t, status: n } = this._processInputParams(e),
      r = this._def;
    if (t.parsedType !== U.array)
      return (G(t, { code: W.invalid_type, expected: U.array, received: t.parsedType }), q);
    if (r.exactLength !== null) {
      let e = t.data.length > r.exactLength.value,
        i = t.data.length < r.exactLength.value;
      (e || i) &&
        (G(t, {
          code: e ? W.too_big : W.too_small,
          minimum: i ? r.exactLength.value : void 0,
          maximum: e ? r.exactLength.value : void 0,
          type: `array`,
          inclusive: !0,
          exact: !0,
          message: r.exactLength.message,
        }),
        n.dirty());
    }
    if (
      (r.minLength !== null &&
        t.data.length < r.minLength.value &&
        (G(t, {
          code: W.too_small,
          minimum: r.minLength.value,
          type: `array`,
          inclusive: !0,
          exact: !1,
          message: r.minLength.message,
        }),
        n.dirty()),
      r.maxLength !== null &&
        t.data.length > r.maxLength.value &&
        (G(t, {
          code: W.too_big,
          maximum: r.maxLength.value,
          type: `array`,
          inclusive: !0,
          exact: !1,
          message: r.maxLength.message,
        }),
        n.dirty()),
      t.common.async)
    )
      return Promise.all(
        [...t.data].map((e, n) => r.type._parseAsync(new In(t, e, t.path, n))),
      ).then((e) => K.mergeArray(n, e));
    let i = [...t.data].map((e, n) => r.type._parseSync(new In(t, e, t.path, n)));
    return K.mergeArray(n, i);
  }
  get element() {
    return this._def.type;
  }
  min(t, n) {
    return new e({ ...this._def, minLength: { value: t, message: Y.toString(n) } });
  }
  max(t, n) {
    return new e({ ...this._def, maxLength: { value: t, message: Y.toString(n) } });
  }
  length(t, n) {
    return new e({ ...this._def, exactLength: { value: t, message: Y.toString(n) } });
  }
  nonempty(e) {
    return this.min(1, e);
  }
};
xr.create = (e, t) =>
  new xr({
    type: e,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: Q.ZodArray,
    ...X(t),
  });
function Sr(e) {
  if (e instanceof Cr) {
    let t = {};
    for (let n in e.shape) {
      let r = e.shape[n];
      t[n] = Vr.create(Sr(r));
    }
    return new Cr({ ...e._def, shape: () => t });
  } else if (e instanceof xr) return new xr({ ...e._def, type: Sr(e.element) });
  else if (e instanceof Vr) return Vr.create(Sr(e.unwrap()));
  else if (e instanceof Hr) return Hr.create(Sr(e.unwrap()));
  else if (e instanceof kr) return kr.create(e.items.map((e) => Sr(e)));
  else return e;
}
var Cr = class e extends Z {
  constructor() {
    (super(...arguments),
      (this._cached = null),
      (this.nonstrict = this.passthrough),
      (this.augment = this.extend));
  }
  _getCached() {
    if (this._cached !== null) return this._cached;
    let e = this._def.shape(),
      t = H.objectKeys(e);
    return ((this._cached = { shape: e, keys: t }), this._cached);
  }
  _parse(e) {
    if (this._getType(e) !== U.object) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.object, received: t.parsedType }), q);
    }
    let { status: t, ctx: n } = this._processInputParams(e),
      { shape: r, keys: i } = this._getCached(),
      a = [];
    if (!(this._def.catchall instanceof yr && this._def.unknownKeys === `strip`))
      for (let e in n.data) i.includes(e) || a.push(e);
    let o = [];
    for (let e of i) {
      let t = r[e],
        i = n.data[e];
      o.push({
        key: { status: `valid`, value: e },
        value: t._parse(new In(n, i, n.path, e)),
        alwaysSet: e in n.data,
      });
    }
    if (this._def.catchall instanceof yr) {
      let e = this._def.unknownKeys;
      if (e === `passthrough`)
        for (let e of a)
          o.push({
            key: { status: `valid`, value: e },
            value: { status: `valid`, value: n.data[e] },
          });
      else if (e === `strict`)
        a.length > 0 && (G(n, { code: W.unrecognized_keys, keys: a }), t.dirty());
      else if (e !== `strip`) throw Error(`Internal ZodObject error: invalid unknownKeys value.`);
    } else {
      let e = this._def.catchall;
      for (let t of a) {
        let r = n.data[t];
        o.push({
          key: { status: `valid`, value: t },
          value: e._parse(new In(n, r, n.path, t)),
          alwaysSet: t in n.data,
        });
      }
    }
    return n.common.async
      ? Promise.resolve()
          .then(async () => {
            let e = [];
            for (let t of o) {
              let n = await t.key,
                r = await t.value;
              e.push({ key: n, value: r, alwaysSet: t.alwaysSet });
            }
            return e;
          })
          .then((e) => K.mergeObjectSync(t, e))
      : K.mergeObjectSync(t, o);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return (
      Y.errToObj,
      new e({
        ...this._def,
        unknownKeys: `strict`,
        ...(t === void 0
          ? {}
          : {
              errorMap: (e, n) => {
                let r = this._def.errorMap?.(e, n).message ?? n.defaultError;
                return e.code === `unrecognized_keys`
                  ? { message: Y.errToObj(t).message ?? r }
                  : { message: r };
              },
            }),
      })
    );
  }
  strip() {
    return new e({ ...this._def, unknownKeys: `strip` });
  }
  passthrough() {
    return new e({ ...this._def, unknownKeys: `passthrough` });
  }
  extend(t) {
    return new e({ ...this._def, shape: () => ({ ...this._def.shape(), ...t }) });
  }
  merge(t) {
    return new e({
      unknownKeys: t._def.unknownKeys,
      catchall: t._def.catchall,
      shape: () => ({ ...this._def.shape(), ...t._def.shape() }),
      typeName: Q.ZodObject,
    });
  }
  setKey(e, t) {
    return this.augment({ [e]: t });
  }
  catchall(t) {
    return new e({ ...this._def, catchall: t });
  }
  pick(t) {
    let n = {};
    for (let e of H.objectKeys(t)) t[e] && this.shape[e] && (n[e] = this.shape[e]);
    return new e({ ...this._def, shape: () => n });
  }
  omit(t) {
    let n = {};
    for (let e of H.objectKeys(this.shape)) t[e] || (n[e] = this.shape[e]);
    return new e({ ...this._def, shape: () => n });
  }
  deepPartial() {
    return Sr(this);
  }
  partial(t) {
    let n = {};
    for (let e of H.objectKeys(this.shape)) {
      let r = this.shape[e];
      t && !t[e] ? (n[e] = r) : (n[e] = r.optional());
    }
    return new e({ ...this._def, shape: () => n });
  }
  required(t) {
    let n = {};
    for (let e of H.objectKeys(this.shape))
      if (t && !t[e]) n[e] = this.shape[e];
      else {
        let t = this.shape[e];
        for (; t instanceof Vr;) t = t._def.innerType;
        n[e] = t;
      }
    return new e({ ...this._def, shape: () => n });
  }
  keyof() {
    return Ir(H.objectKeys(this.shape));
  }
};
((Cr.create = (e, t) =>
  new Cr({
    shape: () => e,
    unknownKeys: `strip`,
    catchall: yr.create(),
    typeName: Q.ZodObject,
    ...X(t),
  })),
  (Cr.strictCreate = (e, t) =>
    new Cr({
      shape: () => e,
      unknownKeys: `strict`,
      catchall: yr.create(),
      typeName: Q.ZodObject,
      ...X(t),
    })),
  (Cr.lazycreate = (e, t) =>
    new Cr({
      shape: e,
      unknownKeys: `strip`,
      catchall: yr.create(),
      typeName: Q.ZodObject,
      ...X(t),
    })));
var wr = class extends Z {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = this._def.options;
    function r(e) {
      for (let t of e) if (t.result.status === `valid`) return t.result;
      for (let n of e)
        if (n.result.status === `dirty`)
          return (t.common.issues.push(...n.ctx.common.issues), n.result);
      let n = e.map((e) => new En(e.ctx.common.issues));
      return (G(t, { code: W.invalid_union, unionErrors: n }), q);
    }
    if (t.common.async)
      return Promise.all(
        n.map(async (e) => {
          let n = { ...t, common: { ...t.common, issues: [] }, parent: null };
          return { result: await e._parseAsync({ data: t.data, path: t.path, parent: n }), ctx: n };
        }),
      ).then(r);
    {
      let e,
        r = [];
      for (let i of n) {
        let n = { ...t, common: { ...t.common, issues: [] }, parent: null },
          a = i._parseSync({ data: t.data, path: t.path, parent: n });
        if (a.status === `valid`) return a;
        (a.status === `dirty` && !e && (e = { result: a, ctx: n }),
          n.common.issues.length && r.push(n.common.issues));
      }
      if (e) return (t.common.issues.push(...e.ctx.common.issues), e.result);
      let i = r.map((e) => new En(e));
      return (G(t, { code: W.invalid_union, unionErrors: i }), q);
    }
  }
  get options() {
    return this._def.options;
  }
};
wr.create = (e, t) => new wr({ options: e, typeName: Q.ZodUnion, ...X(t) });
var Tr = (e) =>
    e instanceof Pr
      ? Tr(e.schema)
      : e instanceof Br
        ? Tr(e.innerType())
        : e instanceof Fr
          ? [e.value]
          : e instanceof Lr
            ? e.options
            : e instanceof Rr
              ? H.objectValues(e.enum)
              : e instanceof Ur
                ? Tr(e._def.innerType)
                : e instanceof hr
                  ? [void 0]
                  : e instanceof gr
                    ? [null]
                    : e instanceof Vr
                      ? [void 0, ...Tr(e.unwrap())]
                      : e instanceof Hr
                        ? [null, ...Tr(e.unwrap())]
                        : e instanceof Kr || e instanceof Jr
                          ? Tr(e.unwrap())
                          : e instanceof Wr
                            ? Tr(e._def.innerType)
                            : [],
  Er = class e extends Z {
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      if (t.parsedType !== U.object)
        return (G(t, { code: W.invalid_type, expected: U.object, received: t.parsedType }), q);
      let n = this.discriminator,
        r = t.data[n],
        i = this.optionsMap.get(r);
      return i
        ? t.common.async
          ? i._parseAsync({ data: t.data, path: t.path, parent: t })
          : i._parseSync({ data: t.data, path: t.path, parent: t })
        : (G(t, {
            code: W.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [n],
          }),
          q);
    }
    get discriminator() {
      return this._def.discriminator;
    }
    get options() {
      return this._def.options;
    }
    get optionsMap() {
      return this._def.optionsMap;
    }
    static create(t, n, r) {
      let i = new Map();
      for (let e of n) {
        let n = Tr(e.shape[t]);
        if (!n.length)
          throw Error(
            `A discriminator value for key \`${t}\` could not be extracted from all schema options`,
          );
        for (let r of n) {
          if (i.has(r))
            throw Error(`Discriminator property ${String(t)} has duplicate value ${String(r)}`);
          i.set(r, e);
        }
      }
      return new e({
        typeName: Q.ZodDiscriminatedUnion,
        discriminator: t,
        options: n,
        optionsMap: i,
        ...X(r),
      });
    }
  };
function Dr(e, t) {
  let n = Tn(e),
    r = Tn(t);
  if (e === t) return { valid: !0, data: e };
  if (n === U.object && r === U.object) {
    let n = H.objectKeys(t),
      r = H.objectKeys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    for (let n of r) {
      let r = Dr(e[n], t[n]);
      if (!r.valid) return { valid: !1 };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  } else if (n === U.array && r === U.array) {
    if (e.length !== t.length) return { valid: !1 };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = Dr(i, a);
      if (!o.valid) return { valid: !1 };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  } else if (n === U.date && r === U.date && +e == +t) return { valid: !0, data: e };
  else return { valid: !1 };
}
var Or = class extends Z {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e),
      r = (e, r) => {
        if (Mn(e) || Mn(r)) return q;
        let i = Dr(e.value, r.value);
        return i.valid
          ? ((Nn(e) || Nn(r)) && t.dirty(), { status: t.value, value: i.data })
          : (G(n, { code: W.invalid_intersection_types }), q);
      };
    return n.common.async
      ? Promise.all([
          this._def.left._parseAsync({ data: n.data, path: n.path, parent: n }),
          this._def.right._parseAsync({ data: n.data, path: n.path, parent: n }),
        ]).then(([e, t]) => r(e, t))
      : r(
          this._def.left._parseSync({ data: n.data, path: n.path, parent: n }),
          this._def.right._parseSync({ data: n.data, path: n.path, parent: n }),
        );
  }
};
Or.create = (e, t, n) => new Or({ left: e, right: t, typeName: Q.ZodIntersection, ...X(n) });
var kr = class e extends Z {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== U.array)
      return (G(n, { code: W.invalid_type, expected: U.array, received: n.parsedType }), q);
    if (n.data.length < this._def.items.length)
      return (
        G(n, {
          code: W.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: `array`,
        }),
        q
      );
    !this._def.rest &&
      n.data.length > this._def.items.length &&
      (G(n, {
        code: W.too_big,
        maximum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: `array`,
      }),
      t.dirty());
    let r = [...n.data]
      .map((e, t) => {
        let r = this._def.items[t] || this._def.rest;
        return r ? r._parse(new In(n, e, n.path, t)) : null;
      })
      .filter((e) => !!e);
    return n.common.async ? Promise.all(r).then((e) => K.mergeArray(t, e)) : K.mergeArray(t, r);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new e({ ...this._def, rest: t });
  }
};
kr.create = (e, t) => {
  if (!Array.isArray(e)) throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);
  return new kr({ items: e, typeName: Q.ZodTuple, rest: null, ...X(t) });
};
var Ar = class e extends Z {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.parsedType !== U.object)
        return (G(n, { code: W.invalid_type, expected: U.object, received: n.parsedType }), q);
      let r = [],
        i = this._def.keyType,
        a = this._def.valueType;
      for (let e in n.data)
        r.push({
          key: i._parse(new In(n, e, n.path, e)),
          value: a._parse(new In(n, n.data[e], n.path, e)),
          alwaysSet: e in n.data,
        });
      return n.common.async ? K.mergeObjectAsync(t, r) : K.mergeObjectSync(t, r);
    }
    get element() {
      return this._def.valueType;
    }
    static create(t, n, r) {
      return n instanceof Z
        ? new e({ keyType: t, valueType: n, typeName: Q.ZodRecord, ...X(r) })
        : new e({ keyType: cr.create(), valueType: t, typeName: Q.ZodRecord, ...X(n) });
    }
  },
  jr = class extends Z {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.parsedType !== U.map)
        return (G(n, { code: W.invalid_type, expected: U.map, received: n.parsedType }), q);
      let r = this._def.keyType,
        i = this._def.valueType,
        a = [...n.data.entries()].map(([e, t], a) => ({
          key: r._parse(new In(n, e, n.path, [a, `key`])),
          value: i._parse(new In(n, t, n.path, [a, `value`])),
        }));
      if (n.common.async) {
        let e = new Map();
        return Promise.resolve().then(async () => {
          for (let n of a) {
            let r = await n.key,
              i = await n.value;
            if (r.status === `aborted` || i.status === `aborted`) return q;
            ((r.status === `dirty` || i.status === `dirty`) && t.dirty(), e.set(r.value, i.value));
          }
          return { status: t.value, value: e };
        });
      } else {
        let e = new Map();
        for (let n of a) {
          let r = n.key,
            i = n.value;
          if (r.status === `aborted` || i.status === `aborted`) return q;
          ((r.status === `dirty` || i.status === `dirty`) && t.dirty(), e.set(r.value, i.value));
        }
        return { status: t.value, value: e };
      }
    }
  };
jr.create = (e, t, n) => new jr({ valueType: t, keyType: e, typeName: Q.ZodMap, ...X(n) });
var Mr = class e extends Z {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== U.set)
      return (G(n, { code: W.invalid_type, expected: U.set, received: n.parsedType }), q);
    let r = this._def;
    (r.minSize !== null &&
      n.data.size < r.minSize.value &&
      (G(n, {
        code: W.too_small,
        minimum: r.minSize.value,
        type: `set`,
        inclusive: !0,
        exact: !1,
        message: r.minSize.message,
      }),
      t.dirty()),
      r.maxSize !== null &&
        n.data.size > r.maxSize.value &&
        (G(n, {
          code: W.too_big,
          maximum: r.maxSize.value,
          type: `set`,
          inclusive: !0,
          exact: !1,
          message: r.maxSize.message,
        }),
        t.dirty()));
    let i = this._def.valueType;
    function a(e) {
      let n = new Set();
      for (let r of e) {
        if (r.status === `aborted`) return q;
        (r.status === `dirty` && t.dirty(), n.add(r.value));
      }
      return { status: t.value, value: n };
    }
    let o = [...n.data.values()].map((e, t) => i._parse(new In(n, e, n.path, t)));
    return n.common.async ? Promise.all(o).then((e) => a(e)) : a(o);
  }
  min(t, n) {
    return new e({ ...this._def, minSize: { value: t, message: Y.toString(n) } });
  }
  max(t, n) {
    return new e({ ...this._def, maxSize: { value: t, message: Y.toString(n) } });
  }
  size(e, t) {
    return this.min(e, t).max(e, t);
  }
  nonempty(e) {
    return this.min(1, e);
  }
};
Mr.create = (e, t) =>
  new Mr({ valueType: e, minSize: null, maxSize: null, typeName: Q.ZodSet, ...X(t) });
var Nr = class e extends Z {
    constructor() {
      (super(...arguments), (this.validate = this.implement));
    }
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      if (t.parsedType !== U.function)
        return (G(t, { code: W.invalid_type, expected: U.function, received: t.parsedType }), q);
      function n(e, n) {
        return An({
          data: e,
          path: t.path,
          errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, kn(), Dn].filter((e) => !!e),
          issueData: { code: W.invalid_arguments, argumentsError: n },
        });
      }
      function r(e, n) {
        return An({
          data: e,
          path: t.path,
          errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, kn(), Dn].filter((e) => !!e),
          issueData: { code: W.invalid_return_type, returnTypeError: n },
        });
      }
      let i = { errorMap: t.common.contextualErrorMap },
        a = t.data;
      if (this._def.returns instanceof zr) {
        let e = this;
        return J(async function (...t) {
          let o = new En([]),
            s = await e._def.args.parseAsync(t, i).catch((e) => {
              throw (o.addIssue(n(t, e)), o);
            }),
            c = await Reflect.apply(a, this, s);
          return await e._def.returns._def.type.parseAsync(c, i).catch((e) => {
            throw (o.addIssue(r(c, e)), o);
          });
        });
      } else {
        let e = this;
        return J(function (...t) {
          let o = e._def.args.safeParse(t, i);
          if (!o.success) throw new En([n(t, o.error)]);
          let s = Reflect.apply(a, this, o.data),
            c = e._def.returns.safeParse(s, i);
          if (!c.success) throw new En([r(s, c.error)]);
          return c.data;
        });
      }
    }
    parameters() {
      return this._def.args;
    }
    returnType() {
      return this._def.returns;
    }
    args(...t) {
      return new e({ ...this._def, args: kr.create(t).rest(vr.create()) });
    }
    returns(t) {
      return new e({ ...this._def, returns: t });
    }
    implement(e) {
      return this.parse(e);
    }
    strictImplement(e) {
      return this.parse(e);
    }
    static create(t, n, r) {
      return new e({
        args: t || kr.create([]).rest(vr.create()),
        returns: n || vr.create(),
        typeName: Q.ZodFunction,
        ...X(r),
      });
    }
  },
  Pr = class extends Z {
    get schema() {
      return this._def.getter();
    }
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      return this._def.getter()._parse({ data: t.data, path: t.path, parent: t });
    }
  };
Pr.create = (e, t) => new Pr({ getter: e, typeName: Q.ZodLazy, ...X(t) });
var Fr = class extends Z {
  _parse(e) {
    if (e.data !== this._def.value) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { received: t.data, code: W.invalid_literal, expected: this._def.value }), q);
    }
    return { status: `valid`, value: e.data };
  }
  get value() {
    return this._def.value;
  }
};
Fr.create = (e, t) => new Fr({ value: e, typeName: Q.ZodLiteral, ...X(t) });
function Ir(e, t) {
  return new Lr({ values: e, typeName: Q.ZodEnum, ...X(t) });
}
var Lr = class e extends Z {
  _parse(e) {
    if (typeof e.data != `string`) {
      let t = this._getOrReturnCtx(e),
        n = this._def.values;
      return (G(t, { expected: H.joinValues(n), received: t.parsedType, code: W.invalid_type }), q);
    }
    if (((this._cache ||= new Set(this._def.values)), !this._cache.has(e.data))) {
      let t = this._getOrReturnCtx(e),
        n = this._def.values;
      return (G(t, { received: t.data, code: W.invalid_enum_value, options: n }), q);
    }
    return J(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  get Values() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  get Enum() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  extract(t, n = this._def) {
    return e.create(t, { ...this._def, ...n });
  }
  exclude(t, n = this._def) {
    return e.create(
      this.options.filter((e) => !t.includes(e)),
      { ...this._def, ...n },
    );
  }
};
Lr.create = Ir;
var Rr = class extends Z {
  _parse(e) {
    let t = H.getValidEnumValues(this._def.values),
      n = this._getOrReturnCtx(e);
    if (n.parsedType !== U.string && n.parsedType !== U.number) {
      let e = H.objectValues(t);
      return (G(n, { expected: H.joinValues(e), received: n.parsedType, code: W.invalid_type }), q);
    }
    if (
      ((this._cache ||= new Set(H.getValidEnumValues(this._def.values))), !this._cache.has(e.data))
    ) {
      let e = H.objectValues(t);
      return (G(n, { received: n.data, code: W.invalid_enum_value, options: e }), q);
    }
    return J(e.data);
  }
  get enum() {
    return this._def.values;
  }
};
Rr.create = (e, t) => new Rr({ values: e, typeName: Q.ZodNativeEnum, ...X(t) });
var zr = class extends Z {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    let { ctx: t } = this._processInputParams(e);
    return t.parsedType !== U.promise && t.common.async === !1
      ? (G(t, { code: W.invalid_type, expected: U.promise, received: t.parsedType }), q)
      : J(
          (t.parsedType === U.promise ? t.data : Promise.resolve(t.data)).then((e) =>
            this._def.type.parseAsync(e, { path: t.path, errorMap: t.common.contextualErrorMap }),
          ),
        );
  }
};
zr.create = (e, t) => new zr({ type: e, typeName: Q.ZodPromise, ...X(t) });
var Br = class extends Z {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === Q.ZodEffects
      ? this._def.schema.sourceType()
      : this._def.schema;
  }
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e),
      r = this._def.effect || null,
      i = {
        addIssue: (e) => {
          (G(n, e), e.fatal ? t.abort() : t.dirty());
        },
        get path() {
          return n.path;
        },
      };
    if (((i.addIssue = i.addIssue.bind(i)), r.type === `preprocess`)) {
      let e = r.transform(n.data, i);
      if (n.common.async)
        return Promise.resolve(e).then(async (e) => {
          if (t.value === `aborted`) return q;
          let r = await this._def.schema._parseAsync({ data: e, path: n.path, parent: n });
          return r.status === `aborted`
            ? q
            : r.status === `dirty` || t.value === `dirty`
              ? jn(r.value)
              : r;
        });
      {
        if (t.value === `aborted`) return q;
        let r = this._def.schema._parseSync({ data: e, path: n.path, parent: n });
        return r.status === `aborted`
          ? q
          : r.status === `dirty` || t.value === `dirty`
            ? jn(r.value)
            : r;
      }
    }
    if (r.type === `refinement`) {
      let e = (e) => {
        let t = r.refinement(e, i);
        if (n.common.async) return Promise.resolve(t);
        if (t instanceof Promise)
          throw Error(
            `Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`,
          );
        return e;
      };
      if (n.common.async === !1) {
        let r = this._def.schema._parseSync({ data: n.data, path: n.path, parent: n });
        return r.status === `aborted`
          ? q
          : (r.status === `dirty` && t.dirty(), e(r.value), { status: t.value, value: r.value });
      } else
        return this._def.schema
          ._parseAsync({ data: n.data, path: n.path, parent: n })
          .then((n) =>
            n.status === `aborted`
              ? q
              : (n.status === `dirty` && t.dirty(),
                e(n.value).then(() => ({ status: t.value, value: n.value }))),
          );
    }
    if (r.type === `transform`)
      if (n.common.async === !1) {
        let e = this._def.schema._parseSync({ data: n.data, path: n.path, parent: n });
        if (!Pn(e)) return q;
        let a = r.transform(e.value, i);
        if (a instanceof Promise)
          throw Error(
            `Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`,
          );
        return { status: t.value, value: a };
      } else
        return this._def.schema
          ._parseAsync({ data: n.data, path: n.path, parent: n })
          .then((e) =>
            Pn(e)
              ? Promise.resolve(r.transform(e.value, i)).then((e) => ({
                  status: t.value,
                  value: e,
                }))
              : q,
          );
    H.assertNever(r);
  }
};
((Br.create = (e, t, n) => new Br({ schema: e, typeName: Q.ZodEffects, effect: t, ...X(n) })),
  (Br.createWithPreprocess = (e, t, n) =>
    new Br({
      schema: t,
      effect: { type: `preprocess`, transform: e },
      typeName: Q.ZodEffects,
      ...X(n),
    })));
var Vr = class extends Z {
  _parse(e) {
    return this._getType(e) === U.undefined ? J(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
};
Vr.create = (e, t) => new Vr({ innerType: e, typeName: Q.ZodOptional, ...X(t) });
var Hr = class extends Z {
  _parse(e) {
    return this._getType(e) === U.null ? J(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
};
Hr.create = (e, t) => new Hr({ innerType: e, typeName: Q.ZodNullable, ...X(t) });
var Ur = class extends Z {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = t.data;
    return (
      t.parsedType === U.undefined && (n = this._def.defaultValue()),
      this._def.innerType._parse({ data: n, path: t.path, parent: t })
    );
  }
  removeDefault() {
    return this._def.innerType;
  }
};
Ur.create = (e, t) =>
  new Ur({
    innerType: e,
    typeName: Q.ZodDefault,
    defaultValue: typeof t.default == `function` ? t.default : () => t.default,
    ...X(t),
  });
var Wr = class extends Z {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = { ...t, common: { ...t.common, issues: [] } },
      r = this._def.innerType._parse({ data: n.data, path: n.path, parent: { ...n } });
    return Fn(r)
      ? r.then((e) => ({
          status: `valid`,
          value:
            e.status === `valid`
              ? e.value
              : this._def.catchValue({
                  get error() {
                    return new En(n.common.issues);
                  },
                  input: n.data,
                }),
        }))
      : {
          status: `valid`,
          value:
            r.status === `valid`
              ? r.value
              : this._def.catchValue({
                  get error() {
                    return new En(n.common.issues);
                  },
                  input: n.data,
                }),
        };
  }
  removeCatch() {
    return this._def.innerType;
  }
};
Wr.create = (e, t) =>
  new Wr({
    innerType: e,
    typeName: Q.ZodCatch,
    catchValue: typeof t.catch == `function` ? t.catch : () => t.catch,
    ...X(t),
  });
var Gr = class extends Z {
  _parse(e) {
    if (this._getType(e) !== U.nan) {
      let t = this._getOrReturnCtx(e);
      return (G(t, { code: W.invalid_type, expected: U.nan, received: t.parsedType }), q);
    }
    return { status: `valid`, value: e.data };
  }
};
Gr.create = (e) => new Gr({ typeName: Q.ZodNaN, ...X(e) });
var Kr = class extends Z {
    _parse(e) {
      let { ctx: t } = this._processInputParams(e),
        n = t.data;
      return this._def.type._parse({ data: n, path: t.path, parent: t });
    }
    unwrap() {
      return this._def.type;
    }
  },
  qr = class e extends Z {
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.common.async)
        return (async () => {
          let e = await this._def.in._parseAsync({ data: n.data, path: n.path, parent: n });
          return e.status === `aborted`
            ? q
            : e.status === `dirty`
              ? (t.dirty(), jn(e.value))
              : this._def.out._parseAsync({ data: e.value, path: n.path, parent: n });
        })();
      {
        let e = this._def.in._parseSync({ data: n.data, path: n.path, parent: n });
        return e.status === `aborted`
          ? q
          : e.status === `dirty`
            ? (t.dirty(), { status: `dirty`, value: e.value })
            : this._def.out._parseSync({ data: e.value, path: n.path, parent: n });
      }
    }
    static create(t, n) {
      return new e({ in: t, out: n, typeName: Q.ZodPipeline });
    }
  },
  Jr = class extends Z {
    _parse(e) {
      let t = this._def.innerType._parse(e),
        n = (e) => (Pn(e) && (e.value = Object.freeze(e.value)), e);
      return Fn(t) ? t.then((e) => n(e)) : n(t);
    }
    unwrap() {
      return this._def.innerType;
    }
  };
((Jr.create = (e, t) => new Jr({ innerType: e, typeName: Q.ZodReadonly, ...X(t) })), Cr.lazycreate);
var Q;
(function (e) {
  ((e.ZodString = `ZodString`),
    (e.ZodNumber = `ZodNumber`),
    (e.ZodNaN = `ZodNaN`),
    (e.ZodBigInt = `ZodBigInt`),
    (e.ZodBoolean = `ZodBoolean`),
    (e.ZodDate = `ZodDate`),
    (e.ZodSymbol = `ZodSymbol`),
    (e.ZodUndefined = `ZodUndefined`),
    (e.ZodNull = `ZodNull`),
    (e.ZodAny = `ZodAny`),
    (e.ZodUnknown = `ZodUnknown`),
    (e.ZodNever = `ZodNever`),
    (e.ZodVoid = `ZodVoid`),
    (e.ZodArray = `ZodArray`),
    (e.ZodObject = `ZodObject`),
    (e.ZodUnion = `ZodUnion`),
    (e.ZodDiscriminatedUnion = `ZodDiscriminatedUnion`),
    (e.ZodIntersection = `ZodIntersection`),
    (e.ZodTuple = `ZodTuple`),
    (e.ZodRecord = `ZodRecord`),
    (e.ZodMap = `ZodMap`),
    (e.ZodSet = `ZodSet`),
    (e.ZodFunction = `ZodFunction`),
    (e.ZodLazy = `ZodLazy`),
    (e.ZodLiteral = `ZodLiteral`),
    (e.ZodEnum = `ZodEnum`),
    (e.ZodEffects = `ZodEffects`),
    (e.ZodNativeEnum = `ZodNativeEnum`),
    (e.ZodOptional = `ZodOptional`),
    (e.ZodNullable = `ZodNullable`),
    (e.ZodDefault = `ZodDefault`),
    (e.ZodCatch = `ZodCatch`),
    (e.ZodPromise = `ZodPromise`),
    (e.ZodBranded = `ZodBranded`),
    (e.ZodPipeline = `ZodPipeline`),
    (e.ZodReadonly = `ZodReadonly`));
})((Q ||= {}));
var $ = cr.create,
  Yr = ur.create;
(Gr.create,
  dr.create,
  fr.create,
  pr.create,
  mr.create,
  hr.create,
  gr.create,
  _r.create,
  vr.create,
  yr.create,
  br.create);
var Xr = xr.create,
  Zr = Cr.create;
(Cr.strictCreate,
  wr.create,
  Er.create,
  Or.create,
  kr.create,
  Ar.create,
  jr.create,
  Mr.create,
  Nr.create,
  Pr.create,
  Fr.create);
var Qr = Lr.create;
(Rr.create,
  zr.create,
  Br.create,
  Vr.create,
  Hr.create,
  Br.createWithPreprocess,
  qr.create,
  $().regex(/^\d{4}-\d{2}-\d{2}$/, `Expected a YYYY-MM-DD date`));
var $r = R({ method: `GET` })
    .middleware([V])
    .handler(c(`230d40f633954a76cea531b47caa3687070fef87b7b7fdf50516fc96eddb60fb`)),
  ei = R({ method: `POST` })
    .middleware([V])
    .handler(c(`8e88b37c58d2b3511ef2bd45f25ea063d43f061b84cf7e6cfd239ebc40f91ae9`)),
  ti = R({ method: `POST` })
    .middleware([V])
    .handler(c(`c136a13b63d9772e55b4ac285818970d6bdb7979ebdce6d4c8bf4fc0a27c4070`)),
  ni = R({ method: `POST` })
    .middleware([V])
    .handler(c(`89bf3607065c49f85aa2ce8b436aff1444770828741e86fb279f040cd2ba2357`)),
  ri = R({ method: `POST` })
    .middleware([V])
    .handler(c(`0b98e5c74c23bbdb2cac6fbbba6d33fee875c81a4658520069afe92f1339a86d`));
(R({ method: `GET` })
  .middleware([V])
  .handler(c(`622240c5a819b7cd3a6041395326cb503accbc27c894289c987c22bef9ffa5d5`)),
  R({ method: `GET` })
    .middleware([V])
    .handler(c(`8e084478adb8eff83f635e4e82c31098aaefd43b9ffb8173bb04d89047fa066f`)));
var ii = R({ method: `POST` })
    .middleware([V])
    .handler(c(`ab919334af3252f8a52f2cb3574efee04b3c61004549b6412acfc52219f70f69`)),
  ai = R({ method: `POST` })
    .middleware([V])
    .handler(c(`579ad3577862a3ff4e0e7fb0c8500a26ac0d6d61f4d659e1ab5121cc93fed5af`)),
  oi = R({ method: `POST` })
    .middleware([V])
    .handler(c(`22b105e4b63762296b8e0ff8656acd903d312c8032d6ba8fb1f52c71da843028`)),
  si = R({ method: `POST` })
    .middleware([V])
    .handler(c(`fade59900229deace52f8d06b23e7d1514f49a735d2ba46be0850623037c4482`));
(R({ method: `POST` })
  .middleware([V])
  .handler(c(`0c9b47f9eb9d16d840169d87ce0d46c0707260f54ca63de6388f8720da8b45b8`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`ea7b5a696c7d4d403c128dfbee2653fca55b5adaa50312efbfb55139deaaa1b9`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`abe0e99452a9aaf42795bc0bc5f53ea7fcee13735bdc3a1208f5fe262c5bc270`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`af58c07481dd1665a212650c11f39f7213f1b499b9c36b7229b2d687504a3042`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`b869a643f4cc1a112944269ffba60f3514b301d188740a78bd778ea25f9f9434`)));
var ci = $().regex(/^\d{4}-\d{2}-\d{2}$/, `Expected a YYYY-MM-DD date`),
  li = Qr([`cash`, `bank`, `statement`, `email`, `notification`, `card`, `upi`, `other`]);
(Zr({
  name: $().trim().min(1, `Spend name is required`).max(120),
  amount: Yr().positive(`Amount must be greater than zero`).max(1e9),
  spend_date: ci,
  notes: $().trim().max(1e3).nullable().optional(),
  source: li.default(`cash`),
  dedupe_hash: $().max(128).nullable().optional(),
}),
  Zr({
    id: $().min(1, `Spend ID is required`),
    name: $().trim().min(1, `Spend name is required`).max(120),
    amount: Yr().positive(`Amount must be greater than zero`).max(1e9),
    spend_date: ci,
    notes: $().trim().max(1e3).nullable().optional(),
    source: li.optional(),
    dedupe_hash: $().max(128).nullable().optional(),
  }),
  Zr({ id: $().min(1, `Spend ID is required`) }));
var ui = R({ method: `POST` })
    .middleware([V])
    .handler(c(`aa4d2757c6fcb94a3f92bddcdc6c07dbd598080726cd55af3ad46a78c459a223`)),
  di = R({ method: `POST` })
    .middleware([V])
    .handler(c(`7b9b9de9f4b153c7ec045531d8a3b228cb01f48e01d87277cba4b1ff596840a2`));
R({ method: `POST` })
  .middleware([V])
  .handler(c(`aa7e556931b4621d1023a34b572d54af2c72050a39abe834e029095140682c91`));
var fi = R({ method: `POST` })
  .middleware([V])
  .handler(c(`cd329797100278221d1de47b5165ac454d7aef511f457e8cefc48cc6adac51db`));
(R({ method: `GET` })
  .middleware([V])
  .handler(c(`70e8e5b31807488a6e89dc72a0ddc24a18042aabb70b7b72d74dfaba348361b0`)),
  Zr({
    candidates: Xr(
      Zr({
        id: $(),
        name: $().trim().min(1).max(120),
        amount: Yr().positive(),
        spend_date: ci,
        reference: $().nullable().optional(),
      }),
    ).max(500),
  }));
var pi = R({ method: `POST` })
  .middleware([V])
  .handler(c(`637f2a8374465a5ce0c21064dd96d6f51fd33fabe7febd785aee0e07e84da024`));
Zr({
  spends: Xr(
    Zr({
      name: $().trim().min(1).max(120),
      amount: Yr().positive().max(1e9),
      spend_date: ci,
      notes: $().trim().max(1e3).nullable().optional(),
      reference: $().trim().max(120).nullable().optional(),
    }),
  )
    .min(1)
    .max(500),
});
var mi = R({ method: `POST` })
    .middleware([V])
    .handler(c(`9fbe3df19140c1cc21630b510ec28cef02a67bbf4fd4b761bf2c4696905ffc3a`)),
  hi = new Map();
function gi(e) {
  for (let [t, n] of hi) (e && t === e) || n(e);
}
function _i(e, t) {
  (0, I.useEffect)(() => {
    let n = t || Math.random().toString(36).slice(2);
    return (
      hi.set(n, () => e()),
      () => {
        hi.delete(n);
      }
    );
  }, [e, t]);
}
var vi = {
    bills: [],
    occurrences: [],
    transactions: [],
    spends: [],
    ledgerDelta: 0,
    budgets: [],
    settings: null,
    profile: null,
  },
  yi = null;
function bi() {
  let e = L($r),
    t = L(Cn),
    [n, r] = (0, I.useState)(vi),
    i = (0, I.useRef)(n);
  i.current = n;
  let [a, o] = (0, I.useState)(!0),
    [s, c] = (0, I.useState)(!1),
    [l, u] = (0, I.useState)(null),
    d = (0, I.useRef)(!0),
    f = (0, I.useRef)(Math.random().toString(36).slice(2)).current;
  (0, I.useEffect)(
    () => (
      (d.current = !0),
      () => {
        d.current = !1;
      }
    ),
    [],
  );
  let p = (0, I.useCallback)(
    async (n = `refresh`) => {
      n === `initial` ? o(!0) : c(!0);
      try {
        let n = !yi;
        n && (yi = t({}).catch((e) => (console.error(`[schedule sync]`, e), null)));
        let i = await e({});
        if (!d.current) return;
        (r(i),
          u(null),
          n &&
            yi?.then((e) => {
              e &&
                typeof e == `object` &&
                `created` in e &&
                (e.created > 0 || e.removed > 0) &&
                d.current &&
                p(`refresh`);
            }));
      } catch (e) {
        if ((console.error(`[useFinance] Error loading financial data:`, e), !d.current)) return;
        u(Ut(e).message);
      } finally {
        d.current && (o(!1), c(!1));
      }
    },
    [e, t],
  );
  (0, I.useEffect)(() => {
    p(`initial`);
  }, [p]);
  let m = (0, I.useCallback)(() => p(`refresh`), [p]);
  _i(m, f);
  let h = (0, I.useCallback)(
      async (e) => {
        let t = await e();
        return (await p(`refresh`), gi(f), t);
      },
      [p, f],
    ),
    g = L(_n),
    _ = L(vn),
    v = L(yn),
    y = L(bn),
    b = L(xn),
    x = L(Sn),
    S = L(ii),
    C = L(ai),
    w = L(oi),
    T = L(si),
    E = L(ei),
    D = L(ti),
    O = L(ui),
    k = L(di),
    A = L(fi),
    j = (0, I.useMemo)(
      () => ({
        createBill: (e) => h(() => g({ data: e })),
        updateBill: (e) => h(() => _({ data: e })),
        createSpend: (e) => h(() => O({ data: e })),
        updateSpend: (e) => h(() => k({ data: e })),
        deleteSpend: (e) => h(() => A({ data: { id: e } })),
        deleteBill: async (e) => {
          let t = i.current;
          r((t) => ({
            ...t,
            bills: t.bills.filter((t) => t.id !== e),
            occurrences: t.occurrences.filter((t) => t.bill_id !== e || t.status === `paid`),
          }));
          try {
            let t = await v({ data: { id: e } });
            return (await p(`refresh`), gi(f), t);
          } catch (e) {
            throw (r(t), e);
          }
        },
        setBillActive: async (e, t) => {
          let n = i.current;
          r((n) => ({
            ...n,
            bills: n.bills.map((n) => (n.id === e ? { ...n, is_active: t } : n)),
          }));
          try {
            let n = await y({ data: { id: e, is_active: t } });
            return (await p(`refresh`), gi(f), n);
          } catch (e) {
            throw (r(n), e);
          }
        },
        recordPayment: async (e) => {
          let t = i.current;
          r((t) => {
            let n = t.occurrences.findIndex((t) => t.id === e.occurrence_id);
            if (n === -1) return t;
            let r = t.occurrences[n];
            if (!r) return t;
            let i = {
                ...r,
                status: `paid`,
                actual_amount: e.amount,
                paid_at: new Date().toISOString(),
              },
              a = [...t.occurrences];
            return (
              (a[n] = i),
              { ...t, occurrences: a, ledgerDelta: B(Number(t.ledgerDelta ?? 0) - e.amount) }
            );
          });
          try {
            let t = await b({ data: e });
            return (await p(`refresh`), gi(f), t);
          } catch (e) {
            throw (r(t), e);
          }
        },
        skipOccurrence: (e) => h(() => x({ data: { occurrence_id: e } })),
        createTransaction: (e) => h(() => S({ data: e })),
        updateTransaction: (e) => h(() => C({ data: e })),
        deleteTransaction: (e) => h(() => w({ data: { id: e } })),
        reverseTransaction: (e, t) =>
          h(() =>
            T({
              data: { id: e, client_request_id: crypto.randomUUID(), ...(t ? { reason: t } : {}) },
            }),
          ),
        saveBudget: (e) => h(() => E({ data: e })),
        removeBudget: (e) => h(() => D({ data: { id: e } })),
      }),
      [h, p, f, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A],
    ),
    M = Yt();
  return {
    ...(0, I.useMemo)(() => xi(n, M), [n, M]),
    snapshot: n,
    today: M,
    loading: a,
    refreshing: s,
    error: l,
    reload: m,
    actions: j,
  };
}
function xi(e, t) {
  let n = fn(e.occurrences, t),
    r = mn(n),
    i = e.transactions,
    a = cn(t),
    o = ln(t),
    s = Zt(t, 7),
    c = B(Number(e.settings?.starting_balance ?? 0) + Number(e.ledgerDelta ?? 0)),
    l = r.filter((e) => e.status === `overdue`),
    u = r.filter((e) => e.status === `due_today`),
    d = r.filter((e) => e.dueDate >= t && e.dueDate <= s),
    f = n.filter((e) => e.storedStatus === `paid`),
    p = e.occurrences.map((e) => ({
      scheduled_date: e.scheduled_date,
      expected_amount: Number(e.expected_amount),
      actual_amount: e.actual_amount === null ? null : Number(e.actual_amount),
      status: e.status,
    })),
    m = rn(p, t, a.end),
    h = rn(p, t),
    g = tn(i, a.start, a.end),
    _ = nn(i, a.start, a.end),
    v = tn(i, o.start, o.end),
    y = Number(e.settings?.monthly_income ?? 0) || _,
    b = Number(e.settings?.monthly_budget ?? 0),
    x = an({ available: c, reserved: m, savingsCommitment: 0, daysRemaining: on(t) }),
    S = un(i, a.start, a.end),
    C = new Map(S.map((e) => [e.category, e.amount])),
    w = e.budgets.map((e) => ({ ...e, progress: sn(Number(e.amount), C.get(e.category) ?? 0) })),
    T = sn(b, g);
  return {
    occurrences: n,
    openOccurrences: r,
    overdue: l,
    dueToday: u,
    dueThisWeek: d,
    paidOccurrences: f,
    totals: {
      available: c,
      overdueAmount: B(l.reduce((e, t) => e + t.amount, 0)),
      dueTodayAmount: B(u.reduce((e, t) => e + t.amount, 0)),
      dueThisWeekAmount: B(d.reduce((e, t) => e + t.amount, 0)),
      obligationsThisMonth: m,
      obligationsAll: h,
      monthSpending: g,
      monthIncome: _,
      prevMonthSpending: v,
      monthlyIncome: y,
      monthlyBudgetLimit: b,
    },
    spend: x,
    budgets: w,
    overallBudget: T,
    categorySpend: S,
    month: a,
  };
}
var Si = [
    { key: `electricity`, label: `Electricity`, icon: gt, color: `#4B1D3F` },
    { key: `water`, label: `Water`, icon: st, color: `#5E3A70` },
    { key: `internet`, label: `Internet`, icon: zt, color: `#8E6FA8` },
    { key: `mobile`, label: `Mobile`, icon: kt, color: `#7A4A6B` },
    { key: `rent`, label: `Rent`, icon: ft, color: `#6B2C59` },
    { key: `gas`, label: `Gas`, icon: lt, color: `#93627F` },
    { key: `subscription`, label: `Subscription`, icon: Nt, color: `#A98AC0` },
    { key: `insurance`, label: `Insurance`, icon: le, color: `#3F5E52` },
    { key: `loan`, label: `Loan`, icon: Ke, color: `#37132D` },
    { key: `other`, label: `Other`, icon: Ct, color: `#6E5B69` },
  ],
  Ci = new Map(Si.map((e) => [e.key, e])),
  wi = Si[Si.length - 1];
function Ti(e) {
  return Ci.get(e) ?? { ...wi, key: e, label: e || wi.label };
}
var Ei = [
    { key: `food`, label: `Food`, icon: It, color: `#4B1D3F` },
    { key: `transport`, label: `Transport`, icon: Ze, color: `#5E3A70` },
    { key: `shopping`, label: `Shopping`, icon: Dt, color: `#A98AC0` },
    { key: `entertainment`, label: `Fun`, icon: vt, color: `#8E6FA8` },
    { key: `health`, label: `Health`, icon: dt, color: `#3F5E52` },
    { key: `education`, label: `Education`, icon: Je, color: `#6B2C59` },
    { key: `other_expense`, label: `Other`, icon: ot, color: `#6E5B69` },
  ],
  Di = [
    { key: `salary`, label: `Salary`, icon: Ye, color: `#278A63` },
    { key: `freelance`, label: `Freelance`, icon: ht, color: `#3F5E52` },
    { key: `investment`, label: `Investment`, icon: jt, color: `#5E3A70` },
    { key: `gift`, label: `Gift`, icon: ut, color: `#A98AC0` },
    { key: `other_income`, label: `Other`, icon: Lt, color: `#6E5B69` },
  ];
new Map([...Ei, ...Di].map((e) => [e.key, e]));
function Oi({ size: e = 24, className: t = ``, alt: n = `BillBuddy Mascot` }) {
  return (0, z.jsx)(`img`, {
    src: `/billbuddy-icon.png`,
    alt: n,
    width: e,
    height: e,
    className: `shrink-0 object-contain select-none ${t}`,
    loading: `lazy`,
    decoding: `async`,
  });
}
var ki = {
  weekly: `Weekly`,
  monthly: `Monthly`,
  quarterly: `3 mo`,
  yearly: `Yearly`,
  custom: `Custom`,
};
function Ai(e, t, n) {
  if (n)
    return {
      statusType: `completed`,
      label: `Completed`,
      className: `bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60`,
    };
  let r = e.split(`-`).map(Number),
    i = t.split(`-`).map(Number),
    a = r[0] ?? 0,
    o = r[1] ?? 1,
    s = r[2] ?? 1,
    c = i[0] ?? 0,
    l = i[1] ?? 1,
    u = i[2] ?? 1,
    d = new Date(a, o - 1, s).getTime(),
    f = new Date(c, l - 1, u).getTime(),
    p = Math.round((d - f) / (1e3 * 60 * 60 * 24));
  if (p < 0) {
    let e = Math.abs(p);
    return {
      statusType: `overdue`,
      label: e === 1 ? `Overdue 1 day` : `Overdue ${e} days`,
      className: `bg-rose-50 text-rose-700 border-rose-200/90 font-medium dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60`,
    };
  }
  return p === 0
    ? {
        statusType: `due-soon`,
        label: `Due today`,
        className: `bg-amber-50 text-amber-700 border-amber-200/90 font-medium dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60`,
      }
    : p === 1
      ? {
          statusType: `due-soon`,
          label: `Due tomorrow`,
          className: `bg-amber-50/80 text-amber-800 border-amber-200/70 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-800/50`,
        }
      : p <= 7
        ? {
            statusType: `upcoming`,
            label: `Due in ${p} days`,
            className: `bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/60`,
          }
        : {
            statusType: `upcoming`,
            label: `Due ${s} ${[`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`][o - 1]}`,
            className: `bg-slate-100/80 text-slate-700 border-slate-200/80 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700/60`,
          };
}
function ji({ occurrence: e, today: t, index: n = 0, onSelect: r }) {
  let i = Ti(e.category),
    a = e.isSettled,
    o = Ai(e.dueDate, t, a),
    s = `status-${o.statusType}`,
    c = a ? `` : `bill-card-floating`,
    l = `${((n % 5) * 0.4).toFixed(1)}s`;
  return (0, z.jsxs)(`article`, {
    onClick: () => r?.(e),
    className: `group bill-card-premium ${s} ${c} flex items-center justify-between gap-3.5 p-3.5 sm:p-4 cursor-pointer`,
    style: { animationDelay: l },
    role: `button`,
    tabIndex: 0,
    onKeyDown: (t) => {
      (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), r?.(e));
    },
    "aria-label": `${e.title}, ${A(e.amount)}, ${o.label}`,
    children: [
      (0, z.jsxs)(`div`, {
        className: `flex items-center gap-3 min-w-0`,
        children: [
          (0, z.jsx)(`span`, {
            "aria-hidden": `true`,
            className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/60 overflow-hidden p-1 transition-all duration-200 group-hover:scale-108 group-hover:shadow-md`,
            children: (0, z.jsx)(Oi, { size: 28, className: `h-full w-full object-contain` }),
          }),
          (0, z.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, z.jsx)(`h3`, {
                className: `truncate text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-indigo-400 transition-colors leading-snug`,
                children: e.title,
              }),
              (0, z.jsxs)(`div`, {
                className: `mt-1 flex items-center gap-1.5 flex-wrap`,
                children: [
                  (0, z.jsx)(`span`, {
                    className: `inline-flex items-center rounded-full px-2 py-0.5 text-[11px] border transition-colors duration-200 ${o.className}`,
                    children: a
                      ? (0, z.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1`,
                          children: [
                            (0, z.jsx)(ae, { className: `h-3 w-3 stroke-[2.5]` }),
                            ` Paid`,
                          ],
                        })
                      : e.isRecurring
                        ? `Next: ${o.label}`
                        : o.label,
                  }),
                  e.isRecurring &&
                    (0, z.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-full border border-indigo-200/70 dark:border-indigo-800/50`,
                      children: [
                        (0, z.jsx)(Tt, {
                          className: `h-3 w-3 text-indigo-500 dark:text-indigo-400 stroke-[2.2]`,
                        }),
                        ki[e.repeatType] ?? `Recurring`,
                      ],
                    }),
                  e.reminderTime &&
                    !a &&
                    (0, z.jsxs)(`span`, {
                      className: `inline-flex items-center gap-0.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium`,
                      children: [
                        (0, z.jsx)(qe, {
                          className: `h-3 w-3 text-slate-400 dark:text-slate-500 stroke-[2]`,
                        }),
                        (0, z.jsx)(`span`, { children: e.reminderTime.slice(0, 5) }),
                      ],
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, z.jsxs)(`div`, {
        className: `flex items-center gap-2.5 shrink-0 text-right`,
        children: [
          (0, z.jsxs)(`div`, {
            children: [
              (0, z.jsx)(`p`, {
                className: `text-sm sm:text-base font-bold tabular-nums text-slate-900 dark:text-slate-100`,
                children: A(e.amount),
              }),
              (0, z.jsx)(`p`, {
                className: `text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5`,
                children: i.label,
              }),
            ],
          }),
          (0, z.jsx)(`div`, {
            className: `flex items-center text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-indigo-400 transition-all duration-200 group-hover:translate-x-0.5 pl-1`,
            children: (0, z.jsx)(ie, { className: `h-4 w-4 stroke-[2.2]` }),
          }),
        ],
      }),
    ],
  });
}
var Mi = {
  none: `Does not repeat`,
  daily: `Daily`,
  weekly: `Weekly`,
  monthly: `Monthly`,
  quarterly: `Every 3 months`,
  yearly: `Yearly`,
  custom: `Custom`,
};
function Ni({
  open: e,
  occurrence: t,
  bill: n,
  today: r,
  working: i = !1,
  onClose: a,
  onPay: o,
  onEdit: s,
  onDelete: c,
}) {
  if (!e || !t) return null;
  let l = t.isSettled || t.storedStatus === `paid`,
    u =
      n?.repeat_type === `custom` && n?.repeat_interval === 1
        ? `Daily`
        : (Mi[n?.repeat_type ?? t.repeatType] ?? `Does not repeat`),
    d = n?.reminder_days_before ?? t.reminderDaysBefore ?? 3;
  n?.reminder_time?.slice(0, 5) ?? t.reminderTime;
  let f = n?.reminder_email ?? t.reminderEmail;
  return (0, z.jsx)(`div`, {
    className: `fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in`,
    onClick: a,
    role: `presentation`,
    children: (0, z.jsxs)(`div`, {
      className: `w-full max-w-md rounded-3xl glass-panel bg-white/95 border border-white/90 p-5 sm:p-6 shadow-2xl relative max-h-[92vh] overflow-y-auto animate-scale-in`,
      onClick: (e) => e.stopPropagation(),
      role: `dialog`,
      "aria-labelledby": `details-title`,
      "aria-modal": `true`,
      children: [
        (0, z.jsxs)(`div`, {
          className: `flex items-center justify-between pb-3 border-b border-slate-100`,
          children: [
            (0, z.jsxs)(`div`, {
              className: `min-w-0 pr-2`,
              children: [
                (0, z.jsx)(`h2`, {
                  id: `details-title`,
                  className: `text-lg font-bold text-slate-900 truncate leading-tight`,
                  children: t.title,
                }),
                (0, z.jsx)(`p`, {
                  className: `text-xs text-slate-500 mt-0.5`,
                  children: `Bill Details & Settings`,
                }),
              ],
            }),
            (0, z.jsx)(`button`, {
              type: `button`,
              onClick: a,
              className: `flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer`,
              "aria-label": `Close`,
              children: (0, z.jsx)(Bt, { className: `h-4 w-4` }),
            }),
          ],
        }),
        (0, z.jsxs)(`div`, {
          className: `mt-4 rounded-2xl bg-gradient-to-br from-blue-50/80 to-indigo-50/50 p-4 text-center border border-blue-100/80`,
          children: [
            (0, z.jsx)(`span`, {
              className: `inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-semibold mb-1.5 border ${l ? `bg-emerald-50 text-emerald-700 border-emerald-200` : t.status === `overdue` ? `bg-rose-50 text-rose-700 border-rose-200 font-bold animate-pulse-soft` : `bg-amber-50 text-amber-700 border-amber-200`}`,
              children: l
                ? (0, z.jsxs)(z.Fragment, {
                    children: [(0, z.jsx)(ae, { className: `h-3.5 w-3.5` }), ` Completed`],
                  })
                : t.status === `overdue`
                  ? (0, z.jsxs)(z.Fragment, {
                      children: [(0, z.jsx)(tt, { className: `h-3.5 w-3.5` }), ` Overdue`],
                    })
                  : (0, z.jsxs)(z.Fragment, {
                      children: [(0, z.jsx)(at, { className: `h-3.5 w-3.5` }), ` Due Soon`],
                    }),
            }),
            (0, z.jsx)(`p`, {
              className: `text-3xl font-extrabold text-slate-900 tabular-nums tracking-tight`,
              children: A(t.amount),
            }),
            (0, z.jsxs)(`p`, {
              className: `text-xs text-slate-500 mt-1 font-medium`,
              children: [`Due on `, t.dueDate],
            }),
          ],
        }),
        (0, z.jsxs)(`div`, {
          className: `mt-4 space-y-2.5 divide-y divide-slate-100 text-xs`,
          children: [
            (0, z.jsxs)(`div`, {
              className: `flex items-center justify-between pt-1`,
              children: [
                (0, z.jsxs)(`span`, {
                  className: `flex items-center gap-2 text-slate-500 font-medium`,
                  children: [
                    (0, z.jsx)(Xe, { className: `h-4 w-4 text-slate-400` }),
                    ` Payment Deadline`,
                  ],
                }),
                (0, z.jsx)(`span`, {
                  className: `font-semibold text-slate-900 tabular-nums`,
                  children: t.dueDate,
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `flex items-center justify-between pt-2.5`,
              children: [
                (0, z.jsxs)(`span`, {
                  className: `flex items-center gap-2 text-slate-500 font-medium`,
                  children: [
                    (0, z.jsx)(Tt, { className: `h-4 w-4 text-slate-400` }),
                    ` Recurrence`,
                  ],
                }),
                (0, z.jsx)(`span`, { className: `font-semibold text-slate-900`, children: u }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `flex items-center justify-between pt-2.5`,
              children: [
                (0, z.jsxs)(`span`, {
                  className: `flex items-center gap-2 text-slate-500 font-medium`,
                  children: [
                    (0, z.jsx)(qe, { className: `h-4 w-4 text-slate-400` }),
                    ` Reminder Notice`,
                  ],
                }),
                (0, z.jsx)(`span`, {
                  className: `font-semibold text-slate-900`,
                  children: d === 0 ? `On due date` : `${d} days before & on due date`,
                }),
              ],
            }),
            f &&
              (0, z.jsxs)(`div`, {
                className: `flex items-center justify-between pt-2.5`,
                children: [
                  (0, z.jsxs)(`span`, {
                    className: `flex items-center gap-2 text-slate-500 font-medium`,
                    children: [
                      (0, z.jsx)(oe, { className: `h-4 w-4 text-slate-400` }),
                      ` Reminder Email`,
                    ],
                  }),
                  (0, z.jsx)(`span`, {
                    className: `font-semibold text-slate-900 truncate max-w-[200px]`,
                    children: f,
                  }),
                ],
              }),
            t.notes &&
              (0, z.jsxs)(`div`, {
                className: `pt-2.5`,
                children: [
                  (0, z.jsx)(`span`, {
                    className: `text-slate-500 font-medium block mb-1`,
                    children: `Notes`,
                  }),
                  (0, z.jsx)(`p`, {
                    className: `text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed`,
                    children: t.notes,
                  }),
                ],
              }),
          ],
        }),
        (0, z.jsxs)(`div`, {
          className: `mt-6 flex flex-col gap-2`,
          children: [
            l
              ? (0, z.jsxs)(`div`, {
                  className: `flex items-center justify-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 py-2.5 text-xs font-semibold text-emerald-700`,
                  children: [
                    (0, z.jsx)(ae, { className: `h-4 w-4 stroke-[2.5]` }),
                    (0, z.jsx)(`span`, { children: `Completed` }),
                  ],
                })
              : (0, z.jsx)(`button`, {
                  type: `button`,
                  disabled: i,
                  onClick: () => o(t),
                  className: `flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`,
                  children: i
                    ? (0, z.jsxs)(z.Fragment, {
                        children: [
                          (0, z.jsx)(ce, { className: `h-4 w-4 stroke-[2.5] animate-spin` }),
                          (0, z.jsx)(`span`, { children: `Completing...` }),
                        ],
                      })
                    : (0, z.jsxs)(z.Fragment, {
                        children: [
                          (0, z.jsx)(ae, { className: `h-4 w-4 stroke-[2.5]` }),
                          (0, z.jsx)(`span`, { children: `Mark as Completed` }),
                        ],
                      }),
                }),
            (0, z.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-2 mt-1`,
              children: [
                (0, z.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => {
                    n && s(n);
                  },
                  className: `flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer`,
                  children: [
                    (0, z.jsx)(bt, { className: `h-3.5 w-3.5 text-slate-500` }),
                    (0, z.jsx)(`span`, { children: `Edit Bill` }),
                  ],
                }),
                (0, z.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => c(t),
                  className: `flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/50 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer`,
                  children: [
                    (0, z.jsx)(At, { className: `h-3.5 w-3.5 text-rose-500` }),
                    (0, z.jsx)(`span`, { children: `Delete` }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var Pi = [
    { label: `Does not repeat`, value: `none` },
    { label: `Daily`, value: `daily` },
    { label: `Weekly`, value: `weekly` },
    { label: `Monthly`, value: `monthly` },
    { label: `Yearly`, value: `yearly` },
  ],
  Fi = [
    { label: `Due date only`, days: 0 },
    { label: `1 day before`, days: 1 },
    { label: `3 days before`, days: 3 },
    { label: `7 days before`, days: 7 },
  ],
  Ii = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function Li({ open: e, bill: t, onClose: n, onSubmit: r }) {
  let { user: i } = hn(),
    a = !!t,
    o = (0, I.useMemo)(() => j(D(new Date(), 1)), []),
    [s, c] = (0, I.useState)(``),
    [l, u] = (0, I.useState)(``),
    [d, f] = (0, I.useState)(o),
    [p, m] = (0, I.useState)(``),
    [h, g] = (0, I.useState)(`none`),
    [_, v] = (0, I.useState)(3),
    [y, b] = (0, I.useState)(``),
    [x, S] = (0, I.useState)(!1),
    [C, w] = (0, I.useState)({}),
    [T, E] = (0, I.useState)(!1);
  if (
    ((0, I.useEffect)(() => {
      e &&
        (t
          ? (c(t.title ?? ``),
            u(t.amount ? String(t.amount) : ``),
            f(t.due_date ?? o),
            m(t.reminder_email ?? i?.email ?? ``),
            t.repeat_type === `custom` && t.repeat_interval === 1
              ? g(`daily`)
              : t.repeat_type === `weekly` ||
                  t.repeat_type === `monthly` ||
                  t.repeat_type === `yearly`
                ? g(t.repeat_type)
                : g(`none`),
            v(t.reminder_days_before ?? 3),
            b(t.notes ?? ``),
            S(!!t.notes))
          : (c(``), u(``), f(o), m(i?.email ?? ``), g(`none`), v(3), b(``), S(!1)),
        w({}));
    }, [e, t, o, i?.email]),
    !e)
  )
    return null;
  let O = () => {
    let e = {};
    s.trim() || (e.title = `Bill name is required`);
    let t = Number(l);
    return (
      (!l.trim() || Number.isNaN(t) || !Number.isFinite(t) || t <= 0) &&
        (e.amount = `Enter a valid amount > ₹0`),
      d || (e.dueDate = `Please select a due date`),
      p.trim() && !Ii.test(p.trim()) && (e.reminderEmail = `Enter a valid email address`),
      w(e),
      Object.keys(e).length === 0
    );
  };
  return (0, z.jsx)(`div`, {
    className: `fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-3 pb-safe sm:items-center animate-fade-in`,
    onClick: n,
    role: `presentation`,
    children: (0, z.jsxs)(`div`, {
      className: `w-full max-w-md rounded-3xl glass-panel bg-white/95 border border-white/90 p-4 sm:p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-scale-in`,
      onClick: (e) => e.stopPropagation(),
      role: `dialog`,
      "aria-labelledby": `modal-title`,
      "aria-modal": `true`,
      children: [
        (0, z.jsxs)(`div`, {
          className: `flex items-center justify-between pb-2.5 border-b border-slate-100`,
          children: [
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsx)(`h2`, {
                  id: `modal-title`,
                  className: `text-base sm:text-lg font-bold text-slate-900 leading-tight`,
                  children: a ? `Edit Bill` : `Add Bill`,
                }),
                (0, z.jsx)(`p`, {
                  className: `text-[11px] sm:text-xs text-slate-500 mt-0.5`,
                  children: a ? `Update your bill details` : `Schedule your bill and reminders`,
                }),
              ],
            }),
            (0, z.jsx)(`button`, {
              type: `button`,
              onClick: n,
              className: `flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer`,
              "aria-label": `Close`,
              children: (0, z.jsx)(Bt, { className: `h-4 w-4` }),
            }),
          ],
        }),
        (0, z.jsxs)(`form`, {
          onSubmit: async (e) => {
            if ((e.preventDefault(), !T && O())) {
              E(!0);
              try {
                let e = `none`,
                  i = 1;
                h === `daily` ? ((e = `custom`), (i = 1)) : h !== `none` && (e = h);
                let a = t?.reminder_time?.slice(0, 5) ?? `09:00`;
                (await r({
                  title: s.trim(),
                  amount: Number(l),
                  category: `general`,
                  due_date: d,
                  reminder_time: a,
                  reminder_email: p.trim() || null,
                  repeat_type: e,
                  repeat_interval: i,
                  reminder_days_before: _,
                  notes: y.trim() || null,
                  amount_type: `fixed`,
                }),
                  n());
              } catch {
              } finally {
                E(!1);
              }
            }
          },
          className: `mt-3 flex flex-col gap-3`,
          children: [
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsxs)(`label`, {
                  className: `block text-xs font-semibold text-slate-700 mb-1`,
                  children: [
                    `Bill Name `,
                    (0, z.jsx)(`span`, { className: `text-rose-500`, children: `*` }),
                  ],
                }),
                (0, z.jsx)(`input`, {
                  type: `text`,
                  value: s,
                  onChange: (e) => c(e.target.value),
                  placeholder: `e.g. Electricity, WiFi, Rent, College Fee`,
                  className: `w-full h-10 px-3 rounded-xl border text-xs sm:text-sm font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${C.title ? `border-rose-400 ring-rose-200` : `border-slate-200`}`,
                  autoFocus: !0,
                }),
                C.title &&
                  (0, z.jsx)(`p`, {
                    className: `text-[11px] text-rose-600 font-medium mt-0.5`,
                    children: C.title,
                  }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-2.5 sm:gap-3`,
              children: [
                (0, z.jsxs)(`div`, {
                  children: [
                    (0, z.jsxs)(`label`, {
                      className: `block text-xs font-semibold text-slate-700 mb-1`,
                      children: [
                        `Amount (₹) `,
                        (0, z.jsx)(`span`, { className: `text-rose-500`, children: `*` }),
                      ],
                    }),
                    (0, z.jsxs)(`div`, {
                      className: `relative`,
                      children: [
                        (0, z.jsx)(`span`, {
                          className: `absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs sm:text-sm`,
                          children: `₹`,
                        }),
                        (0, z.jsx)(`input`, {
                          type: `number`,
                          step: `any`,
                          min: `0`,
                          value: l,
                          onChange: (e) => u(e.target.value),
                          placeholder: `0.00`,
                          className: `w-full h-10 pl-7 pr-2.5 rounded-xl border text-xs sm:text-sm font-semibold tabular-nums bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${C.amount ? `border-rose-400 ring-rose-200` : `border-slate-200`}`,
                        }),
                      ],
                    }),
                    C.amount &&
                      (0, z.jsx)(`p`, {
                        className: `text-[11px] text-rose-600 font-medium mt-0.5`,
                        children: C.amount,
                      }),
                  ],
                }),
                (0, z.jsxs)(`div`, {
                  children: [
                    (0, z.jsxs)(`label`, {
                      className: `block text-xs font-semibold text-slate-700 mb-1`,
                      children: [
                        `Due Date `,
                        (0, z.jsx)(`span`, { className: `text-rose-500`, children: `*` }),
                      ],
                    }),
                    (0, z.jsx)(`div`, {
                      className: `relative`,
                      children: (0, z.jsx)(`input`, {
                        type: `date`,
                        value: d,
                        onChange: (e) => f(e.target.value),
                        className: `w-full h-10 px-2.5 rounded-xl border text-xs sm:text-sm font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${C.dueDate ? `border-rose-400` : `border-slate-200`}`,
                      }),
                    }),
                    C.dueDate &&
                      (0, z.jsx)(`p`, {
                        className: `text-[11px] text-rose-600 font-medium mt-0.5`,
                        children: C.dueDate,
                      }),
                  ],
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsx)(`label`, {
                  className: `block text-xs font-semibold text-slate-700 mb-1`,
                  children: `Reminder Email`,
                }),
                (0, z.jsxs)(`div`, {
                  className: `relative`,
                  children: [
                    (0, z.jsx)(oe, {
                      className: `absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400`,
                    }),
                    (0, z.jsx)(`input`, {
                      type: `email`,
                      value: p,
                      onChange: (e) => m(e.target.value),
                      placeholder: `Where should reminders be sent?`,
                      className: `w-full h-10 pl-9 pr-3 rounded-xl border text-xs sm:text-sm font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${C.reminderEmail ? `border-rose-400` : `border-slate-200`}`,
                    }),
                  ],
                }),
                C.reminderEmail &&
                  (0, z.jsx)(`p`, {
                    className: `text-[11px] text-rose-600 font-medium mt-0.5`,
                    children: C.reminderEmail,
                  }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsx)(`label`, {
                  className: `block text-xs font-semibold text-slate-700 mb-1`,
                  children: `Repeat`,
                }),
                (0, z.jsx)(`div`, {
                  className: `flex flex-wrap gap-1.5`,
                  children: Pi.map((e) =>
                    (0, z.jsx)(
                      `button`,
                      {
                        type: `button`,
                        onClick: () => g(e.value),
                        className: `px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${h === e.value ? `bg-blue-600 text-white shadow-sm` : `bg-slate-100 hover:bg-slate-200 text-slate-600`}`,
                        children: e.label,
                      },
                      e.value,
                    ),
                  ),
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsxs)(`div`, {
                  className: `flex items-center justify-between mb-1`,
                  children: [
                    (0, z.jsx)(`label`, {
                      className: `text-xs font-semibold text-slate-700`,
                      children: `Advance Reminder`,
                    }),
                    (0, z.jsx)(`span`, {
                      className: `text-[10px] text-slate-400 font-medium`,
                      children: `Due-date reminder is always sent`,
                    }),
                  ],
                }),
                (0, z.jsx)(`div`, {
                  className: `grid grid-cols-2 gap-1.5 sm:grid-cols-4`,
                  children: Fi.map((e) =>
                    (0, z.jsx)(
                      `button`,
                      {
                        type: `button`,
                        onClick: () => v(e.days),
                        className: `py-1.5 px-2 rounded-lg text-xs font-medium text-center transition-all cursor-pointer ${_ === e.days ? `bg-blue-600 text-white shadow-sm` : `bg-slate-100 hover:bg-slate-200 text-slate-600`}`,
                        children: e.label,
                      },
                      e.days,
                    ),
                  ),
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => S(!x),
                  className: `inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer`,
                  children: [
                    (0, z.jsx)(`span`, { children: x ? `Hide Notes` : `+ Add Note` }),
                    (0, z.jsx)($e, {
                      className: `h-3 w-3 transition-transform ${x ? `rotate-180` : ``}`,
                    }),
                  ],
                }),
                x &&
                  (0, z.jsx)(`textarea`, {
                    value: y,
                    onChange: (e) => b(e.target.value),
                    placeholder: `Optional payment reference, customer ID, or notes...`,
                    rows: 2,
                    className: `mt-1.5 w-full p-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none`,
                  }),
              ],
            }),
            (0, z.jsx)(`div`, {
              className: `pt-1`,
              children: (0, z.jsx)(`button`, {
                type: `submit`,
                disabled: T,
                className: `w-full h-10.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-md shadow-blue-500/25 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2`,
                children: T
                  ? (0, z.jsxs)(z.Fragment, {
                      children: [
                        (0, z.jsx)(ce, { className: `h-4 w-4 animate-spin` }),
                        (0, z.jsx)(`span`, { children: `Saving...` }),
                      ],
                    })
                  : a
                    ? `Save Changes`
                    : `Add Bill`,
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
function Ri({ activeSection: e, onSelectSection: t, onOpenAddChoice: n, onAddBill: r }) {
  let i = e === `bills`,
    a = e === `spends`;
  return (0, z.jsx)(`nav`, {
    "aria-label": `BillBuddy navigation`,
    className: `fixed bottom-3 sm:bottom-4 inset-x-0 z-40 flex justify-center px-3 sm:px-4 pointer-events-none safe-bottom`,
    children: (0, z.jsxs)(`div`, {
      className: `pointer-events-auto flex items-center justify-between gap-2 w-full max-w-[390px] p-2 rounded-full glass-nav bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/80 dark:border-slate-800/80 shadow-[0_16px_40px_-6px_rgba(15,35,75,0.18)]`,
      children: [
        (0, z.jsxs)(`button`, {
          type: `button`,
          onClick: () => t(`bills`),
          className: `nav-pill-btn flex-1 ${i ? `active` : ``}`,
          "aria-label": `Bills Section`,
          "aria-pressed": i,
          children: [
            (0, z.jsx)(`div`, {
              className: `w-[19px] h-[19px] shrink-0 flex items-center justify-center`,
              children: (0, z.jsx)(Oi, {
                size: 19,
                alt: ``,
                className: `w-full h-full object-contain transition-transform duration-200 ${i ? `scale-110` : `opacity-80`}`,
              }),
            }),
            (0, z.jsx)(`span`, { className: `truncate`, children: `Bills` }),
          ],
        }),
        (0, z.jsx)(`div`, {
          className: `px-1 shrink-0 -my-1`,
          children: (0, z.jsxs)(`button`, {
            type: `button`,
            onClick: () => {
              n ? n() : r && r();
            },
            className: `group relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white font-bold shadow-[0_10px_25px_-4px_rgba(79,70,229,0.5),0_4px_10px_-2px_rgba(37,99,235,0.35)] border border-white/30 transition-all duration-200 active:scale-95 hover:scale-105 hover:shadow-[0_14px_30px_-4px_rgba(79,70,229,0.6)] cursor-pointer`,
            "aria-label": `What would you like to add?`,
            title: `Add Bill or Spend`,
            children: [
              (0, z.jsx)(`span`, {
                className: `absolute inset-x-2 top-0.5 h-3 rounded-full bg-gradient-to-b from-white/35 to-transparent pointer-events-none`,
                "aria-hidden": `true`,
              }),
              (0, z.jsx)(xt, {
                className: `w-6 h-6 stroke-[2.8] transition-transform duration-200 group-hover:rotate-90 group-active:scale-90`,
              }),
            ],
          }),
        }),
        (0, z.jsxs)(`button`, {
          type: `button`,
          onClick: () => t(`spends`),
          className: `nav-pill-btn flex-1 ${a ? `active` : ``}`,
          "aria-label": `Spends Section`,
          "aria-pressed": a,
          children: [
            (0, z.jsx)(`div`, {
              className: `w-[19px] h-[19px] shrink-0 flex items-center justify-center`,
              children: (0, z.jsx)(`img`, {
                src: `/spends-icon.png`,
                alt: ``,
                className: `w-full h-full object-contain transition-transform duration-200 ${a ? `scale-110` : `opacity-80`}`,
                "aria-hidden": `true`,
              }),
            }),
            (0, z.jsx)(`span`, { className: `truncate`, children: `Spends` }),
          ],
        }),
      ],
    }),
  });
}
var zi = `a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`;
function Bi(e) {
  let t = (0, I.useRef)(null),
    n = (0, I.useRef)(null);
  return (
    (0, I.useEffect)(() => {
      if (!e) return;
      n.current = document.activeElement;
      let r = (e) => {
        if (e.key !== `Tab`) return;
        let n = t.current;
        if (!n) return;
        let r = [...n.querySelectorAll(zi)].filter(
          (e) => e.offsetParent !== null || e === document.activeElement,
        );
        if (r.length === 0) {
          (e.preventDefault(), n.focus());
          return;
        }
        let i = r[0],
          a = r[r.length - 1],
          o = document.activeElement;
        if (!n.contains(o)) {
          (e.preventDefault(), i.focus());
          return;
        }
        e.shiftKey && o === i
          ? (e.preventDefault(), a.focus())
          : !e.shiftKey && o === a && (e.preventDefault(), i.focus());
      };
      return (
        document.addEventListener(`keydown`, r, !0),
        () => {
          document.removeEventListener(`keydown`, r, !0);
          let e = n.current;
          e && document.contains(e) && e.focus();
        }
      );
    }, [e]),
    t
  );
}
function Vi({
  open: e,
  title: t,
  message: n,
  confirmLabel: r = `Delete`,
  cancelLabel: i = `Cancel`,
  destructive: a = !0,
  busy: o = !1,
  onConfirm: s,
  onCancel: c,
}) {
  let l = Bi(e);
  return (
    (0, I.useEffect)(() => {
      if (!e) return;
      let t = (e) => e.key === `Escape` && c();
      return (
        window.addEventListener(`keydown`, t),
        () => window.removeEventListener(`keydown`, t)
      );
    }, [e, c]),
    e
      ? (0, z.jsx)(`div`, {
          className: `fixed inset-0 z-50 flex items-center justify-center bg-[#281522]/35 p-4 backdrop-blur-[4px]`,
          onClick: c,
          role: `presentation`,
          children: (0, z.jsxs)(`div`, {
            ref: l,
            tabIndex: -1,
            role: `alertdialog`,
            "aria-modal": `true`,
            "aria-label": t,
            className: `animate-scale-in w-full max-w-sm rounded-[28px] bg-surface p-6 shadow-[0_24px_60px_-12px_rgba(75,29,63,0.28)]`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, z.jsx)(`h2`, { className: `text-lg font-bold text-text-primary`, children: t }),
              (0, z.jsx)(`p`, { className: `mt-2 text-sm text-text-secondary`, children: n }),
              (0, z.jsxs)(`div`, {
                className: `mt-6 flex gap-3`,
                children: [
                  (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `btn btn-secondary flex-1`,
                    onClick: c,
                    children: i,
                  }),
                  (0, z.jsx)(`button`, {
                    type: `button`,
                    disabled: o,
                    className: `btn flex-1 text-white`,
                    style: { backgroundColor: a ? `var(--status-error)` : `var(--primary)` },
                    onClick: s,
                    children: o ? `Working…` : r,
                  }),
                ],
              }),
            ],
          }),
        })
      : null
  );
}
function Hi({ className: e = `` }) {
  return (0, z.jsx)(`div`, { className: `shimmer rounded-lg ${e}` });
}
function Ui() {
  return (0, z.jsxs)(`div`, {
    className: `card flex items-center gap-4 p-4`,
    children: [
      (0, z.jsx)(Hi, { className: `h-12 w-12 shrink-0 rounded-2xl` }),
      (0, z.jsxs)(`div`, {
        className: `flex-1 space-y-2`,
        children: [
          (0, z.jsx)(Hi, { className: `h-4 w-2/5` }),
          (0, z.jsx)(Hi, { className: `h-3 w-1/4` }),
        ],
      }),
      (0, z.jsxs)(`div`, {
        className: `space-y-2 text-right`,
        children: [
          (0, z.jsx)(Hi, { className: `h-5 w-24` }),
          (0, z.jsx)(Hi, { className: `h-3 w-16` }),
        ],
      }),
    ],
  });
}
function Wi({ count: e = 4 }) {
  return (0, z.jsx)(`div`, {
    className: `space-y-3`,
    role: `status`,
    "aria-label": `Loading bills`,
    children: Array.from({ length: e }).map((e, t) => (0, z.jsx)(Ui, {}, t)),
  });
}
var Gi = R({ method: `GET` })
    .middleware([V])
    .handler(c(`98b6a2c352b047ea0e32c9d91808b20c7ec05b0cdf1cfccc10203b580049fcd9`)),
  Ki = R({ method: `POST` })
    .middleware([V])
    .handler(c(`c59ebc5b78a845b27637861c54782f8d8314247e95f44026f04f18e26e6c0609`));
(R({ method: `POST` })
  .middleware([V])
  .handler(c(`5cc4438d0b797807ab3245a584fc94e4444e9ade7078dc1d8e4eb181f8f15d9b`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`91b392a388b80ef516475c9a2e28e1290534a83094c03efb583d4e93dbfa93ce`)));
var qi = R({ method: `GET` })
  .middleware([V])
  .handler(c(`db03d6175f4390703935b97588bf4b9e66843bab02acea77cf3fab0408c1ca97`));
(R({ method: `GET` })
  .middleware([V])
  .handler(c(`41224702fb811cff62da5d48d41e1c48d6c1fdb677d86e93a0dc757901d3a140`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`88d3d2a6a592da688b49702be90e7f280b204a6fcccf83ca51db40b6f8347882`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`8e859feb03e76671a8dde78683f35f248fc115e8fcfe0dd0ef6d9d70e808448e`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`605045233debcf4fbca7c93f06a21eab51d31e90e5fab3208ca6233b08e8f1d1`)));
var Ji = [`account`, `overview`];
function Yi() {
  let e = L(Gi),
    t = L(ri),
    n = L(ni),
    r = L(Ki),
    i = T(),
    { apply: a } = M(),
    o = We({ queryKey: Ji, queryFn: () => e(), staleTime: 3e4 }),
    s = o.data?.settings ?? null;
  (0, I.useEffect)(() => {
    s &&
      a({
        theme: s.theme ?? `system`,
        reducedMotion: !!s.reduced_motion,
        currency: s.currency ?? `INR`,
        timezone: s.timezone ?? `Asia/Kolkata`,
      });
  }, [s, a]);
  let c = Ge({
      mutationFn: (e) => t({ data: e }),
      onSuccess: () => void i.invalidateQueries({ queryKey: Ji }),
      onError: (e) => _.error(Wt(e)),
    }),
    l = Ge({
      mutationFn: (e) => n({ data: e }),
      onSuccess: () => void i.invalidateQueries({ queryKey: Ji }),
      onError: (e) => _.error(Wt(e)),
    }),
    u = Ge({
      mutationFn: (e) => r({ data: e }),
      onSuccess: () => void i.invalidateQueries({ queryKey: Ji }),
      onError: (e) => _.error(Wt(e)),
    }),
    d = (0, I.useCallback)(
      async (e) => {
        await c.mutateAsync(e);
      },
      [c],
    ),
    f = (0, I.useCallback)(() => i.invalidateQueries({ queryKey: Ji }), [i]);
  return {
    ...o,
    overview: o.data ?? null,
    settings: s,
    updateSettings: d,
    updateProfile: l.mutateAsync,
    updateNotificationPreferences: u.mutateAsync,
    savingSettings: c.isPending,
    savingProfile: l.isPending,
    savingNotifications: u.isPending,
    refresh: f,
  };
}
var Xi = [
  {
    id: `avatar:cartoon-fox`,
    name: `Cute Fox`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#FFF7ED` }),
          (0, z.jsx)(`polygon`, { points: `10,18 13,6 21,14`, fill: `#EA580C` }),
          (0, z.jsx)(`polygon`, { points: `30,18 27,6 19,14`, fill: `#EA580C` }),
          (0, z.jsx)(`polygon`, { points: `12,16 14,9 19,14`, fill: `#FFEDD5` }),
          (0, z.jsx)(`polygon`, { points: `28,16 26,9 21,14`, fill: `#FFEDD5` }),
          (0, z.jsx)(`path`, {
            d: `M11 18 C11 13 29 13 29 18 C33 22 32 30 20 33 C8 30 7 22 11 18 Z`,
            fill: `#F97316`,
          }),
          (0, z.jsx)(`path`, {
            d: `M11 20 C14 21 16 26 20 28 C24 26 26 21 29 20 C32 26 26 33 20 33 C14 33 8 26 11 20 Z`,
            fill: `#FFFFFF`,
          }),
          (0, z.jsx)(`circle`, { cx: `14`, cy: `24`, r: `2`, fill: `#FCA5A5`, opacity: `0.8` }),
          (0, z.jsx)(`circle`, { cx: `26`, cy: `24`, r: `2`, fill: `#FCA5A5`, opacity: `0.8` }),
          (0, z.jsx)(`circle`, { cx: `16`, cy: `20`, r: `2`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `15.4`, cy: `19.4`, r: `0.7`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `24`, cy: `20`, r: `2`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `23.4`, cy: `19.4`, r: `0.7`, fill: `#FFFFFF` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `24.5`, rx: `2`, ry: `1.4`, fill: `#0F172A` }),
          (0, z.jsx)(`path`, {
            d: `M19 26 Q20 27.5 21 26`,
            stroke: `#0F172A`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:cartoon-cat`,
    name: `Kitty Cat`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#EEF2FF` }),
          (0, z.jsx)(`polygon`, { points: `9,18 12,7 20,13`, fill: `#818CF8` }),
          (0, z.jsx)(`polygon`, { points: `31,18 28,7 20,13`, fill: `#818CF8` }),
          (0, z.jsx)(`polygon`, { points: `11,16 13,9 18,13`, fill: `#F472B6` }),
          (0, z.jsx)(`polygon`, { points: `29,16 27,9 22,13`, fill: `#F472B6` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `22`, r: `12`, fill: `#A5B4FC` }),
          (0, z.jsx)(`ellipse`, { cx: `15.5`, cy: `21`, rx: `2.5`, ry: `3`, fill: `#1E1B4B` }),
          (0, z.jsx)(`circle`, { cx: `15`, cy: `20`, r: `1`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `16.5`, cy: `22.5`, r: `0.5`, fill: `#FFFFFF` }),
          (0, z.jsx)(`ellipse`, { cx: `24.5`, cy: `21`, rx: `2.5`, ry: `3`, fill: `#1E1B4B` }),
          (0, z.jsx)(`circle`, { cx: `24`, cy: `20`, r: `1`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `25.5`, cy: `22.5`, r: `0.5`, fill: `#FFFFFF` }),
          (0, z.jsx)(`polygon`, { points: `19,24.5 21,24.5 20,25.8`, fill: `#EC4899` }),
          (0, z.jsx)(`path`, {
            d: `M18.5 26.5 Q20 28 20 26 Q20 28 21.5 26.5`,
            stroke: `#4338CA`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
          (0, z.jsx)(`line`, {
            x1: `8`,
            y1: `23`,
            x2: `13`,
            y2: `23.5`,
            stroke: `#6366F1`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
          }),
          (0, z.jsx)(`line`, {
            x1: `8`,
            y1: `26`,
            x2: `13`,
            y2: `25.5`,
            stroke: `#6366F1`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
          }),
          (0, z.jsx)(`line`, {
            x1: `32`,
            y1: `23`,
            x2: `27`,
            y2: `23.5`,
            stroke: `#6366F1`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
          }),
          (0, z.jsx)(`line`, {
            x1: `32`,
            y1: `26`,
            x2: `27`,
            y2: `25.5`,
            stroke: `#6366F1`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
          }),
        ],
      }),
  },
  {
    id: `avatar:cartoon-panda`,
    name: `Panda Bear`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#ECFDF5` }),
          (0, z.jsx)(`circle`, { cx: `11`, cy: `12`, r: `5`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `29`, cy: `12`, r: `5`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `22`, r: `12.5`, fill: `#FFFFFF` }),
          (0, z.jsx)(`ellipse`, {
            cx: `14.5`,
            cy: `20.5`,
            rx: `3.5`,
            ry: `4`,
            transform: `rotate(-15 14.5 20.5)`,
            fill: `#1E293B`,
          }),
          (0, z.jsx)(`ellipse`, {
            cx: `25.5`,
            cy: `20.5`,
            rx: `3.5`,
            ry: `4`,
            transform: `rotate(15 25.5 20.5)`,
            fill: `#1E293B`,
          }),
          (0, z.jsx)(`circle`, { cx: `14.5`, cy: `20.5`, r: `1.5`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `15`, cy: `20`, r: `0.8`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `25.5`, cy: `20.5`, r: `1.5`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `25`, cy: `20`, r: `0.8`, fill: `#1E293B` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `24.5`, rx: `2`, ry: `1.3`, fill: `#1E293B` }),
          (0, z.jsx)(`path`, {
            d: `M18.5 26.5 Q20 28 21.5 26.5`,
            stroke: `#1E293B`,
            strokeWidth: `1.2`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
          (0, z.jsx)(`circle`, { cx: `10.5`, cy: `24.5`, r: `2`, fill: `#FCA5A5`, opacity: `0.6` }),
          (0, z.jsx)(`circle`, { cx: `29.5`, cy: `24.5`, r: `2`, fill: `#FCA5A5`, opacity: `0.6` }),
        ],
      }),
  },
  {
    id: `avatar:cartoon-dog`,
    name: `Happy Pup`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#FEF3C7` }),
          (0, z.jsx)(`ellipse`, {
            cx: `9`,
            cy: `20`,
            rx: `4`,
            ry: `8`,
            transform: `rotate(-10 9 20)`,
            fill: `#B45309`,
          }),
          (0, z.jsx)(`ellipse`, {
            cx: `31`,
            cy: `20`,
            rx: `4`,
            ry: `8`,
            transform: `rotate(10 31 20)`,
            fill: `#B45309`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `12`, fill: `#F59E0B` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `24`, rx: `6.5`, ry: `4.5`, fill: `#FFFBEB` }),
          (0, z.jsx)(`circle`, { cx: `15`, cy: `18`, r: `2`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `14.3`, cy: `17.3`, r: `0.7`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `25`, cy: `18`, r: `2`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `24.3`, cy: `17.3`, r: `0.7`, fill: `#FFFFFF` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `22`, rx: `2.4`, ry: `1.6`, fill: `#1E293B` }),
          (0, z.jsx)(`path`, {
            d: `M19.5 25 Q20 28 21.5 27.5 Q22.5 25.5 21 24.5 Z`,
            fill: `#FB7185`,
          }),
          (0, z.jsx)(`path`, {
            d: `M17.5 23.5 Q20 25.5 22.5 23.5`,
            stroke: `#1E293B`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:cartoon-astronaut`,
    name: `Astro Buddy`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#0F172A` }),
          (0, z.jsx)(`circle`, { cx: `7`, cy: `10`, r: `0.8`, fill: `#FFFFFF`, opacity: `0.8` }),
          (0, z.jsx)(`circle`, { cx: `33`, cy: `12`, r: `1`, fill: `#FDE047`, opacity: `0.9` }),
          (0, z.jsx)(`circle`, { cx: `31`, cy: `30`, r: `0.7`, fill: `#FFFFFF`, opacity: `0.7` }),
          (0, z.jsx)(`circle`, { cx: `9`, cy: `28`, r: `0.6`, fill: `#FFFFFF`, opacity: `0.8` }),
          (0, z.jsx)(`line`, {
            x1: `20`,
            y1: `5`,
            x2: `20`,
            y2: `8`,
            stroke: `#E2E8F0`,
            strokeWidth: `2`,
            strokeLinecap: `round`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `5`, r: `2`, fill: `#EF4444` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `21`, r: `13`, fill: `#F8FAFC` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `21`, rx: `9.5`, ry: `7.5`, fill: `#1E1B4B` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `21`, rx: `8.5`, ry: `6.5`, fill: `#3B82F6` }),
          (0, z.jsx)(`path`, {
            d: `M14 17 Q20 15 25 18`,
            stroke: `#93C5FD`,
            strokeWidth: `1.8`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
          (0, z.jsx)(`circle`, { cx: `15`, cy: `22`, r: `1`, fill: `#FFFFFF`, opacity: `0.8` }),
          (0, z.jsx)(`circle`, { cx: `24`, cy: `22`, r: `1`, fill: `#FFFFFF`, opacity: `0.8` }),
        ],
      }),
  },
  {
    id: `avatar:cartoon-robot`,
    name: `Beep Bot`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#E0F2FE` }),
          (0, z.jsx)(`line`, {
            x1: `20`,
            y1: `7`,
            x2: `20`,
            y2: `11`,
            stroke: `#0284C7`,
            strokeWidth: `2`,
            strokeLinecap: `round`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `6`, r: `2.5`, fill: `#FACC15` }),
          (0, z.jsx)(`rect`, {
            x: `5.5`,
            y: `18`,
            width: `3`,
            height: `6`,
            rx: `1.5`,
            fill: `#0284C7`,
          }),
          (0, z.jsx)(`rect`, {
            x: `31.5`,
            y: `18`,
            width: `3`,
            height: `6`,
            rx: `1.5`,
            fill: `#0284C7`,
          }),
          (0, z.jsx)(`rect`, {
            x: `8`,
            y: `11`,
            width: `24`,
            height: `20`,
            rx: `6`,
            fill: `#38BDF8`,
          }),
          (0, z.jsx)(`rect`, {
            x: `11`,
            y: `14`,
            width: `18`,
            height: `12`,
            rx: `3`,
            fill: `#0F172A`,
          }),
          (0, z.jsx)(`circle`, { cx: `15`, cy: `19`, r: `2.2`, fill: `#22D3EE` }),
          (0, z.jsx)(`circle`, { cx: `14.3`, cy: `18.3`, r: `0.7`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `25`, cy: `19`, r: `2.2`, fill: `#22D3EE` }),
          (0, z.jsx)(`circle`, { cx: `24.3`, cy: `18.3`, r: `0.7`, fill: `#FFFFFF` }),
          (0, z.jsx)(`rect`, {
            x: `17`,
            y: `22.5`,
            width: `6`,
            height: `1.5`,
            rx: `0.75`,
            fill: `#4ADE80`,
          }),
        ],
      }),
  },
  {
    id: `avatar:nature-leaf`,
    name: `Sprout Leaf`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#F0FDF4` }),
          (0, z.jsx)(`path`, {
            d: `M20 12 C18 6 12 7 13 11 C14 13 18 12 20 12 Z`,
            fill: `#22C55E`,
          }),
          (0, z.jsx)(`path`, {
            d: `M20 12 C22 5 28 6 27 10 C26 13 22 12 20 12 Z`,
            fill: `#4ADE80`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `23`, r: `11`, fill: `#86EFAC` }),
          (0, z.jsx)(`path`, {
            d: `M14 21 Q16 19 18 21`,
            stroke: `#14532D`,
            strokeWidth: `1.8`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
          (0, z.jsx)(`path`, {
            d: `M22 21 Q24 19 26 21`,
            stroke: `#14532D`,
            strokeWidth: `1.8`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
          (0, z.jsx)(`circle`, { cx: `14`, cy: `24.5`, r: `2.2`, fill: `#F87171`, opacity: `0.6` }),
          (0, z.jsx)(`circle`, { cx: `26`, cy: `24.5`, r: `2.2`, fill: `#F87171`, opacity: `0.6` }),
          (0, z.jsx)(`path`, {
            d: `M19 25.5 Q20 27.5 21 25.5`,
            stroke: `#14532D`,
            strokeWidth: `1.4`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:mountain-explorer`,
    name: `Explorer`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#FEF9C3` }),
          (0, z.jsx)(`circle`, { cx: `11`, cy: `14`, r: `3.5`, fill: `#92400E` }),
          (0, z.jsx)(`circle`, { cx: `29`, cy: `14`, r: `3.5`, fill: `#92400E` }),
          (0, z.jsx)(`path`, { d: `M10 16 Q20 11 30 16 Z`, fill: `#15803D` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `16`, rx: `12`, ry: `2.5`, fill: `#166534` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `23`, r: `10`, fill: `#B45309` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `26`, rx: `5`, ry: `3.5`, fill: `#FDE68A` }),
          (0, z.jsx)(`circle`, { cx: `16`, cy: `22`, r: `1.6`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `15.5`, cy: `21.5`, r: `0.6`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `24`, cy: `22`, r: `1.6`, fill: `#1E293B` }),
          (0, z.jsx)(`circle`, { cx: `23.5`, cy: `21.5`, r: `0.6`, fill: `#FFFFFF` }),
          (0, z.jsx)(`polygon`, { points: `18.5,24.5 21.5,24.5 20,26`, fill: `#1E293B` }),
          (0, z.jsx)(`path`, {
            d: `M19 27.5 Q20 28.5 21 27.5`,
            stroke: `#1E293B`,
            strokeWidth: `1`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:ocean-wave`,
    name: `Aqua Wave`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#E0F2FE` }),
          (0, z.jsx)(`path`, { d: `M20 5 C17 10 23 10 20 5 Z`, fill: `#0284C7` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `21`, r: `12`, fill: `#06B6D4` }),
          (0, z.jsx)(`path`, {
            d: `M8 21 C12 25 16 18 20 22 C24 18 28 25 32 21 C32 29 26 33 20 33 C14 33 8 29 8 21 Z`,
            fill: `#22D3EE`,
            opacity: `0.8`,
          }),
          (0, z.jsx)(`circle`, { cx: `15`, cy: `19`, r: `2.2`, fill: `#083344` }),
          (0, z.jsx)(`circle`, { cx: `14.3`, cy: `18.3`, r: `0.8`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `25`, cy: `19`, r: `2.2`, fill: `#083344` }),
          (0, z.jsx)(`circle`, { cx: `24.3`, cy: `18.3`, r: `0.8`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `13`, cy: `23`, r: `2`, fill: `#67E8F9` }),
          (0, z.jsx)(`circle`, { cx: `27`, cy: `23`, r: `2`, fill: `#67E8F9` }),
          (0, z.jsx)(`path`, {
            d: `M18 23 Q20 26 22 23`,
            stroke: `#083344`,
            strokeWidth: `1.3`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:sunflower`,
    name: `Sunny Bloom`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#FFFBEB` }),
          (0, z.jsx)(`g`, {
            transform: `translate(20, 20)`,
            children: [0, 45, 90, 135, 180, 225, 270, 315].map((e) =>
              (0, z.jsx)(
                `ellipse`,
                {
                  cx: `0`,
                  cy: `-13`,
                  rx: `3.5`,
                  ry: `5`,
                  fill: `#F59E0B`,
                  transform: `rotate(${e})`,
                },
                e,
              ),
            ),
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `10.5`, fill: `#78350F` }),
          (0, z.jsx)(`circle`, { cx: `16`, cy: `19`, r: `1.8`, fill: `#FEF3C7` }),
          (0, z.jsx)(`circle`, { cx: `16.5`, cy: `18.5`, r: `0.8`, fill: `#78350F` }),
          (0, z.jsx)(`circle`, { cx: `24`, cy: `19`, r: `1.8`, fill: `#FEF3C7` }),
          (0, z.jsx)(`circle`, { cx: `23.5`, cy: `18.5`, r: `0.8`, fill: `#78350F` }),
          (0, z.jsx)(`circle`, { cx: `14`, cy: `22`, r: `1.8`, fill: `#F87171`, opacity: `0.8` }),
          (0, z.jsx)(`circle`, { cx: `26`, cy: `22`, r: `1.8`, fill: `#F87171`, opacity: `0.8` }),
          (0, z.jsx)(`path`, {
            d: `M18.5 22.5 Q20 24.5 21.5 22.5`,
            stroke: `#FEF3C7`,
            strokeWidth: `1.2`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:cartoon-planet`,
    name: `Cosmo Planet`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#1E1B4B` }),
          (0, z.jsx)(`circle`, { cx: `8`, cy: `9`, r: `0.9`, fill: `#FDE047` }),
          (0, z.jsx)(`circle`, { cx: `32`, cy: `11`, r: `0.8`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `10`, cy: `31`, r: `0.7`, fill: `#FFFFFF` }),
          (0, z.jsx)(`ellipse`, {
            cx: `20`,
            cy: `20`,
            rx: `16`,
            ry: `5.5`,
            stroke: `#C084FC`,
            strokeWidth: `2.5`,
            opacity: `0.6`,
            transform: `rotate(-20 20 20)`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `11`, fill: `#818CF8` }),
          (0, z.jsx)(`path`, {
            d: `M7 25 C12 29 28 23 33 15`,
            stroke: `#E9D5FF`,
            strokeWidth: `2`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
          (0, z.jsx)(`circle`, { cx: `16`, cy: `19.5`, r: `1.8`, fill: `#1E1B4B` }),
          (0, z.jsx)(`circle`, { cx: `15.5`, cy: `19`, r: `0.6`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `24`, cy: `19.5`, r: `1.8`, fill: `#1E1B4B` }),
          (0, z.jsx)(`circle`, { cx: `23.5`, cy: `19`, r: `0.6`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `13`, cy: `22`, r: `1.5`, fill: `#F472B6` }),
          (0, z.jsx)(`circle`, { cx: `27`, cy: `22`, r: `1.5`, fill: `#F472B6` }),
          (0, z.jsx)(`path`, {
            d: `M18.5 22.5 Q20 24 21.5 22.5`,
            stroke: `#1E1B4B`,
            strokeWidth: `1.2`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:fantasy-creature`,
    name: `Baby Dragon`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `20`, fill: `#F5F3FF` }),
          (0, z.jsx)(`polygon`, { points: `12,14 14,7 17,13`, fill: `#F59E0B` }),
          (0, z.jsx)(`polygon`, { points: `28,14 26,7 23,13`, fill: `#F59E0B` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `22`, r: `12`, fill: `#A855F7` }),
          (0, z.jsx)(`ellipse`, { cx: `20`, cy: `26`, rx: `6`, ry: `4`, fill: `#C084FC` }),
          (0, z.jsx)(`circle`, { cx: `18.5`, cy: `25`, r: `0.7`, fill: `#581C87` }),
          (0, z.jsx)(`circle`, { cx: `21.5`, cy: `25`, r: `0.7`, fill: `#581C87` }),
          (0, z.jsx)(`circle`, { cx: `15`, cy: `19`, r: `2.2`, fill: `#3B0764` }),
          (0, z.jsx)(`circle`, { cx: `14.3`, cy: `18.3`, r: `0.8`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `25`, cy: `19`, r: `2.2`, fill: `#3B0764` }),
          (0, z.jsx)(`circle`, { cx: `24.3`, cy: `18.3`, r: `0.8`, fill: `#FFFFFF` }),
          (0, z.jsx)(`circle`, { cx: `11.5`, cy: `23.5`, r: `2`, fill: `#F472B6`, opacity: `0.7` }),
          (0, z.jsx)(`circle`, { cx: `28.5`, cy: `23.5`, r: `2`, fill: `#F472B6`, opacity: `0.7` }),
          (0, z.jsx)(`path`, {
            d: `M18 28 Q20 30 22 28`,
            stroke: `#581C87`,
            strokeWidth: `1.2`,
            strokeLinecap: `round`,
            fill: `none`,
          }),
        ],
      }),
  },
  {
    id: `avatar:cosmic-indigo`,
    name: `Cosmic Indigo`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsxs)(`defs`, {
            children: [
              (0, z.jsxs)(`linearGradient`, {
                id: `cosmicBg`,
                x1: `0`,
                y1: `0`,
                x2: `40`,
                y2: `40`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#1E1B4B` }),
                  (0, z.jsx)(`stop`, { offset: `50%`, stopColor: `#312E81` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#4338CA` }),
                ],
              }),
              (0, z.jsxs)(`linearGradient`, {
                id: `cosmicRing`,
                x1: `0`,
                y1: `20`,
                x2: `40`,
                y2: `20`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#818CF8`, stopOpacity: `0.8` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#C084FC`, stopOpacity: `0.8` }),
                ],
              }),
              (0, z.jsxs)(`radialGradient`, {
                id: `cosmicGlow`,
                cx: `20`,
                cy: `20`,
                r: `16`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#6366F1`, stopOpacity: `0.9` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#312E81`, stopOpacity: `0` }),
                ],
              }),
            ],
          }),
          (0, z.jsx)(`rect`, { width: `40`, height: `40`, rx: `20`, fill: `url(#cosmicBg)` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `15`, fill: `url(#cosmicGlow)` }),
          (0, z.jsx)(`ellipse`, {
            cx: `20`,
            cy: `20`,
            rx: `17`,
            ry: `6`,
            stroke: `url(#cosmicRing)`,
            strokeWidth: `2`,
            transform: `rotate(-25 20 20)`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `9`, fill: `#4F46E5` }),
          (0, z.jsx)(`circle`, { cx: `17`, cy: `17`, r: `4`, fill: `#818CF8`, opacity: `0.6` }),
          (0, z.jsx)(`circle`, { cx: `10`, cy: `11`, r: `1`, fill: `#FFFFFF`, opacity: `0.9` }),
          (0, z.jsx)(`circle`, { cx: `31`, cy: `29`, r: `1.2`, fill: `#E0E7FF`, opacity: `0.8` }),
          (0, z.jsx)(`circle`, { cx: `29`, cy: `9`, r: `0.8`, fill: `#FFFFFF`, opacity: `0.7` }),
        ],
      }),
  },
  {
    id: `avatar:violet-prism`,
    name: `Violet Prism`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsxs)(`defs`, {
            children: [
              (0, z.jsxs)(`linearGradient`, {
                id: `prismBg`,
                x1: `0`,
                y1: `0`,
                x2: `40`,
                y2: `40`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#581C87` }),
                  (0, z.jsx)(`stop`, { offset: `60%`, stopColor: `#7E22CE` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#9333EA` }),
                ],
              }),
              (0, z.jsxs)(`linearGradient`, {
                id: `facet1`,
                x1: `20`,
                y1: `7`,
                x2: `10`,
                y2: `24`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#DDD6FE` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#A855F7` }),
                ],
              }),
              (0, z.jsxs)(`linearGradient`, {
                id: `facet2`,
                x1: `20`,
                y1: `7`,
                x2: `30`,
                y2: `24`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#C084FC` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#7E22CE` }),
                ],
              }),
            ],
          }),
          (0, z.jsx)(`rect`, { width: `40`, height: `40`, rx: `20`, fill: `url(#prismBg)` }),
          (0, z.jsx)(`polygon`, {
            points: `20,7 29,15 20,33 11,15`,
            fill: `#6B21A8`,
            opacity: `0.7`,
          }),
          (0, z.jsx)(`polygon`, { points: `20,7 11,15 20,24`, fill: `url(#facet1)` }),
          (0, z.jsx)(`polygon`, { points: `20,7 29,15 20,24`, fill: `url(#facet2)` }),
          (0, z.jsx)(`polygon`, { points: `11,15 20,33 20,24`, fill: `#9333EA` }),
          (0, z.jsx)(`polygon`, { points: `29,15 20,33 20,24`, fill: `#7E22CE` }),
          (0, z.jsx)(`polygon`, {
            points: `20,11 21.5,13.5 24,14 21.5,14.5 20,17 18.5,14.5 16,14 18.5,13.5`,
            fill: `#FFFFFF`,
            opacity: `0.9`,
          }),
        ],
      }),
  },
  {
    id: `avatar:azure-wave`,
    name: `Azure Wave`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsxs)(`defs`, {
            children: [
              (0, z.jsxs)(`linearGradient`, {
                id: `azureBg`,
                x1: `0`,
                y1: `0`,
                x2: `40`,
                y2: `40`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#0369A1` }),
                  (0, z.jsx)(`stop`, { offset: `50%`, stopColor: `#0284C7` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#38BDF8` }),
                ],
              }),
              (0, z.jsxs)(`linearGradient`, {
                id: `waveLight`,
                x1: `0`,
                y1: `20`,
                x2: `40`,
                y2: `30`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#E0F2FE` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#7DD3FC` }),
                ],
              }),
            ],
          }),
          (0, z.jsx)(`rect`, { width: `40`, height: `40`, rx: `20`, fill: `url(#azureBg)` }),
          (0, z.jsx)(`path`, {
            d: `M0 24 C10 18, 16 30, 26 22 C32 16, 36 21, 40 19 L40 40 L0 40 Z`,
            fill: `#0C4A6E`,
            opacity: `0.6`,
          }),
          (0, z.jsx)(`path`, {
            d: `M0 27 C8 23, 14 31, 24 25 C32 20, 36 26, 40 23 L40 40 L0 40 Z`,
            fill: `#0284C7`,
          }),
          (0, z.jsx)(`path`, {
            d: `M0 32 C12 28, 20 34, 40 29 L40 40 L0 40 Z`,
            fill: `url(#waveLight)`,
            opacity: `0.85`,
          }),
          (0, z.jsx)(`circle`, { cx: `28`, cy: `12`, r: `5`, fill: `#BAE6FD`, opacity: `0.8` }),
        ],
      }),
  },
  {
    id: `avatar:aurora-pastel`,
    name: `Aurora Pastel`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsxs)(`defs`, {
            children: [
              (0, z.jsxs)(`linearGradient`, {
                id: `auroraBg`,
                x1: `0`,
                y1: `0`,
                x2: `40`,
                y2: `40`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#C4B5FD` }),
                  (0, z.jsx)(`stop`, { offset: `50%`, stopColor: `#A5B4FC` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#93C5FD` }),
                ],
              }),
              (0, z.jsxs)(`radialGradient`, {
                id: `auroraGlow1`,
                cx: `12`,
                cy: `14`,
                r: `14`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#FBCFE8`, stopOpacity: `0.9` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#FBCFE8`, stopOpacity: `0` }),
                ],
              }),
              (0, z.jsxs)(`radialGradient`, {
                id: `auroraGlow2`,
                cx: `28`,
                cy: `26`,
                r: `15`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#A7F3D0`, stopOpacity: `0.8` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#A7F3D0`, stopOpacity: `0` }),
                ],
              }),
            ],
          }),
          (0, z.jsx)(`rect`, { width: `40`, height: `40`, rx: `20`, fill: `url(#auroraBg)` }),
          (0, z.jsx)(`circle`, { cx: `12`, cy: `14`, r: `14`, fill: `url(#auroraGlow1)` }),
          (0, z.jsx)(`circle`, { cx: `28`, cy: `26`, r: `15`, fill: `url(#auroraGlow2)` }),
          (0, z.jsx)(`circle`, {
            cx: `20`,
            cy: `20`,
            r: `11`,
            stroke: `#FFFFFF`,
            strokeWidth: `1.5`,
            opacity: `0.6`,
            strokeDasharray: `2 3`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `20`, r: `6`, fill: `#FFFFFF`, opacity: `0.85` }),
        ],
      }),
  },
  {
    id: `avatar:cyber-shield`,
    name: `Cyber Shield`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsxs)(`defs`, {
            children: [
              (0, z.jsxs)(`linearGradient`, {
                id: `shieldBg`,
                x1: `0`,
                y1: `0`,
                x2: `40`,
                y2: `40`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#0F172A` }),
                  (0, z.jsx)(`stop`, { offset: `50%`, stopColor: `#1E1B4B` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#0F172A` }),
                ],
              }),
              (0, z.jsxs)(`linearGradient`, {
                id: `shieldGrad`,
                x1: `20`,
                y1: `7`,
                x2: `20`,
                y2: `33`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#38BDF8` }),
                  (0, z.jsx)(`stop`, { offset: `50%`, stopColor: `#818CF8` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#C084FC` }),
                ],
              }),
            ],
          }),
          (0, z.jsx)(`rect`, { width: `40`, height: `40`, rx: `20`, fill: `url(#shieldBg)` }),
          (0, z.jsx)(`path`, {
            d: `M20 8 C25 8, 30 11, 30 16 C30 25, 24 30, 20 33 C16 30, 10 25, 10 16 C10 11, 15 8, 20 8Z`,
            fill: `url(#shieldGrad)`,
            opacity: `0.25`,
          }),
          (0, z.jsx)(`path`, {
            d: `M20 8 C25 8, 30 11, 30 16 C30 25, 24 30, 20 33 C16 30, 10 25, 10 16 C10 11, 15 8, 20 8Z`,
            stroke: `url(#shieldGrad)`,
            strokeWidth: `2`,
            strokeLinecap: `round`,
          }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `19`, r: `4`, fill: `#38BDF8` }),
          (0, z.jsx)(`circle`, { cx: `20`, cy: `19`, r: `2`, fill: `#FFFFFF` }),
          (0, z.jsx)(`line`, {
            x1: `20`,
            y1: `12`,
            x2: `20`,
            y2: `15`,
            stroke: `#38BDF8`,
            strokeWidth: `1.5`,
            strokeLinecap: `round`,
          }),
          (0, z.jsx)(`line`, {
            x1: `20`,
            y1: `23`,
            x2: `20`,
            y2: `28`,
            stroke: `#818CF8`,
            strokeWidth: `1.5`,
            strokeLinecap: `round`,
          }),
        ],
      }),
  },
  {
    id: `avatar:zen-blossom`,
    name: `Zen Blossom`,
    svg: (e = 40) =>
      (0, z.jsxs)(`svg`, {
        width: e,
        height: e,
        viewBox: `0 0 40 40`,
        fill: `none`,
        xmlns: `http://www.w3.org/2000/svg`,
        className: `shrink-0 rounded-full`,
        children: [
          (0, z.jsxs)(`defs`, {
            children: [
              (0, z.jsxs)(`linearGradient`, {
                id: `zenBg`,
                x1: `0`,
                y1: `0`,
                x2: `40`,
                y2: `40`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#EEF2FF` }),
                  (0, z.jsx)(`stop`, { offset: `50%`, stopColor: `#E0E7FF` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#F5F3FF` }),
                ],
              }),
              (0, z.jsxs)(`linearGradient`, {
                id: `petalGrad`,
                x1: `0`,
                y1: `0`,
                x2: `40`,
                y2: `40`,
                gradientUnits: `userSpaceOnUse`,
                children: [
                  (0, z.jsx)(`stop`, { offset: `0%`, stopColor: `#818CF8` }),
                  (0, z.jsx)(`stop`, { offset: `100%`, stopColor: `#C084FC` }),
                ],
              }),
            ],
          }),
          (0, z.jsx)(`rect`, { width: `40`, height: `40`, rx: `20`, fill: `url(#zenBg)` }),
          (0, z.jsxs)(`g`, {
            transform: `translate(20, 20)`,
            children: [
              (0, z.jsx)(`ellipse`, {
                cx: `0`,
                cy: `-7`,
                rx: `3.5`,
                ry: `6`,
                fill: `url(#petalGrad)`,
                opacity: `0.85`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `0`,
                cy: `7`,
                rx: `3.5`,
                ry: `6`,
                fill: `url(#petalGrad)`,
                opacity: `0.85`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `-7`,
                cy: `0`,
                rx: `6`,
                ry: `3.5`,
                fill: `url(#petalGrad)`,
                opacity: `0.85`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `7`,
                cy: `0`,
                rx: `6`,
                ry: `3.5`,
                fill: `url(#petalGrad)`,
                opacity: `0.85`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `-5`,
                cy: `-5`,
                rx: `3.5`,
                ry: `5.5`,
                transform: `rotate(-45 -5 -5)`,
                fill: `url(#petalGrad)`,
                opacity: `0.65`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `5`,
                cy: `-5`,
                rx: `3.5`,
                ry: `5.5`,
                transform: `rotate(45 5 -5)`,
                fill: `url(#petalGrad)`,
                opacity: `0.65`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `-5`,
                cy: `5`,
                rx: `3.5`,
                ry: `5.5`,
                transform: `rotate(45 -5 5)`,
                fill: `url(#petalGrad)`,
                opacity: `0.65`,
              }),
              (0, z.jsx)(`ellipse`, {
                cx: `5`,
                cy: `5`,
                rx: `3.5`,
                ry: `5.5`,
                transform: `rotate(-45 5 5)`,
                fill: `url(#petalGrad)`,
                opacity: `0.65`,
              }),
              (0, z.jsx)(`circle`, { cx: `0`, cy: `0`, r: `3.5`, fill: `#FFFFFF` }),
              (0, z.jsx)(`circle`, { cx: `0`, cy: `0`, r: `2`, fill: `#4F46E5` }),
            ],
          }),
        ],
      }),
  },
];
function Zi(e) {
  return e ? (Xi.find((t) => t.id === e) ?? null) : null;
}
function Qi({ selectedId: e, onSelect: t, disabled: n = !1 }) {
  return (0, z.jsx)(`div`, {
    className: `grid grid-cols-4 gap-2 py-1 max-h-60 overflow-y-auto px-0.5`,
    role: `radiogroup`,
    "aria-label": `Choose profile avatar`,
    children: Xi.map((r) => {
      let i = e === r.id;
      return (0, z.jsxs)(
        `button`,
        {
          type: `button`,
          onClick: () => t(r.id),
          disabled: n,
          className: `group relative flex flex-col items-center justify-center p-1.5 rounded-2xl border transition-all cursor-pointer ${i ? `border-blue-600 bg-blue-50/80 shadow-md ring-2 ring-blue-500/30 scale-102` : `border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/80 hover:scale-102`}`,
          title: r.name,
          "aria-label": `Select ${r.name} avatar`,
          "aria-pressed": i,
          role: `radio`,
          "aria-checked": i,
          children: [
            (0, z.jsxs)(`div`, {
              className: `relative`,
              children: [
                r.svg(38),
                i &&
                  (0, z.jsx)(`div`, {
                    className: `absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm ring-1 ring-white`,
                    children: (0, z.jsx)(Qe, { className: `h-2.5 w-2.5 stroke-[3]` }),
                  }),
              ],
            }),
            (0, z.jsx)(`span`, {
              className: `mt-1 text-[9.5px] font-bold text-slate-700 truncate max-w-full leading-tight text-center`,
              children: r.name.split(` `)[0],
            }),
          ],
        },
        r.id,
      );
    }),
  });
}
var $i = [`account`, `avatar`];
function ea({ fallback: e, avatarId: t, size: n = 64, alt: r = `Your profile avatar` }) {
  let i = L(qi),
    { data: a } = We({ queryKey: $i, queryFn: () => i(), staleTime: 10 * 6e4 }),
    o = t ?? a?.url;
  if (o && o.startsWith(`avatar:`)) {
    let e = Zi(o);
    if (e)
      return (0, z.jsx)(`span`, {
        style: { width: n, height: n },
        className: `inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden shadow-sm ring-1 ring-slate-200/60 dark:ring-slate-700/60 transition-transform`,
        children: e.svg(n),
      });
  }
  return a?.url && !a.url.startsWith(`avatar:`)
    ? (0, z.jsx)(`img`, {
        src: a.url,
        alt: r,
        style: { height: n, width: n, borderRadius: `9999px` },
        className: `shrink-0 object-cover rounded-full shadow-sm ring-1 ring-slate-200/60`,
      })
    : (0, z.jsx)(`span`, {
        style: { height: n, width: n, borderRadius: `9999px` },
        className: `flex shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 font-bold text-white shadow-sm ring-1 ring-white/30 text-xs sm:text-sm select-none`,
        children: e,
      });
}
function ta() {
  let [t, n] = (0, I.useState)(!1),
    r = (0, I.useRef)(null),
    { user: i, signOut: a } = hn(),
    { overview: o, updateProfile: s, refresh: c } = Yi(),
    l = e(),
    u = o?.profile,
    d = u?.full_name?.trim() || ``,
    f = u?.avatar_url || ``,
    p = h(d || i?.email),
    [m, g] = (0, I.useState)(!1),
    [v, y] = (0, I.useState)(d),
    [b, x] = (0, I.useState)(!1),
    [S, C] = (0, I.useState)(!1);
  ((0, I.useEffect)(() => {
    t && (y(d), g(!1));
  }, [t, d]),
    (0, I.useEffect)(() => {
      function e(e) {
        r.current && !r.current.contains(e.target) && n(!1);
      }
      function i(e) {
        e.key === `Escape` && n(!1);
      }
      return (
        t && (document.addEventListener(`mousedown`, e), document.addEventListener(`keydown`, i)),
        () => {
          (document.removeEventListener(`mousedown`, e),
            document.removeEventListener(`keydown`, i));
        }
      );
    }, [t]));
  let w = async (e) => {
      e?.preventDefault();
      let t = v.trim();
      x(!0);
      try {
        (await s({ full_name: t || null }),
          _.success(t ? `Name updated` : `Name cleared`),
          g(!1),
          c(),
          gi());
      } catch {
        _.error(`Failed to update name`);
      } finally {
        x(!1);
      }
    },
    T = async (e) => {
      C(!0);
      try {
        (await s({ avatar_url: e || null }),
          _.success(e ? `Avatar updated` : `Avatar reset to default`),
          c(),
          gi());
      } catch {
        _.error(`Failed to update avatar`);
      } finally {
        C(!1);
      }
    },
    E = async () => {
      (n(!1), await a(), l({ to: `/login` }));
    };
  return (0, z.jsxs)(`div`, {
    className: `relative`,
    ref: r,
    children: [
      (0, z.jsx)(`button`, {
        type: `button`,
        onClick: () => n((e) => !e),
        className: `flex items-center gap-2 rounded-full p-0.5 ring-offset-background transition-all hover:ring-2 hover:ring-primary/40 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer`,
        "aria-expanded": t,
        "aria-haspopup": `true`,
        "aria-label": `User account menu`,
        children: (0, z.jsx)(ea, { fallback: p, avatarId: f, size: 36 }),
      }),
      t &&
        (0, z.jsxs)(`div`, {
          role: `menu`,
          className: `animate-scale-in absolute right-0 top-full mt-2 w-80 origin-top-right rounded-2xl border border-border-light bg-surface p-2 shadow-xl ring-1 ring-black/5 z-50 max-h-[85vh] overflow-y-auto`,
          children: [
            (0, z.jsx)(`div`, {
              className: `px-3 py-2.5 border-b border-border-light mb-1`,
              children: (0, z.jsxs)(`div`, {
                className: `flex items-center gap-2.5`,
                children: [
                  (0, z.jsx)(ea, { fallback: p, avatarId: f, size: 40 }),
                  (0, z.jsxs)(`div`, {
                    className: `min-w-0 flex-1`,
                    children: [
                      (0, z.jsx)(`p`, {
                        className: `truncate text-sm font-bold text-text-primary leading-tight`,
                        children: d || `No name set`,
                      }),
                      (0, z.jsx)(`p`, {
                        className: `truncate text-xs text-text-secondary mt-0.5`,
                        children: i?.email,
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, z.jsxs)(`div`, {
              className: `my-1 px-3 py-1.5`,
              children: [
                (0, z.jsxs)(`div`, {
                  className: `flex items-center justify-between mb-1`,
                  children: [
                    (0, z.jsx)(`label`, {
                      htmlFor: `user-menu-name-input`,
                      className: `text-[11px] font-bold text-text-tertiary uppercase tracking-wider`,
                      children: `Display Name`,
                    }),
                    !m &&
                      (0, z.jsxs)(`button`, {
                        type: `button`,
                        onClick: () => g(!0),
                        className: `flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer`,
                        children: [
                          (0, z.jsx)(yt, { className: `h-3 w-3` }),
                          (0, z.jsx)(`span`, { children: d ? `Edit` : `Set Name` }),
                        ],
                      }),
                  ],
                }),
                m
                  ? (0, z.jsxs)(`form`, {
                      onSubmit: w,
                      className: `space-y-2`,
                      children: [
                        (0, z.jsxs)(`div`, {
                          className: `relative`,
                          children: [
                            (0, z.jsx)(Ft, {
                              className: `pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400`,
                            }),
                            (0, z.jsx)(`input`, {
                              id: `user-menu-name-input`,
                              type: `text`,
                              value: v,
                              onChange: (e) => y(e.target.value),
                              placeholder: `Enter your name (e.g. Arun)`,
                              maxLength: 60,
                              className: `w-full rounded-xl border border-border-light bg-muted/60 pl-8 pr-3 py-1.5 text-xs text-text-primary outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary/20 transition-all`,
                              autoFocus: !0,
                            }),
                          ],
                        }),
                        (0, z.jsxs)(`div`, {
                          className: `flex items-center justify-end gap-1.5`,
                          children: [
                            (0, z.jsx)(`button`, {
                              type: `button`,
                              onClick: () => {
                                (y(d), g(!1));
                              },
                              disabled: b,
                              className: `rounded-lg px-2.5 py-1 text-xs text-slate-500 hover:text-slate-700 transition-colors cursor-pointer`,
                              children: `Cancel`,
                            }),
                            (0, z.jsxs)(`button`, {
                              type: `submit`,
                              disabled: b,
                              className: `inline-flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-xs font-semibold shadow-sm transition-transform active:scale-95 disabled:opacity-50 cursor-pointer`,
                              children: [
                                b
                                  ? (0, z.jsx)(ce, { className: `h-3 w-3 animate-spin` })
                                  : (0, z.jsx)(Qe, { className: `h-3 w-3 stroke-[2.5]` }),
                                (0, z.jsx)(`span`, { children: `Save` }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    })
                  : (0, z.jsx)(`p`, {
                      className: `text-xs text-text-secondary bg-muted/50 rounded-xl px-3 py-1.5 border border-border-light/60`,
                      children:
                        d ||
                        (0, z.jsx)(`span`, {
                          className: `text-slate-400 italic`,
                          children: `No name provided yet`,
                        }),
                    }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `my-1 px-3 py-2 border-t border-border-light/70`,
              children: [
                (0, z.jsxs)(`div`, {
                  className: `flex items-center justify-between mb-1.5`,
                  children: [
                    (0, z.jsx)(`span`, {
                      className: `text-[11px] font-bold text-text-tertiary uppercase tracking-wider`,
                      children: `Profile Avatar`,
                    }),
                    f &&
                      (0, z.jsx)(`button`, {
                        type: `button`,
                        onClick: () => void T(``),
                        disabled: S,
                        className: `text-[10px] font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-pointer`,
                        children: `Use Initials`,
                      }),
                  ],
                }),
                (0, z.jsx)(Qi, { selectedId: f, onSelect: (e) => void T(e), disabled: S }),
              ],
            }),
            (0, z.jsx)(`div`, {
              className: `border-t border-border-light mt-1 pt-1`,
              children: (0, z.jsxs)(`button`, {
                type: `button`,
                onClick: () => void E(),
                className: `flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-status-error transition-colors hover:bg-soft-red/60 cursor-pointer`,
                role: `menuitem`,
                children: [(0, z.jsx)(_t, { className: `h-4 w-4` }), `Sign out`],
              }),
            }),
          ],
        }),
    ],
  });
}
function na({
  open: e,
  onClose: t,
  onSelectAddBill: n,
  onSelectAddSpend: r,
  onSelectImportStatement: i,
  onSelectAutoTracking: a,
}) {
  return e
    ? (0, z.jsx)(`div`, {
        className: `fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in`,
        onClick: t,
        role: `presentation`,
        children: (0, z.jsxs)(`div`, {
          className: `w-full max-w-sm rounded-3xl glass-panel bg-white/95 border border-white/90 p-5 shadow-2xl relative animate-scale-in`,
          onClick: (e) => e.stopPropagation(),
          role: `dialog`,
          "aria-labelledby": `choice-sheet-title`,
          "aria-modal": `true`,
          children: [
            (0, z.jsxs)(`div`, {
              className: `flex items-center justify-between pb-3 border-b border-slate-100 mb-4`,
              children: [
                (0, z.jsxs)(`div`, {
                  children: [
                    (0, z.jsx)(`h3`, {
                      id: `choice-sheet-title`,
                      className: `text-base font-bold text-slate-900 leading-tight`,
                      children: `What would you like to add?`,
                    }),
                    (0, z.jsx)(`p`, {
                      className: `text-xs text-slate-500 mt-0.5`,
                      children: `Select an action to continue`,
                    }),
                  ],
                }),
                (0, z.jsx)(`button`, {
                  type: `button`,
                  onClick: t,
                  className: `flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer`,
                  "aria-label": `Close`,
                  children: (0, z.jsx)(Bt, { className: `h-4 w-4` }),
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `flex flex-col gap-2.5`,
              children: [
                (0, z.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => {
                    (t(), n());
                  },
                  className: `flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-blue-50/50 hover:border-blue-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]`,
                  children: [
                    (0, z.jsx)(`div`, {
                      className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 p-1.5 group-hover:bg-blue-600/10 transition-colors overflow-hidden`,
                      children: (0, z.jsx)(Oi, {
                        size: 36,
                        alt: `Add Bill`,
                        className: `h-full w-full object-contain group-hover:scale-110 transition-transform`,
                      }),
                    }),
                    (0, z.jsxs)(`div`, {
                      className: `flex-1 min-w-0`,
                      children: [
                        (0, z.jsx)(`div`, {
                          className: `text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors`,
                          children: `Add Bill`,
                        }),
                        (0, z.jsx)(`p`, {
                          className: `text-xs text-slate-500 line-clamp-1 mt-0.5`,
                          children: `Electricity, rent, internet or subscriptions`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, z.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => {
                    (t(), r());
                  },
                  className: `flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-indigo-50/50 hover:border-indigo-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]`,
                  children: [
                    (0, z.jsx)(`div`, {
                      className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 p-1.5 group-hover:bg-indigo-600/10 transition-colors overflow-hidden`,
                      children: (0, z.jsx)(`img`, {
                        src: `/spends-icon.png`,
                        alt: `Add Spend`,
                        className: `h-full w-full object-contain group-hover:scale-110 transition-transform`,
                      }),
                    }),
                    (0, z.jsxs)(`div`, {
                      className: `flex-1 min-w-0`,
                      children: [
                        (0, z.jsx)(`div`, {
                          className: `text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors`,
                          children: `Add Spend`,
                        }),
                        (0, z.jsx)(`p`, {
                          className: `text-xs text-slate-500 line-clamp-1 mt-0.5`,
                          children: `Breakfast, petrol, coffee, groceries or shopping`,
                        }),
                      ],
                    }),
                  ],
                }),
                i &&
                  (0, z.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => {
                      (t(), i());
                    },
                    className: `flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-amber-50/50 hover:border-amber-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]`,
                    children: [
                      (0, z.jsx)(`div`, {
                        className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 p-2 group-hover:bg-amber-600/10 transition-colors overflow-hidden`,
                        children: (0, z.jsx)(ct, {
                          className: `h-full w-full text-amber-600 group-hover:scale-110 transition-transform`,
                        }),
                      }),
                      (0, z.jsxs)(`div`, {
                        className: `flex-1 min-w-0`,
                        children: [
                          (0, z.jsx)(`div`, {
                            className: `text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors`,
                            children: `Import Bank Statement (CSV)`,
                          }),
                          (0, z.jsx)(`p`, {
                            className: `text-xs text-slate-500 line-clamp-1 mt-0.5`,
                            children: `Bank of Baroda, SBI, HDFC, ICICI debit extracts`,
                          }),
                        ],
                      }),
                    ],
                  }),
                a &&
                  (0, z.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => {
                      (t(), a());
                    },
                    className: `flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-cyan-50/50 hover:border-cyan-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]`,
                    children: [
                      (0, z.jsx)(`div`, {
                        className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 p-2 group-hover:bg-cyan-600/10 transition-colors overflow-hidden`,
                        children: (0, z.jsx)(kt, {
                          className: `h-full w-full text-cyan-600 group-hover:scale-110 transition-transform`,
                        }),
                      }),
                      (0, z.jsxs)(`div`, {
                        className: `flex-1 min-w-0`,
                        children: [
                          (0, z.jsx)(`div`, {
                            className: `text-sm font-bold text-slate-900 group-hover:text-cyan-600 transition-colors`,
                            children: `Automatic Notification Tracking`,
                          }),
                          (0, z.jsx)(`p`, {
                            className: `text-xs text-slate-500 line-clamp-1 mt-0.5`,
                            children: `Pair Android phone for PhonePe, GPay, Paytm & BOB`,
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
      })
    : null;
}
function ra({ source: e }) {
  if (!e) return null;
  let t = e.toLowerCase();
  return t === `cash`
    ? (0, z.jsxs)(`span`, {
        className: `inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40`,
        children: [(0, z.jsx)(Ke, { className: `h-2.5 w-2.5 shrink-0 stroke-[2.2]` }), `Cash`],
      })
    : t === `bank` || t === `upi`
      ? (0, z.jsxs)(`span`, {
          className: `inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/40`,
          children: [(0, z.jsx)(mt, { className: `h-2.5 w-2.5 shrink-0 stroke-[2.2]` }), `Bank`],
        })
      : t === `card`
        ? (0, z.jsxs)(`span`, {
            className: `inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/40`,
            children: [(0, z.jsx)(ot, { className: `h-2.5 w-2.5 shrink-0 stroke-[2.2]` }), `Card`],
          })
        : t === `statement`
          ? (0, z.jsxs)(`span`, {
              className: `inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40`,
              children: [
                (0, z.jsx)(ct, { className: `h-2.5 w-2.5 shrink-0 stroke-[2.2]` }),
                `Statement`,
              ],
            })
          : t === `email`
            ? (0, z.jsxs)(`span`, {
                className: `inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/40`,
                children: [
                  (0, z.jsx)(oe, { className: `h-2.5 w-2.5 shrink-0 stroke-[2.2]` }),
                  `Email`,
                ],
              })
            : t === `notification`
              ? (0, z.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300 border border-cyan-200/60 dark:border-cyan-800/40`,
                  children: [
                    (0, z.jsx)(qe, { className: `h-2.5 w-2.5 shrink-0 stroke-[2.2]` }),
                    `Notification`,
                  ],
                })
              : null;
}
function ia({
  selectedDate: e,
  onDateChange: t,
  today: n,
  spends: r,
  loading: i = !1,
  onAddSpend: a,
  onEditSpend: o,
  onDeleteSpend: s,
  onImportStatement: c,
  onOpenAutoTracking: l,
}) {
  let u = (0, I.useRef)(null),
    d = e === n,
    f = e < n,
    p = () => {
      t(O(e, -1));
    },
    m = () => {
      if (!f) return;
      let r = O(e, 1);
      r <= n && t(r);
    },
    h = (e) => {
      let r = e.target.value;
      r && r <= n && t(r);
    },
    g = (0, I.useMemo)(
      () =>
        r.reduce((e, t) => {
          let n = Number(t.amount);
          return e + (Number.isFinite(n) ? n : 0);
        }, 0),
      [r],
    ),
    _ = r.length,
    v = (0, I.useMemo)(() => (d ? `Today's Spends` : `Spends for ${S(e)}`), [d, e]);
  return (0, z.jsxs)(`div`, {
    className: `flex flex-col gap-3.5 w-full animate-fade-in`,
    "aria-label": `Spends Dashboard`,
    children: [
      (0, z.jsxs)(`div`, {
        className: `flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-[0_2px_10px_-2px_rgba(15,35,75,0.05)]`,
        children: [
          (0, z.jsx)(`button`, {
            type: `button`,
            onClick: p,
            className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer active:scale-95`,
            "aria-label": `Previous day`,
            title: `Previous day`,
            children: (0, z.jsx)(et, { className: `h-4 w-4 stroke-[2.5]` }),
          }),
          (0, z.jsxs)(`div`, {
            className: `relative flex-1 flex justify-center`,
            children: [
              (0, z.jsxs)(`button`, {
                type: `button`,
                onClick: () => {
                  try {
                    u.current?.showPicker();
                  } catch {
                    u.current?.click();
                  }
                },
                className: `flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors cursor-pointer group`,
                "aria-label": `Choose specific date`,
                children: [
                  (0, z.jsx)(Xe, {
                    className: `h-4 w-4 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform`,
                  }),
                  (0, z.jsx)(`span`, {
                    className: `text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100`,
                    children: d ? `Today, ${S(e)}` : S(e),
                  }),
                ],
              }),
              (0, z.jsx)(`input`, {
                ref: u,
                type: `date`,
                value: e,
                max: n,
                onChange: h,
                className: `absolute inset-0 opacity-0 pointer-events-none w-full h-full`,
                "aria-label": `Calendar date picker`,
              }),
            ],
          }),
          (0, z.jsx)(`button`, {
            type: `button`,
            onClick: m,
            disabled: !f,
            className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${f ? `bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer active:scale-95` : `bg-slate-50 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 cursor-not-allowed opacity-50`}`,
            "aria-label": `Next day`,
            title: f ? `Next day` : `Future dates disabled`,
            children: (0, z.jsx)(ie, { className: `h-4 w-4 stroke-[2.5]` }),
          }),
        ],
      }),
      (0, z.jsxs)(`div`, {
        className: `glass-panel rounded-3xl p-5 border border-white/90 dark:border-slate-800/90 shadow-[0_10px_30px_-8px_rgba(15,39,66,0.06)] relative overflow-hidden`,
        children: [
          (0, z.jsx)(`div`, {
            className: `absolute -top-10 -right-10 w-32 h-32 rounded-full bg-indigo-400/15 blur-2xl pointer-events-none`,
            "aria-hidden": `true`,
          }),
          (0, z.jsx)(`div`, {
            className: `absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-blue-400/15 blur-2xl pointer-events-none`,
            "aria-hidden": `true`,
          }),
          (0, z.jsxs)(`div`, {
            className: `flex items-center justify-between relative z-10`,
            children: [
              (0, z.jsxs)(`div`, {
                children: [
                  (0, z.jsx)(`div`, {
                    className: `flex items-center gap-1.5 mb-1.5`,
                    children: (0, z.jsx)(`span`, {
                      className: `text-[11px] font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400`,
                      children: `TOTAL SPENT`,
                    }),
                  }),
                  (0, z.jsx)(`p`, {
                    className: `text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white`,
                    children: A(g),
                  }),
                  (0, z.jsxs)(`p`, {
                    className: `text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium`,
                    children: [_, ` `, _ === 1 ? `expense` : `expenses`],
                  }),
                ],
              }),
              (0, z.jsx)(`div`, {
                className: `flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl bg-white/80 dark:bg-slate-800/80 p-1.5 shadow-xs border border-white/90 dark:border-slate-700/80 overflow-hidden`,
                children: (0, z.jsx)(`img`, {
                  src: `/spends-icon.png`,
                  alt: `BillBuddy Wallet Mascot`,
                  className: `h-full w-full object-contain animate-gentle-float hover:scale-105 transition-transform`,
                }),
              }),
            ],
          }),
        ],
      }),
      (0, z.jsxs)(`div`, {
        className: `flex flex-col gap-2.5 mt-1`,
        children: [
          (0, z.jsxs)(`div`, {
            className: `flex items-center justify-between px-1`,
            children: [
              (0, z.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  (0, z.jsx)(`h2`, {
                    className: `text-sm sm:text-base font-bold text-slate-900 dark:text-white`,
                    children: v,
                  }),
                  (0, z.jsx)(`span`, {
                    className: `text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300`,
                    children: _,
                  }),
                ],
              }),
              (0, z.jsxs)(`div`, {
                className: `flex items-center gap-1.5`,
                children: [
                  l &&
                    (0, z.jsxs)(`button`, {
                      type: `button`,
                      onClick: l,
                      className: `inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100/80 dark:hover:bg-cyan-900/60 px-2.5 py-1 rounded-full transition-colors cursor-pointer`,
                      title: `Automatic Notification Tracking`,
                      children: [
                        (0, z.jsx)(kt, { className: `h-3.5 w-3.5 stroke-[2.2]` }),
                        (0, z.jsx)(`span`, {
                          className: `hidden xs:inline`,
                          children: `Auto Track`,
                        }),
                      ],
                    }),
                  c &&
                    (0, z.jsxs)(`button`, {
                      type: `button`,
                      onClick: c,
                      className: `inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100/80 dark:hover:bg-amber-900/60 px-2.5 py-1 rounded-full transition-colors cursor-pointer`,
                      title: `Import Bank Statement CSV`,
                      children: [
                        (0, z.jsx)(ct, { className: `h-3.5 w-3.5 stroke-[2.2]` }),
                        (0, z.jsx)(`span`, {
                          className: `hidden xs:inline`,
                          children: `Import CSV`,
                        }),
                      ],
                    }),
                  (0, z.jsxs)(`button`, {
                    type: `button`,
                    onClick: a,
                    className: `inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/60 px-2.5 py-1 rounded-full transition-colors cursor-pointer`,
                    children: [
                      (0, z.jsx)(xt, { className: `h-3.5 w-3.5 stroke-[2.5]` }),
                      (0, z.jsx)(`span`, { children: `Add Spend` }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          i &&
            (0, z.jsx)(`div`, {
              className: `glass-card rounded-2xl p-6 border border-white/80 dark:border-slate-800 text-center animate-pulse`,
              children: (0, z.jsx)(`p`, {
                className: `text-xs text-slate-400`,
                children: `Loading daily expenses...`,
              }),
            }),
          !i &&
            _ === 0 &&
            (0, z.jsxs)(`div`, {
              className: `glass-card rounded-3xl p-8 border border-white/80 dark:border-slate-800 text-center flex flex-col items-center justify-center my-3`,
              children: [
                (0, z.jsx)(`div`, {
                  className: `flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/50 p-2 mb-3`,
                  children: (0, z.jsx)(`img`, {
                    src: `/spends-icon.png`,
                    alt: `No spends`,
                    className: `h-full w-full object-contain animate-gentle-float`,
                  }),
                }),
                (0, z.jsx)(`h3`, {
                  className: `text-sm font-bold text-slate-900 dark:text-white mb-1`,
                  children: d ? `No spends logged today` : `No spends for this date`,
                }),
                (0, z.jsx)(`p`, {
                  className: `text-xs text-slate-500 dark:text-slate-400 max-w-xs mb-4`,
                  children: `Track your daily meals, petrol, bus fare, or groceries to monitor your daily cash flow.`,
                }),
                (0, z.jsxs)(`div`, {
                  className: `flex flex-col sm:flex-row items-center gap-2`,
                  children: [
                    (0, z.jsxs)(`button`, {
                      type: `button`,
                      onClick: a,
                      className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-sm transition-transform active:scale-95 cursor-pointer`,
                      children: [
                        (0, z.jsx)(xt, { className: `h-4 w-4 stroke-[2.5]` }),
                        (0, z.jsx)(`span`, { children: `Add Your First Spend` }),
                      ],
                    }),
                    c &&
                      (0, z.jsxs)(`button`, {
                        type: `button`,
                        onClick: c,
                        className: `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-transform active:scale-95 cursor-pointer`,
                        children: [
                          (0, z.jsx)(ct, {
                            className: `h-3.5 w-3.5 stroke-[2.2] text-amber-600 dark:text-amber-400`,
                          }),
                          (0, z.jsx)(`span`, { children: `Import Statement (CSV)` }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
          !i &&
            _ > 0 &&
            (0, z.jsxs)(`div`, {
              className: `flex flex-col gap-2.5`,
              children: [
                r.map((e, t) =>
                  (0, z.jsxs)(
                    `div`,
                    {
                      className: `spend-card-premium spend-card-floating flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all group`,
                      style: { animationDelay: `${((t % 5) * 0.35).toFixed(1)}s` },
                      children: [
                        (0, z.jsxs)(`div`, {
                          className: `flex items-center gap-3 min-w-0 pr-2`,
                          children: [
                            (0, z.jsx)(`div`, {
                              className: `flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-white/95 dark:bg-slate-800/95 border border-indigo-100/80 dark:border-indigo-900/60 shadow-xs p-1.5 transition-all duration-200 group-hover:scale-105 group-hover:shadow-sm`,
                              children: (0, z.jsx)(`img`, {
                                src: `/spends-icon.png`,
                                alt: ``,
                                className: `h-full w-full object-contain animate-gentle-float`,
                                "aria-hidden": `true`,
                              }),
                            }),
                            (0, z.jsxs)(`div`, {
                              className: `min-w-0`,
                              children: [
                                (0, z.jsxs)(`div`, {
                                  className: `flex items-center gap-1.5 flex-wrap`,
                                  children: [
                                    (0, z.jsx)(`p`, {
                                      className: `text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug`,
                                      children: e.name,
                                    }),
                                    (0, z.jsx)(ra, { source: e.source }),
                                  ],
                                }),
                                e.notes &&
                                  (0, z.jsx)(`p`, {
                                    className: `text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5 font-medium`,
                                    children: e.notes,
                                  }),
                              ],
                            }),
                          ],
                        }),
                        (0, z.jsxs)(`div`, {
                          className: `flex items-center gap-2.5 shrink-0`,
                          children: [
                            (0, z.jsx)(`span`, {
                              className: `text-sm sm:text-base font-extrabold tabular-nums text-slate-900 dark:text-white`,
                              children: A(Number(e.amount)),
                            }),
                            (o || s) &&
                              (0, z.jsxs)(`div`, {
                                className: `flex items-center gap-1 ml-1 opacity-90 sm:opacity-75 sm:group-hover:opacity-100 transition-opacity`,
                                children: [
                                  o &&
                                    (0, z.jsx)(`button`, {
                                      type: `button`,
                                      onClick: (t) => {
                                        (t.stopPropagation(), o(e));
                                      },
                                      className: `flex h-7 w-7 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer`,
                                      "aria-label": `Edit ${e.name}`,
                                      title: `Edit spend`,
                                      children: (0, z.jsx)(bt, { className: `h-3.5 w-3.5` }),
                                    }),
                                  s &&
                                    (0, z.jsx)(`button`, {
                                      type: `button`,
                                      onClick: (t) => {
                                        (t.stopPropagation(), s(e));
                                      },
                                      className: `flex h-7 w-7 items-center justify-center rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer`,
                                      "aria-label": `Delete ${e.name}`,
                                      title: `Delete spend`,
                                      children: (0, z.jsx)(At, { className: `h-3.5 w-3.5` }),
                                    }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    },
                    e.id,
                  ),
                ),
                (0, z.jsxs)(`div`, {
                  className: `mt-1 p-3.5 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs sm:text-sm font-bold shadow-xs`,
                  children: [
                    (0, z.jsx)(`span`, {
                      className: `text-slate-600 dark:text-slate-400`,
                      children: d ? `Total spent today:` : `Total spent on ${S(e)}:`,
                    }),
                    (0, z.jsx)(`span`, {
                      className: `text-base sm:text-lg font-extrabold tabular-nums text-slate-900 dark:text-white`,
                      children: A(g),
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function aa({ open: e, spend: t, defaultDate: n, today: r, onClose: i, onSubmit: a }) {
  let o = !!t,
    [s, c] = (0, I.useState)(``),
    [l, u] = (0, I.useState)(``),
    [d, f] = (0, I.useState)(n),
    [p, m] = (0, I.useState)(``),
    [h, g] = (0, I.useState)(`cash`),
    [_, v] = (0, I.useState)({}),
    [y, b] = (0, I.useState)(!1);
  if (
    ((0, I.useEffect)(() => {
      e &&
        (t
          ? (c(t.name),
            u(String(t.amount)),
            f(t.spend_date),
            m(t.notes || ``),
            g(t.source || `cash`))
          : (c(``), u(``), f(n || r), m(``), g(`cash`)),
        v({}),
        b(!1));
    }, [e, t, n, r]),
    !e)
  )
    return null;
  let x = () => {
    let e = {};
    s.trim() || (e.name = `Spend name is required`);
    let t = Number(l);
    return (
      (!l.trim() || Number.isNaN(t) || !Number.isFinite(t) || t <= 0) &&
        (e.amount = `Enter a valid amount > ₹0`),
      d
        ? d > r && (e.spendDate = `Future dates are not permitted`)
        : (e.spendDate = `Please select a date`),
      v(e),
      Object.keys(e).length === 0
    );
  };
  return (0, z.jsx)(`div`, {
    className: `fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in`,
    onClick: i,
    role: `presentation`,
    children: (0, z.jsxs)(`div`, {
      className: `w-full max-w-md rounded-3xl glass-panel bg-white/95 border border-white/90 p-4 sm:p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-scale-in`,
      onClick: (e) => e.stopPropagation(),
      role: `dialog`,
      "aria-labelledby": `spend-form-title`,
      "aria-modal": `true`,
      children: [
        (0, z.jsxs)(`div`, {
          className: `flex items-center justify-between pb-2.5 border-b border-slate-100`,
          children: [
            (0, z.jsxs)(`div`, {
              className: `flex items-center gap-2.5`,
              children: [
                (0, z.jsx)(`div`, {
                  className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100/60 p-1`,
                  children: (0, z.jsx)(`img`, {
                    src: `/spends-icon.png`,
                    alt: `Spend`,
                    className: `h-full w-full object-contain`,
                  }),
                }),
                (0, z.jsxs)(`div`, {
                  children: [
                    (0, z.jsx)(`h2`, {
                      id: `spend-form-title`,
                      className: `text-base sm:text-lg font-bold text-slate-900 leading-tight`,
                      children: o ? `Edit Spend` : `Add Spend`,
                    }),
                    (0, z.jsx)(`p`, {
                      className: `text-[11px] sm:text-xs text-slate-500 mt-0.5`,
                      children: o ? `Update your expense record` : `Record your daily expense`,
                    }),
                  ],
                }),
              ],
            }),
            (0, z.jsx)(`button`, {
              type: `button`,
              onClick: i,
              className: `flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer`,
              "aria-label": `Close`,
              children: (0, z.jsx)(Bt, { className: `h-4 w-4` }),
            }),
          ],
        }),
        (0, z.jsxs)(`form`, {
          onSubmit: async (e) => {
            if ((e.preventDefault(), !y && x())) {
              b(!0);
              try {
                (await a({
                  name: s.trim(),
                  amount: Number(l),
                  spend_date: d,
                  notes: p.trim() || null,
                  source: h,
                }),
                  i());
              } catch {
              } finally {
                b(!1);
              }
            }
          },
          className: `mt-3 flex flex-col gap-3`,
          children: [
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsxs)(`label`, {
                  className: `block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1`,
                  children: [
                    `Spend Name `,
                    (0, z.jsx)(`span`, { className: `text-rose-500`, children: `*` }),
                  ],
                }),
                (0, z.jsx)(`input`, {
                  type: `text`,
                  value: s,
                  onChange: (e) => {
                    (c(e.target.value), _.name && v((e) => ({ ...e, name: void 0 })));
                  },
                  placeholder: `e.g. Breakfast, Petrol, Bus fare, Coffee, Shopping`,
                  className: `w-full h-10 px-3 rounded-xl border text-xs sm:text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${_.name ? `border-rose-400 ring-rose-200` : `border-slate-200 dark:border-slate-700`}`,
                  autoFocus: !0,
                }),
                _.name &&
                  (0, z.jsx)(`p`, {
                    className: `text-[11px] text-rose-600 font-medium mt-0.5`,
                    children: _.name,
                  }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-2.5 sm:gap-3`,
              children: [
                (0, z.jsxs)(`div`, {
                  children: [
                    (0, z.jsxs)(`label`, {
                      className: `block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1`,
                      children: [
                        `Amount (₹) `,
                        (0, z.jsx)(`span`, { className: `text-rose-500`, children: `*` }),
                      ],
                    }),
                    (0, z.jsxs)(`div`, {
                      className: `relative`,
                      children: [
                        (0, z.jsx)(`span`, {
                          className: `absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs sm:text-sm`,
                          children: `₹`,
                        }),
                        (0, z.jsx)(`input`, {
                          type: `number`,
                          step: `any`,
                          min: `0`,
                          value: l,
                          onChange: (e) => {
                            (u(e.target.value), _.amount && v((e) => ({ ...e, amount: void 0 })));
                          },
                          placeholder: `0.00`,
                          className: `w-full h-10 pl-7 pr-2.5 rounded-xl border text-xs sm:text-sm font-bold tabular-nums text-slate-900 dark:text-white placeholder:text-slate-400 bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${_.amount ? `border-rose-400 ring-rose-200` : `border-slate-200 dark:border-slate-700`}`,
                        }),
                      ],
                    }),
                    _.amount &&
                      (0, z.jsx)(`p`, {
                        className: `text-[11px] text-rose-600 font-medium mt-0.5`,
                        children: _.amount,
                      }),
                  ],
                }),
                (0, z.jsxs)(`div`, {
                  children: [
                    (0, z.jsxs)(`label`, {
                      className: `block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1`,
                      children: [
                        `Date `,
                        (0, z.jsx)(`span`, { className: `text-rose-500`, children: `*` }),
                      ],
                    }),
                    (0, z.jsx)(`div`, {
                      className: `relative`,
                      children: (0, z.jsx)(`input`, {
                        type: `date`,
                        value: d,
                        max: r,
                        onChange: (e) => {
                          (f(e.target.value),
                            _.spendDate && v((e) => ({ ...e, spendDate: void 0 })));
                        },
                        className: `w-full h-10 px-2.5 rounded-xl border text-xs sm:text-sm font-semibold text-slate-900 dark:text-white bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${_.spendDate ? `border-rose-400 ring-rose-200` : `border-slate-200 dark:border-slate-700`}`,
                      }),
                    }),
                    _.spendDate &&
                      (0, z.jsx)(`p`, {
                        className: `text-[11px] text-rose-600 font-medium mt-0.5`,
                        children: _.spendDate,
                      }),
                  ],
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsx)(`label`, {
                  className: `block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5`,
                  children: `Payment Source`,
                }),
                (0, z.jsx)(`div`, {
                  className: `grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60`,
                  children: [
                    { id: `cash`, label: `Cash`, icon: Ke },
                    { id: `bank`, label: `UPI/Bank`, icon: mt },
                    { id: `card`, label: `Card`, icon: ot },
                    { id: `other`, label: `Other`, icon: nt },
                  ].map((e) => {
                    let t = e.icon;
                    return (0, z.jsxs)(
                      `button`,
                      {
                        type: `button`,
                        onClick: () => g(e.id),
                        className: `flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${h === e.id || (e.id === `bank` && h === `upi`) ? `bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs` : `text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200`}`,
                        children: [
                          (0, z.jsx)(t, { className: `h-3.5 w-3.5 shrink-0 stroke-[2.2]` }),
                          (0, z.jsx)(`span`, { children: e.label }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              children: [
                (0, z.jsxs)(`label`, {
                  className: `block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1`,
                  children: [
                    `Note `,
                    (0, z.jsx)(`span`, {
                      className: `text-slate-400 font-normal`,
                      children: `(optional)`,
                    }),
                  ],
                }),
                (0, z.jsx)(`input`, {
                  type: `text`,
                  value: p,
                  onChange: (e) => m(e.target.value),
                  placeholder: `e.g. Paid with UPI, snacks with friends`,
                  maxLength: 200,
                  className: `w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all`,
                }),
              ],
            }),
            (0, z.jsx)(`div`, {
              className: `pt-2`,
              children: (0, z.jsx)(`button`, {
                type: `submit`,
                disabled: y,
                className: `w-full h-11 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white font-bold text-sm shadow-[0_8px_20px_-4px_rgba(79,70,229,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(79,70,229,0.5)] transition-all duration-200 active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer`,
                children: y
                  ? (0, z.jsxs)(z.Fragment, {
                      children: [
                        (0, z.jsx)(ce, { className: `h-4 w-4 animate-spin` }),
                        (0, z.jsx)(`span`, { children: `Saving...` }),
                      ],
                    })
                  : (0, z.jsx)(`span`, { children: o ? `Save Changes` : `Add Spend` }),
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
function oa(e) {
  if (!e) return ``;
  let t = e.trim();
  return /^[=+\-@\t\r]/.test(t) ? `'${t}` : t;
}
function sa(e) {
  let t = [],
    n = [],
    r = ``,
    i = !1,
    a = e.replace(/^\uFEFF/, ``);
  for (let e = 0; e < a.length; e++) {
    let o = a[e],
      s = a[e + 1];
    i
      ? o === `"`
        ? s === `"`
          ? ((r += `"`), e++)
          : (i = !1)
        : (r += o)
      : o === `"`
        ? (i = !0)
        : o === `,`
          ? (n.push(r.trim()), (r = ``))
          : o === `\r`
            ? (s ===
                `
` && e++,
              n.push(r.trim()),
              t.push(n),
              (n = []),
              (r = ``))
            : o ===
                `
`
              ? (n.push(r.trim()), t.push(n), (n = []), (r = ``))
              : (r += o);
  }
  return (
    (r.length > 0 || n.length > 0) && (n.push(r.trim()), t.push(n)),
    t.filter((e) => e.some((e) => e.length > 0))
  );
}
function ca(e) {
  return e.toLowerCase().replace(/[^a-z0-9]/g, ``);
}
function la(e) {
  let t = [`date`, `txndate`, `transactiondate`, `valuedate`, `transdate`, `bookingdate`],
    n = [`narration`, `description`, `particulars`, `details`, `remarks`, `merchant`, `payee`],
    r = [`debit`, `withdrawal`, `withdrawalamt`, `dr`, `withdrawalamount`, `debitamt`, `paidout`],
    i = [`credit`, `deposit`, `depositamt`, `cr`, `depositamount`, `creditamt`, `paidin`],
    a = [`amount`, `txnamount`, `transactionamount`, `netamount`],
    o = [`type`, `drcr`, `crdr`, `txntype`, `transactiontype`],
    s = [
      `refno`,
      `reference`,
      `utr`,
      `chequeno`,
      `chqno`,
      `referenceno`,
      `txnid`,
      `transactionid`,
      `tranid`,
    ],
    c = -1,
    l = 0,
    u = {
      date: null,
      description: null,
      debit: null,
      credit: null,
      amount: null,
      type: null,
      reference: null,
    },
    d = Math.min(e.length, 25);
  for (let f = 0; f < d; f++) {
    let d = e[f] || [],
      p = d.map((e) => ca(e)),
      m = 0,
      h = {
        date: null,
        description: null,
        debit: null,
        credit: null,
        amount: null,
        type: null,
        reference: null,
      };
    for (let e = 0; e < p.length; e++) {
      let c = p[e] || ``,
        l = d[e] || ``;
      !h.date && t.some((e) => c.includes(e))
        ? ((h.date = l), (m += 3))
        : !h.description && n.some((e) => c.includes(e))
          ? ((h.description = l), (m += 3))
          : !h.debit && r.some((e) => c.includes(e))
            ? ((h.debit = l), (m += 2))
            : !h.credit && i.some((e) => c.includes(e))
              ? ((h.credit = l), (m += 2))
              : !h.amount && a.some((e) => c.includes(e))
                ? ((h.amount = l), (m += 2))
                : !h.type && o.some((e) => c.includes(e))
                  ? ((h.type = l), (m += 1))
                  : !h.reference && s.some((e) => c.includes(e)) && ((h.reference = l), (m += 1));
    }
    (h.date && h.description && (h.debit || h.amount) && (m += 4),
      m > c && ((c = m), (l = f), (u = h)));
  }
  return { index: l, mapping: u, confidence: c >= 8 ? `high` : c >= 5 ? `medium` : `low` };
}
function ua(e) {
  if (!e) return 0;
  let t = e.trim();
  t.startsWith(`(`) && t.endsWith(`)`) && (t = `-${t.slice(1, -1)}`);
  let n = !1,
    r = !1;
  (/\bdr\.?$/i.test(t) || /dr$/i.test(t)
    ? ((n = !0), (t = t.replace(/\bdr\.?$/i, ``).replace(/dr$/i, ``)))
    : (/\bcr\.?$/i.test(t) || /cr$/i.test(t)) &&
      ((r = !0), (t = t.replace(/\bcr\.?$/i, ``).replace(/cr$/i, ``))),
    (t = t.replace(/^(rs\.?|inr|₹|\$|€|£)\s*/gi, ``)),
    (t = t.replace(/[₹$€£\s,]/gi, ``)));
  let i = parseFloat(t);
  return isNaN(i) ? 0 : n && i > 0 ? -i : r && i < 0 ? Math.abs(i) : i;
}
var da = {
  jan: `01`,
  feb: `02`,
  mar: `03`,
  apr: `04`,
  may: `05`,
  jun: `06`,
  jul: `07`,
  aug: `08`,
  sep: `09`,
  oct: `10`,
  nov: `11`,
  dec: `12`,
};
function fa(e) {
  if (!e) return null;
  let t = e.trim().replace(/[/\\]/g, `-`),
    n = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (n && n[1] && n[2] && n[3]) return `${n[1]}-${n[2].padStart(2, `0`)}-${n[3].padStart(2, `0`)}`;
  let r = t.match(/^(\d{1,2})-([a-zA-Z]{3})-(\d{2,4})/);
  if (r && r[1] && r[2] && r[3]) {
    let e = r[1].padStart(2, `0`),
      t = da[r[2].toLowerCase()],
      n = r[3];
    if ((n.length === 2 && (n = `20${n}`), t)) return `${n}-${t}-${e}`;
  }
  let i = t.match(/^(\d{1,2})-(\d{1,2})-(\d{2,4})/);
  if (i && i[1] && i[2] && i[3]) {
    let e = parseInt(i[1], 10),
      t = parseInt(i[2], 10),
      n = i[3];
    n.length === 2 && (n = `20${n}`);
    let r = e,
      a = t;
    if (
      (e > 12 && t <= 12 ? ((r = e), (a = t)) : t > 12 && e <= 12 && ((a = e), (r = t)),
      a >= 1 && a <= 12 && r >= 1 && r <= 31)
    )
      return `${n}-${String(a).padStart(2, `0`)}-${String(r).padStart(2, `0`)}`;
  }
  return null;
}
function pa(e, t, n) {
  let r = n.toLowerCase();
  return t > 0 &&
    [`refund`, `reversal`, `cashback`, `rev:`, `chargeback`, `reversed`, `failed txn rev`].some(
      (e) => r.includes(e),
    )
    ? `refund`
    : [
          `self transfer`,
          `own account`,
          `sweep`,
          `auto sweep`,
          `mod transfer`,
          `transfer to own`,
          `fd closure`,
          `rd transfer`,
        ].some((e) => r.includes(e))
      ? `transfer`
      : e > 0 && t === 0
        ? `expense`
        : t > 0 && e === 0
          ? `income`
          : `unknown`;
}
function ma(e, t) {
  let n = sa(e),
    r = [];
  if (n.length === 0)
    return {
      success: !1,
      rows: [],
      headerRowIndex: -1,
      headers: [],
      columnMapping: {
        date: null,
        description: null,
        debit: null,
        credit: null,
        amount: null,
        type: null,
        reference: null,
      },
      confidence: `low`,
      summary: {
        totalRows: 0,
        eligibleExpenses: 0,
        income: 0,
        refunds: 0,
        transfers: 0,
        unknown: 0,
        invalid: 0,
        totalExpenseAmount: 0,
      },
      errors: [`Empty CSV file`],
    };
  let i = la(n),
    a = i.index,
    o = n[a] || [],
    s = {
      date: t?.dateCol ?? i.mapping.date,
      description: t?.descCol ?? i.mapping.description,
      debit: t?.debitCol ?? i.mapping.debit,
      credit: t?.creditCol ?? i.mapping.credit,
      amount: t?.amountCol ?? i.mapping.amount,
      type: t?.typeCol ?? i.mapping.type,
      reference: t?.refCol ?? i.mapping.reference,
    },
    c = (e) => (e ? o.findIndex((t) => t.trim().toLowerCase() === e.trim().toLowerCase()) : -1),
    l = c(s.date),
    u = c(s.description),
    d = c(s.debit),
    f = c(s.credit),
    p = c(s.amount),
    m = c(s.type),
    h = c(s.reference);
  (l === -1 && r.push(`Missing Date column`),
    u === -1 && r.push(`Missing Description/Narration column`),
    d === -1 && p === -1 && r.push(`Missing Debit or Amount column`));
  let g = [],
    _ = 0,
    v = 0,
    y = 0,
    b = 0,
    x = 0,
    S = 0,
    C = 0;
  for (let e = a + 1; e < n.length; e++) {
    let t = n[e] || [];
    if (t.length === 0 || t.every((e) => !e.trim())) continue;
    let r = (l >= 0 && t[l]) || ``,
      i = (u >= 0 && t[u]) || ``,
      a = (d >= 0 && t[d]) || ``,
      o = (f >= 0 && t[f]) || ``,
      s = (p >= 0 && t[p]) || ``,
      c = (m >= 0 && t[m]) || ``,
      w = (h >= 0 && t[h]) || ``,
      T = fa(r),
      E = oa(i),
      D = w ? oa(w) : null,
      O = 0,
      k = 0;
    if (d >= 0 || f >= 0) {
      let e = ua(a),
        t = ua(o);
      ((O = Math.abs(e)), (k = Math.abs(t)));
    } else if (p >= 0) {
      let e = ua(s),
        t = /^(dr|debit|withdrawal)/i.test(c.trim()),
        n = /^(cr|credit|deposit)/i.test(c.trim());
      e < 0 || t ? (O = Math.abs(e)) : (e > 0 || n) && (k = Math.abs(e));
    }
    let A;
    T
      ? E
        ? O === 0 && k === 0 && ((A = `Zero or invalid transaction amount`), S++)
        : ((A = `Missing description`), S++)
      : ((A = `Invalid date format`), S++);
    let j = A ? `unknown` : pa(O, k, E),
      M = !A && j === `expense` && O > 0;
    (M
      ? (_++, (C += O))
      : j === `income`
        ? v++
        : j === `refund`
          ? y++
          : j === `transfer`
            ? b++
            : A || x++,
      g.push({
        index: e,
        rawDate: r,
        date: T || ``,
        rawDescription: i,
        description: E || `Bank Transaction`,
        debit: O,
        credit: k,
        amount: O > 0 ? O : k,
        reference: D,
        type: j,
        isEligibleExpense: M,
        notes: D ? `Ref: ${D}` : null,
        error: A,
      }));
  }
  return {
    success: r.length === 0,
    rows: g,
    headerRowIndex: a,
    headers: o,
    columnMapping: s,
    confidence: i.confidence,
    summary: {
      totalRows: g.length,
      eligibleExpenses: _,
      income: v,
      refunds: y,
      transfers: b,
      unknown: x,
      invalid: S,
      totalExpenseAmount: Math.round(C * 100) / 100,
    },
    errors: r,
  };
}
function ha({ open: e, onClose: t, onImportSuccess: n }) {
  let r = (0, I.useRef)(null),
    i = L(pi),
    a = L(mi),
    [o, s] = (0, I.useState)(!1),
    [c, l] = (0, I.useState)(null),
    [u, d] = (0, I.useState)(``),
    [f, p] = (0, I.useState)(null),
    [m, h] = (0, I.useState)(!1),
    [g, v] = (0, I.useState)({}),
    [y, b] = (0, I.useState)(!1),
    [x, S] = (0, I.useState)(new Map()),
    [C, w] = (0, I.useState)(new Set()),
    [T, E] = (0, I.useState)(!1),
    D = () => {
      (l(null),
        d(``),
        p(null),
        h(!1),
        v({}),
        S(new Map()),
        w(new Set()),
        r.current && (r.current.value = ``));
    },
    O = async (e) => {
      if (e.size > 5 * 1024 * 1024) {
        _.error(`File is too large. Maximum supported CSV size is 5MB.`);
        return;
      }
      if (!e.name.toLowerCase().endsWith(`.csv`)) {
        _.error(`Please upload a valid .csv bank statement.`);
        return;
      }
      try {
        let t = await e.text();
        (l(e), d(t));
        let n = ma(t);
        (p(n), (!n.success || n.confidence === `low`) && h(!0), await k(n));
      } catch {
        _.error(`Failed to read CSV file. Please verify the file format.`);
      }
    },
    k = async (e, t) => {
      let n = e.rows.filter((e) => e.isEligibleExpense && !e.error);
      if (n.length === 0) {
        w(new Set());
        return;
      }
      b(!0);
      try {
        let e = n.map((e) => ({
            id: String(e.index),
            name: e.description,
            amount: e.debit,
            spend_date: e.date,
            reference: e.reference,
          })),
          t = await i({ data: { candidates: e } }),
          r = new Map(),
          a = new Set();
        for (let e of t) {
          let t = parseInt(e.candidateId, 10);
          (r.set(t, e), e.isDuplicate || a.add(t));
        }
        (S(r), w(a));
      } catch (e) {
        console.warn(`[duplicateCheck] Notice:`, e);
        let t = new Set(n.map((e) => e.index));
        w(t);
      } finally {
        b(!1);
      }
    },
    j = () => {
      if (!u) return;
      let e = ma(u, g);
      (p(e), k(e, g), h(!1));
    },
    M = (e) => {
      (e.preventDefault(),
        s(!1),
        e.dataTransfer.files && e.dataTransfer.files[0] && O(e.dataTransfer.files[0]));
    },
    ee = (e) => {
      e.target.files && e.target.files[0] && O(e.target.files[0]);
    },
    te = (e) => {
      w((t) => {
        let n = new Set(t);
        return (n.has(e) ? n.delete(e) : n.add(e), n);
      });
    },
    N = () => {
      if (!f) return;
      let e = f.rows.filter((e) => e.isEligibleExpense).map((e) => e.index);
      C.size === e.length ? w(new Set()) : w(new Set(e));
    },
    ne = async () => {
      if (!(!f || C.size === 0 || T)) {
        E(!0);
        try {
          let e = f.rows
              .filter((e) => C.has(e.index))
              .map((e) => ({
                name: e.description,
                amount: e.debit,
                spend_date: e.date,
                notes: e.notes,
                reference: e.reference,
              })),
            r = await a({ data: { spends: e } });
          (_.success(
            `Successfully imported ${r.importedCount} expense${r.importedCount === 1 ? `` : `s`} into Spends!`,
          ),
            await n(),
            t());
        } catch (e) {
          _.error(e?.message || `Failed to import expenses. Please try again.`);
        } finally {
          E(!1);
        }
      }
    },
    P = (0, I.useMemo)(() => f?.rows.filter((e) => e.isEligibleExpense).length ?? 0, [f]),
    re = (0, I.useMemo)(
      () => (f ? f.rows.filter((e) => C.has(e.index)).reduce((e, t) => e + t.debit, 0) : 0),
      [f, C],
    );
  return e
    ? (0, z.jsx)(`div`, {
        className: `fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in`,
        onClick: t,
        role: `presentation`,
        children: (0, z.jsxs)(`div`, {
          className: `w-full max-w-2xl rounded-3xl glass-panel bg-white/95 dark:bg-slate-900/95 border border-white/90 dark:border-slate-800 p-4 sm:p-6 shadow-2xl relative max-h-[92vh] flex flex-col animate-scale-in`,
          onClick: (e) => e.stopPropagation(),
          role: `dialog`,
          "aria-labelledby": `statement-import-title`,
          "aria-modal": `true`,
          children: [
            (0, z.jsxs)(`div`, {
              className: `flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800`,
              children: [
                (0, z.jsxs)(`div`, {
                  className: `flex items-center gap-2.5`,
                  children: [
                    (0, z.jsx)(`div`, {
                      className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/60 dark:border-amber-800/60 p-2`,
                      children: (0, z.jsx)(ct, {
                        className: `h-full w-full text-amber-600 dark:text-amber-400 object-contain`,
                      }),
                    }),
                    (0, z.jsxs)(`div`, {
                      children: [
                        (0, z.jsx)(`h2`, {
                          id: `statement-import-title`,
                          className: `text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight`,
                          children: `Import Bank Statement (CSV)`,
                        }),
                        (0, z.jsx)(`p`, {
                          className: `text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5`,
                          children: `Automatically extract and review eligible debit expenses from your bank CSV`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, z.jsx)(`button`, {
                  type: `button`,
                  onClick: t,
                  className: `flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer`,
                  "aria-label": `Close`,
                  children: (0, z.jsx)(Bt, { className: `h-4 w-4` }),
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `flex-1 overflow-y-auto mt-3 pr-1 flex flex-col gap-3.5`,
              children: [
                !f &&
                  (0, z.jsxs)(`div`, {
                    onDragOver: (e) => {
                      (e.preventDefault(), s(!0));
                    },
                    onDragLeave: () => s(!1),
                    onDrop: M,
                    onClick: () => r.current?.click(),
                    className: `border-2 border-dashed rounded-3xl p-6 sm:p-8 text-center flex flex-col items-center justify-center transition-all cursor-pointer ${o ? `border-amber-500 bg-amber-50/60 dark:bg-amber-950/30 scale-[1.01]` : `border-slate-200 dark:border-slate-700 hover:border-amber-400 bg-slate-50/50 dark:bg-slate-800/40`}`,
                    children: [
                      (0, z.jsx)(`input`, {
                        ref: r,
                        type: `file`,
                        accept: `.csv,text/csv,text/plain`,
                        onChange: ee,
                        className: `hidden`,
                        "aria-label": `Upload CSV Bank Statement`,
                      }),
                      (0, z.jsx)(`div`, {
                        className: `flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100/70 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 mb-3 shadow-xs`,
                        children: (0, z.jsx)(Pt, { className: `h-6 w-6 stroke-[2.2]` }),
                      }),
                      (0, z.jsxs)(`h3`, {
                        className: `text-sm font-bold text-slate-900 dark:text-white mb-1`,
                        children: [
                          `Drop your CSV statement here, or`,
                          ` `,
                          (0, z.jsx)(`span`, {
                            className: `text-amber-600 dark:text-amber-400 underline`,
                            children: `browse`,
                          }),
                        ],
                      }),
                      (0, z.jsx)(`p`, {
                        className: `text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-3`,
                        children: `Supports Bank of Baroda, SBI, HDFC, ICICI, Axis and other standard bank CSV exports (Max 5MB).`,
                      }),
                      (0, z.jsxs)(`div`, {
                        className: `flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-full`,
                        children: [
                          (0, z.jsx)(pt, { className: `h-3.5 w-3.5` }),
                          (0, z.jsx)(`span`, {
                            children: `Zero bank credentials or passwords requested. Processed privately.`,
                          }),
                        ],
                      }),
                    ],
                  }),
                f &&
                  (0, z.jsxs)(`div`, {
                    className: `flex flex-col gap-3`,
                    children: [
                      (0, z.jsxs)(`div`, {
                        className: `flex items-center justify-between p-2.5 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 text-xs`,
                        children: [
                          (0, z.jsxs)(`div`, {
                            className: `flex items-center gap-2 min-w-0`,
                            children: [
                              (0, z.jsx)(ct, {
                                className: `h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `font-semibold text-slate-800 dark:text-slate-200 truncate`,
                                children: c?.name || `Uploaded Statement`,
                              }),
                              (0, z.jsxs)(`span`, {
                                className: `text-[11px] text-slate-400`,
                                children: [`(`, f.rows.length, ` total transactions)`],
                              }),
                            ],
                          }),
                          (0, z.jsxs)(`div`, {
                            className: `flex items-center gap-1.5 shrink-0`,
                            children: [
                              (0, z.jsxs)(`button`, {
                                type: `button`,
                                onClick: () => h(!m),
                                className: `inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-700 px-2 py-1 rounded-lg border border-slate-200/80 dark:border-slate-600 shadow-xs cursor-pointer`,
                                children: [
                                  (0, z.jsx)(Ot, { className: `h-3 w-3` }),
                                  (0, z.jsx)(`span`, { children: `Columns` }),
                                ],
                              }),
                              (0, z.jsxs)(`button`, {
                                type: `button`,
                                onClick: D,
                                className: `inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 px-2 py-1 rounded-lg transition-colors cursor-pointer`,
                                children: [
                                  (0, z.jsx)(Et, { className: `h-3 w-3` }),
                                  (0, z.jsx)(`span`, { children: `Reset` }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      m &&
                        (0, z.jsxs)(`div`, {
                          className: `p-3.5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 flex flex-col gap-2.5 animate-fade-in`,
                          children: [
                            (0, z.jsxs)(`div`, {
                              className: `flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-200`,
                              children: [
                                (0, z.jsx)(`span`, { children: `Confirm Column Mapping` }),
                                (0, z.jsxs)(`span`, {
                                  className: `text-[10px] font-medium text-amber-700 dark:text-amber-300`,
                                  children: [`Detection confidence: `, f.confidence.toUpperCase()],
                                }),
                              ],
                            }),
                            (0, z.jsxs)(`div`, {
                              className: `grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs`,
                              children: [
                                (0, z.jsxs)(`div`, {
                                  children: [
                                    (0, z.jsx)(`label`, {
                                      className: `block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1`,
                                      children: `Date Column`,
                                    }),
                                    (0, z.jsxs)(`select`, {
                                      value: g.dateCol ?? f.columnMapping.date ?? ``,
                                      onChange: (e) =>
                                        v((t) => ({ ...t, dateCol: e.target.value })),
                                      className: `w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white`,
                                      children: [
                                        (0, z.jsx)(`option`, {
                                          value: ``,
                                          children: `Auto-detected`,
                                        }),
                                        f.headers.map((e) =>
                                          (0, z.jsx)(`option`, { value: e, children: e }, e),
                                        ),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, z.jsxs)(`div`, {
                                  children: [
                                    (0, z.jsx)(`label`, {
                                      className: `block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1`,
                                      children: `Description`,
                                    }),
                                    (0, z.jsxs)(`select`, {
                                      value: g.descCol ?? f.columnMapping.description ?? ``,
                                      onChange: (e) =>
                                        v((t) => ({ ...t, descCol: e.target.value })),
                                      className: `w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white`,
                                      children: [
                                        (0, z.jsx)(`option`, {
                                          value: ``,
                                          children: `Auto-detected`,
                                        }),
                                        f.headers.map((e) =>
                                          (0, z.jsx)(`option`, { value: e, children: e }, e),
                                        ),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, z.jsxs)(`div`, {
                                  children: [
                                    (0, z.jsx)(`label`, {
                                      className: `block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1`,
                                      children: `Debit Column`,
                                    }),
                                    (0, z.jsxs)(`select`, {
                                      value: g.debitCol ?? f.columnMapping.debit ?? ``,
                                      onChange: (e) =>
                                        v((t) => ({ ...t, debitCol: e.target.value })),
                                      className: `w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white`,
                                      children: [
                                        (0, z.jsx)(`option`, {
                                          value: ``,
                                          children: `Auto-detected`,
                                        }),
                                        f.headers.map((e) =>
                                          (0, z.jsx)(`option`, { value: e, children: e }, e),
                                        ),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, z.jsxs)(`div`, {
                                  children: [
                                    (0, z.jsx)(`label`, {
                                      className: `block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1`,
                                      children: `Credit Column`,
                                    }),
                                    (0, z.jsxs)(`select`, {
                                      value: g.creditCol ?? f.columnMapping.credit ?? ``,
                                      onChange: (e) =>
                                        v((t) => ({ ...t, creditCol: e.target.value })),
                                      className: `w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white`,
                                      children: [
                                        (0, z.jsx)(`option`, {
                                          value: ``,
                                          children: `Auto-detected`,
                                        }),
                                        f.headers.map((e) =>
                                          (0, z.jsx)(`option`, { value: e, children: e }, e),
                                        ),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, z.jsx)(`div`, {
                              className: `flex justify-end pt-1`,
                              children: (0, z.jsx)(`button`, {
                                type: `button`,
                                onClick: j,
                                className: `px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer`,
                                children: `Apply & Re-parse`,
                              }),
                            }),
                          ],
                        }),
                      (0, z.jsxs)(`div`, {
                        className: `grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center`,
                        children: [
                          (0, z.jsxs)(`div`, {
                            className: `p-2 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `block text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase`,
                                children: `Eligible Spends`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `text-sm font-extrabold text-indigo-900 dark:text-indigo-200`,
                                children: f.summary.eligibleExpenses,
                              }),
                            ],
                          }),
                          (0, z.jsxs)(`div`, {
                            className: `p-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `block text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase`,
                                children: `Income (Skipped)`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `text-sm font-extrabold text-emerald-900 dark:text-emerald-200`,
                                children: f.summary.income,
                              }),
                            ],
                          }),
                          (0, z.jsxs)(`div`, {
                            className: `p-2 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/60`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `block text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase`,
                                children: `Refunds/Transfers`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `text-sm font-extrabold text-purple-900 dark:text-purple-200`,
                                children: f.summary.refunds + f.summary.transfers,
                              }),
                            ],
                          }),
                          (0, z.jsxs)(`div`, {
                            className: `p-2 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `block text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase`,
                                children: `Duplicates`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `text-sm font-extrabold text-amber-900 dark:text-amber-200`,
                                children: Array.from(x.values()).filter((e) => e.isDuplicate)
                                  .length,
                              }),
                            ],
                          }),
                          (0, z.jsxs)(`div`, {
                            className: `p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 col-span-2 sm:col-span-1`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase`,
                                children: `Selected`,
                              }),
                              (0, z.jsxs)(`span`, {
                                className: `text-sm font-extrabold text-slate-900 dark:text-white`,
                                children: [C.size, ` / `, P],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, z.jsxs)(`div`, {
                        className: `border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden bg-white/70 dark:bg-slate-900/70`,
                        children: [
                          (0, z.jsxs)(`div`, {
                            className: `flex items-center justify-between p-2 px-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800 text-xs`,
                            children: [
                              (0, z.jsxs)(`div`, {
                                className: `flex items-center gap-2`,
                                children: [
                                  (0, z.jsx)(`button`, {
                                    type: `button`,
                                    onClick: N,
                                    className: `font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer`,
                                    children: C.size === P ? `Deselect All` : `Select All Eligible`,
                                  }),
                                  y &&
                                    (0, z.jsxs)(`span`, {
                                      className: `inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 animate-pulse`,
                                      children: [
                                        (0, z.jsx)(ce, { className: `h-3 w-3 animate-spin` }),
                                        `Checking duplicates...`,
                                      ],
                                    }),
                                ],
                              }),
                              (0, z.jsx)(`span`, {
                                className: `font-semibold text-slate-500 dark:text-slate-400 text-[11px]`,
                                children: `Only confirmed debit expenses are imported`,
                              }),
                            ],
                          }),
                          (0, z.jsx)(`div`, {
                            className: `max-h-[36vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80`,
                            children: f.rows.map((e) => {
                              let t = C.has(e.index),
                                n = x.get(e.index),
                                r = n?.isDuplicate;
                              return (0, z.jsxs)(
                                `div`,
                                {
                                  onClick: () => e.isEligibleExpense && te(e.index),
                                  className: `p-2.5 px-3 flex items-center justify-between gap-3 text-xs transition-colors ${e.isEligibleExpense ? (r ? `bg-amber-50/40 dark:bg-amber-950/20 hover:bg-amber-50/70 cursor-pointer` : `hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 cursor-pointer`) : `opacity-50 bg-slate-50/50 dark:bg-slate-800/20 cursor-not-allowed`}`,
                                  children: [
                                    (0, z.jsxs)(`div`, {
                                      className: `flex items-center gap-2.5 min-w-0`,
                                      children: [
                                        (0, z.jsx)(`input`, {
                                          type: `checkbox`,
                                          checked: t,
                                          disabled: !e.isEligibleExpense,
                                          onChange: () => te(e.index),
                                          className: `h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700 cursor-pointer disabled:cursor-not-allowed`,
                                          "aria-label": `Select ${e.description}`,
                                        }),
                                        (0, z.jsxs)(`div`, {
                                          className: `min-w-0`,
                                          children: [
                                            (0, z.jsxs)(`div`, {
                                              className: `flex items-center gap-1.5 flex-wrap`,
                                              children: [
                                                (0, z.jsx)(`span`, {
                                                  className: `font-mono text-[11px] text-slate-500 dark:text-slate-400`,
                                                  children: e.date || e.rawDate,
                                                }),
                                                e.type === `expense` &&
                                                  (0, z.jsx)(`span`, {
                                                    className: `text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800/60`,
                                                    children: `Debit`,
                                                  }),
                                                e.type === `income` &&
                                                  (0, z.jsx)(`span`, {
                                                    className: `text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60`,
                                                    children: `Income`,
                                                  }),
                                                e.type === `refund` &&
                                                  (0, z.jsx)(`span`, {
                                                    className: `text-[9px] font-bold px-1.5 py-0.2 rounded bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/60`,
                                                    children: `Refund`,
                                                  }),
                                                e.type === `transfer` &&
                                                  (0, z.jsx)(`span`, {
                                                    className: `text-[9px] font-bold px-1.5 py-0.2 rounded bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60`,
                                                    children: `Transfer`,
                                                  }),
                                                r &&
                                                  (0, z.jsxs)(`span`, {
                                                    className: `inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200 border border-amber-300 dark:border-amber-700`,
                                                    title: n.duplicateReason,
                                                    children: [
                                                      (0, z.jsx)(Mt, {
                                                        className: `h-2.5 w-2.5 shrink-0`,
                                                      }),
                                                      `Duplicate Warning`,
                                                    ],
                                                  }),
                                              ],
                                            }),
                                            (0, z.jsx)(`p`, {
                                              className: `font-semibold text-slate-900 dark:text-white truncate mt-0.5`,
                                              children: e.description,
                                            }),
                                            r &&
                                              n.duplicateReason &&
                                              (0, z.jsx)(`p`, {
                                                className: `text-[10px] text-amber-700 dark:text-amber-300 font-medium truncate`,
                                                children: n.duplicateReason,
                                              }),
                                            e.reference &&
                                              !r &&
                                              (0, z.jsxs)(`p`, {
                                                className: `text-[10px] text-slate-400 font-mono truncate`,
                                                children: [`Ref: `, e.reference],
                                              }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, z.jsx)(`div`, {
                                      className: `shrink-0 text-right`,
                                      children: (0, z.jsxs)(`span`, {
                                        className: `text-xs sm:text-sm font-extrabold tabular-nums ${e.type === `expense` ? `text-slate-900 dark:text-white` : `text-emerald-600 dark:text-emerald-400`}`,
                                        children: [e.type === `expense` ? `-` : `+`, A(e.amount)],
                                      }),
                                    }),
                                  ],
                                },
                                e.index,
                              );
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
            f &&
              (0, z.jsxs)(`div`, {
                className: `pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3`,
                children: [
                  (0, z.jsxs)(`div`, {
                    className: `text-xs`,
                    children: [
                      (0, z.jsx)(`span`, {
                        className: `text-slate-500 dark:text-slate-400 block text-[11px]`,
                        children: `Total Selected:`,
                      }),
                      (0, z.jsx)(`span`, {
                        className: `font-extrabold text-sm sm:text-base text-slate-900 dark:text-white tabular-nums`,
                        children: A(re),
                      }),
                    ],
                  }),
                  (0, z.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [
                      (0, z.jsx)(`button`, {
                        type: `button`,
                        onClick: t,
                        className: `px-4 h-10 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer`,
                        children: `Cancel`,
                      }),
                      (0, z.jsx)(`button`, {
                        type: `button`,
                        disabled: C.size === 0 || T,
                        onClick: ne,
                        className: `px-5 h-10 rounded-xl bg-gradient-to-r from-amber-600 via-amber-600 to-indigo-600 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2 cursor-pointer`,
                        children: T
                          ? (0, z.jsxs)(z.Fragment, {
                              children: [
                                (0, z.jsx)(ce, { className: `h-4 w-4 animate-spin` }),
                                (0, z.jsx)(`span`, { children: `Importing...` }),
                              ],
                            })
                          : (0, z.jsxs)(z.Fragment, {
                              children: [
                                (0, z.jsxs)(`span`, { children: [`Import `, C.size, ` Spends`] }),
                                (0, z.jsx)(se, { className: `h-3.5 w-3.5` }),
                              ],
                            }),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      })
    : null;
}
var ga = 236,
  _a = 17,
  va = new Uint8Array(512),
  ya = new Uint8Array(256);
(() => {
  let e = 1;
  for (let t = 0; t < 255; t++) ((va[t] = e), (ya[e] = t), (e <<= 1), e & 256 && (e ^= 285));
  for (let e = 255; e < 512; e++) va[e] = va[e - 255] ?? 0;
})();
function ba(e, t) {
  return e === 0 || t === 0 ? 0 : (va[(ya[e] ?? 0) + (ya[t] ?? 0)] ?? 0);
}
function xa(e) {
  let t = new Uint8Array([1]);
  for (let n = 0; n < e; n++) {
    let e = new Uint8Array(t.length + 1),
      r = va[n] ?? 0;
    for (let n = 0; n < t.length; n++) {
      let i = t[n] ?? 0;
      ((e[n] = (e[n] ?? 0) ^ ba(i, r)), (e[n + 1] = (e[n + 1] ?? 0) ^ i));
    }
    t = e;
  }
  return t;
}
function Sa(e, t) {
  let n = xa(t),
    r = new Uint8Array(t);
  for (let i = 0; i < e.length; i++) {
    let a = (e[i] ?? 0) ^ (r[0] ?? 0);
    for (let e = 0; e < t - 1; e++) r[e] = (r[e + 1] ?? 0) ^ ba(n[e] ?? 0, a);
    r[t - 1] = ba(n[t - 1] ?? 0, a);
  }
  return r;
}
function Ca(e, t = 200) {
  let n = new TextEncoder().encode(e),
    r = n.length,
    i = r <= 84 ? 4 : 6,
    a = i * 4 + 17,
    o = i === 4 ? 80 : 136,
    s = i === 4 ? 18 : 28,
    c = o - s,
    l = [],
    u = (e, t) => {
      for (let n = t - 1; n >= 0; n--) l.push((e >>> n) & 1);
    };
  (u(4, 4), u(r, 8));
  for (let e of n) u(e, 8);
  for (let e = 0; e < 4 && l.length < c * 8; e++) l.push(0);
  for (; l.length % 8 != 0;) l.push(0);
  let d = [];
  for (let e = 0; e < l.length; e += 8) {
    let t = 0;
    for (let n = 0; n < 8; n++) t = (t << 1) | l[e + n];
    d.push(t);
  }
  let f = !1;
  for (; d.length < c;) (d.push(f ? _a : ga), (f = !f));
  let p = new Uint8Array(d),
    m = Sa(p, s),
    h = new Uint8Array(o);
  (h.set(p, 0), h.set(m, p.length));
  let g = Array.from({ length: a }, () => Array(a).fill(!1)),
    _ = Array.from({ length: a }, () => Array(a).fill(!1)),
    v = (e, t, n) => {
      ((g[e][t] = n), (_[e][t] = !0));
    },
    y = (e, t) => {
      for (let n = -1; n <= 7; n++)
        for (let r = -1; r <= 7; r++) {
          let i = e + n,
            o = t + r;
          i >= 0 &&
            i < a &&
            o >= 0 &&
            o < a &&
            v(
              i,
              o,
              (n >= 0 && n <= 6 && (r === 0 || r === 6)) ||
                (r >= 0 && r <= 6 && (n === 0 || n === 6)) ||
                (n >= 2 && n <= 4 && r >= 2 && r <= 4),
            );
        }
    };
  (y(0, 0), y(0, a - 7), y(a - 7, 0));
  for (let e = 8; e < a - 8; e++) (v(6, e, e % 2 == 0), v(e, 6, e % 2 == 0));
  v(a - 8, 8, !0);
  let b = i === 4 ? [6, 26] : [6, 34];
  for (let e of b)
    for (let t of b)
      if (!_[e][t])
        for (let n = -2; n <= 2; n++)
          for (let r = -2; r <= 2; r++) {
            let i = Math.abs(n) === 2 || Math.abs(r) === 2 || (n === 0 && r === 0);
            v(e + n, t + r, i);
          }
  for (let e = 0; e < 9; e++)
    (_[8][e] || (_[8][e] = !0),
      _[e][8] || (_[e][8] = !0),
      _[8][a - 1 - e] || (_[8][a - 1 - e] = !0),
      _[a - 1 - e][8] || (_[a - 1 - e][8] = !0));
  let x = 0,
    S = o * 8,
    C = (e) => (e >= S ? 0 : (h[e >>> 3] >>> (7 - (e & 7))) & 1),
    w = !0;
  for (let e = a - 1; e > 0; e -= 2) {
    e === 6 && e--;
    let t = w
      ? Array.from({ length: a }, (e, t) => a - 1 - t)
      : Array.from({ length: a }, (e, t) => t);
    for (let n of t)
      for (let t = 0; t < 2; t++) {
        let r = e - t;
        if (!_[n][r]) {
          let e = C(x++) === 1,
            t = (n + r) % 2 == 0;
          g[n][r] = e !== t;
        }
      }
    w = !w;
  }
  let T = [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0];
  for (let e = 0; e < 6; e++) g[8][e] = T[e] === 1;
  ((g[8][7] = T[6] === 1), (g[8][8] = T[7] === 1), (g[7][8] = T[8] === 1));
  for (let e = 9; e < 15; e++) g[14 - e][8] = T[e] === 1;
  for (let e = 0; e < 8; e++) g[a - 1 - e][8] = T[e] === 1;
  for (let e = 8; e < 15; e++) g[8][a - 15 + e] = T[e] === 1;
  let E = a + 4,
    D = ``;
  for (let e = 0; e < a; e++)
    for (let t = 0; t < a; t++) g[e][t] && (D += `M${t + 2},${e + 2}h1v1h-1z `);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${E} ${E}" width="${t}" height="${t}" shape-rendering="crispEdges">
    <rect width="${E}" height="${E}" fill="#ffffff" rx="1"/>
    <path d="${D}" fill="#0f172a"/>
  </svg>`;
}
(R({ method: `GET` })
  .middleware([V])
  .handler(c(`c017b24a4940a916334ff23b3f3461893d7b3f151e06bac76f968dd27c3f187b`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`9bf2bf72fdc24908a9d1452dc071c9cfb062d7350cbf20429dc6f5d739f9772c`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`9450c15293c0a6ae5fe14448bd9f3e0ad58f596f22af371b91f88b98002e414b`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`f06422965368cb200c820397c3202e17a495c2d964e585a6d01ab01406020d27`)),
  R({ method: `POST` })
    .middleware([V])
    .handler(c(`c84c223180fb2eafd850ec15bb0bb0a2f1fcc99cbfef3b1bd46bf901b3a62428`)),
  Zr({ baseUrl: $().url().optional() }),
  Zr({ deviceId: $().uuid(`Invalid device ID`) }),
  Zr({ deviceId: $().uuid(`Invalid device ID`), status: Qr([`active`, `paused`]) }));
var wa = R({ method: `POST` })
    .middleware([V])
    .handler(c(`36ef658e066083fb6a3e500532f934cf58610c245cccd828d0078a067af2ae68`)),
  Ta = R({ method: `GET` })
    .middleware([V])
    .handler(c(`6fef04859ce72ee14cc038604896c7e783cf79c56140d1b1c869787aa323c849`)),
  Ea = R({ method: `POST` })
    .middleware([V])
    .handler(c(`e087f9ee71f23bf39bc0fb779019337b9e24646fd28b76c0aaee803d6c1a3e14`)),
  Da = R({ method: `POST` })
    .middleware([V])
    .handler(c(`ef33137014c4abb8c72f5d3cc83797d1d6f34033df148421574040bd3c6dbe24`)),
  Oa = R({ method: `GET` })
    .middleware([V])
    .handler(c(`0ea22643a946c3563404cc3e647fbf5c8654c96af072f0eccf897c90ba877f28`));
function ka({ open: e, onClose: t }) {
  let [n, r] = (0, I.useState)(`devices`),
    [i, a] = (0, I.useState)([]),
    [o, s] = (0, I.useState)([]),
    [c, l] = (0, I.useState)(!1),
    [u, d] = (0, I.useState)(!1),
    [f, p] = (0, I.useState)(null),
    [m, h] = (0, I.useState)(!1),
    [g, _] = (0, I.useState)(null),
    [v, y] = (0, I.useState)(``),
    b =
      typeof window < `u` &&
      (window.location.hostname === `localhost` || window.location.hostname === `127.0.0.1`);
  (0, I.useEffect)(() => {
    e && x();
  }, [e]);
  let x = async () => {
      l(!0);
      try {
        let [e, t] = await Promise.all([Ta(), Oa()]);
        (a(e), s(t));
      } catch (e) {
        console.error(`[auto-track:load] Error loading data:`, e);
      } finally {
        l(!1);
      }
    },
    S = async () => {
      h(!0);
      try {
        let e = typeof window < `u` ? window.location.origin : void 0;
        b &&
          v.trim() &&
          (e = `http://${v
            .trim()
            .replace(/^https?:\/\//, ``)
            .replace(/\/.*$/, ``)}${window.location.port ? `:${window.location.port}` : ``}`);
        let t = await wa({ data: { baseUrl: e } });
        (p(t), d(!0));
      } catch (e) {
        console.error(`[auto-track:pairing] Failed to generate token:`, e);
      } finally {
        h(!1);
      }
    },
    C = async (e, t) => {
      _(e);
      try {
        (await Da({ data: { deviceId: e, status: t === `active` ? `paused` : `active` } }),
          await x());
      } catch (e) {
        console.error(`[auto-track:toggle] Error toggling status:`, e);
      } finally {
        _(null);
      }
    },
    w = async (e) => {
      if (
        window.confirm(`Disconnect this device? Future payment notifications will be rejected.`)
      ) {
        _(e);
        try {
          (await Ea({ data: { deviceId: e } }), await x());
        } catch (e) {
          console.error(`[auto-track:revoke] Error revoking device:`, e);
        } finally {
          _(null);
        }
      }
    };
  return e
    ? (0, z.jsx)(`div`, {
        className: `fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 animate-fade-in`,
        onClick: t,
        role: `presentation`,
        children: (0, z.jsxs)(`div`, {
          className: `w-full max-w-lg rounded-3xl glass-panel bg-white/95 dark:bg-slate-900/95 border border-white/90 dark:border-slate-800 p-5 sm:p-6 shadow-2xl relative max-h-[90vh] flex flex-col animate-scale-in`,
          onClick: (e) => e.stopPropagation(),
          role: `dialog`,
          "aria-labelledby": `auto-track-modal-title`,
          "aria-modal": `true`,
          children: [
            (0, z.jsxs)(`div`, {
              className: `flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800/80 mb-4`,
              children: [
                (0, z.jsxs)(`div`, {
                  className: `flex items-center gap-2.5`,
                  children: [
                    (0, z.jsx)(`div`, {
                      className: `flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border border-cyan-200/50 dark:border-cyan-800/40`,
                      children: (0, z.jsx)(kt, { className: `h-5 w-5 stroke-[2.2]` }),
                    }),
                    (0, z.jsxs)(`div`, {
                      children: [
                        (0, z.jsx)(`h3`, {
                          id: `auto-track-modal-title`,
                          className: `text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight`,
                          children: `Automatic Spend Tracking`,
                        }),
                        (0, z.jsx)(`p`, {
                          className: `text-xs text-slate-500 dark:text-slate-400 mt-0.5`,
                          children: `Android payment notification companion`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, z.jsx)(`button`, {
                  type: `button`,
                  onClick: t,
                  className: `flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition-colors cursor-pointer`,
                  "aria-label": `Close`,
                  children: (0, z.jsx)(Bt, { className: `h-4 w-4` }),
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/70 mb-4 shrink-0`,
              children: [
                (0, z.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => {
                    (r(`devices`), d(!1));
                  },
                  className: `flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${n === `devices` ? `bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs` : `text-slate-500 hover:text-slate-700 dark:text-slate-400`}`,
                  children: [
                    `Linked Devices (`,
                    i.filter((e) => e.status !== `revoked`).length,
                    `)`,
                  ],
                }),
                (0, z.jsxs)(`button`, {
                  type: `button`,
                  onClick: () => {
                    (r(`logs`), d(!1));
                  },
                  className: `flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${n === `logs` ? `bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs` : `text-slate-500 hover:text-slate-700 dark:text-slate-400`}`,
                  children: [`Sync Activity (`, o.length, `)`],
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: `overflow-y-auto flex-1 pr-0.5 -mr-0.5`,
              children: [
                n === `devices` &&
                  (0, z.jsxs)(`div`, {
                    className: `space-y-4`,
                    children: [
                      u &&
                        f &&
                        (0, z.jsxs)(`div`, {
                          className: `p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 text-center animate-fade-in`,
                          children: [
                            (0, z.jsx)(`h4`, {
                              className: `text-sm font-bold text-slate-900 dark:text-white mb-1`,
                              children: `Scan with BillBuddy Companion`,
                            }),
                            (0, z.jsx)(`p`, {
                              className: `text-xs text-slate-500 dark:text-slate-400 mb-3 max-w-xs mx-auto`,
                              children: `Open BillBuddy Companion on your Android phone, tap "Scan Web QR Code", and align camera.`,
                            }),
                            (0, z.jsx)(`div`, {
                              className: `flex items-center justify-center p-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs max-w-[210px] mx-auto mb-3`,
                              children: (0, z.jsx)(`div`, {
                                dangerouslySetInnerHTML: { __html: Ca(f.qrPayload, 180) },
                              }),
                            }),
                            (0, z.jsx)(`p`, {
                              className: `text-[11px] text-amber-600 dark:text-amber-400 font-medium mb-3`,
                              children: `Single-use token expires in 5 minutes`,
                            }),
                            (0, z.jsxs)(`div`, {
                              className: `flex gap-2 justify-center`,
                              children: [
                                (0, z.jsx)(`button`, {
                                  type: `button`,
                                  onClick: () => d(!1),
                                  className: `px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 cursor-pointer`,
                                  children: `Done / Close QR`,
                                }),
                                (0, z.jsx)(`button`, {
                                  type: `button`,
                                  onClick: x,
                                  className: `px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-cyan-600 text-white hover:bg-cyan-700 cursor-pointer`,
                                  children: `Check Connection`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      !u &&
                        (0, z.jsxs)(`div`, {
                          className: `space-y-2`,
                          children: [
                            b &&
                              (0, z.jsxs)(`div`, {
                                className: `p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/50 text-left`,
                                children: [
                                  (0, z.jsx)(`span`, {
                                    className: `text-[11px] font-bold text-amber-800 dark:text-amber-300 block mb-1`,
                                    children: `Local Wi-Fi Testing (Optional)`,
                                  }),
                                  (0, z.jsx)(`p`, {
                                    className: `text-[11px] text-amber-700/80 dark:text-amber-400 mb-2 leading-relaxed`,
                                    children: `Since BillBuddy is opened on localhost, enter your PC's LAN IP so your phone can reach this server:`,
                                  }),
                                  (0, z.jsx)(`input`, {
                                    type: `text`,
                                    placeholder: `e.g. 192.168.1.45`,
                                    value: v,
                                    onChange: (e) => y(e.target.value),
                                    className: `w-full text-xs px-3 py-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono`,
                                  }),
                                ],
                              }),
                            (0, z.jsxs)(`button`, {
                              type: `button`,
                              onClick: S,
                              disabled: m,
                              className: `w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer active:scale-[0.99] disabled:opacity-60`,
                              children: [
                                (0, z.jsx)(St, { className: `h-4 w-4 stroke-[2.2]` }),
                                (0, z.jsx)(`span`, {
                                  children: m ? `Generating Token...` : `Link Android Phone via QR`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      (0, z.jsxs)(`div`, {
                        className: `p-3.5 rounded-2xl bg-cyan-50/50 dark:bg-cyan-950/30 border border-cyan-100 dark:border-cyan-900/50`,
                        children: [
                          (0, z.jsxs)(`div`, {
                            className: `flex items-center gap-1.5 mb-2`,
                            children: [
                              (0, z.jsx)(le, {
                                className: `h-4 w-4 text-cyan-600 dark:text-cyan-400`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `text-xs font-bold text-slate-800 dark:text-slate-200`,
                                children: `Supported Payment Apps`,
                              }),
                            ],
                          }),
                          (0, z.jsxs)(`div`, {
                            className: `flex flex-wrap gap-1.5`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs`,
                                children: `PhonePe`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs`,
                                children: `Google Pay`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs`,
                                children: `Paytm`,
                              }),
                              (0, z.jsx)(`span`, {
                                className: `px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs`,
                                children: `BOB bob World`,
                              }),
                            ],
                          }),
                          (0, z.jsx)(`p`, {
                            className: `text-[10px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed`,
                            children: `Only outgoing debit expenses enter daily spending. OTPs, passwords, and promotional messages are discarded immediately in memory.`,
                          }),
                        ],
                      }),
                      (0, z.jsxs)(`div`, {
                        className: `space-y-2.5`,
                        children: [
                          (0, z.jsx)(`h4`, {
                            className: `text-xs font-bold uppercase tracking-wider text-slate-400 px-1`,
                            children: `Registered Devices`,
                          }),
                          i.length === 0 &&
                            !c &&
                            (0, z.jsxs)(`div`, {
                              className: `p-6 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800`,
                              children: [
                                (0, z.jsx)(kt, {
                                  className: `h-8 w-8 mx-auto text-slate-300 dark:text-slate-600 mb-2 stroke-[1.5]`,
                                }),
                                (0, z.jsx)(`p`, {
                                  className: `text-xs font-bold text-slate-700 dark:text-slate-300`,
                                  children: `No Android devices linked`,
                                }),
                                (0, z.jsx)(`p`, {
                                  className: `text-[11px] text-slate-400 mt-0.5`,
                                  children: `Install the companion app on your phone and scan the QR code above.`,
                                }),
                              ],
                            }),
                          i.map((e) => {
                            let t = e.status === `revoked`,
                              n = e.status === `paused`,
                              r = e.status === `active`;
                            return (0, z.jsx)(
                              `div`,
                              {
                                className: `p-3.5 rounded-2xl border transition-all ${t ? `bg-slate-50/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60` : `bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/80 shadow-xs`}`,
                                children: (0, z.jsxs)(`div`, {
                                  className: `flex items-center justify-between`,
                                  children: [
                                    (0, z.jsxs)(`div`, {
                                      className: `flex items-center gap-2.5`,
                                      children: [
                                        (0, z.jsx)(`div`, {
                                          className: `flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold ${r ? `bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 border border-emerald-200/60` : n ? `bg-amber-50 dark:bg-amber-950/60 text-amber-600 border border-amber-200/60` : `bg-slate-100 dark:bg-slate-800 text-slate-500`}`,
                                          children: (0, z.jsx)(kt, { className: `h-4 w-4` }),
                                        }),
                                        (0, z.jsxs)(`div`, {
                                          children: [
                                            (0, z.jsxs)(`div`, {
                                              className: `flex items-center gap-1.5`,
                                              children: [
                                                (0, z.jsx)(`span`, {
                                                  className: `text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100`,
                                                  children: e.device_name,
                                                }),
                                                (0, z.jsx)(`span`, {
                                                  className: `text-[10px] font-bold px-1.5 py-0.2 rounded-md uppercase tracking-wider ${r ? `bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300` : n ? `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300` : `bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400`}`,
                                                  children: e.status,
                                                }),
                                              ],
                                            }),
                                            (0, z.jsxs)(`p`, {
                                              className: `text-[11px] text-slate-400 mt-0.5`,
                                              children: [
                                                `Last synced:`,
                                                ` `,
                                                e.last_sync_at
                                                  ? new Date(e.last_sync_at).toLocaleTimeString(
                                                      [],
                                                      { hour: `2-digit`, minute: `2-digit` },
                                                    )
                                                  : `Never`,
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    !t &&
                                      (0, z.jsxs)(`div`, {
                                        className: `flex items-center gap-1`,
                                        children: [
                                          (0, z.jsx)(`button`, {
                                            type: `button`,
                                            onClick: () => C(e.id, e.status),
                                            disabled: g === e.id,
                                            className: `p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer`,
                                            title: r ? `Pause Monitoring` : `Resume Monitoring`,
                                            children: r
                                              ? (0, z.jsx)(rt, { className: `h-4 w-4` })
                                              : (0, z.jsx)(it, {
                                                  className: `h-4 w-4 text-emerald-600`,
                                                }),
                                          }),
                                          (0, z.jsx)(`button`, {
                                            type: `button`,
                                            onClick: () => w(e.id),
                                            disabled: g === e.id,
                                            className: `p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer`,
                                            title: `Disconnect & Revoke`,
                                            children: (0, z.jsx)(At, { className: `h-4 w-4` }),
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                              },
                              e.id,
                            );
                          }),
                        ],
                      }),
                    ],
                  }),
                n === `logs` &&
                  (0, z.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [
                      (0, z.jsxs)(`div`, {
                        className: `flex items-center justify-between px-1 mb-1`,
                        children: [
                          (0, z.jsx)(`span`, {
                            className: `text-xs font-bold text-slate-500 dark:text-slate-400`,
                            children: `Recent Ingestion Events (Privacy-Safe)`,
                          }),
                          (0, z.jsxs)(`button`, {
                            type: `button`,
                            onClick: x,
                            className: `inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer`,
                            children: [(0, z.jsx)(wt, { className: `h-3 w-3` }), `Refresh`],
                          }),
                        ],
                      }),
                      o.length === 0 &&
                        !c &&
                        (0, z.jsx)(`div`, {
                          className: `p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800`,
                          children: (0, z.jsx)(`p`, {
                            className: `text-xs text-slate-500 dark:text-slate-400`,
                            children: `No payment notification events received yet.`,
                          }),
                        }),
                      o.map((e) => {
                        let t = e.status === `imported`,
                          n = e.status === `duplicate`,
                          r = e.status === `ignored_credit`;
                        return (
                          e.status,
                          (0, z.jsx)(
                            `div`,
                            {
                              className: `p-3 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between shadow-2xs`,
                              children: (0, z.jsxs)(`div`, {
                                children: [
                                  (0, z.jsxs)(`div`, {
                                    className: `flex items-center gap-2`,
                                    children: [
                                      (0, z.jsx)(`span`, {
                                        className: `text-xs font-bold text-slate-800 dark:text-slate-100`,
                                        children: e.package_name
                                          .replace(`com.`, ``)
                                          .replace(`.app`, ``),
                                      }),
                                      (0, z.jsx)(`span`, {
                                        className: `text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${t ? `bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300` : n ? `bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300` : r ? `bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400` : `bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300`}`,
                                        children: e.status.replace(`_`, ` `),
                                      }),
                                    ],
                                  }),
                                  (0, z.jsxs)(`p`, {
                                    className: `text-[10px] text-slate-400 mt-0.5`,
                                    children: [
                                      new Date(e.created_at).toLocaleString(),
                                      e.error_reason && ` • ${e.error_reason}`,
                                    ],
                                  }),
                                ],
                              }),
                            },
                            e.id,
                          )
                        );
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
      })
    : null;
}
function Aa() {
  let { user: e } = hn(),
    { snapshot: t, today: n, loading: r, error: i, reload: a, actions: o } = bi(),
    [s, c] = (0, I.useState)(`bills`),
    [l, u] = (0, I.useState)(`remaining`),
    [d, f] = (0, I.useState)(n),
    [p, m] = (0, I.useState)(!1),
    [h, g] = (0, I.useState)(!1),
    [v, y] = (0, I.useState)(!1),
    [b, x] = (0, I.useState)(null),
    [S, C] = (0, I.useState)(null),
    [w, T] = (0, I.useState)(!1),
    [E, D] = (0, I.useState)(!1),
    [O, k] = (0, I.useState)(null),
    [j, M] = (0, I.useState)(null),
    [ee, te] = (0, I.useState)(null),
    [N, ne] = (0, I.useState)(!1),
    P = t.profile?.full_name?.trim(),
    re = (0, I.useMemo)(
      () =>
        (t.spends && t.spends.length > 0
          ? t.spends
          : (t.transactions || [])
              .filter((e) => e.type === `expense`)
              .map((e) => ({
                id: e.id,
                user_id: e.user_id,
                name: e.description || e.category || `Expense`,
                amount: Number(e.amount) || 0,
                spend_date: e.date,
                notes: e.notes ?? null,
                source: e.payment_method === `cash` ? `cash` : `bank`,
                created_at: e.created_at,
              }))
        )
          .filter((e) => e.spend_date === d)
          .sort((e, t) => (t.created_at || ``).localeCompare(e.created_at || ``)),
      [t.spends, t.transactions, d],
    ),
    ie = (0, I.useMemo)(() => fn(t.occurrences, n), [t.occurrences, n]),
    oe = (0, I.useMemo)(() => {
      let e = new Map();
      for (let n of t.bills) e.set(n.id, n);
      return e;
    }, [t.bills]),
    se = (0, I.useMemo)(() => {
      let e = [...ie.filter((e) => !e.isSettled)].sort(pn),
        t = new Set(),
        n = [];
      for (let r of e) r.isRecurring ? t.has(r.billId) || (t.add(r.billId), n.push(r)) : n.push(r);
      return n;
    }, [ie]),
    ce = (0, I.useMemo)(
      () => se.reduce((e, t) => e + (Number.isFinite(t.amount) ? t.amount : 0), 0),
      [se],
    ),
    F = se.length,
    le = (0, I.useMemo)(() => ie.filter((e) => e.isSettled), [ie]),
    ue = (0, I.useMemo)(
      () => le.reduce((e, t) => e + (Number.isFinite(t.amount) ? t.amount : 0), 0),
      [le],
    ),
    de = le.length,
    fe = (0, I.useMemo)(
      () =>
        l === `completed`
          ? [...le].sort((e, t) => t.dueDate.localeCompare(e.dueDate))
          : [...se].sort(pn),
      [l, le, se],
    ),
    L = async (e) => {
      try {
        (O
          ? (await o.updateBill({ ...e, id: O.id }), _.success(`Bill updated successfully`))
          : (await o.createBill(e), _.success(`Bill added successfully`)),
          k(null),
          D(!1));
      } catch (e) {
        throw (_.error(Wt(e)), e);
      }
    },
    pe = async (e) => {
      if (!N)
        try {
          (ne(!0),
            M(null),
            await o.recordPayment({
              occurrence_id: e.id,
              amount: e.amount,
              paid_on: n,
              payment_method: `other`,
            }),
            _.success(`${e.title} marked as completed`));
        } catch (e) {
          _.error(Wt(e));
        } finally {
          ne(!1);
        }
    },
    me = async () => {
      if (!(!ee || N)) {
        ne(!0);
        try {
          (await o.deleteBill(ee.billId),
            _.success(`Bill deleted successfully`),
            te(null),
            j?.id === ee.id && M(null));
        } catch (e) {
          _.error(Wt(e));
        } finally {
          ne(!1);
        }
      }
    },
    he = async (e) => {
      try {
        (b
          ? (await o.updateSpend({ ...e, id: b.id }), _.success(`Spend updated successfully`))
          : (await o.createSpend(e), _.success(`Spend added successfully`)),
          e.spend_date && e.spend_date !== d && f(e.spend_date),
          x(null),
          m(!1));
      } catch (e) {
        throw (_.error(Wt(e)), e);
      }
    },
    ge = async () => {
      if (!(!S || N)) {
        ne(!0);
        try {
          (await o.deleteSpend(S.id), _.success(`Spend deleted successfully`), C(null));
        } catch (e) {
          _.error(Wt(e));
        } finally {
          ne(!1);
        }
      }
    };
  return (0, z.jsxs)(`section`, {
    className: `flex flex-col gap-4 w-full`,
    "aria-label": `BillBuddy Home`,
    children: [
      (0, z.jsxs)(`header`, {
        className: `flex items-center justify-between pt-2 pb-1`,
        children: [
          (0, z.jsxs)(`div`, {
            className: `flex items-center gap-2.5`,
            children: [
              (0, z.jsx)(`div`, {
                className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/60 overflow-hidden p-1`,
                children: (0, z.jsx)(`img`, {
                  src: `/billbuddy-icon.png`,
                  alt: `BillBuddy`,
                  className: `h-full w-full object-contain animate-gentle-float`,
                }),
              }),
              (0, z.jsxs)(`div`, {
                children: [
                  (0, z.jsx)(`div`, {
                    className: `flex items-center gap-1.5`,
                    children: (0, z.jsx)(`span`, {
                      className: `text-xs font-bold tracking-wider uppercase text-blue-600`,
                      children: `BillBuddy`,
                    }),
                  }),
                  (0, z.jsxs)(`div`, {
                    className: `flex items-center gap-2 flex-wrap`,
                    children: [
                      (0, z.jsx)(`h1`, {
                        className: `text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-tight`,
                        children: P ? `Hi, ${P}` : `Hi there`,
                      }),
                      !P &&
                        (0, z.jsx)(`button`, {
                          type: `button`,
                          onClick: () => {
                            document
                              .querySelector(`button[aria-label="User account menu"]`)
                              ?.click();
                          },
                          className: `text-[11px] font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100/70 px-2 py-0.5 rounded-full transition-colors cursor-pointer`,
                          title: `Click to set your display name`,
                          children: `+ Add name`,
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, z.jsx)(`div`, { className: `flex items-center gap-2`, children: (0, z.jsx)(ta, {}) }),
        ],
      }),
      s === `bills`
        ? (0, z.jsxs)(`div`, {
            id: `bills-panel`,
            role: `tabpanel`,
            "aria-label": `Bills Section`,
            className: `flex flex-col gap-4 animate-fade-in`,
            children: [
              (0, z.jsxs)(`div`, {
                className: `glass-panel rounded-3xl p-4 sm:p-5 border border-white/90 shadow-[0_10px_30px_-8px_rgba(15,39,66,0.06)] relative overflow-hidden`,
                children: [
                  (0, z.jsx)(`div`, {
                    className: `absolute -top-12 -right-12 w-32 h-32 rounded-full bg-blue-400/10 blur-2xl pointer-events-none`,
                    "aria-hidden": `true`,
                  }),
                  (0, z.jsxs)(`div`, {
                    className: `grid grid-cols-2 divide-x divide-slate-200/80`,
                    children: [
                      (0, z.jsxs)(`button`, {
                        type: `button`,
                        onClick: () => u(`remaining`),
                        className: `text-left pr-3 sm:pr-4 rounded-2xl p-1.5 -m-1.5 transition-all cursor-pointer ${l === `remaining` ? `bg-blue-50/70 ring-1 ring-blue-200/60` : `hover:bg-slate-50/60`}`,
                        "aria-label": `Filter Remaining Bills`,
                        "aria-pressed": l === `remaining`,
                        children: [
                          (0, z.jsxs)(`div`, {
                            className: `flex items-center gap-1.5 mb-1`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600`,
                                children: (0, z.jsx)(at, { className: `h-3 w-3 stroke-[2.5]` }),
                              }),
                              (0, z.jsx)(`span`, {
                                className: `text-[11px] font-semibold tracking-wide uppercase text-slate-500`,
                                children: `Remaining`,
                              }),
                            ],
                          }),
                          (0, z.jsx)(`p`, {
                            className: `text-xl sm:text-2xl font-bold tracking-tight tabular-nums text-slate-900`,
                            children: A(ce),
                          }),
                          (0, z.jsxs)(`p`, {
                            className: `text-xs text-slate-500 mt-0.5 font-medium`,
                            children: [F, ` `, F === 1 ? `bill` : `bills`, ` due`],
                          }),
                        ],
                      }),
                      (0, z.jsxs)(`button`, {
                        type: `button`,
                        onClick: () => u(`completed`),
                        className: `text-left pl-3 sm:pr-2 sm:pl-4 rounded-2xl p-1.5 -my-1.5 -mr-1.5 transition-all cursor-pointer ${l === `completed` ? `bg-emerald-50/70 ring-1 ring-emerald-200/60` : `hover:bg-slate-50/60`}`,
                        "aria-label": `Filter Completed Bills`,
                        "aria-pressed": l === `completed`,
                        children: [
                          (0, z.jsxs)(`div`, {
                            className: `flex items-center gap-1.5 mb-1`,
                            children: [
                              (0, z.jsx)(`span`, {
                                className: `flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600`,
                                children: (0, z.jsx)(ae, { className: `h-3 w-3 stroke-[2.5]` }),
                              }),
                              (0, z.jsx)(`span`, {
                                className: `text-[11px] font-semibold tracking-wide uppercase text-slate-500`,
                                children: `Completed`,
                              }),
                            ],
                          }),
                          (0, z.jsx)(`p`, {
                            className: `text-xl sm:text-2xl font-bold tracking-tight tabular-nums text-slate-900`,
                            children: A(ue),
                          }),
                          (0, z.jsxs)(`p`, {
                            className: `text-xs text-slate-500 mt-0.5 font-medium`,
                            children: [de, ` `, de === 1 ? `bill` : `bills`, ` paid`],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, z.jsxs)(`div`, {
                className: `relative flex items-center p-2 rounded-full glass-nav bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/80 dark:border-slate-800/80 shadow-[0_16px_40px_-6px_rgba(15,35,75,0.18)] gap-2 select-none`,
                role: `tablist`,
                "aria-label": `Bill status filter`,
                children: [
                  (0, z.jsx)(`div`, {
                    className: `absolute top-2 bottom-2 w-[calc(50%-0.75rem)] rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 shadow-[0_10px_25px_-4px_rgba(79,70,229,0.5),0_4px_10px_-2px_rgba(37,99,235,0.35)] border border-white/30 transition-transform duration-250 ease-out pointer-events-none motion-reduce:transition-none ${l === `remaining` ? `left-2 translate-x-0` : `left-2 translate-x-[calc(100%+0.5rem)]`}`,
                    "aria-hidden": `true`,
                    children: (0, z.jsx)(`span`, {
                      className: `absolute inset-x-3 top-0.5 h-3 rounded-full bg-gradient-to-b from-white/35 to-transparent pointer-events-none`,
                      "aria-hidden": `true`,
                    }),
                  }),
                  (0, z.jsxs)(`button`, {
                    type: `button`,
                    role: `tab`,
                    "aria-selected": l === `remaining`,
                    onClick: () => u(`remaining`),
                    className: `relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-full min-h-[44px] text-xs sm:text-[13px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-2 active:scale-[0.98] ${l === `remaining` ? `text-white font-bold` : `text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/40`}`,
                    children: [
                      (0, z.jsx)(at, {
                        className: `w-[18px] h-[18px] stroke-[2.3] shrink-0 transition-transform duration-200 ${l === `remaining` ? `scale-105 text-white` : `opacity-80`}`,
                      }),
                      (0, z.jsx)(`span`, { className: `truncate`, children: `Remaining` }),
                      (0, z.jsx)(`span`, {
                        className: `text-[11px] px-2 py-0.5 rounded-full font-bold transition-all shrink-0 ${l === `remaining` ? `bg-white/25 text-white border border-white/30 backdrop-blur-xs shadow-xs` : `bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-slate-700/50`}`,
                        children: F,
                      }),
                    ],
                  }),
                  (0, z.jsxs)(`button`, {
                    type: `button`,
                    role: `tab`,
                    "aria-selected": l === `completed`,
                    onClick: () => u(`completed`),
                    className: `relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-full min-h-[44px] text-xs sm:text-[13px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-2 active:scale-[0.98] ${l === `completed` ? `text-white font-bold` : `text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/40`}`,
                    children: [
                      (0, z.jsx)(ae, {
                        className: `w-[18px] h-[18px] stroke-[2.3] shrink-0 transition-transform duration-200 ${l === `completed` ? `scale-105 text-white` : `opacity-80`}`,
                      }),
                      (0, z.jsx)(`span`, { className: `truncate`, children: `Completed` }),
                      (0, z.jsx)(`span`, {
                        className: `text-[11px] px-2 py-0.5 rounded-full font-bold transition-all shrink-0 ${l === `completed` ? `bg-white/25 text-white border border-white/30 backdrop-blur-xs shadow-xs` : `bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-slate-700/50`}`,
                        children: de,
                      }),
                    ],
                  }),
                ],
              }),
              (0, z.jsxs)(`div`, {
                className: `flex flex-col gap-2.5 mt-0.5`,
                children: [
                  (0, z.jsx)(`div`, {
                    className: `flex items-center justify-between px-1`,
                    children: (0, z.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [
                        (0, z.jsx)(`h2`, {
                          className: `text-sm sm:text-base font-bold text-slate-900`,
                          children: l === `completed` ? `Completed Bills` : `Remaining Bills`,
                        }),
                        (0, z.jsx)(`span`, {
                          className: `text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700`,
                          children: fe.length,
                        }),
                      ],
                    }),
                  }),
                  i &&
                    (0, z.jsxs)(`div`, {
                      className: `rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 flex items-center justify-between`,
                      children: [
                        (0, z.jsxs)(`div`, {
                          className: `flex items-center gap-2`,
                          children: [
                            (0, z.jsx)(tt, { className: `h-4 w-4 shrink-0 text-rose-600` }),
                            (0, z.jsx)(`span`, { children: i || `Unable to refresh bills.` }),
                          ],
                        }),
                        (0, z.jsx)(`button`, {
                          type: `button`,
                          onClick: () => a(),
                          className: `px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-semibold cursor-pointer`,
                          children: `Retry`,
                        }),
                      ],
                    }),
                  r && (0, z.jsx)(Wi, {}),
                  !r &&
                    fe.length === 0 &&
                    (0, z.jsxs)(`div`, {
                      className: `glass-card rounded-3xl p-8 border border-white/80 text-center flex flex-col items-center justify-center my-4`,
                      children: [
                        (0, z.jsx)(`div`, {
                          className: `flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 mb-3`,
                          children: (0, z.jsx)(Xe, { className: `h-6 w-6 stroke-[1.8]` }),
                        }),
                        (0, z.jsx)(`h3`, {
                          className: `text-sm font-bold text-slate-900 mb-1`,
                          children:
                            l === `completed` ? `No completed bills yet` : `No remaining bills due`,
                        }),
                        (0, z.jsx)(`p`, {
                          className: `text-xs text-slate-500 max-w-xs mb-4`,
                          children:
                            l === `completed`
                              ? `Bills you mark as completed will appear here for your records.`
                              : `Add your electricity, internet, rent, or credit card bills to receive timely reminders.`,
                        }),
                        l === `remaining` &&
                          (0, z.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => {
                              (k(null), D(!0));
                            },
                            className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-transform active:scale-95 cursor-pointer`,
                            children: [
                              (0, z.jsx)(xt, { className: `h-4 w-4 stroke-[2.5]` }),
                              (0, z.jsx)(`span`, { children: `Add Your First Bill` }),
                            ],
                          }),
                      ],
                    }),
                  !r &&
                    fe.length > 0 &&
                    (0, z.jsx)(`div`, {
                      className: `flex flex-col gap-2.5`,
                      children: fe.map((e, t) =>
                        (0, z.jsx)(
                          ji,
                          { index: t, occurrence: e, today: n, onSelect: (e) => M(e) },
                          e.id,
                        ),
                      ),
                    }),
                ],
              }),
            ],
          })
        : (0, z.jsx)(`div`, {
            id: `spends-panel`,
            role: `tabpanel`,
            "aria-label": `Spends Section`,
            children: (0, z.jsx)(ia, {
              selectedDate: d,
              onDateChange: (e) => f(e),
              today: n,
              spends: re,
              loading: r,
              onAddSpend: () => {
                (x(null), m(!0));
              },
              onEditSpend: (e) => {
                (x(e), m(!0));
              },
              onDeleteSpend: (e) => C(e),
              onImportStatement: () => g(!0),
              onOpenAutoTracking: () => y(!0),
            }),
          }),
      (0, z.jsx)(Ri, {
        activeSection: s,
        onSelectSection: (e) => c(e),
        onOpenAddChoice: () => T(!0),
      }),
      (0, z.jsx)(Ni, {
        open: !!j,
        occurrence: j,
        bill: j ? oe.get(j.billId) : null,
        today: n,
        working: N,
        onClose: () => M(null),
        onPay: (e) => void pe(e),
        onEdit: (e) => {
          (M(null), k(e), D(!0));
        },
        onDelete: (e) => {
          (M(null), te(e));
        },
      }),
      (0, z.jsx)(Li, {
        open: E,
        bill: O,
        onClose: () => {
          (D(!1), k(null));
        },
        onSubmit: L,
      }),
      (0, z.jsx)(Vi, {
        open: !!ee,
        title: `Delete bill?`,
        message: `Are you sure you want to delete ${ee?.title ?? `this bill`}? All pending reminders will be cancelled.`,
        busy: N,
        onCancel: () => te(null),
        onConfirm: () => void me(),
      }),
      (0, z.jsx)(na, {
        open: w,
        onClose: () => T(!1),
        onSelectAddBill: () => {
          (c(`bills`), k(null), D(!0));
        },
        onSelectAddSpend: () => {
          (c(`spends`), x(null), m(!0));
        },
        onSelectImportStatement: () => {
          (c(`spends`), g(!0));
        },
        onSelectAutoTracking: () => {
          (c(`spends`), y(!0));
        },
      }),
      (0, z.jsx)(aa, {
        open: p,
        spend: b,
        defaultDate: d,
        today: n,
        onClose: () => {
          (m(!1), x(null));
        },
        onSubmit: he,
      }),
      (0, z.jsx)(ha, {
        open: h,
        onClose: () => g(!1),
        onImportSuccess: async () => {
          await a();
        },
      }),
      (0, z.jsx)(ka, {
        open: v,
        onClose: () => {
          (y(!1), a());
        },
      }),
      (0, z.jsx)(Vi, {
        open: !!S,
        title: `Delete spend?`,
        message: `Are you sure you want to delete ${S?.name ?? `this spend`} of ₹${S?.amount ?? 0}?`,
        busy: N,
        onCancel: () => C(null),
        onConfirm: () => void ge(),
      }),
    ],
  });
}
function ja({ message: e = `Loading...` }) {
  return (0, z.jsxs)(`div`, {
    className: `fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 antialiased select-none`,
    role: `status`,
    "aria-live": `polite`,
    "aria-label": `Loading BillBuddy`,
    children: [
      (0, z.jsx)(`div`, {
        className: `pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-orange-100/40 via-blue-50/50 to-indigo-100/40 blur-3xl`,
        "aria-hidden": `true`,
      }),
      (0, z.jsxs)(`div`, {
        className: `relative z-10 flex flex-col items-center text-center`,
        children: [
          (0, z.jsx)(`div`, {
            className: `animate-fade-in flex items-center justify-center`,
            children: (0, z.jsx)(`img`, {
              src: `/billbuddy-logo.png`,
              alt: `BillBuddy — build by Eesub labs`,
              className: `w-[280px] sm:w-[340px] max-w-[85vw] h-auto object-contain drop-shadow-sm`,
              loading: `eager`,
              decoding: `async`,
            }),
          }),
          (0, z.jsxs)(`div`, {
            className: `mt-8 flex flex-col items-center gap-2.5`,
            children: [
              (0, z.jsx)(`div`, {
                className: `h-1.5 w-32 overflow-hidden rounded-full bg-slate-100`,
                children: (0, z.jsx)(`div`, {
                  className: `h-full w-1/3 rounded-full bg-gradient-to-r from-orange-500 via-indigo-600 to-blue-500 animate-pulse`,
                  style: { animation: `shimmerSlide 1.4s ease-in-out infinite` },
                }),
              }),
              (0, z.jsx)(`span`, {
                className: `text-xs font-medium text-slate-400 tracking-wide`,
                children: e,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Ma({ children: e }) {
  let { loading: t, isAuthenticated: n } = hn();
  return t
    ? (0, z.jsx)(ja, { message: `Checking session...` })
    : n
      ? (0, z.jsx)(z.Fragment, { children: e })
      : (0, z.jsx)(w, { to: `/login`, replace: !0 });
}
var Na = () => (0, z.jsx)(Ma, { children: (0, z.jsx)(Ht, { children: (0, z.jsx)(Aa, {}) }) });
export { Na as component };
