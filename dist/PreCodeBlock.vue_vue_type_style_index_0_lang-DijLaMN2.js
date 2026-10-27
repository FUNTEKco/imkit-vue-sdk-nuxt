import { N as e, O as t, P as n, Q as r, a as i, et as a, g as o, i as s, it as c, k as l, n as u, nt as d, rt as f, s as p, tt as m, y as h } from "./exports-6b6bM4Be.js";
import { Fragment as g, Transition as _, computed as v, createBlock as y, createCommentVNode as b, createElementBlock as x, createElementVNode as S, createSlots as C, createStaticVNode as w, createVNode as T, defineComponent as E, inject as D, mergeProps as O, normalizeClass as k, normalizeStyle as A, onBeforeUnmount as j, openBlock as M, ref as N, renderSlot as P, toDisplayString as F, unref as I, useAttrs as ee, vShow as L, withCtx as R, withDirectives as z, withModifiers as B } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/PreCodeBlock.vue_vue_type_style_index_0_lang.js
var te = Object.defineProperty, V = Object.defineProperties, H = Object.getOwnPropertyDescriptors, U = Object.getOwnPropertySymbols, ne = Object.prototype.hasOwnProperty, W = Object.prototype.propertyIsEnumerable, G = (e, t, n) => t in e ? te(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, K = (e, t) => {
	for (var n in t ||= {}) ne.call(t, n) && G(e, n, t[n]);
	if (U) for (var n of U(t)) W.call(t, n) && G(e, n, t[n]);
	return e;
}, q = (e, t) => V(e, H(t)), J = (e, t, n) => new Promise((r, i) => {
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
});
function Y(e, t) {
	if (t === void 0) return m(e);
	if (t) {
		let n = t(e);
		if (n != null && n !== "") return n;
	}
	let n = r(e);
	return d(n) || f();
}
var X = {
	key: 0,
	class: "code-block-header flex justify-between items-center border-b px-[var(--ms-inset-panel-x)] py-[var(--ms-inset-panel-y)] border-[var(--code-border)] bg-[var(--code-header-bg)] text-[var(--code-fg)]"
}, Z = { class: "flex items-center gap-0.5" }, Q = ["aria-label"], $ = { class: "code-diff-stat removed" }, re = { class: "code-diff-stat added" }, ie = ["aria-label"], ae = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": "true",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, oe = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": "true",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, se = ["aria-pressed"], ce = {
	key: 3,
	class: "relative"
}, le = ["aria-expanded"], ue = ["disabled"], de = ["disabled"], fe = ["disabled"], pe = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": "true",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, me = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": "true",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, he = { class: "code-loading-placeholder" }, ge = {
	class: "sr-only",
	"aria-live": "polite",
	role: "status"
}, _e = /* @__PURE__ */ E({
	__name: "CodeBlockShell",
	props: {
		showHeader: {
			type: Boolean,
			default: !0
		},
		showCollapseButton: {
			type: Boolean,
			default: !0
		},
		showFontSizeButtons: {
			type: Boolean,
			default: !0
		},
		enableFontSizeControl: {
			type: Boolean,
			default: !0
		},
		showCopyButton: {
			type: Boolean,
			default: !0
		},
		showExpandButton: {
			type: Boolean,
			default: !0
		},
		showPreviewButton: {
			type: Boolean,
			default: !0
		},
		showTooltips: {
			type: Boolean,
			default: !0
		},
		isDark: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		stream: {
			type: Boolean,
			default: !1
		},
		isCollapsed: {
			type: Boolean,
			default: !1
		},
		isExpanded: {
			type: Boolean,
			default: !1
		},
		copyText: {
			type: Boolean,
			default: !1
		},
		isPreviewable: {
			type: Boolean,
			default: !1
		},
		codeFontSize: {},
		codeFontMin: {},
		codeFontMax: {},
		defaultCodeFontSize: {},
		fontBaselineReady: {
			type: Boolean,
			default: !1
		},
		diffStats: {},
		diffStatsAriaLabel: {}
	},
	emits: [
		"toggleCollapse",
		"decreaseFont",
		"resetFont",
		"increaseFont",
		"copy",
		"toggleExpand",
		"preview"
	],
	setup(e, { emit: t }) {
		let r = e, i = t, a = N(!1), s = N(null), c = N(null);
		function l() {
			h(!0), a.value = !a.value, a.value && document.addEventListener("click", d, {
				once: !0,
				capture: !0
			});
		}
		function u() {
			h(!0), a.value = !1;
		}
		function d(e) {
			let t = e.target;
			s.value?.contains(t) || c.value?.contains(t) ? document.addEventListener("click", d, {
				once: !0,
				capture: !0
			}) : u();
		}
		let f = v(() => r.showFontSizeButtons && r.enableFontSizeControl || r.showExpandButton || r.isPreviewable && r.showPreviewButton), { t: p } = n(), m = v(() => !1 !== r.showTooltips);
		function y(e, t) {
			m.value && o(e.currentTarget, t, "top", !1, void 0, r.isDark);
		}
		function C() {
			m.value && h();
		}
		function E(e) {
			y(e, r.copyText ? p("common.copied") || "Copied" : p("common.copy") || "Copy");
		}
		let D = v(() => !!Number.isFinite(r.codeFontSize) && (r.codeFontSize ?? 0) <= (r.codeFontMin ?? 0)), O = v(() => !r.fontBaselineReady || r.codeFontSize === r.defaultCodeFontSize), j = v(() => !!Number.isFinite(r.codeFontSize) && (r.codeFontSize ?? 0) >= (r.codeFontMax ?? 100));
		return (t, n) => (M(), x(g, null, [
			r.showHeader ? (M(), x("div", X, [P(t.$slots, "header-left"), P(t.$slots, "header-right", {}, () => [S("div", Z, [
				e.diffStats ? (M(), x("div", {
					key: 0,
					class: "code-diff-stats",
					"aria-label": e.diffStatsAriaLabel
				}, [S("span", $, "-" + F(e.diffStats.removed), 1), S("span", re, "+" + F(e.diffStats.added), 1)], 8, Q)) : b("", !0),
				r.showCopyButton ? (M(), x("button", {
					key: 1,
					type: "button",
					class: "code-action-btn inline-flex items-center justify-center p-[var(--ms-action-btn-padding)] rounded leading-none shrink-0 cursor-pointer text-[var(--code-action-fg)] hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
					"aria-label": e.copyText ? I(p)("common.copied") || "Copied" : I(p)("common.copy") || "Copy",
					onClick: n[0] ||= (e) => i("copy"),
					onMouseenter: n[1] ||= (e) => E(e),
					onFocus: n[2] ||= (e) => E(e),
					onMouseleave: C,
					onBlur: C
				}, [e.copyText ? (M(), x("svg", oe, [...n[14] ||= [S("path", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "M20 6L9 17l-5-5"
				}, null, -1)]])) : (M(), x("svg", ae, [...n[13] ||= [S("g", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2"
				}, [S("rect", {
					width: "14",
					height: "14",
					x: "8",
					y: "8",
					rx: "2",
					ry: "2"
				}), S("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })], -1)]]))], 40, ie)) : b("", !0),
				r.showCollapseButton ? (M(), x("button", {
					key: 2,
					type: "button",
					class: "code-action-btn inline-flex items-center justify-center p-[var(--ms-action-btn-padding)] rounded leading-none shrink-0 cursor-pointer text-[var(--code-action-fg)] hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
					"aria-pressed": e.isCollapsed,
					onClick: n[3] ||= (e) => i("toggleCollapse"),
					onMouseenter: n[4] ||= (t) => y(t, e.isCollapsed ? I(p)("common.expand") || "Expand" : I(p)("common.collapse") || "Collapse"),
					onFocus: n[5] ||= (t) => y(t, e.isCollapsed ? I(p)("common.expand") || "Expand" : I(p)("common.collapse") || "Collapse"),
					onMouseleave: C,
					onBlur: C
				}, [(M(), x("svg", {
					style: A({ rotate: e.isCollapsed ? "0deg" : "90deg" }),
					xmlns: "http://www.w3.org/2000/svg",
					"aria-hidden": "true",
					width: "1em",
					height: "1em",
					viewBox: "0 0 24 24",
					class: "action-icon"
				}, [...n[15] ||= [S("path", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "m9 18l6-6l-6-6"
				}, null, -1)]], 4))], 40, se)) : b("", !0),
				f.value ? (M(), x("div", ce, [S("button", {
					ref_key: "moreBtnRef",
					ref: c,
					type: "button",
					class: "code-action-btn inline-flex items-center justify-center p-[var(--ms-action-btn-padding)] rounded leading-none shrink-0 cursor-pointer text-[var(--code-action-fg)] hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] active:scale-[0.96] transition-colors",
					"aria-expanded": a.value,
					"aria-haspopup": "true",
					onClick: B(l, ["stop"]),
					onMouseenter: n[6] ||= (e) => y(e, I(p)("common.more") || "More"),
					onFocus: n[7] ||= (e) => y(e, I(p)("common.more") || "More"),
					onMouseleave: C,
					onBlur: C
				}, [...n[16] ||= [w("<svg xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" class=\"action-icon\"><g fill=\"currentColor\"><circle cx=\"12\" cy=\"5\" r=\"1.5\"></circle><circle cx=\"12\" cy=\"12\" r=\"1.5\"></circle><circle cx=\"12\" cy=\"19\" r=\"1.5\"></circle></g></svg>", 1)]], 40, le), T(_, { name: "code-menu" }, {
					default: R(() => [a.value ? (M(), x("div", {
						key: 0,
						ref_key: "moreMenuRef",
						ref: s,
						class: "code-more-menu min-w-[10rem] p-1 bg-[hsl(var(--ms-popover))] text-[hsl(var(--ms-popover-foreground))] border border-[var(--code-border)] shadow-[var(--ms-shadow-popover)]",
						role: "menu"
					}, [
						r.showFontSizeButtons && r.enableFontSizeControl ? (M(), x(g, { key: 0 }, [
							S("button", {
								type: "button",
								role: "menuitem",
								class: "flex items-center gap-2 w-full py-1.5 px-2 rounded text-xs text-[var(--code-action-fg)] cursor-pointer whitespace-nowrap hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
								disabled: D.value,
								onClick: n[8] ||= (e) => {
									I(h)(!0), i("decreaseFont");
								}
							}, [n[17] ||= S("svg", {
								xmlns: "http://www.w3.org/2000/svg",
								"aria-hidden": "true",
								width: "1em",
								height: "1em",
								viewBox: "0 0 24 24",
								class: "action-icon"
							}, [S("path", {
								fill: "none",
								stroke: "currentColor",
								"stroke-linecap": "round",
								"stroke-linejoin": "round",
								"stroke-width": "2",
								d: "M5 12h14"
							})], -1), S("span", null, F(I(p)("common.fontSmaller") || "Font size −"), 1)], 8, ue),
							S("button", {
								type: "button",
								role: "menuitem",
								class: "flex items-center gap-2 w-full py-1.5 px-2 rounded text-xs text-[var(--code-action-fg)] cursor-pointer whitespace-nowrap hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
								disabled: O.value,
								onClick: n[9] ||= (e) => {
									I(h)(!0), i("resetFont");
								}
							}, [n[18] ||= S("svg", {
								xmlns: "http://www.w3.org/2000/svg",
								"aria-hidden": "true",
								width: "1em",
								height: "1em",
								viewBox: "0 0 24 24",
								class: "action-icon"
							}, [S("g", {
								fill: "none",
								stroke: "currentColor",
								"stroke-linecap": "round",
								"stroke-linejoin": "round",
								"stroke-width": "2"
							}, [S("path", { d: "M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8" }), S("path", { d: "M3 3v5h5" })])], -1), S("span", null, F(I(p)("common.fontReset") || "Font size reset"), 1)], 8, de),
							S("button", {
								type: "button",
								role: "menuitem",
								class: "flex items-center gap-2 w-full py-1.5 px-2 rounded text-xs text-[var(--code-action-fg)] cursor-pointer whitespace-nowrap hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
								disabled: j.value,
								onClick: n[10] ||= (e) => {
									I(h)(!0), i("increaseFont");
								}
							}, [n[19] ||= S("svg", {
								xmlns: "http://www.w3.org/2000/svg",
								"aria-hidden": "true",
								width: "1em",
								height: "1em",
								viewBox: "0 0 24 24",
								class: "action-icon"
							}, [S("path", {
								fill: "none",
								stroke: "currentColor",
								"stroke-linecap": "round",
								"stroke-linejoin": "round",
								"stroke-width": "2",
								d: "M5 12h14m-7-7v14"
							})], -1), S("span", null, F(I(p)("common.fontLarger") || "Font size +"), 1)], 8, fe)
						], 64)) : b("", !0),
						r.showExpandButton ? (M(), x("button", {
							key: 1,
							type: "button",
							role: "menuitem",
							class: "flex items-center gap-2 w-full py-1.5 px-2 rounded text-xs text-[var(--code-action-fg)] cursor-pointer whitespace-nowrap hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] transition-colors",
							onClick: n[11] ||= (e) => {
								u(), i("toggleExpand");
							}
						}, [e.isExpanded ? (M(), x("svg", pe, [...n[20] ||= [S("path", {
							fill: "none",
							stroke: "currentColor",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"stroke-width": "2",
							d: "m14 10l7-7m-1 7h-6V4M3 21l7-7m-6 0h6v6"
						}, null, -1)]])) : (M(), x("svg", me, [...n[21] ||= [S("path", {
							fill: "none",
							stroke: "currentColor",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"stroke-width": "2",
							d: "M15 3h6v6m0-6l-7 7M3 21l7-7m-1 7H3v-6"
						}, null, -1)]])), S("span", null, F(e.isExpanded ? I(p)("common.collapse") || "Collapse" : I(p)("common.expand") || "Expand"), 1)])) : b("", !0),
						e.isPreviewable && r.showPreviewButton ? (M(), x("button", {
							key: 2,
							type: "button",
							role: "menuitem",
							class: "flex items-center gap-2 w-full py-1.5 px-2 rounded text-xs text-[var(--code-action-fg)] cursor-pointer whitespace-nowrap hover:bg-[var(--code-action-hover-bg)] hover:text-[var(--code-action-hover-fg)] transition-colors",
							onClick: n[12] ||= (e) => {
								u(), i("preview");
							}
						}, [n[22] ||= S("svg", {
							xmlns: "http://www.w3.org/2000/svg",
							"aria-hidden": "true",
							width: "1em",
							height: "1em",
							viewBox: "0 0 24 24",
							class: "action-icon"
						}, [S("g", {
							fill: "none",
							stroke: "currentColor",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"stroke-width": "2"
						}, [S("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0" }), S("circle", {
							cx: "12",
							cy: "12",
							r: "3"
						})])], -1), S("span", null, F(I(p)("common.preview") || "Preview"), 1)])) : b("", !0)
					], 512)) : b("", !0)]),
					_: 1
				})])) : b("", !0)
			])])])) : b("", !0),
			z(S("div", { class: k(["code-block-shell-content", { "code-block-shell-content--collapsed": e.isCollapsed }]) }, [P(t.$slots, "default")], 2), [[L, !!e.stream || !e.loading]]),
			z(S("div", he, [P(t.$slots, "loading", {}, () => [n[23] ||= S("div", { class: "loading-skeleton" }, [
				S("div", { class: "skeleton-line" }),
				S("div", { class: "skeleton-line" }),
				S("div", { class: "skeleton-line short" })
			], -1)])], 512), [[L, !e.stream && e.loading]]),
			S("span", ge, F(e.copyText ? I(p)("common.copied") || "Copied" : ""), 1)
		], 64));
	}
}), ve = { class: "code-header-main" }, ye = ["innerHTML"], be = { class: "code-header-copy" }, xe = { class: "code-header-title" }, Se = {
	key: 0,
	class: "code-header-caption"
}, Ce = /* @__PURE__ */ E(q(K({}, { inheritAttrs: !1 }), {
	__name: "PreCodeBlock",
	props: {
		codeBlockOptions: {},
		clipboardWriter: {},
		darkTheme: {},
		isDark: {
			type: Boolean,
			default: !1
		},
		lightTheme: {},
		resolvedVisualOptions: {},
		showCopyButton: {
			type: Boolean,
			default: !0
		},
		showHeader: {
			type: Boolean,
			default: !0
		},
		showToolbar: {
			type: Boolean,
			default: !0
		},
		showTooltips: {
			type: Boolean,
			default: !0
		},
		theme: {},
		themes: {},
		node: {},
		loading: { type: Boolean },
		showLineNumbers: {
			type: Boolean,
			default: !0
		},
		diffInline: { type: Boolean },
		diffHideUnchangedRegions: { type: [Boolean, Object] },
		reservedHeightPx: {}
	},
	emits: ["copy"],
	setup(n, { emit: o }) {
		let d = n, f = o, m = ee(), h = v(() => {
			let e = m, { class: t, style: n } = e;
			return ((e, t) => {
				var n = {};
				for (var r in e) ne.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
				if (e != null && U) for (var r of U(e)) t.indexOf(r) < 0 && W.call(e, r) && (n[r] = e[r]);
				return n;
			})(e, ["class", "style"]);
		}), g = N(null), _ = N(!1), w, E = D(l, void 0), k = v(() => d.showLineNumbers ?? !0 !== d.codeBlockOptions?.disableLineNumbers), L = v(() => s(d.node)), z = v(() => !0 === d.diffInline || L.value && t(d.codeBlockOptions ?? {})), B = v(() => r(String(d.node?.language ?? ""))), te = v(() => {
			let e = B.value;
			return e ? c[e] || e.charAt(0).toUpperCase() + e.slice(1) : c[""] || "Plain Text";
		}), V = v(() => u(String(d.node?.raw ?? ""), te.value, s(d.node))), H = v(() => (a.value, Y(B.value, E))), G = v(() => d.resolvedVisualOptions ?? e(d.codeBlockOptions)), X = v(() => p({
			darkTheme: d.darkTheme,
			isDark: d.isDark,
			lightTheme: d.lightTheme,
			theme: d.theme,
			themes: d.themes
		})), Z = v(() => q(K({
			"--markstream-code-fallback-bg": X.value.background,
			"--markstream-code-fallback-fg": X.value.foreground
		}, X.value.builtin ? {
			"--markstream-code-theme-bg": X.value.background,
			"--markstream-code-theme-fg": X.value.foreground,
			"--markstream-code-theme-line-number": X.value.lineNumber
		} : {}), {
			"--markstream-diff-added-line-fill": X.value.diffAddedLine,
			"--markstream-diff-added-number-fill": X.value.diffAddedNumber,
			"--markstream-diff-editor-bg": X.value.background,
			"--markstream-diff-removed-line-fill": X.value.diffRemovedLine,
			"--markstream-diff-removed-number-fill": X.value.diffRemovedNumber,
			"--markstream-diff-shell-bg": X.value.background,
			"--markstream-pre-resolved-theme-bg": X.value.background,
			"--markstream-pre-resolved-theme-fg": X.value.foreground,
			"--markstream-pre-resolved-theme-line-number": X.value.lineNumber,
			backgroundColor: X.value.background,
			color: X.value.foreground
		})), Q = v(() => [
			"code-pre-fallback",
			m.class,
			{ "is-wrap": G.value.overflow === "wrap" }
		]), $ = v(() => {
			let e = G.value, t = d.codeBlockOptions?.padding == null ? "1ch" : `${e.padding}px`, n = L.value && typeof d.reservedHeightPx == "number" && Number.isFinite(d.reservedHeightPx) && d.reservedHeightPx > 0 ? `${Math.ceil(d.reservedHeightPx)}px` : void 0;
			return K(q(K(q(K({
				"--markstream-code-font-family": e.fontFamily,
				"--markstream-code-padding-x": t,
				"--markstream-code-padding-y": `${e.padding}px`,
				"--markstream-code-padding-bottom": `${e.paddingBottom}px`,
				"--markstream-code-scrollbar-gutter": `${e.scrollbarGutter}px`,
				"--markstream-code-tab-size": String(e.tabSize)
			}, L.value ? { "--markstream-pre-diff-line-height": `${e.lineHeight}px` } : {}), {
				"--markstream-pre-line-number-top": `${e.padding}px`,
				"--markstream-pre-line-number-left": "0px",
				"--markstream-pre-line-number-padding-left": "2ch",
				"--markstream-pre-line-number-padding-right": "1ch",
				"--markstream-pre-line-number-separator-width": "2px"
			}), X.value.builtin ? {
				"--markstream-code-theme-bg": X.value.background,
				"--markstream-code-theme-fg": X.value.foreground,
				"--markstream-code-theme-line-number": X.value.lineNumber
			} : {}), {
				"--markstream-diff-added-line-fill": X.value.diffAddedLine,
				"--markstream-diff-added-number-fill": X.value.diffAddedNumber,
				"--markstream-diff-metadata-bg": X.value.background,
				"--markstream-diff-metadata-fg": X.value.lineNumber,
				"--markstream-diff-removed-line-fill": X.value.diffRemovedLine,
				"--markstream-diff-removed-number-fill": X.value.diffRemovedNumber,
				"--markstream-pre-resolved-theme-bg": X.value.background,
				"--markstream-pre-resolved-theme-fg": X.value.foreground,
				"--markstream-pre-resolved-theme-line-number": X.value.lineNumber,
				"--markstream-pre-line-number-gap-to-code": t,
				"--markstream-diff-fallback-handoff-height": n ?? "auto",
				backgroundColor: "var(--markstream-code-fallback-bg, var(--markstream-code-theme-bg, var(--markstream-pre-resolved-theme-bg)))",
				boxSizing: "border-box",
				color: "var(--markstream-code-fallback-fg, var(--markstream-code-theme-fg, var(--markstream-pre-resolved-theme-fg)))",
				fontFamily: e.fontFamily,
				fontSize: `${e.fontSize}px`,
				lineHeight: `${e.lineHeight}px`,
				margin: "0",
				maxHeight: `${e.maxHeight}px`,
				overflow: "auto",
				overflowX: e.overflow === "wrap" ? "hidden" : "auto",
				overflowY: "auto",
				paddingBottom: `${e.paddingBottom}px`,
				paddingLeft: k.value ? "var(--markstream-code-padding-left)" : t,
				paddingRight: t,
				paddingTop: `${e.padding}px`,
				scrollbarGutter: L.value ? "auto" : "stable",
				tabSize: e.tabSize,
				whiteSpace: e.overflow === "scroll" ? "pre" : "pre-wrap",
				overflowWrap: e.overflow === "wrap" ? "anywhere" : "normal",
				wordBreak: "normal",
				width: "100%"
			}), n ? {
				height: n,
				minHeight: n,
				maxHeight: n
			} : {});
		});
		function re() {
			return J(this, null, function* () {
				let e = String((n = (t = d.node)?.code) ?? "");
				var t, n;
				try {
					yield function(e) {
						return J(this, null, function* () {
							if (d.clipboardWriter) return void (yield d.clipboardWriter(e));
							if (typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function") return void (yield navigator.clipboard.writeText(e));
							if (typeof document > "u" || !document.body) throw Error("Clipboard API is unavailable");
							let t = document.createElement("textarea");
							t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.appendChild(t), t.select();
							try {
								if (!document.execCommand("copy")) throw Error("Clipboard copy command failed");
							} finally {
								t.remove();
							}
						});
					}(e), _.value = !0, f("copy", e), w && clearTimeout(w), w = setTimeout(() => {
						_.value = !1, w = void 0;
					}, 1e3);
				} catch (e) {
					_.value = !1, console.error("[markstream-vue] Failed to copy preformatted code.", e);
				}
			});
		}
		return j(() => {
			w && clearTimeout(w);
		}), (e, t) => d.showToolbar ? (M(), x("div", {
			key: 0,
			style: A(Z.value),
			class: "code-block-container rounded-lg border"
		}, [T(_e, {
			"show-header": d.showHeader,
			"show-copy-button": d.showCopyButton,
			"show-collapse-button": !1,
			"show-font-size-buttons": !1,
			"show-expand-button": !1,
			"show-preview-button": !1,
			"show-tooltips": d.showTooltips,
			"copy-text": _.value,
			stream: "",
			onCopy: re
		}, C({
			"header-left": R(() => [P(e.$slots, "header-left", {}, () => [S("div", ve, [S("span", {
				class: "icon-slot h-4 w-4 flex-shrink-0",
				innerHTML: H.value
			}, null, 8, ye), S("div", be, [S("div", xe, F(V.value.title), 1), V.value.caption ? (M(), x("div", Se, F(V.value.caption), 1)) : b("", !0)])])])]),
			default: R(() => [T(i, O({
				ref_key: "preNodeRef",
				ref: g
			}, h.value, {
				class: Q.value,
				style: [I(m).style, $.value],
				node: d.node,
				loading: d.loading,
				"show-line-numbers": k.value,
				"diff-inline": z.value,
				"diff-hide-unchanged-regions": d.diffHideUnchangedRegions,
				"reserved-height-px": d.reservedHeightPx,
				"data-markstream-code-theme": X.value.name
			}), null, 16, [
				"class",
				"style",
				"node",
				"loading",
				"show-line-numbers",
				"diff-inline",
				"diff-hide-unchanged-regions",
				"reserved-height-px",
				"data-markstream-code-theme"
			])]),
			_: 2
		}, [e.$slots["header-right"] ? {
			name: "header-right",
			fn: R(() => [P(e.$slots, "header-right")]),
			key: "0"
		} : void 0]), 1032, [
			"show-header",
			"show-copy-button",
			"show-tooltips",
			"copy-text"
		])], 4)) : (M(), y(i, O({
			key: 1,
			ref_key: "preNodeRef",
			ref: g
		}, h.value, {
			class: Q.value,
			style: [I(m).style, $.value],
			node: d.node,
			loading: d.loading,
			"show-line-numbers": k.value,
			"diff-inline": z.value,
			"diff-hide-unchanged-regions": d.diffHideUnchangedRegions,
			"reserved-height-px": d.reservedHeightPx,
			"data-markstream-code-theme": X.value.name
		}), null, 16, [
			"class",
			"style",
			"node",
			"loading",
			"show-line-numbers",
			"diff-inline",
			"diff-hide-unchanged-regions",
			"reserved-height-px",
			"data-markstream-code-theme"
		]));
	}
}));
export { Y as n, _e as r, Ce as t };
