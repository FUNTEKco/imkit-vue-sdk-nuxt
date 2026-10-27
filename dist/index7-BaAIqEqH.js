import { A as e, I as t, M as n, S as r, T as i, f as a, l as o, m as s, o as c, p as l, v as u } from "./exports-6b6bM4Be.js";
import { Fragment as d, computed as f, createBlock as p, createCommentVNode as m, createElementBlock as h, createElementVNode as g, createTextVNode as ee, defineComponent as te, mergeProps as ne, nextTick as re, normalizeClass as ie, normalizeStyle as ae, onBeforeUnmount as oe, onMounted as se, onUpdated as ce, openBlock as _, provide as le, reactive as ue, ref as v, renderList as de, renderSlot as fe, resolveDynamicComponent as pe, shallowRef as me, toDisplayString as he, unref as ge, watch as _e } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/index7.js
var ve = Object.defineProperty, y = Object.defineProperties, ye = Object.getOwnPropertyDescriptors, be = Object.getOwnPropertySymbols, xe = Object.prototype.hasOwnProperty, Se = Object.prototype.propertyIsEnumerable, b = (e, t, n) => t in e ? ve(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ce = (e, t) => {
	for (var n in t ||= {}) xe.call(t, n) && b(e, n, t[n]);
	if (be) for (var n of be(t)) Se.call(t, n) && b(e, n, t[n]);
	return e;
}, we = (e, t) => y(e, ye(t)), Te = (e, t, n) => b(e, typeof t == "symbol" ? t : t + "", n), Ee = ["data-markstream-item-key", "data-markstream-item-kind"], De = {
	key: 0,
	class: "markstream-virtual-timeline__status"
}, Oe = .5, ke = /* @__PURE__ */ r(/* @__PURE__ */ te(we(Ce({}, { name: "MarkstreamVirtualTimeline" }), {
	__name: "MarkstreamVirtualTimeline",
	props: {
		items: {},
		threadKey: {},
		layoutRevision: {},
		getKey: {},
		getKind: {},
		getContent: {},
		getFinal: {},
		getRevision: {},
		estimateItemHeight: {},
		overscan: { default: 1 },
		overscanPx: { default: 1200 },
		stickToBottom: {
			type: [Boolean, String],
			default: "auto"
		},
		measurementKey: {},
		markdownMode: { default: "docs" },
		renderCodeBlocksAsPre: { type: Boolean },
		initialThreadState: {},
		markdownFade: {
			type: Boolean,
			default: !1
		},
		restoreMaxLoadingMs: {
			type: [Number, Boolean],
			default: !1
		},
		debug: { type: Boolean }
	},
	emits: [
		"height-change",
		"virtual-state-change",
		"range-change",
		"thread-state-change"
	],
	setup(r, { expose: te, emit: ve }) {
		let y = r, ye = ve;
		function be(e) {
			ye("thread-state-change", e);
		}
		function xe(e) {
			return e === "measured" || e === "final";
		}
		function Se(e) {
			return !0 === e?.stable && function(e) {
				if (!e) return !1;
				let t = Number(e.nodeCount), n = Number(e.measuredCount), r = Math.max(0, Number(e.liveRange?.start ?? 0)), i = Math.min(t, Math.max(r, Number(e.liveRange?.end ?? 0))), a = Math.max(0, i - r);
				return !0 === e.final && e.confidence === "mixed" && t > 0 && n > 0 && n < t && (a <= 0 || n >= a);
			}(e);
		}
		let b = /* @__PURE__ */ new Map();
		function ke(e) {
			!0 === y.debug && b.set(e, (b.get(e) ?? 0) + 1);
		}
		let x = v(null), S = v(0), C = v(0), w = v(0), T = v(!0), E = v(!0), D = ue(/* @__PURE__ */ new Map()), O = /* @__PURE__ */ new Map(), Ae = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map(), je = /* @__PURE__ */ new Map(), Me = /* @__PURE__ */ new Map(), Ne = /* @__PURE__ */ new Map(), Pe = /* @__PURE__ */ new Map(), Fe = /* @__PURE__ */ new Map(), N = v(!1), P = v(!0), Ie = v(!0);
		le("markstreamHostScrollManaged", Ie);
		let Le = [
			0,
			80,
			180,
			360,
			640
		], Re, F, ze = null, Be = null, Ve = 0, He = null, Ue = [], I = null, L = null, We = -1, R = 0, Ge = null, Ke = !1, qe = !1, Je = null, z = 0, Ye = 0, Xe = {
			top: 0,
			bottom: 0
		}, Ze = !1, B = f(() => y.threadKey == null ? void 0 : String(y.threadKey)), Qe = B.value, $e = f(() => {
			return (e = y.markdownMode) === "chat" || e === "minimal" || e === "docs" ? e : "docs";
			var e;
		}), et = f(() => !0 === y.renderCodeBlocksAsPre), V = f(() => [y.measurementKey == null ? "" : String(y.measurementKey), w.value].join(":")), H = f(() => {
			let e = et.value ? "pre" : "rich";
			return `${V.value}${$e.value}${e}`;
		});
		class tt {
			constructor(e) {
				Te(this, "tree"), Te(this, "total"), this.tree = Array.from({ length: e.length + 1 }, () => 0), this.total = 0, e.forEach((e, t) => this.add(t, e));
			}
			resize(e) {
				let t = e + 1;
				if (t <= this.tree.length) return;
				let n = this.tree.length, r = n - 1, i = this.total;
				this.tree.length = t;
				for (let e = n; e < t; e++) {
					let t = e - (e & -e);
					this.tree[e] = t < r ? i - this.prefixSum(t) : 0;
				}
			}
			add(e, t) {
				if (Number.isFinite(t) && t !== 0) {
					this.total += t;
					for (let n = e + 1; n < this.tree.length; n += n & -n) this.tree[n] += t;
				}
			}
			prefixSum(e) {
				let t = Math.max(0, Math.min(e, this.tree.length - 1)), n = 0;
				for (; t > 0;) n += this.tree[t], t -= t & -t;
				return n;
			}
			lowerBound(e, t = "gte") {
				let n = this.tree.length - 1;
				if (n <= 0 || e <= 0) return 0;
				if (e >= this.total) return n - 1;
				let r = 0, i = 1;
				for (; i << 1 < this.tree.length;) i <<= 1;
				let a = 0;
				for (; i > 0; i >>= 1) {
					let n = r + i;
					if (n < this.tree.length) {
						let i = a + this.tree[n];
						(t === "gt" ? i <= e : i < e) && (r = n, a = i);
					}
				}
				return Math.min(r, n - 1);
			}
		}
		let nt = me([]), U = /* @__PURE__ */ new Map(), rt = me(new tt([])), it = v(0), at = [], ot = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), W = f(() => (it.value, {
			records: nt.value,
			totalHeight: rt.value.total
		})), ct = [], lt = "", ut = 0, dt = 0;
		function ft(e, t) {
			let r = n(e, t, y), a = at[t];
			return [
				xt(e, t),
				c(e, t, y),
				+!!r,
				i(e, t, y) ?? "",
				a == null ? "" : String(a),
				Tt(e, t, r),
				(o = e?.component, o ? typeof o == "string" ? `s:${o}` : `o:${K(o)}` : "")
			].join("");
			var o;
		}
		function pt(e, n) {
			if (typeof y.estimateItemHeight == "function") return Math.ceil(t(e, n, y));
		}
		function mt(e = {}) {
			var r;
			let i = y.items, a = i.length, o = function() {
				return B.value ?? "timeline";
			}(), s = nt.value, l = s.length, u = function() {
				return [
					V.value,
					H.value,
					B.value ?? "",
					K(y.estimateItemHeight),
					K(y.getKey),
					K(y.getKind),
					K(y.getContent),
					K(y.getFinal),
					K(y.getRevision)
				].join("");
			}(), d = lt !== u;
			lt = u;
			let f = !0 === e.forceFull || y.layoutRevision != null || d || l === 0 || a < l, p = f ? 0 : Math.min(dt, l, a), m = Array(a), h = Array(a), g = /* @__PURE__ */ new Set();
			for (let e = 0; e < p; e++) m[e] = s[e], h[e] = s[e].size, g.add(xt(i[e], e));
			if (f) U.clear();
			else for (let e = p; e < l; e++) {
				let t = s[e];
				U.get(t.key) === t && U.delete(t.key);
			}
			for (let e = p; e < a; e++) {
				let r = i[e], a = xt(r, e), s = {
					item: r,
					index: e,
					key: a,
					kind: c(r, e, y),
					markdown: n(r, e, y)
				}, l = Nt(s);
				l ??= at[e] ?? t(r, e, y);
				let u = we(Ce({}, s), {
					renderKey: `${o}:${a}`,
					offset: 0,
					size: l,
					component: r?.component
				});
				m[e] = u, h[e] = l, g.has(a) || (g.add(a), U.set(a, u)), ct[e] = ft(r, e);
			}
			if (ct.length = a, f) {
				for (let e of ot.keys()) U.has(e) || ot.delete(e);
				for (let e of st.keys()) U.has(e) || st.delete(e);
				rt.value = new tt(h);
			} else {
				let e = rt.value;
				e.resize(a);
				for (let t = p; t < a; t++) {
					let n = t < l && (r = s[t]?.size) != null ? r : 0, i = h[t] - n;
					i !== 0 && e.add(t, i);
				}
				for (let e = p; e < l; e++) {
					let t = s[e]?.key;
					t && !U.has(t) && (ot.delete(t), st.delete(t));
				}
			}
			nt.value = m, at = [], it.value += 1;
		}
		function ht(e) {
			return it.value, rt.value.prefixSum(e.index);
		}
		function gt(e) {
			return we(Ce({}, e), { offset: ht(e) });
		}
		function _t(e, t) {
			let n = U.get(e);
			if (!n) return;
			let r = Math.ceil(t), i = r - n.size;
			i !== 0 && (n.size = r, rt.value.add(n.index, i), it.value += 1);
		}
		function vt(e, t = "gte") {
			return it.value, rt.value.lowerBound(e, t);
		}
		let yt = f(() => Math.max(0, y.overscan ?? 1)), bt = f(() => {
			let e = Math.max(0, y.overscanPx ?? 1200);
			return P.value ? e : Math.min(e, 160);
		}), G = f(() => {
			let e = W.value.records;
			if (e.length === 0) return {
				start: 0,
				end: 0,
				records: [],
				topSpacerHeight: 0,
				bottomSpacerHeight: 0
			};
			let t = yt.value, n = bt.value, r = Kt(), i = r + Math.max(1, C.value), a = vt(Math.max(0, r - n), "gt"), o = vt(Math.min(W.value.totalHeight, i + n)) + 1;
			a = Math.max(0, a - t), o = Math.min(e.length, Math.max(o + t, a + 1));
			let s = e.slice(a, o).map(gt), c = s[0], l = s[s.length - 1], u = c?.offset ?? 0, d = l?.offset ?? 0;
			return {
				start: a,
				end: o,
				records: s,
				topSpacerHeight: u,
				bottomSpacerHeight: Math.max(0, W.value.totalHeight - (d + (l?.size ?? 0)))
			};
		});
		function xt(e, t) {
			return u(e, t, y);
		}
		let St = /* @__PURE__ */ new WeakMap(), Ct = 1;
		function K(e) {
			if (typeof e != "object" && typeof e != "function" || e === null) return String(e ?? "");
			let t = e, n = St.get(t);
			return n || (n = Ct++, St.set(t, n)), String(n);
		}
		let wt = /* @__PURE__ */ new Map();
		function Tt(e, t, n) {
			if (n) return "";
			let r = typeof e?.text == "string" ? e.text : typeof e?.message == "string" ? e.message : typeof e?.label == "string" ? e.label : String(o(e, t, y) ?? "");
			return r ? `${r.length}:${function(e) {
				let t = wt.get(e);
				if (t !== void 0) return t;
				let n = 2166136261;
				for (let t = 0; t < e.length; t++) n ^= e.charCodeAt(t), n = Math.imul(n, 16777619);
				let r = (n >>> 0).toString(36);
				return wt.size >= 4096 && wt.clear(), wt.set(e, r), r;
			}(r)}` : "";
		}
		function q(e) {
			return y.items[e.index] ?? e.item;
		}
		function Et(e) {
			return e.item;
		}
		function Dt(e) {
			return q(e)?.component ?? e.component;
		}
		function Ot(e, t = B.value) {
			let n = Et(e), r = i(n, e.index, y);
			return [
				t ?? "timeline",
				e.key,
				r == null ? "" : String(r)
			].join(":");
		}
		function kt(e, t = B.value) {
			if (e.markdown) return Ot(e, t);
			let n = Et(e), r = i(n, e.index, y);
			return [
				t ?? "timeline",
				e.key,
				r == null ? "" : String(r)
			].join(":");
		}
		function At(e) {
			return {
				sourceKey: kt(e),
				measurementKey: e.markdown ? H.value : V.value,
				widthBucket: w.value
			};
		}
		function jt(e, t) {
			return (e?.sourceKey ?? "") === (t?.sourceKey ?? "") && (e?.measurementKey ?? "") === (t?.measurementKey ?? "") && (e?.widthBucket ?? 0) === (t?.widthBucket ?? 0);
		}
		function Mt(e, t, n = B.value) {
			return !(!e || !t) && t.sourceKey === kt(e, n) && t.measurementKey === (e.markdown ? H.value : V.value) && (t.widthBucket ?? 0) === w.value;
		}
		function Nt(e, t = B.value) {
			let n = D.get(e.key);
			return Mt(e, O.get(e.key), t) && Number.isFinite(n) && n > 0 ? n : null;
		}
		function J(e) {
			return W.value, U.get(e);
		}
		function Pt(e, t) {
			return !!(e && e.markdown && t) && t.sessionKey === Ot(e) && (t.threadKey ?? "") === (B.value ?? "") && !!function(e) {
				let t = H.value, n = e ?? "";
				return n === t || n.startsWith(`${t}\0`);
			}(t.measurementKey);
		}
		function Ft(e, t) {
			return Pt(e, t);
		}
		function It(e, t, n) {
			!Number.isFinite(t) || t <= 0 || (je.set(e, Math.ceil(t)), Me.set(e, n));
		}
		function Lt(e, t = M.get(e)) {
			let n = function(e, t = M.get(e)) {
				if (!Ft(J(e), t)) return 0;
				let n = Number(t?.metrics?.totalHeight);
				return Number.isFinite(n) && n > 0 ? Math.ceil(n) : 0;
			}(e, t);
			return n > 0 && It(e, n, t), n;
		}
		function Rt(e) {
			return Pt(J(e), Me.get(e)) ? je.get(e) ?? 0 : Lt(e);
		}
		function zt(e) {
			return e === Ve && R === e && !P.value;
		}
		function Bt() {
			if (He != null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(He), He = null, I != null && typeof window < "u" && window.clearTimeout(I), I = null, typeof window < "u") for (let e of Ue) window.clearTimeout(e);
			Ue = [];
		}
		function Vt() {
			return Math.max(0, C.value || x.value?.clientHeight || 0);
		}
		function Ht() {
			let e = x.value;
			if (!e || typeof getComputedStyle != "function") return void (Xe = {
				top: 0,
				bottom: 0
			});
			let t = getComputedStyle(e);
			Xe = {
				top: Number.parseFloat(t.paddingTop) || 0,
				bottom: Number.parseFloat(t.paddingBottom) || 0
			};
		}
		function Ut() {
			return Xe.top;
		}
		function Wt() {
			let e = Xe;
			return Math.max(0, W.value.totalHeight + e.top + e.bottom);
		}
		function Gt() {
			return Math.max(Wt(), x.value?.scrollHeight ?? 0);
		}
		function Kt() {
			return Math.max(0, S.value - Ut());
		}
		function Y() {
			return Math.max(0, Gt() - Vt());
		}
		function qt(e) {
			let t = Number(e);
			return Number.isFinite(t) ? Math.max(0, Math.min(t, Y())) : 0;
		}
		function Jt() {
			return Math.max(0, Y() - S.value);
		}
		function Yt() {
			let e = Jt();
			E.value = e <= 2, !0 === y.stickToBottom ? T.value = !0 : !1 === y.stickToBottom ? T.value = !1 : T.value = e <= 48;
		}
		function Xt() {
			let e = x.value?.clientWidth ?? 0;
			w.value = Number.isFinite(e) && e > 0 ? 32 * Math.round(e / 32) : 0;
		}
		function X(e = {}) {
			let t = x.value;
			t && (S.value = Math.max(0, t.scrollTop || 0), C.value = t.clientHeight || 0), Xt(), Yt(), (!0 === e.remember || !1 !== e.remember && !N.value) && wn();
		}
		function Zt(e, t = {}) {
			let n = qt(e), r = x.value;
			if (S.value = n, r && (C.value = r.clientHeight || C.value || 0, !1 !== t.writeDom && Math.abs((r.scrollTop || 0) - n) > Oe)) {
				let e = {
					target: n,
					preserveBottomPin: !1 !== y.stickToBottom && Math.abs(Y() - n) <= 2
				};
				Be = P.value ? e : null, r.scrollTop = n, e.target = Math.max(0, r.scrollTop || 0);
			}
			Xt(), !1 !== t.updatePinned && Yt(), (!0 === t.remember || !1 !== t.remember && !N.value) && Q();
		}
		function Qt() {
			if (!P.value) {
				Be = null;
				let e = x.value, t = Ge;
				e && t != null && Math.abs((e.scrollTop || 0) - t) > Oe && (e.scrollTop = t), $(R, F);
				return;
			}
			let e = x.value, t = Be, n = Math.max(0, e?.scrollTop || 0);
			e && t && Math.abs(n - t.target) <= Oe && t.preserveBottomPin && !1 !== y.stickToBottom || e && E.value && y.stickToBottom === "auto" && (Math.abs(Y() - n) <= 2 || n >= S.value - Oe) || !0 === y.stickToBottom ? (T.value = !0, E.value = !0, Zt(Y(), {
				writeDom: !0,
				remember: !1
			})) : (Be = null, X());
		}
		function $t(e) {
			Zt(e, {
				writeDom: !0,
				remember: !0
			});
		}
		function en() {
			$t(Y());
		}
		function tn(e, t) {
			let n = Ae.get(e);
			if (!Number.isFinite(n) || n == null || n <= 0) return 0;
			let r = k.get(e);
			return t && r && !nn(r, t) ? 0 : Math.ceil(n);
		}
		function nn(e, t) {
			return e.sourceKey === t.sourceKey && ((t.widthBucket ?? 0) === 0 || (e.widthBucket ?? 0) === 0 || (t.widthBucket ?? 0) === (e.widthBucket ?? 0)) && (rn(t.measurementKey) || rn(e.measurementKey) || t.measurementKey === e.measurementKey);
		}
		function rn(e) {
			return e === ":0" || !0 === e?.startsWith(":0");
		}
		function an(e) {
			Ae.delete(e), k.delete(e), A.delete(e), j.delete(e);
		}
		function on(e, t, n, r = {}) {
			if (!Number.isFinite(t) || t <= 0) return;
			let i = D.get(e), a = n && !jt(O.get(e), n), o = !0 === r.releaseRestoredFloor;
			(function(e, t) {
				if (!t) return;
				let n = k.get(e);
				n && !nn(n, t) && (Ae.delete(e), k.delete(e), A.delete(e), j.delete(e));
			})(e, n), o && an(e);
			let s = tn(e, n), c = s > 0 ? s : Math.ceil(t);
			if (i != null && Math.abs(i - c) <= 1 && !a) return void (o && (it.value += 1));
			if (!1 === r.updateLayout) return n && O.set(e, n), D.set(e, c), void wn(r.rememberThreadKey);
			if (N.value) return n && O.set(e, n), D.set(e, c), _t(e, c), void function(e = R, t = F) {
				t && re(() => {
					$(e, t), He == null && typeof requestAnimationFrame == "function" && (He = requestAnimationFrame(() => {
						He = null, $(e, t);
					}));
				});
			}();
			let l = (u = xn(), d = Jt(), !0 === y.stickToBottom ? {
				type: "bottom",
				distanceFromBottomPx: 0
			} : y.stickToBottom === "auto" && T.value ? {
				type: "bottom",
				distanceFromBottomPx: E.value ? 0 : Math.max(0, d)
			} : u);
			var u, d;
			n && O.set(e, n), D.set(e, c), _t(e, c), wn(r.rememberThreadKey), function(e) {
				if (!Z.scheduled) return Z.anchor = e, Z.scheduled = !0, void (Z.raf = un(fn));
				!Z.anchor && e && (Z.anchor = e);
			}(l);
		}
		_e([
			() => function() {
				let e = y.layoutRevision;
				if (e != null) return [
					"explicit",
					String(e),
					y.items.length
				].join("");
				let t = y.items, n = t.length, r = typeof y.estimateItemHeight == "function";
				if (r) {
					at.length = n;
					for (let e = 0; e < n; e++) at[e] = pt(t[e], e);
				} else at = [];
				let i = Math.min(ct.length, n), a = i;
				for (let e = 0; e < i && (ct[e] === ft(t[e], e) || (a = e, r)); e++);
				return a === i && n === ct.length ? "stable" : (dt = a, ut += 1, `inc:${ut}:${a}:${n}`);
			}(),
			V,
			H,
			B,
			() => K(y.estimateItemHeight),
			() => K(y.getKey),
			() => K(y.getKind),
			() => K(y.getContent),
			() => K(y.getFinal),
			() => K(y.getRevision)
		], () => mt(), {
			immediate: !0,
			flush: "sync"
		});
		let Z = {
			scheduled: !1,
			raf: null,
			anchor: void 0
		}, sn = /* @__PURE__ */ new Map(), cn = !1, ln = null;
		function un(e) {
			return typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : (re(e), null);
		}
		function dn(e) {
			e != null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(e);
		}
		function fn() {
			if (!Z.scheduled) return;
			Z.scheduled = !1, Z.raf = null;
			let e = Z.anchor;
			Z.anchor = void 0;
			let t = e?.type === "bottom" && e.distanceFromBottomPx <= 2 && E.value;
			e && En(e);
			let n = x.value, r = !n || Math.abs((n.scrollTop || 0) - S.value) <= Oe;
			t && !r || X({ remember: !1 });
		}
		function pn() {
			if (!cn) return;
			cn = !1, ln = null;
			let e = Array.from(sn.entries());
			sn.clear();
			for (let [t, n] of e) {
				if (je.get(t) !== n.logicalHeight) continue;
				let e = U.get(t);
				if (!e) continue;
				let r = (n.threadKey ?? "") === (B.value ?? "");
				gn(e, {
					allowMarkdownShrink: n.allowMarkdownShrink,
					allowRestoredFloorShrink: n.allowRestoredFloorShrink,
					markdownLogicalHeight: n.logicalHeight,
					rememberThreadKey: n.threadKey,
					source: n.itemSizeSource,
					updateLayout: r
				});
			}
			fn();
		}
		function mn() {
			pn(), fn();
		}
		function hn(e) {
			var t;
			(t = Pe.get(e)) == null || t.disconnect(), Pe.delete(e), Ne.delete(e);
		}
		function gn(e, t = {}) {
			var n;
			let r = (i = e.key, l(Ne.get(i), ke));
			var i;
			let c = t.source ?? At(e), u = !1, d = () => {
				u || (u = !0, function(e, t) {
					let n = function() {
						if (!0 !== y.debug || b.size === 0) return null;
						let e = 0;
						for (let t of b.values()) e += t;
						let t = {
							total: e,
							byLabel: Object.fromEntries(Array.from(b.entries()).sort((e, t) => t[1] - e[1] || e[0].localeCompare(t[0])))
						};
						return b.clear(), t;
					}();
					n && console.info("[markstream-vue][timeline][perf] layout-reads", {
						label: e,
						itemKey: t,
						layoutReads: n
					});
				}("reconcileRecordSize", e.key));
			};
			if (!e.markdown) return r > 0 && on(e.key, r, c, t), void d();
			let f = jt(O.get(e.key), c) && (n = D.get(e.key)) != null ? n : 0, p = t.markdownLogicalHeight ?? Rt(e.key), m = function(e, t) {
				return s(Ne.get(e), ke, t);
			}(e.key, r);
			if (p > 0) {
				let n = Math.max(r, p + m);
				(!t.allowMarkdownShrink || N.value) && f > 0 && (n = Math.max(n, f));
				let i = tn(e.key, c), o = i > 0 && n > i + 1 && (!a(q(e), e.index, y) || !0 === t.allowRestoredFloorShrink);
				e.markdown && i > 0 && (!0 === t.allowRestoredFloorShrink || o) ? N.value ? j.add(e.key) : t = we(Ce({}, t), { releaseRestoredFloor: !0 }) : t.allowMarkdownShrink && !N.value && (i <= 0 || t.allowRestoredFloorShrink && function(e, t, n) {
					let r = A.get(e);
					return !Number.isFinite(r) || r == null || r <= 0 || t + Math.max(0, n - r) < n - 1;
				}(e.key, p, i)) && an(e.key), n > 0 && on(e.key, n, c, t), d();
			} else String(o(q(e), e.index, y)).trim() ? f > 0 ? (r > f + 1 && on(e.key, r, c, t), d()) : (r > 0 && on(e.key, r, c, t), d()) : (r > 0 && (an(e.key), on(e.key, r, c, t)), d());
		}
		function _n(e) {
			let t = e.key, n = ot.get(t);
			return n || (n = (n) => {
				(function(e, t) {
					let n = function(e) {
						let t = e && "$el" in e ? e.$el : e;
						return t instanceof HTMLElement ? t : null;
					}(t), r = Ne.get(e.key);
					if (!n) return void hn(e.key);
					if (r === n) return void gn(e);
					if (hn(e.key), Ne.set(e.key, n), gn(e), typeof ResizeObserver > "u") return;
					let i = new ResizeObserver(() => {
						gn(e);
					});
					i.observe(n), Pe.set(e.key, i);
				})(U.get(t) ?? e, n);
			}, ot.set(t, n)), n;
		}
		function vn(e) {
			let t = U.get(e.key) ?? e, n = q(t), r = a(n, t.index, y), i = Ot(t), s = $e.value, c = et.value, l = !0 === y.markdownFade, u = o(n, t.index, y), d = [
				i,
				r ? "final" : "live",
				H.value,
				s,
				c ? "pre" : "none",
				l ? "fade" : "no-fade"
			].join(""), f = st.get(t.key);
			if (f && f.cacheKey === d && f.content === u) {
				let t = M.get(e.key);
				return f.props.virtualScroll.restoreState = Ft(e, t) ? t : null, f.props;
			}
			let p = M.get(e.key), m = {
				enabled: !0,
				sessionKey: i,
				threadKey: B.value,
				scrollRoot: () => x.value,
				restoreState: Ft(e, p) ? p : null,
				restoreAnchor: !1,
				measurementKey: H.value,
				settleMode: "manual",
				settledToken: r,
				emitIntervalMs: 96,
				heightDiffThresholdPx: 4
			}, h = we(Ce({
				content: u,
				final: r,
				mode: s,
				renderCodeBlocksAsPre: c
			}, r ? {
				nodeVirtual: "auto",
				maxLiveNodes: 50,
				liveNodeBuffer: 16
			} : {}), {
				fade: l,
				indexKey: i,
				virtualScroll: m,
				onHeightChange(t) {
					let n = U.get(e.key) ?? e;
					if (t.sessionKey !== Ot(n)) return;
					It(n.key, t.totalHeight, {
						sessionKey: t.sessionKey,
						threadKey: B.value,
						measurementKey: H.value
					});
					let r = function(e) {
						return e.phase === "final" || !(!0 !== e.final || !xe(e.confidence)) || !!e.stable && (xe(e.confidence) || Se(e));
					}(t), i = function(e) {
						return e.phase === "final" || !!e.stable && (xe(e.confidence) || Se(e));
					}(t), a = Math.ceil(t.totalHeight);
					var o;
					(function(e, t) {
						sn.set(e.key, t), cn || (cn = !0, ln = un(pn));
					})(n, {
						allowMarkdownShrink: r,
						allowRestoredFloorShrink: i,
						itemSizeSource: At(n),
						logicalHeight: a,
						threadKey: B.value
					}), o = {
						itemKey: n.key,
						metrics: t
					}, ye("height-change", o);
				},
				onVirtualStateChange(t) {
					let n = U.get(e.key) ?? e;
					var r;
					t.sessionKey === Ot(n) && (M.set(n.key, t), m.restoreState = t, Lt(n.key, t), wn(), r = {
						itemKey: n.key,
						state: t
					}, ye("virtual-state-change", r));
				}
			});
			return st.set(t.key, {
				cacheKey: d,
				content: u,
				props: h
			}), h;
		}
		function yn(e) {
			return {
				item: q(e),
				index: e.index,
				itemKey: e.key,
				kind: e.kind,
				measureRef: _n(e),
				markdownProps: vn(e)
			};
		}
		function bn(e) {
			let t = q(e) ?? {};
			return typeof t.text == "string" ? t.text : typeof t.message == "string" ? t.message : typeof t.label == "string" ? t.label : o(t, e.index, y);
		}
		function xn() {
			let e = Jt();
			if (e <= 2) return {
				type: "bottom",
				distanceFromBottomPx: Math.max(0, e)
			};
			let t = Kt(), n = vt(t, "gt"), r = W.value.records[n];
			if (r) {
				let e = ht(r);
				if (t >= e && t < e + r.size) return {
					type: "item",
					itemKey: r.key,
					offsetWithinItemPx: t - e
				};
			}
			let i = G.value.records[0];
			return i ? {
				type: "item",
				itemKey: i.key,
				offsetWithinItemPx: 0
			} : void 0;
		}
		function Sn(e = B.value) {
			mn();
			let t = {}, n = {};
			for (let r of W.value.records) {
				let i = Nt(r, e), a = O.get(r.key);
				i != null && Mt(r, a, e) && (t[r.key] = i, n[r.key] = a);
			}
			return {
				threadKey: e,
				measurementKey: V.value,
				widthBucket: w.value,
				outerAnchor: xn(),
				itemHeights: t,
				itemSizeSources: n,
				markdownStates: Object.fromEntries(M.entries())
			};
		}
		function Q(e = B.value) {
			if (!e) return;
			let t = Sn(e);
			return Fe.set(e, t), e === B.value && (Je = t), be(t), t;
		}
		function Cn() {
			let e = Re;
			return L != null && typeof window < "u" && window.clearTimeout(L), L = null, Re = void 0, e ? Q(e) : void 0;
		}
		function wn(e = B.value) {
			e && (Re = e, L ?? (typeof window < "u" ? L = window.setTimeout(() => {
				L = null, Cn();
			}, 80) : Cn()));
		}
		function Tn(e) {
			if (!e) return null;
			if (e.type === "bottom") return (P.value ? Gt() : Wt()) - Vt() - Math.max(0, e.distanceFromBottomPx);
			let t = J(e.itemKey);
			return t ? Ut() + ht(t) + Math.max(0, e.offsetWithinItemPx) : null;
		}
		function En(e, t = {}) {
			let n = Tn(e);
			return n != null && (Zt(n, {
				writeDom: !0,
				remember: !0 === t.remember
			}), !0);
		}
		function $(e, t) {
			e === Ve && (t && (Ge = En(t, { remember: !1 }) ? S.value : null), X({ remember: !1 }));
		}
		function Dn(e, t) {
			let n = e.getBoundingClientRect();
			return n.width > 0 && n.height > 0 && n.bottom > t.top && n.top < t.bottom;
		}
		function On(e, t) {
			let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
			return n.bottom > r.top && n.top < r.bottom;
		}
		function kn(e) {
			if (e.closest(".code-editor-container.is-hidden")) return !1;
			let t = e;
			for (; t;) {
				let e = window.getComputedStyle(t);
				if (e.display === "none" || e.visibility === "hidden" || Number.parseFloat(e.opacity || "1") <= .01) return !1;
				t = t.parentElement;
			}
			let n = e.getBoundingClientRect();
			return n.width > 0 && n.height > 0;
		}
		function An(e) {
			if (!e || e.classList.contains("is-fading-out")) return !1;
			let t = window.getComputedStyle(e);
			if (t.display === "none" || Number.parseFloat(t.opacity || "1") <= .01) return !1;
			let n = e.getBoundingClientRect();
			return n.width > 0 && n.height > 0;
		}
		function jn(e) {
			return Array.from(e.querySelectorAll("[data-markstream-pending=\"true\"],[data-markstream-mermaid][data-markstream-mode=\"pending\"],.mermaid-block-container[data-markstream-mode=\"pending\"],[data-markstream-code-loading=\"1\"]")).some((e) => !e.matches("[data-markstream-code-block=\"1\"]") || !An(e.querySelector("pre.code-pre-fallback")));
		}
		function Mn(e) {
			if (e.querySelector(":scope > .node-placeholder")) return !1;
			let t = e.querySelector(":scope > .node-content");
			return !!t && !jn(t) && !!function(e) {
				let t = Array.from(e.querySelectorAll("[data-markstream-math]"));
				return !t.length || t.every((e) => {
					let t = e.dataset.markstreamMode;
					return !(e.dataset.markstreamPending === "true" || t === "loading" || t !== "katex" && t !== "fallback");
				});
			}(t) && ((e.dataset.nodeType ?? "") === "code_block" ? function(e) {
				if (e.querySelector("[data-markstream-code-loading=\"1\"]")) return !1;
				let t = e.querySelector("[data-markstream-code-block=\"1\"]");
				if (t) {
					let e = t.dataset.markstreamEnhanced === "true", r = An(t.querySelector("pre.code-pre-fallback"));
					return e || r || (n = t, Array.from(n.querySelectorAll("diffs-container, .stream-diffs-shell, .stream-diffs-surface")).some(kn));
				}
				var n;
				return function(e) {
					let t = e.querySelector("[data-markstream-mermaid], .mermaid-block-container");
					if (t) {
						if (t.dataset.markstreamPending === "true") return !1;
						let e = t.dataset.markstreamMode;
						return e === "preview" ? !!(t.querySelector("svg") || t.querySelector("[data-mermaid-svg-layer=\"1\"] svg")) : e === "fallback" && !!(t.querySelector(".mermaid-source-code")?.textContent)?.trim();
					}
					let n = e.querySelector("[data-markstream-infographic], .infographic-block-container");
					if (n) return n.dataset.markstreamPending !== "true";
					let r = e.querySelector("[data-markstream-d2], .d2-block-container");
					return r ? r.dataset.markstreamPending !== "true" : !!e.querySelector("pre[data-markstream-pre=\"1\"]");
				}(e);
			}(t) : function(e) {
				return (e.textContent ?? "").trim().length > 0 || !!e.querySelector("hr,br,table,blockquote,img,svg,canvas,input,button,select,textarea,[role],[aria-label],[data-markstream-math],[data-markstream-mermaid],[data-markstream-infographic],[data-markstream-d2],[data-markstream-pre=\"1\"]");
			}(t));
		}
		function Nn(e, t) {
			if (!e.markdown) return !0;
			let n = o(q(e), e.index, y);
			if (!String(n ?? "").trim() || t.querySelector("[data-node-index]")) return !0;
			let r = t.querySelector(".markdown-renderer") ?? t;
			return !jn(r) && (!!(r.textContent ?? "").trim() || !!r.querySelector("hr,br,table,blockquote,img,svg,canvas,input,button,[role],[aria-label],[data-markstream-math],[data-markstream-mermaid],[data-markstream-infographic],[data-markstream-d2],[data-markstream-pre=\"1\"],[data-markstream-code-block=\"1\"]"));
		}
		function Pn(e, t, n) {
			if (!e.markdown) return !0;
			let r = o(q(e), e.index, y);
			if (!String(r ?? "").trim()) return !0;
			let i = n.getBoundingClientRect(), a = Array.from(t.querySelectorAll("[data-node-index]")).filter((e) => Dn(e, i));
			if (a.length > 0) return a.every((e) => Mn(e));
			let s = t.querySelector(".markdown-renderer") ?? t;
			return s.querySelector("[data-node-index], .node-placeholder") ? !!function(e, t, n, r) {
				if (!Fn(e)) return !1;
				let i = n.getBoundingClientRect(), a = t.getBoundingClientRect();
				return i.width > 0 && i.height > 0 && i.bottom <= r.top + 1 && a.bottom > r.top;
			}(e, t, s, i) && Nn(e, t) : Nn(e, t);
		}
		function Fn(e) {
			let t = O.get(e.key);
			return tn(e.key, t) > 0;
		}
		function In(e, t) {
			if (!e.markdown || !Ke && !qe || Fn(e)) return !0;
			let n = o(q(e), e.index, y);
			if (!String(n ?? "").trim()) return !0;
			if (!t.querySelector(".markdown-renderer")) return !1;
			let r = M.get(e.key);
			if (!Ft(e, r)) return !1;
			let i = r?.metrics, a = Number(i?.totalHeight ?? 0);
			if (!Number.isFinite(a) || a <= 0) return !1;
			let s = Number(i?.measuredCount ?? 0), c = Number(i?.estimatedCount ?? 0), l = Number(i?.nodeCount ?? 0), u = l <= 0 || s >= l && c <= 0, d = xe(i?.confidence), f = Se(i), p = !0 === i?.stable || d || f;
			return qe ? !0 === i?.final && (u && d || f) : p || !0 === i?.final;
		}
		function Ln() {
			let e = x.value;
			if (!e) return !1;
			let t = Tn(F);
			if (t != null && Math.abs((e.scrollTop || 0) - qt(t)) > Oe) return !1;
			let n = G.value.records;
			if (!n.length) return W.value.records.length === 0;
			let r = new Map(Array.from(e.querySelectorAll("[data-markstream-item-key]")).map((e) => [e.dataset.markstreamItemKey ?? "", e])), i = [];
			for (let t of n) {
				let n = r.get(t.key);
				n && On(n, e) && i.push({
					record: t,
					el: n
				});
			}
			if (!i.length) return !1;
			for (let { record: t, el: n } of i) if (n.offsetHeight + 1 < t.size || !Pn(t, n, e) || !In(t, n)) return !1;
			let a = e.getBoundingClientRect();
			if (Array.from(e.querySelectorAll("[data-markstream-pending=\"true\"],[data-markstream-mermaid][data-markstream-mode=\"pending\"],.mermaid-block-container[data-markstream-mode=\"pending\"],[data-markstream-code-loading=\"1\"]")).some((e) => !(!Dn(e, a) || e.matches("[data-markstream-code-block=\"1\"]") && An(e.querySelector("pre.code-pre-fallback"))))) return !1;
			let o = Array.from(e.querySelectorAll("[data-node-index]")).filter((e) => Dn(e, a));
			for (let e of o) if (!Mn(e)) return !1;
			return !0;
		}
		function Rn() {
			let e = x.value;
			if (!e) return "";
			let t = e.getBoundingClientRect(), n = new Map(Array.from(e.querySelectorAll("[data-markstream-item-key]")).map((e) => [e.dataset.markstreamItemKey ?? "", e])), r = G.value.records.map((e) => {
				let t = n.get(e.key), r = t?.querySelector(".markdown-renderer"), i = M.get(e.key)?.metrics;
				return [
					e.key,
					e.size,
					t?.offsetHeight ?? 0,
					t?.scrollHeight ?? 0,
					r?.offsetHeight ?? 0,
					r?.scrollHeight ?? 0,
					i ? Math.round(Number(i.totalHeight || 0)) : "",
					i?.measuredCount ?? "",
					i?.estimatedCount ?? "",
					i?.nodeCount ?? "",
					+(!0 === i?.final),
					+(!0 === i?.stable),
					i?.confidence ?? ""
				].join(":");
			}).join("|"), i = Array.from(e.querySelectorAll("[data-node-index]")).filter((e) => Dn(e, t)).map((e) => {
				let t = e.getBoundingClientRect(), n = e.querySelector(":scope > .node-content"), r = n?.querySelector("[data-markstream-code-block=\"1\"]"), i = n?.querySelector("pre.code-pre-fallback"), a = n?.querySelector("diffs-container, .stream-diffs-shell");
				return [
					e.dataset.nodeIndex ?? "",
					e.dataset.nodeType ?? "",
					Math.round(t.height),
					n?.offsetHeight ?? 0,
					n?.scrollHeight ?? 0,
					r?.dataset.markstreamEnhanced ?? "",
					r ? Math.round(r.getBoundingClientRect().height) : 0,
					i ? Math.round(i.getBoundingClientRect().height) : 0,
					a ? Math.round(a.getBoundingClientRect().height) : 0
				].join(":");
			}).join("|");
			return [
				Math.round(e.scrollTop || 0),
				Math.round(e.scrollHeight || 0),
				Math.round(W.value.totalHeight || 0),
				r,
				i
			].join("\n");
		}
		function zn() {
			return typeof performance < "u" ? performance.now() : Date.now();
		}
		function Bn() {
			return qe ? 24 : 2;
		}
		function Vn(e) {
			zt(e) && z !== e && (z = e, function(e) {
				return t = this, n = function* () {
					let t = zn(), n = 0, r = "";
					for (let i = 0; i < 40; i++) {
						if (yield re(), yield new Promise((e) => {
							typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => e()) : e();
						}), !zt(e)) return !1;
						$(e, F);
						let i = zn(), a = Ln(), o = a ? Rn() : "";
						if (a && o === r && o) {
							if (n += 1, n >= Bn() && i - t >= 96) return !0;
						} else n = 0, r = o;
					}
					return !1;
				}, new Promise((e, r) => {
					var i = (e) => {
						try {
							o(n.next(e));
						} catch (e) {
							r(e);
						}
					}, a = (e) => {
						try {
							o(n.throw(e));
						} catch (e) {
							r(e);
						}
					}, o = (t) => t.done ? e(t.value) : Promise.resolve(t.value).then(i, a);
					o((n = n.apply(t, null)).next());
				});
				var t, n;
			}(e).then((t) => {
				if (z === e && (z = 0), zt(e)) return t ? void Kn(e) : function() {
					if (We < 0) return !1;
					let e = function() {
						if (!1 === y.restoreMaxLoadingMs) return Infinity;
						let e = Number(y.restoreMaxLoadingMs);
						return Number.isFinite(e) && e > 0 ? e : Infinity;
					}();
					return Number.isFinite(e) && zn() - We >= e;
				}() ? (y.debug, void Kn(e)) : (function(e) {
					Ye !== e && (Ye = e, y.debug);
				}(e), void function(e) {
					zt(e) && typeof window < "u" && (I != null && window.clearTimeout(I), I = window.setTimeout(() => {
						I = null, zt(e) && Vn(e);
					}, 120));
				}(e));
			}));
		}
		function Hn() {
			P.value = !0, We = -1, z = 0, Ye = 0, Ke = !1, qe = !1, I != null && typeof window < "u" && window.clearTimeout(I), I = null;
		}
		function Un() {
			Ze = !0;
		}
		function Wn(e) {
			let t = [];
			if (!function(e) {
				return !!e && (e.measurementKey ?? "") === V.value && (e.widthBucket ?? 0) === w.value;
			}(e)) return t;
			for (let [n, r] of Object.entries(e?.itemHeights ?? {})) {
				if (!Number.isFinite(r) || r <= 0) continue;
				let i = J(n), a = e?.itemSizeSources?.[n];
				Mt(i, a) && t.push([
					n,
					Math.ceil(r),
					a
				]);
			}
			return t;
		}
		function Gn(e) {
			for (let [t, n] of Object.entries(e?.markdownStates ?? {})) if (Ft(J(t), n)) return !0;
			return !1;
		}
		function Kn(e) {
			if (e !== Ve) return;
			pn();
			let t = new Set(j);
			Bt(), $(e, F), N.value = !1, We = -1, F = void 0, Ge = null, R = 0;
			for (let e of W.value.records) e.markdown && !t.has(e.key) || an(e.key);
			for (let e of t) {
				let t = U.get(e);
				t ? gn(t, {
					allowMarkdownShrink: !0,
					allowRestoredFloorShrink: !0,
					markdownLogicalHeight: Rt(t.key),
					source: At(t),
					updateLayout: !0
				}) : an(e);
			}
			j.clear(), fn(), X({ remember: !1 }), Hn(), Un();
		}
		function qn(e, t = {}) {
			let n = ++Ve;
			Be = null, e != null && e.widthBucket && w.value === 0 && (w.value = e.widthBucket);
			let r = e?.outerAnchor, i = function(e) {
				return !!(e?.outerAnchor || Wn(e).length > 0 || Gn(e));
			}(e), a = Gn(e), o = !(!Ze && !0 !== t.threadSwitch || i), s = i || o, c = r ?? (s ? function() {
				if (!1 !== y.stickToBottom) return {
					type: "bottom",
					distanceFromBottomPx: 0
				};
				let e = W.value.records[0];
				return e ? {
					type: "item",
					itemKey: e.key,
					offsetWithinItemPx: 0
				} : void 0;
			}() : void 0);
			Bt(), z = 0, Ye = 0, P.value = !s, N.value = s && !!c, R = n, F = c, Ke = s && a, qe = s && o, We = N.value ? zn() : -1, Jn(), D.clear(), O.clear(), Ae.clear(), k.clear(), A.clear(), j.clear(), M.clear(), je.clear(), Me.clear();
			for (let [t, n, r] of Wn(e)) {
				let e = Math.ceil(n);
				O.set(t, r), D.set(t, e), Ae.set(t, e), k.set(t, r);
			}
			for (let [t, n] of Object.entries(e?.markdownStates ?? {})) {
				M.set(t, n);
				let e = Lt(t, n);
				e > 0 && A.set(t, e);
			}
			mt({ forceFull: !0 }), !0 === y.stickToBottom ? (T.value = !0, E.value = !0) : !1 === y.stickToBottom ? (T.value = !1, E.value = !1) : (T.value = c?.type === "bottom", E.value = c?.type === "bottom" && c.distanceFromBottomPx <= 2);
			let l = Tn(c);
			Ge = l == null ? null : qt(l), l != null && Zt(l, {
				writeDom: !0,
				remember: !1,
				updatePinned: !1
			}), Je = e?.threadKey === B.value ? e : null, s ? c ? re(() => {
				$(n, c), typeof window < "u" ? (Le.forEach((e) => {
					let t = window.setTimeout(() => {
						$(n, c);
					}, e);
					Ue.push(t);
				}), Vn(n)) : Kn(n);
			}) : (N.value = !1, F = void 0, Ge = null, R = 0, X({ remember: !1 }), Hn(), Un()) : (N.value = !1, F = void 0, Ge = null, R = 0, X({ remember: !1 }), Hn(), Un(), !1 !== y.stickToBottom && (T.value = !0, E.value = !0, re(() => {
				N.value || en();
			})));
		}
		function Jn() {
			for (let e of Pe.values()) e.disconnect();
			Pe.clear(), Ne.clear();
		}
		return _e(B, (e, t) => {
			let n = Qe ?? t, r = !!(n && n !== e);
			r && function(e) {
				mn(), Cn()?.threadKey !== e && (Je?.threadKey === e ? (Fe.set(e, Je), be(Je)) : Fe.has(e) || Q(e));
			}(n), Qe = e, qn(function(e) {
				return (e ? Fe.get(e) : null) || function(e) {
					let t = y.initialThreadState;
					return t && (t.threadKey ?? "") === (e ?? "") ? t : null;
				}(e);
			}(e), { threadSwitch: r });
		}, {
			immediate: !0,
			flush: "sync"
		}), _e(() => G.value.records.map((e) => e.key).join("\0"), () => {
			var e = {
				start: G.value.start,
				end: G.value.end
			};
			ye("range-change", e);
		}, { immediate: !0 }), _e(() => [y.items.length, W.value.totalHeight], () => {
			N.value || !1 !== y.stickToBottom && (y.stickToBottom !== "auto" || E.value) && re(() => {
				N.value || !1 !== y.stickToBottom && (y.stickToBottom !== "auto" || E.value) && en();
			});
		}, { flush: "post" }), se(() => {
			Ht(), Xt(), F ? ($(R, F), X({ remember: !1 }), Q()) : !1 === y.stickToBottom ? (X({ remember: !1 }), Q()) : (T.value = !0, Zt(Y(), {
				writeDom: !0,
				remember: !1,
				updatePinned: !1
			}), X({ remember: !1 }), Q()), x.value && typeof ResizeObserver < "u" && (ze = new ResizeObserver(() => {
				Ht(), X();
			}), ze.observe(x.value));
		}), ce(() => {
			P.value || Vn(R);
		}), oe(() => {
			Cn() || Q(), Bt(), Be = null, L != null && typeof window < "u" && window.clearTimeout(L), L = null, Re = void 0, dn(Z.raf), Z.scheduled = !1, Z.raf = null, Z.anchor = void 0, dn(ln), cn = !1, ln = null, sn.clear(), Jn(), O.clear(), Ae.clear(), k.clear(), A.clear(), j.clear(), je.clear(), Me.clear(), ze?.disconnect(), ze = null, st.clear(), ot.clear();
		}), te({
			captureThreadState: function() {
				return Sn(B.value);
			},
			restoreThreadState: qn,
			scrollToBottom: en,
			scrollToIndex: function(e, t = "start") {
				let n = W.value.records[e];
				if (!n) return;
				let r = Ut() + ht(n);
				t === "center" ? r -= (C.value - n.size) / 2 : t === "end" && (r -= C.value - n.size), $t(r);
			},
			scrollToOffset: $t,
			getItemSize: (e) => {
				var t;
				let n = J(e);
				return n && (t = Nt(n)) != null ? t : void 0;
			},
			getTotalHeight: () => W.value.totalHeight,
			getVisibleRange: () => ({
				start: G.value.start,
				end: G.value.end
			})
		}), (t, n) => (_(), h("div", {
			ref_key: "scrollRoot",
			ref: x,
			class: ie(["markstream-virtual-timeline", { "is-restoring-thread": !P.value }]),
			"data-markstream-virtual-timeline": "1",
			"data-testid": "markstream-virtual-timeline",
			onScroll: Qt
		}, [
			g("div", {
				class: "markstream-virtual-timeline__spacer",
				style: ae({ height: `${G.value.topSpacerHeight}px` }),
				"aria-hidden": "true"
			}, null, 4),
			(_(!0), h(d, null, de(G.value.records, (n) => (_(), h("div", {
				key: n.renderKey,
				class: ie(["markstream-virtual-timeline__item", { "is-restored-height-floor": Fn(n) }]),
				"data-markstream-item-key": n.key,
				"data-markstream-item-kind": n.kind,
				style: ae({
					minHeight: `${n.size}px`,
					"--markstream-virtual-item-size": `${n.size}px`
				})
			}, [fe(t.$slots, "default", ne({ ref_for: !0 }, yn(n)), () => [n.markdown ? (_(), p(ge(e), ne({
				key: 0,
				ref_for: !0
			}, vn(n)), null, 16)) : Dt(n) ? (_(), p(pe(Dt(n)), {
				key: 1,
				ref_for: !0,
				ref: _n(n),
				item: q(n)
			}, null, 8, ["item"])) : (_(), h("div", {
				key: 2,
				ref_for: !0,
				ref: _n(n),
				class: ie(["markstream-virtual-timeline__default-item", `markstream-virtual-timeline__default-item--${n.kind || "item"}`])
			}, [n.kind === "tool-call" && q(n)?.status ? (_(), h("span", De, he(q(n)?.status), 1)) : m("", !0), ee(" " + he(bn(n)), 1)], 2))], !0)], 14, Ee))), 128)),
			g("div", {
				class: "markstream-virtual-timeline__spacer",
				style: ae({ height: `${G.value.bottomSpacerHeight}px` }),
				"aria-hidden": "true"
			}, null, 4),
			P.value ? m("", !0) : (_(), h("div", {
				key: 0,
				class: "markstream-virtual-timeline__restore-loading",
				style: ae({
					height: `${Math.max(1, Vt())}px`,
					transform: `translateY(${S.value}px)`
				}),
				"aria-live": "polite",
				"aria-busy": "true"
			}, [fe(t.$slots, "restore-loading", {
				threadKey: B.value,
				visibleRecords: G.value.records
			}, () => [n[0] ||= g("div", { class: "markstream-virtual-timeline__restore-loading-card" }, [g("span", {
				class: "markstream-virtual-timeline__restore-spinner",
				"aria-hidden": "true"
			}), g("span", null, "Loading thread…")], -1)], !0)], 4))
		], 34));
	}
})), [["__scopeId", "data-v-d443e2b2"]]), x = ke;
x.install = (e) => {
	let t = x.__name ?? x.name ?? "MarkstreamVirtualTimeline";
	e.component(t, ke);
};
export { x as default };
