import { S as e } from "./exports-6b6bM4Be.js";
import { Teleport as t, Transition as n, createBlock as r, createElementVNode as i, createTextVNode as a, createVNode as o, defineComponent as s, nextTick as c, normalizeClass as l, normalizeStyle as u, onBeforeUnmount as d, openBlock as f, ref as p, toDisplayString as m, vShow as h, watch as g, withCtx as _, withDirectives as v } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/Tooltip.js
var y = (e, t, n) => new Promise((r, i) => {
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
}), b = ["id"], x = ["data-placement"], S = /* @__PURE__ */ e(/* @__PURE__ */ s({
	__name: "Tooltip",
	props: {
		visible: { type: Boolean },
		anchorEl: {},
		content: {},
		placement: {},
		offset: {},
		originX: {},
		originY: {},
		id: {},
		isDark: { type: [Boolean, null] }
	},
	setup(e) {
		let s = e, S = p(null), C = p(null), w = p({
			transform: "translate3d(0px, 0px, 0px)",
			left: "0px",
			top: "0px"
		}), T = p({}), E = p(s.placement ?? "top"), D = p(!1), O = null, k = null, A = null, j = null, M = null, N = 0;
		function P() {
			return j ? Promise.resolve(j) : (M ||= import("./floating-ui.dom-DWPuhPyb.js").then((e) => (j = e, e)).catch((e) => {
				throw M = null, e;
			}), M);
		}
		function F() {
			O &&= (O(), null), k = null, A = null;
		}
		function I(e) {
			return y(this, null, function* () {
				let t = s.anchorEl, n = S.value;
				if (!s.visible || !t || !n || k === t && A === n) return;
				let { autoUpdate: r } = yield P();
				e() && s.visible && s.anchorEl === t && S.value === n && (F(), k = t, A = n, O = r(t, n, () => {
					L().catch(() => {
						R();
					});
				}));
			});
		}
		function L() {
			return y(this, null, function* () {
				let e = s.anchorEl, t = S.value;
				if (!s.visible || !e || !t) return !1;
				let { arrow: n, computePosition: r, flip: i, offset: a, shift: o } = yield P();
				if (!s.visible || s.anchorEl !== e || S.value !== t) return !1;
				let c = [
					a(s.offset ?? 6),
					i(),
					o({ padding: 6 }),
					...C.value ? [n({
						element: C.value,
						padding: 4
					})] : []
				], { x: l, y: u, placement: d, middlewareData: f } = yield r(e, t, {
					placement: s.placement ?? "top",
					middleware: c,
					strategy: "fixed"
				});
				if (!s.visible || s.anchorEl !== e || S.value !== t) return !1;
				if (w.value.transform = `translate3d(${Math.round(l)}px, ${Math.round(u)}px, 0)`, w.value.left = "0px", w.value.top = "0px", E.value = d, f.arrow && C.value) {
					let { x: e, y: t } = f.arrow, n = {
						top: "bottom",
						bottom: "top",
						left: "right",
						right: "left"
					}[d.split("-")[0]];
					T.value = {
						left: e == null ? "" : `${e}px`,
						top: t == null ? "" : `${t}px`,
						[n]: "-3px"
					};
				}
				return !0;
			});
		}
		function R() {
			let e = s.anchorEl, t = S.value;
			if (!e || !t) return !1;
			let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = s.offset ?? 6, a = s.placement ?? "top", o = n.left, c = n.top;
			return a === "bottom" ? c = n.bottom + i : a === "left" ? o = n.left - r.width - i : a === "right" ? o = n.right + i : c = n.top - r.height - i, w.value.transform = `translate3d(${Math.round(Math.max(0, o))}px, ${Math.round(Math.max(0, c))}px, 0)`, w.value.left = "0px", w.value.top = "0px", E.value = a, T.value = {}, !0;
		}
		g(() => s.visible, (e) => y(null, null, function* () {
			let t = ++N;
			if (e) {
				if (D.value = !1, yield c(), t !== N || !s.visible) return;
				if (s.anchorEl && S.value) try {
					let e = s.anchorEl, n = S.value, r = e.getBoundingClientRect();
					if (!(yield L()) || t !== N || !s.visible || s.anchorEl !== e || S.value !== n) return;
					let i = w.value.transform;
					if (s.originX != null && s.originY != null) {
						let e = Math.abs(Number(s.originX) - r.left), n = Math.abs(Number(s.originY) - r.top);
						if (Math.hypot(e, n) > 120) {
							if (w.value.transform = `translate3d(${Math.round(s.originX)}px, ${Math.round(s.originY)}px, 0)`, yield c(), t !== N || !s.visible || (D.value = !0, yield c(), t !== N || !s.visible)) return;
							w.value.transform = i;
						} else D.value = !0;
					} else D.value = !0;
					yield I(() => t === N);
				} catch {
					if (t !== N || !s.visible) return;
					if (D.value = R(), s.anchorEl && S.value) try {
						yield I(() => t === N);
					} catch {}
				}
				else D.value = !0;
			} else D.value = !1, F();
		}));
		let z = 0;
		return g([
			() => s.anchorEl,
			() => s.placement,
			() => s.content
		], () => y(null, null, function* () {
			let e = ++z;
			if (s.visible && s.anchorEl && S.value) {
				if (yield c(), e !== z || !s.visible || !s.anchorEl || !S.value) return;
				try {
					let t = yield L();
					if (e !== z || !s.visible || !s.anchorEl || !S.value) return;
					t || R();
				} catch {
					R();
				}
				yield I(() => e === z);
			}
		})), d(() => {
			N += 1, F();
		}), (c, d) => (f(), r(t, { to: "body" }, [i("div", { class: l(["markstream-vue", { dark: e.isDark }]) }, [o(n, {
			name: "tooltip",
			appear: ""
		}, {
			default: _(() => [v(i("div", {
				id: s.id,
				ref_key: "tooltip",
				ref: S,
				style: u({
					position: "fixed",
					left: w.value.left,
					top: w.value.top,
					transform: w.value.transform,
					visibility: D.value ? "visible" : "hidden",
					pointerEvents: D.value ? void 0 : "none"
				}),
				class: "tooltip-element",
				role: "tooltip"
			}, [a(m(e.content) + " ", 1), i("div", {
				ref_key: "arrowEl",
				ref: C,
				class: "tooltip-arrow",
				"data-placement": E.value,
				style: u(T.value)
			}, null, 12, x)], 12, b), [[h, e.visible]])]),
			_: 1
		})], 2)]));
	}
}), [["__scopeId", "data-v-c606ee4c"]]);
export { S as default };
