import { J as e, S as t, X as n, Y as r, Z as i, q as a } from "./exports-6b6bM4Be.js";
import { Transition as o, computed as s, createBlock as c, createCommentVNode as l, createElementBlock as u, createElementVNode as d, defineComponent as f, getCurrentInstance as p, onBeforeUnmount as m, onMounted as h, openBlock as g, ref as _, renderSlot as v, toDisplayString as y, watch as b, withCtx as x } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/index6.js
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
}), C = ["data-markstream-mode", "data-markstream-pending"], w = ["innerHTML"], T = {
	key: 1,
	class: "math-inline math-inline--fallback"
}, E = {
	class: "math-inline__loading",
	role: "status",
	"aria-live": "polite"
}, D = /* @__PURE__ */ t(/* @__PURE__ */ f({
	__name: "MathInlineNode",
	props: { node: {} },
	setup(t) {
		let f = t, D = _(null), O = s(() => f.node.markup === "$$"), k = s(() => r(f.node.content)), A = p()?.vnode.el?.nodeType === 1, j = function() {
			if (!f.node.content) return {
				html: "",
				text: f.node.loading ? "" : f.node.raw,
				loading: f.node.loading
			};
			if (f.node.loading) return {
				html: "",
				text: "",
				loading: !0
			};
			let e = n();
			if (!e) {
				let e = typeof window > "u" || A;
				return {
					html: "",
					text: e ? f.node.raw : "",
					loading: !e
				};
			}
			try {
				let t = e.renderToString(k.value, {
					throwOnError: !1,
					displayMode: O.value
				});
				return i(k.value, O.value, t), {
					html: t,
					text: "",
					loading: !1
				};
			} catch {
				return {
					html: "",
					text: f.node.loading ? "" : f.node.raw,
					loading: f.node.loading
				};
			}
		}(), M = _(j.html), N = _(j.text), P = !1, F = 0, I = !1, L = null, R = _(j.loading), z = _(!1);
		function B(e) {
			e != null && e !== F || (z.value = !1);
		}
		function V() {
			return S(this, null, function* () {
				if (I) return;
				L &&= (L.abort(), null);
				let t = ++F;
				if (!f.node.content) return B(), M.value = "", N.value = f.node.loading ? "" : f.node.raw, R.value = f.node.loading, void (P = !1);
				let n = new AbortController();
				L = n, z.value = !0, I || t !== F || n.signal.aborted ? B(t) : e(k.value, O.value, {
					timeout: 1500,
					waitTimeout: 1500,
					maxRetries: 8,
					signal: n.signal
				}).then((e) => {
					I || t !== F || (M.value = e, N.value = "", R.value = !1, P = !0);
				}).catch((e) => S(null, null, function* () {
					if (I || t !== F) return;
					let n = e?.code || e?.name, r = n === "KATEX_DISABLED";
					if (n === "WORKER_INIT_ERROR" || e?.fallbackToRenderer || (n === "WORKER_BUSY" || n === "WORKER_TIMEOUT") && !f.node.loading) {
						let e = yield a();
						if (I || t !== F) return;
						if (e) {
							try {
								let t = e.renderToString(k.value, {
									throwOnError: f.node.loading,
									displayMode: O.value
								});
								M.value = t, N.value = "", R.value = !1, P = !0, i(k.value, O.value, t);
							} catch {}
							return;
						}
					}
					if (r || !f.node.loading) return R.value = !1, M.value = "", void (N.value = f.node.raw);
					P || (R.value = !0);
				})).finally(() => {
					I || B(t);
				});
			});
		}
		j.html && (P = !0);
		let H = null, U = `${r(f.node.content)}\0${f.node.markup ?? ""}\0${f.node.loading ? "1" : "0"}`;
		return b(() => [
			f.node.content,
			f.node.loading,
			f.node.raw,
			f.node.markup
		], () => {
			(function() {
				let e = r(f.node.content), t = !0 === f.node.loading, n = `${e}\0${f.node.markup ?? ""}\0${t ? "1" : "0"}`;
				if (n !== U) {
					if (U = n, !t) return H != null && (clearTimeout(H), H = null), void V();
					H ??= setTimeout(() => {
						H = null, V();
					}, 32);
				}
			})();
		}), h(() => {
			M.value || V();
		}), m(() => {
			I = !0, H != null && (clearTimeout(H), H = null), L &&= (L.abort(), null);
		}), (e, t) => (g(), u("span", {
			ref_key: "containerEl",
			ref: D,
			class: "math-inline-wrapper",
			"data-markstream-math": "inline",
			"data-markstream-mode": M.value ? "katex" : N.value ? "fallback" : "loading",
			"data-markstream-pending": z.value ? "true" : void 0
		}, [M.value ? (g(), u("span", {
			key: 0,
			class: "math-inline",
			innerHTML: M.value
		}, null, 8, w)) : N.value ? (g(), u("span", T, y(N.value), 1)) : R.value ? (g(), c(o, {
			key: 2,
			name: "table-node-fade"
		}, {
			default: x(() => [d("span", E, [v(e.$slots, "loading", { isLoading: R.value }, () => [t[0] ||= d("span", {
				class: "math-inline__spinner animate-spin",
				"aria-hidden": "true"
			}, null, -1), t[1] ||= d("span", { class: "sr-only" }, "Loading", -1)], !0)])]),
			_: 3
		})) : l("", !0)], 8, C));
	}
}), [["__scopeId", "data-v-73d5e320"]]);
D.install = (e) => {
	e.component(D.__name, D);
};
export { D as default };
