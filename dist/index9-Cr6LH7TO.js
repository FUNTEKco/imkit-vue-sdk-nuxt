import { D as e, F as t, P as n, S as r, V as i, at as a, d as ee, g as o, j as te, w as s, y as c } from "./exports-6b6bM4Be.js";
import { computed as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, defineComponent as p, inject as ne, nextTick as m, normalizeClass as re, normalizeStyle as ie, onBeforeUnmount as ae, onMounted as oe, openBlock as h, ref as g, toDisplayString as _, unref as v, useAttrs as se, vShow as ce, watch as y, withDirectives as le } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/index9.js
var ue = Object.defineProperty, b = Object.getOwnPropertySymbols, x = Object.prototype.hasOwnProperty, S = Object.prototype.propertyIsEnumerable, C = (e, t, n) => t in e ? ue(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, de = (e, t) => {
	for (var n in t ||= {}) x.call(t, n) && C(e, n, t[n]);
	if (b) for (var n of b(t)) S.call(t, n) && C(e, n, t[n]);
	return e;
}, fe = (e, t, n) => new Promise((r, i) => {
	var a = (e) => {
		try {
			o(n.next(e));
		} catch (e) {
			i(e);
		}
	}, ee = (e) => {
		try {
			o(n.throw(e));
		} catch (e) {
			i(e);
		}
	}, o = (e) => e.done ? r(e.value) : Promise.resolve(e.value).then(a, ee);
	o((n = n.apply(e, t)).next());
}), pe = 0, me = ["data-markstream-mode", "data-markstream-pending"], he = {
	key: 0,
	class: "d2-block-header flex justify-between items-center border-b"
}, ge = { class: "d2-header-actions flex items-center" }, _e = {
	key: 0,
	class: "d2-mode-toggle flex items-center gap-0.5"
}, ve = ["aria-label"], ye = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": "true",
	role: "img",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, be = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": "true",
	role: "img",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, xe = ["aria-label"], Se = ["aria-pressed"], Ce = {
	key: 0,
	class: "d2-source"
}, we = { class: "d2-code" }, Te = {
	key: 0,
	class: "d2-error mt-2 text-xs"
}, Ee = { key: 1 }, De = {
	key: 0,
	class: "d2-source"
}, Oe = { class: "d2-code" }, ke = {
	key: 0,
	class: "d2-error mt-2 text-xs"
}, Ae = ["innerHTML"], je = {
	key: 0,
	class: "d2-error px-4 pb-3 text-xs"
}, w = /* @__PURE__ */ r(/* @__PURE__ */ p({
	__name: "D2BlockNode",
	props: {
		node: {},
		maxHeight: { default: void 0 },
		estimatedPreviewHeightPx: { default: void 0 },
		loading: {
			type: Boolean,
			default: !0
		},
		isDark: { type: Boolean },
		progressiveRender: {
			type: Boolean,
			default: !0
		},
		progressiveIntervalMs: { default: 700 },
		themeId: {},
		darkThemeId: {},
		showHeader: {
			type: Boolean,
			default: !0
		},
		showModeToggle: {
			type: Boolean,
			default: !0
		},
		showCopyButton: {
			type: Boolean,
			default: !0
		},
		showExportButton: {
			type: Boolean,
			default: !0
		},
		showCollapseButton: {
			type: Boolean,
			default: !0
		}
	},
	setup(r) {
		let p = r, ue = se(), b = ne(a, null), { t: x } = n(), S = g(!1), C = g(!1), w = g(!1), T = g(!1), E = g(null), D = g(!1), O = g(""), k = g(""), A = g(0), j = g(""), M = g(""), N = g(null), Me = g(null), P = g(null), Ne = e(), Pe = t(), Fe = s(), F = g(null), Ie = typeof window < "u", Le = g(!1), I = g(typeof window > "u" || !Fe.value), L = l(() => p.node.code ?? ""), Re = l(() => te(p, ue)), R = l(() => [
			p.isDark ? "dark" : "light",
			p.themeId ?? "auto",
			p.darkThemeId ?? "auto",
			L.value
		].join(":")), z = l(() => !!O.value && k.value === R.value), ze = l(() => {
			if (!Le.value || !L.value || w.value) return !1;
			let e = R.value;
			return !!D.value || j.value !== e && (!E.value || M.value !== e);
		}), B = l(() => z.value || !!O.value && ze.value), V = l(() => w.value || !T.value || !B.value), Be = l(() => w.value || B.value ? 0 : L.value ? E.value && M.value === R.value ? 0 : i(p.estimatedPreviewHeightPx) ?? 0 : 0), Ve = l(() => {
			if (!V.value) return;
			let e = Math.max(Me.value ?? 0, Be.value);
			return e > 0 ? { minHeight: `${e}px` } : void 0;
		}), He = l(() => {
			if (p.maxHeight === "none") return {
				maxHeight: "none",
				"--ms-d2-render-max-height": "none"
			};
			if (p.maxHeight != null) {
				let e = typeof p.maxHeight == "number" ? `${p.maxHeight}px` : String(p.maxHeight);
				return {
					maxHeight: e,
					"--ms-d2-render-max-height": e
				};
			}
		}), H = null, U = !1, W = !1, Ue = 0, G = null, K = !1, q = null, J = "";
		typeof window < "u" && y([() => P.value, Fe], ([e, t]) => {
			var n;
			if ((n = F.value) == null || n.destroy(), F.value = null, !t || I.value) return void (I.value = !0);
			if (!e) return void (I.value = !1);
			let r = Pe?.value.heavyBlockMargin ?? Pe?.value.rootMargin ?? "160px", i = Ne(e, {
				rootMargin: r,
				allowIdle: !1
			});
			F.value = i, I.value = i.isVisible.value, i.whenVisible.then(() => {
				I.value = !0;
			});
		}, { immediate: !0 });
		let We = {
			N1: "#E5E7EB",
			N2: "#CBD5E1",
			N3: "#94A3B8",
			N4: "#64748B",
			N5: "#475569",
			N6: "#334155",
			N7: "#0B1220",
			B1: "#60A5FA",
			B2: "#3B82F6",
			B3: "#2563EB",
			B4: "#1D4ED8",
			B5: "#1E40AF",
			B6: "#111827",
			AA2: "#22D3EE",
			AA4: "#0EA5E9",
			AA5: "#0284C7",
			AB4: "#FBBF24",
			AB5: "#F59E0B"
		};
		function Ge(e) {
			return !e || e.disabled;
		}
		function Y(e, t, n = "top") {
			if (Ge(e.currentTarget)) return;
			let r = e, i = r?.clientX != null && r?.clientY != null ? {
				x: r.clientX,
				y: r.clientY
			} : void 0;
			o(e.currentTarget, t, n, !1, i, p.isDark);
		}
		function X() {
			c();
		}
		function Ke(e) {
			if (Ge(e.currentTarget)) return;
			let t = S.value ? x("common.copied") || "Copied" : x("common.copy") || "Copy", n = e, r = n?.clientX != null && n?.clientY != null ? {
				x: n.clientX,
				y: n.clientY
			} : void 0;
			o(e.currentTarget, t, "top", !1, r, p.isDark);
		}
		function qe() {
			return fe(this, null, function* () {
				try {
					let e = L.value;
					typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function" && (yield navigator.clipboard.writeText(e)), S.value = !0, setTimeout(() => {
						S.value = !1;
					}, 1e3);
				} catch (e) {
					console.error("Copy failed:", e);
				}
			});
		}
		function Je() {
			C.value = !C.value;
		}
		function Ye(e) {
			w.value = e === "source";
		}
		let Xe = [
			/javascript:/i,
			/expression\s*\(/i,
			/url\s*\(\s*javascript:/i,
			/@import/i
		], Ze = /^(?:https?:|mailto:|tel:|#|\/|data:image\/(?:png|gif|jpe?g|webp);)/i;
		function Qe(e) {
			if (!e) return "";
			let t = e.trim();
			return Ze.test(t) ? t : "";
		}
		function $e() {
			O.value = "", k.value = "";
		}
		function Z(e) {
			return W || e !== A.value;
		}
		function et() {
			return fe(this, null, function* () {
				if (!Ie || W || !I.value || p.loading && !p.progressiveRender) return;
				let e = R.value;
				if (e === j.value && !E.value && z.value) return T.value = !0, void (p.loading && (w.value = !1));
				let t = L.value;
				if (!t) return $e(), E.value = null, j.value = "", void (M.value = "");
				let n = ++A.value;
				D.value = !0, E.value = null, M.value = "", function() {
					let e = Re.value;
					b && e && J !== e && (J && b.markSettled(J), J = e, b.markPending(e));
				}();
				try {
					let r = yield function() {
						return fe(this, null, function* () {
							if (H) return H;
							let e = yield ee();
							if (W || !e) return null;
							if (typeof e == "function") {
								let t = new e();
								return t && typeof t.compile == "function" ? H = t : typeof e.compile == "function" && (H = e), H;
							}
							return e?.D2 && typeof e.D2 == "function" ? (H = new e.D2(), H) : (typeof e.compile == "function" && (H = e), H);
						});
					}();
					if (Z(n)) return;
					if (!r) return T.value = !1, w.value = !0, $e(), E.value = "D2 is not available.", void (M.value = e);
					if (typeof r.compile != "function" || typeof r.render != "function") throw TypeError("D2 instance is missing compile/render methods.");
					T.value = !0;
					let i = yield r.compile(t);
					if (Z(n)) return;
					let a = i?.diagram ?? i, o = i?.renderOptions ?? i?.options ?? {}, te = p.themeId ?? o.themeID, s = p.darkThemeId ?? o.darkThemeID, c = de({}, o);
					if (c.themeID = p.isDark && s != null ? s : te, c.darkThemeID = null, c.darkThemeOverrides = null, p.isDark) {
						let e = o.themeOverrides && typeof o.themeOverrides == "object" ? o.themeOverrides : null;
						c.themeOverrides = de(de({}, We), e || {});
					}
					c.salt = c.salt ?? function(e = "markstream-vue-d2") {
						return pe += 1, `${e}-${pe}`;
					}();
					let l = yield r.render(a, c);
					if (Z(n)) return;
					let u = function(e) {
						return e ? typeof e == "string" ? e : typeof e.svg == "string" ? e.svg : typeof e.data == "string" ? e.data : "" : "";
					}(l);
					if (!u) throw Error("D2 render returned empty output.");
					(function(e, t) {
						let n = function(e) {
							if (typeof window > "u" || typeof DOMParser > "u" || !e) return "";
							let t = e.replace(/["']\s*javascript:/gi, "#").replace(/\bjavascript:/gi, "#").replace(/["']\s*vbscript:/gi, "#").replace(/\bvbscript:/gi, "#").replace(/\bdata:text\/html/gi, "#"), n = new DOMParser().parseFromString(t, "image/svg+xml").documentElement;
							if (!n || n.nodeName.toLowerCase() !== "svg") return "";
							let r = n;
							return function(e) {
								let t = /* @__PURE__ */ new Set(["script"]), n = [e, ...Array.from(e.querySelectorAll("*"))];
								for (let e of n) {
									if (t.has(e.tagName.toLowerCase())) {
										e.remove();
										continue;
									}
									let n = Array.from(e.attributes);
									for (let t of n) {
										let n = t.name;
										if (/^on/i.test(n)) e.removeAttribute(n);
										else {
											if (n === "style" && t.value) {
												let r = t.value;
												if (Xe.some((e) => e.test(r))) {
													e.removeAttribute(n);
													continue;
												}
											}
											if ((n === "href" || n === "xlink:href") && t.value) {
												let r = Qe(t.value);
												if (!r) {
													e.removeAttribute(n);
													continue;
												}
												r !== t.value && e.setAttribute(n, r);
											}
										}
									}
								}
							}(r), r.classList.add("markstream-d2-root-svg"), r.outerHTML;
						}(e);
						O.value = n || "", k.value = n ? t : "";
					})(u, e), j.value = e, M.value = "", p.loading && (w.value = !1), E.value = null;
				} catch (t) {
					if (Z(n)) return;
					let r = t?.message ? String(t.message) : "D2 render failed.";
					p.loading || (E.value = r, M.value = e), j.value = "", r.includes("@terrastruct/d2") && (T.value = !1, w.value = !0);
				} finally {
					Z(n) || (D.value = !1, K ? (K = !1, Q()) : function() {
						let e = J;
						b && e && (J = "", m(() => {
							if (!W) {
								let t = P.value?.offsetHeight ?? 0;
								t > 0 && b.reportHeight(e, t);
							}
							b.markSettled(e);
						}));
					}());
				}
			});
		}
		function Q(e = !1) {
			if (U || !Ie || W) return;
			if (D.value) return void (K = !0);
			let t = Math.max(120, Number(p.progressiveIntervalMs) || 0), n = Date.now() - Ue;
			if (!e && n < t) return K = !0, void (G == null && (G = window.setTimeout(() => {
				G = null, K && (K = !1, Q(!0));
			}, Math.max(0, t - n))));
			U = !0;
			let r = () => {
				U = !1, Ue = Date.now(), et();
			};
			typeof window < "u" && typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame(r) : setTimeout(r, 0);
		}
		function tt() {
			if (z.value) try {
				let e = new Blob([O.value], { type: "image/svg+xml;charset=utf-8" }), t = URL.createObjectURL(e);
				if (typeof document < "u") {
					let e = document.createElement("a");
					e.href = t, e.download = `d2-diagram-${Date.now()}.svg`, document.body.appendChild(e), e.click(), document.body.removeChild(e);
				}
				URL.revokeObjectURL(t);
			} catch (e) {
				console.error("Failed to export SVG:", e);
			}
		}
		function $() {
			let e = N.value;
			if (!e) return;
			let t = (e.firstElementChild ?? e).getBoundingClientRect().height;
			t > 0 && (Me.value = t);
		}
		return y(() => [
			p.node.code,
			p.loading,
			p.isDark,
			p.themeId,
			p.darkThemeId
		], () => {
			Q();
		}, { immediate: !0 }), y(() => p.loading, (e, t) => {
			t && !e && Q(!0);
		}), y(() => I.value, (e) => {
			e && Q(!0);
		}), y(() => [
			V.value,
			O.value,
			L.value
		], () => {
			m(() => {
				$();
			});
		}), oe(() => {
			Le.value = !0, m(() => {
				$();
			}), typeof ResizeObserver < "u" && (q = new ResizeObserver(() => {
				$();
			}), N.value && q.observe(N.value));
		}), ae(() => {
			var e;
			W = !0, A.value += 1, K = !1, function() {
				let e = J;
				b && e && (J = "", b.markSettled(e));
			}(), j.value = "", (e = F.value) == null || e.destroy(), F.value = null, G != null && (clearTimeout(G), G = null), q?.disconnect(), q = null;
		}), (e, t) => (h(), d("div", {
			ref_key: "viewportTarget",
			ref: P,
			class: re(["d2-block-container rounded-lg border overflow-hidden", { dark: p.isDark }]),
			"data-markstream-d2": "1",
			"data-markstream-mode": V.value ? "fallback" : "preview",
			"data-markstream-pending": ze.value ? "true" : void 0
		}, [p.showHeader ? (h(), d("div", he, [t[16] ||= f("div", { class: "flex items-center gap-x-2" }, [f("span", { class: "d2-label font-medium font-mono" }, "D2")], -1), f("div", ge, [
			p.showModeToggle ? (h(), d("div", _e, [f("button", {
				type: "button",
				class: re(["mode-btn px-2 py-0.5 rounded", w.value ? "" : "is-active"]),
				onClick: t[0] ||= (e) => Ye("preview"),
				onMouseenter: t[1] ||= (e) => Y(e, v(x)("common.preview") || "Preview"),
				onFocus: t[2] ||= (e) => Y(e, v(x)("common.preview") || "Preview"),
				onMouseleave: X,
				onBlur: X
			}, _(v(x)("common.preview") || "Preview"), 35), f("button", {
				type: "button",
				class: re(["mode-btn px-2 py-0.5 rounded", w.value ? "is-active" : ""]),
				onClick: t[3] ||= (e) => Ye("source"),
				onMouseenter: t[4] ||= (e) => Y(e, v(x)("common.source") || "Source"),
				onFocus: t[5] ||= (e) => Y(e, v(x)("common.source") || "Source"),
				onMouseleave: X,
				onBlur: X
			}, _(v(x)("common.source") || "Source"), 35)])) : u("", !0),
			p.showCopyButton ? (h(), d("button", {
				key: 1,
				type: "button",
				class: "d2-action-btn p-[var(--ms-action-btn-padding)] rounded-md",
				"aria-label": S.value ? v(x)("common.copied") || "Copied" : v(x)("common.copy") || "Copy",
				onClick: qe,
				onMouseenter: t[6] ||= (e) => Ke(e),
				onFocus: t[7] ||= (e) => Ke(e),
				onMouseleave: X,
				onBlur: X
			}, [S.value ? (h(), d("svg", be, [...t[13] ||= [f("path", {
				fill: "none",
				stroke: "currentColor",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"stroke-width": "2",
				d: "M20 6L9 17l-5-5"
			}, null, -1)]])) : (h(), d("svg", ye, [...t[12] ||= [f("g", {
				fill: "none",
				stroke: "currentColor",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"stroke-width": "2"
			}, [f("rect", {
				width: "14",
				height: "14",
				x: "8",
				y: "8",
				rx: "2",
				ry: "2"
			}), f("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })], -1)]]))], 40, ve)) : u("", !0),
			p.showExportButton && z.value ? (h(), d("button", {
				key: 2,
				type: "button",
				class: "d2-action-btn p-[var(--ms-action-btn-padding)] rounded-md",
				"aria-label": v(x)("common.export") || "Export",
				onClick: tt,
				onMouseenter: t[8] ||= (e) => Y(e, v(x)("common.export") || "Export"),
				onFocus: t[9] ||= (e) => Y(e, v(x)("common.export") || "Export"),
				onMouseleave: X,
				onBlur: X
			}, [...t[14] ||= [f("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				role: "img",
				width: "1em",
				height: "1em",
				viewBox: "0 0 24 24",
				class: "action-icon"
			}, [f("path", {
				fill: "none",
				stroke: "currentColor",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"stroke-width": "2",
				d: "M12 3v12m0-12l-4 4m4-4l4 4M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"
			})], -1)]], 40, xe)) : u("", !0),
			p.showCollapseButton ? (h(), d("button", {
				key: 3,
				type: "button",
				class: "d2-action-btn p-[var(--ms-action-btn-padding)] rounded-md",
				"aria-pressed": C.value,
				onClick: Je,
				onMouseenter: t[10] ||= (e) => Y(e, C.value ? v(x)("common.expand") || "Expand" : v(x)("common.collapse") || "Collapse"),
				onFocus: t[11] ||= (e) => Y(e, C.value ? v(x)("common.expand") || "Expand" : v(x)("common.collapse") || "Collapse"),
				onMouseleave: X,
				onBlur: X
			}, [(h(), d("svg", {
				style: ie({ rotate: C.value ? "0deg" : "90deg" }),
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				role: "img",
				width: "1em",
				height: "1em",
				viewBox: "0 0 24 24",
				class: "action-icon"
			}, [...t[15] ||= [f("path", {
				fill: "none",
				stroke: "currentColor",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"stroke-width": "2",
				d: "m9 18l6-6l-6-6"
			}, null, -1)]], 4))], 40, Se)) : u("", !0)
		])])) : u("", !0), le(f("div", {
			ref_key: "bodyRef",
			ref: N,
			class: "d2-block-body",
			style: ie(Ve.value)
		}, [p.loading && !B.value ? (h(), d("div", Ce, [f("pre", we, [f("code", null, _(L.value), 1)]), E.value ? (h(), d("p", Te, _(E.value), 1)) : u("", !0)])) : (h(), d("div", Ee, [V.value ? (h(), d("div", De, [f("pre", Oe, [f("code", null, _(L.value), 1)]), E.value ? (h(), d("p", ke, _(E.value), 1)) : u("", !0)])) : (h(), d("div", {
			key: 1,
			class: "d2-render",
			style: ie(He.value)
		}, [f("div", {
			class: "d2-svg",
			innerHTML: O.value
		}, null, 8, Ae), E.value ? (h(), d("p", je, _(E.value), 1)) : u("", !0)], 4))]))], 4), [[ce, !C.value]])], 10, me));
	}
}), [["__scopeId", "data-v-196847dc"]]);
w.install = (e) => {
	e.component(w.__name, w);
};
export { w as default };
