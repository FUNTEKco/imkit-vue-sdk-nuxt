import { E as e, J as t, S as n, X as r, Y as i, Z as a, at as o, j as s, q as c } from "./exports-6b6bM4Be.js";
import { Transition as ee, computed as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createVNode as p, defineComponent as m, getCurrentInstance as h, inject as g, nextTick as _, normalizeClass as v, normalizeStyle as te, onBeforeUnmount as ne, onMounted as re, openBlock as y, ref as b, toDisplayString as ie, watch as x, withCtx as ae } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/index5.js
var S = (e, t, n) => new Promise((r, i) => {
	var a = (e) => {
		try {
			s(n.next(e));
		} catch (e) {
			i(e);
		}
	}, o = (e) => {
		try {
			s(n.throw(e));
		} catch (e) {
			i(e);
		}
	}, s = (e) => e.done ? r(e.value) : Promise.resolve(e.value).then(a, o);
	s((n = n.apply(e, t)).next());
}), oe = ["data-markstream-mode", "data-markstream-pending"], se = {
	key: 0,
	class: "math-loading-overlay"
}, C = ["innerHTML"], w = {
	key: 1,
	class: "math-block__fallback text-left"
}, T = /* @__PURE__ */ n(/* @__PURE__ */ m({
	__name: "MathBlockNode",
	props: {
		node: {},
		indexKey: {},
		cacheScope: {}
	},
	setup(n) {
		let m = n, T = b(null), E = g(o, null), D = l(() => i(m.node.content)), O = h()?.vnode.el?.nodeType === 1, k = l(() => s(m, {})), A = function() {
			if (!m.node.content) return {
				html: "",
				text: m.node.raw,
				loading: !1
			};
			if (m.node.loading) return {
				html: "",
				text: "",
				loading: !0
			};
			let e = r();
			if (!e) {
				let e = typeof window > "u" || O;
				return {
					html: "",
					text: e ? m.node.raw : "",
					loading: !e
				};
			}
			try {
				let t = e.renderToString(D.value, {
					throwOnError: !1,
					displayMode: !0
				});
				return a(D.value, !0, t), {
					html: t,
					text: "",
					loading: !1
				};
			} catch {
				return {
					html: "",
					text: m.node.loading ? "" : m.node.raw,
					loading: m.node.loading
				};
			}
		}(), j = b(A.html), M = b(A.text), N = !1, P = 0, F = !1, I = null, L = e(), R = null, z = "", B = b(A.loading), V = b(!1), H = b(G());
		function U(e) {
			e != null && e !== P || (V.value = !1);
		}
		function W() {
			if (m.indexKey == null) return "";
			let e = m.cacheScope ?? L?.scope;
			return `${e != null && String(e).length > 0 ? `${String(e)}:` : ""}math-block:${String(m.indexKey)}`;
		}
		function G() {
			var e;
			let t = W();
			return t && (e = L?.cache.get(t)) != null ? e : 0;
		}
		function K() {
			if (H.value === 0) return;
			H.value = 0;
			let e = W();
			e && L?.cache.set(e, 0);
		}
		function q(e) {
			if (j.value) return void K();
			if (!Number.isFinite(e) || e <= 0) return;
			let t = Math.max(H.value, e);
			if (t === H.value) return;
			H.value = t;
			let n = W();
			n && L?.cache.set(n, t);
		}
		function J() {
			_(() => {
				q(T.value?.offsetHeight ?? 0);
			});
		}
		function Y() {
			let e = z;
			E && e && (z = "", E.markSettled(e));
		}
		function X() {
			return S(this, null, function* () {
				if (F) return Y(), void U();
				I &&= (I.abort(), null);
				let e = ++P;
				if (!m.node.content) return Y(), U(), B.value = !1, j.value = "", M.value = m.node.raw, N = !1, void J();
				let n = new AbortController();
				I = n, V.value = !0, F || e !== P || n.signal.aborted ? F || U(e) : (function() {
					let e = k.value;
					E && e && z !== e && (z && E.markSettled(z), z = e, E.markPending(e));
				}(), t(D.value, !0, {
					timeout: 3e3,
					waitTimeout: 2e3,
					maxRetries: 8,
					signal: n.signal
				}).then((t) => {
					F || e !== P || (j.value = t, M.value = "", N = !0, B.value = !1, K(), J());
				}).catch((t) => S(null, null, function* () {
					if (F || e !== P) return;
					let n = t?.code || t?.name, r = n === "KATEX_DISABLED";
					if (n === "WORKER_INIT_ERROR" || t?.fallbackToRenderer || (n === "WORKER_BUSY" || n === "WORKER_TIMEOUT") && !m.node.loading) {
						let t = yield c();
						if (F || e !== P) return;
						if (t) {
							try {
								let e = t.renderToString(D.value, {
									throwOnError: m.node.loading,
									displayMode: !0
								});
								j.value = e, M.value = "", N = !0, B.value = !1, K(), J(), a(D.value, !0, e);
							} catch {}
							return;
						}
					}
					if (r || !m.node.loading) return B.value = !1, j.value = "", M.value = m.node.raw, void J();
					N || (B.value = !0);
				})).finally(() => {
					F || e !== P || (U(e), function() {
						let e = z;
						E && e && (z = "", _(() => {
							if (!F) {
								let t = T.value?.offsetHeight ?? 0;
								t > 0 && E.reportHeight(e, t);
							}
							E.markSettled(e);
						}));
					}());
				}));
			});
		}
		A.html && (N = !0), A.html && K();
		let ce = [
			{
				family: "$$",
				open: "$$",
				close: "$$"
			},
			{
				family: "\\[]",
				open: "\\[",
				close: "\\]"
			},
			{
				family: "\\[]",
				open: "\\[",
				close: "]"
			},
			{
				family: "[]",
				open: "[",
				close: "\\]"
			},
			{
				family: "[]",
				open: "[",
				close: "]"
			},
			{
				family: "\\()",
				open: "\\(",
				close: "\\)"
			},
			{
				family: "$",
				open: "$",
				close: "$"
			}
		];
		function Z(e, t) {
			return function(e) {
				let t = String(e ?? "");
				for (let { family: e, open: n, close: r } of ce) if ((n !== "$" || !t.startsWith("$$") && !t.endsWith("$$")) && t.length >= n.length + r.length && t.startsWith(n) && t.endsWith(r)) return {
					family: e,
					inner: t.slice(n.length, t.length - r.length),
					trusted: !0
				};
				return null;
			}(e) || {
				family: "content",
				inner: String(t ?? ""),
				trusted: !1
			};
		}
		let Q = null, $ = `${D.value}\0${m.node.loading ? "1" : "0"}`;
		return x(() => [
			m.node.content,
			m.node.loading,
			m.node.raw
		], ([e, , t], [n, , r]) => {
			var i, a;
			i = Z(r, n), a = Z(t, e), i.inner === "" || i.family === a.family && (i.trusted && a.trusted ? a.inner.startsWith(i.inner) : a.inner === i.inner) || K(), function() {
				let e = D.value, t = !0 === m.node.loading, n = `${e}\0${t ? "1" : "0"}`;
				if (n !== $) {
					if ($ = n, !t) return Q != null && (clearTimeout(Q), Q = null), void X();
					Q ??= setTimeout(() => {
						Q = null, X();
					}, 32);
				}
			}();
		}, { flush: "post" }), x([() => m.indexKey, () => m.cacheScope], () => {
			H.value = G(), J();
		}), re(() => {
			typeof ResizeObserver < "u" && T.value && (R = new ResizeObserver(() => {
				q(T.value?.offsetHeight ?? 0);
			}), R.observe(T.value)), J(), j.value || X();
		}), ne(() => {
			F = !0, Q != null && (clearTimeout(Q), Q = null), Y(), I &&= (I.abort(), null), R?.disconnect(), R = null;
		}), (e, t) => (y(), d("div", {
			ref_key: "containerEl",
			ref: T,
			class: "math-block text-center overflow-x-auto relative",
			"data-markstream-math": "block",
			"data-markstream-mode": j.value ? "katex" : M.value ? "fallback" : "loading",
			"data-markstream-pending": V.value ? "true" : void 0,
			style: te(H.value ? { minHeight: `${H.value}px` } : void 0)
		}, [p(ee, { name: "math-fade" }, {
			default: ae(() => [!B.value || j.value || M.value ? u("", !0) : (y(), d("div", se, [...t[0] ||= [f("div", { class: "math-loading-spinner" }, null, -1)]]))]),
			_: 1
		}), j.value ? (y(), d("div", {
			key: 0,
			class: v(["math-block__content", { "math-rendering": B.value }]),
			innerHTML: j.value
		}, null, 10, C)) : M.value ? (y(), d("pre", w, ie(M.value), 1)) : (y(), d("div", {
			key: 2,
			class: v(["math-block__content", { "math-rendering": B.value }])
		}, null, 2))], 12, oe));
	}
}), [["__scopeId", "data-v-af54c877"]]);
T.install = (e) => {
	e.component(T.__name, T);
};
export { T as default };
