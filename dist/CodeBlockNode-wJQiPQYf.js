import { $ as e, C as t, D as n, F as r, N as i, P as a, Q as o, S as s, _ as c, at as l, b as ee, et as u, h as d, i as f, it as te, j as p, k as ne, n as re, ot as ie, s as ae, u as oe, w as se, x as ce, y as le } from "./exports-6b6bM4Be.js";
import { n as ue, t as m } from "./safeRaf-D_Code67.js";
import { n as de, r as fe, t as pe } from "./PreCodeBlock.vue_vue_type_style_index_0_lang-DijLaMN2.js";
import { Teleport as h, computed as g, createBlock as me, createCommentVNode as he, createElementBlock as ge, createElementVNode as _, createSlots as _e, createVNode as ve, defineComponent as ye, getCurrentInstance as be, inject as xe, nextTick as v, normalizeClass as Se, normalizeStyle as Ce, onBeforeUnmount as we, onMounted as Te, onUnmounted as Ee, openBlock as De, ref as y, renderSlot as Oe, shallowRef as ke, toDisplayString as Ae, unref as je, useAttrs as Me, vShow as Ne, watch as b, withCtx as Pe, withDirectives as Fe, withModifiers as Ie } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/streamDiffs.js
var Le = (e, t, n) => new Promise((r, i) => {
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
}), x = !1, Re = null, ze = null, Be = null;
function Ve() {
	return Le(this, null, function* () {
		if (Be) return Be;
		Be = Le(null, null, function* () {
			if (!ze) try {
				if (ze = function(e) {
					let t = e, n = typeof t?.createCodeBlockRuntime == "function" || typeof t?.useMonaco == "function" ? t : e?.default, r = n?.createCodeBlockRuntime ?? n?.useMonaco;
					return typeof r == "function" ? {
						createCodeBlockRuntime: (e) => r.call(n, e),
						detectLanguage: (n?.detectLanguage)?.bind(n),
						preloadStreamDiffs: (n?.preloadStreamDiffs)?.bind(n)
					} : null;
				}(yield import("./markstream_markstream-vue-DvWXluMu.js")), !ze) return null;
			} catch {
				return null;
			}
			try {
				return yield function(e) {
					return Le(this, null, function* () {
						if (!x) return Re || (Re = Le(null, null, function* () {
							let t = e?.preloadStreamDiffs;
							typeof t == "function" && (yield t()), x = !0;
						}).finally(() => {
							Re = null;
						}), Re);
					});
				}(ze), e(), ze;
			} catch {
				return null;
			}
		});
		try {
			return yield Be;
		} finally {
			Be = null;
		}
	});
}
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/CodeBlockNode.js
var He = Object.defineProperty, Ue = Object.defineProperties, We = Object.getOwnPropertyDescriptors, S = Object.getOwnPropertySymbols, C = Object.prototype.hasOwnProperty, Ge = Object.prototype.propertyIsEnumerable, w = (e, t, n) => t in e ? He(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, T = (e, t) => {
	for (var n in t ||= {}) C.call(t, n) && w(e, n, t[n]);
	if (S) for (var n of S(t)) Ge.call(t, n) && w(e, n, t[n]);
	return e;
}, Ke = (e, t) => Ue(e, We(t)), E = (e, t, n) => new Promise((r, i) => {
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
}), qe = { class: "html-preview-frame__header" }, D = { class: "html-preview-frame__title" }, Je = { class: "html-preview-frame__label" }, Ye = ["sandbox", "srcdoc"], Xe = /* @__PURE__ */ s(/* @__PURE__ */ ye({
	__name: "HtmlPreviewFrame",
	props: {
		code: {},
		isDark: { type: Boolean },
		htmlPreviewAllowScripts: { type: Boolean },
		htmlPreviewSandbox: {},
		onClose: { type: Function },
		title: {}
	},
	setup(e) {
		let t = e, { t: n } = a(), r = g(() => {
			let e = t.code || "", n = e.trim().toLowerCase();
			return n.startsWith("<!doctype") || n.startsWith("<html") || n.startsWith("<body") ? e : `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1" />\n    <style>\n      html, body {\n        margin: 0;\n        padding: 0;\n        height: 100%;\n        background-color: ${t.isDark ? "#020617" : "#ffffff"};\n        color: ${t.isDark ? "#e5e7eb" : "#020617"};\n      }\n      body {\n        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', ui-sans-serif, sans-serif;\n      }\n    </style>\n  </head>\n  <body>\n    ${e}\n  </body>\n</html>`;
		}), i = g(() => {
			return e = t.htmlPreviewSandbox, n = t.htmlPreviewAllowScripts, typeof e == "string" ? e : e === void 0 && !0 === n ? "allow-scripts" : "";
			var e, n;
		});
		function o(e) {
			var n;
			e.key !== "Escape" && e.key !== "Esc" || (n = t.onClose) == null || n.call(t);
		}
		return Te(() => {
			typeof window < "u" && window.addEventListener("keydown", o);
		}), Ee(() => {
			typeof window < "u" && window.removeEventListener("keydown", o);
		}), (e, a) => (De(), me(h, { to: "body" }, [_("div", { class: Se(["markstream-vue", { dark: t.isDark }]) }, [_("div", {
			class: "html-preview-frame__backdrop",
			onClick: a[2] ||= (e) => t.onClose?.call(t)
		}, [_("div", {
			class: "html-preview-frame",
			onClick: a[1] ||= Ie(() => {}, ["stop"])
		}, [_("div", qe, [_("div", D, [a[3] ||= _("span", { class: "html-preview-frame__dot" }, null, -1), _("span", Je, Ae(t.title || je(n)("common.preview") || "Preview"), 1)]), _("button", {
			type: "button",
			class: "html-preview-frame__close",
			onClick: a[0] ||= (e) => t.onClose?.call(t)
		}, " × ")]), _("iframe", {
			class: "html-preview-frame__iframe",
			sandbox: i.value,
			referrerpolicy: "no-referrer",
			srcdoc: r.value
		}, null, 8, Ye)])])], 2)]));
	}
}), [["__scopeId", "data-v-24e66176"]]), Ze = [
	"data-markstream-enhanced",
	"data-markstream-enhancement-state",
	"data-markstream-code-block-state",
	"data-markstream-pending",
	"data-markstream-viewport-pending"
], Qe = { class: "code-header-main" }, $e = ["innerHTML"], et = { class: "code-header-copy" }, tt = { class: "code-header-title" }, nt = {
	key: 0,
	class: "code-header-caption"
}, rt = ["data-markstream-host-hidden"], O = /* @__PURE__ */ s(/* @__PURE__ */ ye({
	__name: "CodeBlockNode",
	props: {
		node: {},
		codeBlockOptions: {},
		clipboardWriter: {},
		showLineNumbers: {
			type: Boolean,
			default: void 0
		},
		isDark: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !0
		},
		stream: {
			type: Boolean,
			default: !0
		},
		theme: {},
		darkTheme: { default: void 0 },
		lightTheme: { default: void 0 },
		isShowPreview: {
			type: Boolean,
			default: !0
		},
		enableFontSizeControl: {
			type: Boolean,
			default: !0
		},
		minWidth: { default: void 0 },
		maxWidth: { default: void 0 },
		themes: {},
		showPreviewButton: {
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
		showTooltips: { type: Boolean },
		htmlPreviewAllowScripts: { type: Boolean },
		htmlPreviewSandbox: {},
		customId: {},
		showHeader: {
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
		estimatedHeightPx: {},
		estimatedContentHeightPx: {},
		estimatedDiffInline: { type: Boolean }
	},
	emits: ["previewCode", "copy"],
	setup(e, { emit: s }) {
		let h = e, ye = s, Ie = g(() => h.showLineNumbers ?? !0 !== h.codeBlockOptions?.disableLineNumbers), Le = Me(), x = xe(l, null), Re = xe("markstreamHostScrollManaged", null), ze = xe(ne, void 0), Be = g(() => p(h, Le)), He = be(), Ue = g(() => {
			let e = He?.vnode.props;
			return !(!e || !e.onPreviewCode && !e["onPreview-code"]);
		}), { t: We } = a(), S = y(null), C = y(null), Ge = y(!1), w = y(Vr(h.node.language, h.node.code, Br())), qe = g(() => ie(w.value)), D = g(() => qe.value === "plaintext" ? "text" : qe.value), Je = g(() => qe.value === "plaintext"), Ye = y(!1), O = y(!1), k = y(!1), A = y(!1), j = y(!1), it = y(!1), M = !1, at = !1, ot = null, st = null, ct = null, lt = 0, ut = !1, dt = "", ft = y(null), pt = 0, mt = !1, ht = n(), gt = r(), _t = se(), vt = ke(null), N = y(typeof window > "u" || !_t.value), yt = be()?.vnode.el?.textContent ?? "", bt = typeof window < "u" && String(h.node.code ?? "").length > 0 && yt.includes(String(h.node.code)), xt = y(!bt);
		Te(() => {
			xt.value = !0;
		}), typeof window < "u" && b([() => C.value, _t], ([e, t], n, r) => {
			var i;
			if ((i = vt.value) == null || i.destroy(), vt.value = null, !t || N.value) return void (N.value = !0);
			if (!e) return void (N.value = !1);
			let a = !0, o = gt?.value.heavyBlockMargin ?? gt?.value.rootMargin ?? "0px", s = ht(e, {
				rootMargin: o,
				allowIdle: !1
			});
			vt.value = s, N.value = N.value || s.isVisible.value, s.whenVisible.then(() => {
				a && vt.value === s && (N.value = !0);
			}).catch(() => {}), r(() => {
				a = !1, s.destroy(), vt.value === s && (vt.value = null);
			});
		}, { immediate: !0 }), we(() => {
			var e;
			M = !0, function() {
				let e = dt;
				x && e && (dt = "", x.markSettled(e));
			}(), (e = vt.value) == null || e.destroy(), vt.value = null;
		});
		let P = null, St = null, Ct = () => {}, wt = () => {}, Tt = () => {}, Et = () => {}, Dt = () => null, F = () => ({
			getModel: () => ({ getLineCount: () => 1 }),
			getOption: () => 14,
			updateOptions: () => {}
		}), I = () => ({
			getModel: () => ({ getLineCount: () => 1 }),
			getOption: () => 14,
			updateOptions: () => {}
		}), Ot = () => {}, kt = () => {}, At = () => {}, jt = null, L = null, Mt = null, Nt = null, Pt = () => String(h.node.language ?? "plaintext"), Ft = () => E(null, null, function* () {}), It = !1, Lt = null, Rt = [], zt = [], R = null, Bt = null, z = g(() => f(h.node)), Vt = y({
			removed: 0,
			added: 0
		}), Ht = g(() => `-${Vt.value.removed} +${Vt.value.added}`);
		function Ut(e, t) {
			return {
				original: e,
				updated: t
			};
		}
		function Wt(e) {
			return String(e ?? "").replace(/\r\n$|\n$|\r$/, "");
		}
		function Gt(e) {
			return String(e?.message ?? e).includes("no diff result available");
		}
		function Kt() {
			if (!$()) try {
				let e = At();
				e && typeof e.catch == "function" && e.catch((e) => {
					Gt(e);
				});
			} catch (e) {
				Gt(e);
			}
		}
		let qt = g(() => {
			let e = T({}, h.codeBlockOptions || {});
			for (let t of [
				"theme",
				"themes",
				"themeType",
				"language",
				"languages",
				"stream",
				"disableFileHeader",
				"onThemeChange",
				"renderCustomHeader",
				"renderHeaderMetadata",
				"renderHeaderPrefix",
				"maxHeight",
				"padding",
				"tabSize"
			]) delete e[t];
			if (!z.value) return e;
			let t = e.parseDiffOptions && typeof e.parseDiffOptions == "object" ? e.parseDiffOptions : {}, n = {
				diffStyle: "split",
				expandUnchanged: !1,
				collapsedContextThreshold: 5,
				hunkSeparators: "line-info",
				parseDiffOptions: { context: 2 }
			};
			return Ke(T(T({}, n), e), { parseDiffOptions: T(T({}, n.parseDiffOptions), t) });
		}), Jt = g(() => {
			return (h.theme === void 0 ? !di(h.darkTheme, h.lightTheme) : (e = h.theme) && typeof e == "object" && "light" in e && "dark" in e) ? !!h.isDark : function(e) {
				let t = ui(e) ?? "";
				return ee(t, !0 === h.isDark);
			}(fi());
			var e;
		}), Yt = g(() => (z.value, Jt.value ? "dark" : "light")), Xt = g(() => z.value ? Yt.value === "dark" : Jt.value), B = g(() => ae({
			darkTheme: h.darkTheme,
			isDark: h.isDark,
			lightTheme: h.lightTheme,
			theme: h.theme,
			themes: h.themes
		})), Zt = g(() => z.value ? "diff" : "single"), Qt = y(Zt.value), V = y(!1), H = y(!1), $t = y(!1), U = y(!1), en = y(null), tn = y(0), nn = y(0), rn = y(!1), an = null, on = !1, sn = null, cn = !1, ln = g(() => !!z.value && qt.value?.diffStyle === "unified"), un = g(() => oe(qt.value));
		function dn(e) {
			return !0 === Re?.value || !!e && (!!e.closest("[data-markstream-virtual-timeline=\"1\"], .markstream-virtual-timeline") || !!e.closest(".vue-recycle-scroller, [data-virtualizer], [data-virtual-scroll-root]"));
		}
		let fn = g(() => dn(C.value)), pn = g(() => !(V.value || !U.value && H.value)), mn = g(() => pn.value), hn = g(() => pn.value && !$t.value), gn = g(() => !V.value && !U.value && pn.value), _n = g(() => H.value && !V.value ? "ready" : U.value ? "fallback" : "pending"), vn = y(!1), W = g(() => Wt(h.node.code)), yn = g(() => z.value ? !0 === h.node.diff ? h.node : Ke(T({}, h.node), { diff: !0 }) : W.value === h.node.code ? h.node : Ke(T({}, h.node), { code: W.value }));
		function bn(e) {
			let t = e.detectLanguage;
			typeof t == "function" && (Pt = t), Bt = e, R = hi();
			let n = e.createCodeBlockRuntime(R);
			return !!n && (P = n.createEditor || P, St = n.createDiffEditor || St, Ct = n.updateCode || Ct, wt = n.updateDiff || wt, Tt = n.finalizeCode || Tt, Et = n.finalizeDiff || Et, Dt = n.getEditor || Dt, F = n.getEditorView || F, I = n.getDiffEditorView || I, Ot = n.cleanupEditor || Ot, kt = n.safeClean || n.cleanupEditor || kt, At = n.refreshDiffPresentation || At, Ft = n.setTheme || Ft, jt = n.whenVisualReady || null, it.value = !0, !0);
		}
		let G = y(typeof h.codeBlockOptions?.fontSize == "number" ? h.codeBlockOptions.fontSize : NaN), K = y(G.value), xn = y(null), Sn = y(null), Cn = y(null), wn = y(null), Tn = g(() => {
			let e = G.value, t = K.value;
			return typeof e == "number" && Number.isFinite(e) && e > 0 && typeof t == "number" && Number.isFinite(t) && t > 0;
		}), En = g(() => {
			let e = h.codeBlockOptions?.fontSize;
			if (typeof e == "number" && Number.isFinite(e) && e > 0) return e;
			let t = K.value;
			return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : 12;
		}), Dn = g(() => {
			let e = h.codeBlockOptions?.lineHeight;
			return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : En.value === 12 ? 18 : Math.max(12, Math.round(1.5 * En.value));
		}), On = g(() => Dn.value), kn = g(() => {
			let e = h.codeBlockOptions?.tabSize;
			return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : 4;
		}), An = g(() => {
			let e = h.codeBlockOptions?.padding, t = typeof e == "number" && Number.isFinite(e) && e >= 0 ? e : 8;
			return {
				top: t,
				bottom: t
			};
		}), jn = g(() => Ke(T({}, i(h.codeBlockOptions)), {
			fontSize: En.value,
			lineHeight: On.value,
			maxHeight: Rr(),
			padding: An.value.top,
			paddingBottom: An.value.bottom,
			tabSize: kn.value
		})), Mn = g(() => {
			let e = h.estimatedContentHeightPx;
			return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : null;
		});
		function Nn(e) {
			if (e == null) return null;
			let t = Math.ceil(e);
			return !Number.isFinite(t) || t <= 0 ? null : Math.min(t, Math.ceil(Rr()));
		}
		function Pn() {
			return !z.value && !1 !== h.stream && !1 !== h.loading;
		}
		let Fn = y(Pn());
		function In() {
			return Pn() || Fn.value;
		}
		let Ln = g(() => z.value ? null : Mn.value == null || In() ? Math.ceil(((e) => {
			let t = String(e ?? "");
			if (!t) return 1;
			let n = 1;
			for (let e = 0; e < t.length; e++) t[e] === "\n" ? n++ : t[e] === "\r" && (n++, t[e + 1] === "\n" && e++);
			return n;
		})(W.value) * On.value + 1) : null), Rn = g(() => {
			if (z.value) return null;
			let e = Mn.value;
			return e == null || In() ? Nn(Ln.value) : Nn(e);
		}), zn = g(() => {
			let e = h.estimatedHeightPx;
			return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : null;
		}), Bn = y(null);
		function Vn() {
			let e = Bn.value;
			return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.round(e) : null;
		}
		let Hn = g(() => Vn() ?? (!z.value && rn.value ? null : pn.value || !H.value ? Rn.value : null));
		function Un(e) {
			let t = e ? "hsl(152 42% 60%)" : "var(--diff-added-fg)", n = e ? "hsl(0 58% 58%)" : "var(--diff-removed-fg)", r = e ? "color-mix(in lab, #121212 80%, #4d9375)" : "color-mix(in lab, #ffffff 88%, #1e754f)", i = e ? "color-mix(in lab, #121212 80%, #cb7676)" : "color-mix(in lab, #ffffff 88%, #ab5959)";
			return {
				"--markstream-diff-line-number-bg": "var(--markstream-diff-editor-bg)",
				"--markstream-diff-added-fg": t,
				"--markstream-diff-removed-fg": n,
				"--markstream-diff-added-line": r,
				"--markstream-diff-removed-line": i,
				"--markstream-diff-added-line-fill": r,
				"--markstream-diff-added-number-fill": e ? "color-mix(in lab, #121212 85%, #4d9375)" : "color-mix(in lab, #ffffff 91%, #1e754f)",
				"--markstream-diff-removed-line-fill": i,
				"--markstream-diff-removed-number-fill": e ? "color-mix(in lab, #121212 85%, #cb7676)" : "color-mix(in lab, #ffffff 91%, #ab5959)",
				"--markstream-diff-added-gutter": `linear-gradient(90deg, ${t} 0 4px, transparent 4px 100%)`,
				"--markstream-diff-removed-gutter": `linear-gradient(90deg, ${n} 0 4px, transparent 4px 100%)`,
				"--markstream-diff-added-inline": e ? "hsl(152 42% 60% / 0.28)" : "var(--diff-added-inline-bg)",
				"--markstream-diff-removed-inline": e ? "hsl(0 58% 58% / 0.28)" : "var(--diff-removed-inline-bg)"
			};
		}
		let Wn = g(() => {
			let e = Nn(Mn.value), t = Nn(Ln.value), n = In(), r = T({}, z.value || e == null || n ? z.value || t == null ? {} : { minHeight: `${t}px` } : {
				height: `${e}px`,
				minHeight: `${e}px`
			});
			if (r["--markstream-code-fallback-bg"] = B.value.background, r["--markstream-code-fallback-fg"] = B.value.foreground, B.value.builtin && (r["--markstream-code-theme-bg"] = B.value.background, r["--markstream-code-theme-fg"] = B.value.foreground, r["--markstream-code-theme-line-number"] = B.value.lineNumber), r["--markstream-pre-line-number-top"] = `${An.value.top}px`, r["--markstream-pre-line-number-left"] = "0px", r["--markstream-pre-line-number-padding-left"] = "2ch", r["--markstream-pre-line-number-padding-right"] = "1ch", r["--markstream-pre-line-number-separator-width"] = "2px", z.value) {
				r["--markstream-pre-diff-line-height"] = `${On.value}px`, r["--markstream-pre-diff-pane-bottom-padding"] = (ln.value, "0px");
				let e = wn.value;
				e != null && e > 0 && (r.height = `${e}px`, r.minHeight = `${e}px`, r.maxHeight = `${e}px`), Object.assign(r, Un(Xt.value));
			}
			return r;
		}), Gn = g(() => Hn.value != null && (!H.value || Vn() != null)), Kn = g(() => {
			let e = Hn.value;
			if (e == null) return null;
			if (z.value) return Math.ceil(e);
			let t = zn.value, n = Mn.value;
			if (t == null || n == null) return Math.ceil(e);
			let r = Math.max(0, Math.ceil(t) - Math.ceil(n));
			return Math.ceil(e + r);
		}), qn = g(() => {
			if (z.value && pn.value) return {};
			let e = Hn.value;
			return Gn.value && e != null ? { minHeight: `${e}px` } : {};
		});
		function Jn() {
			Bn.value = null;
		}
		function Yn() {
			var e, t, n, r;
			let i = C.value?.querySelector("pre.code-pre-fallback"), a = I(), o = i?.scrollTop ?? 0;
			(t = (e = (a?.getOriginalEditor)?.call(a))?.setScrollTop) == null || t.call(e, o), (r = (n = (a?.getModifiedEditor)?.call(a))?.setScrollTop) == null || r.call(n, o);
		}
		function Xn() {
			return E(this, null, function* () {
				return z.value ? (_r(), $n(), X(!0), Yn(), Z(), $t.value = !0, yield v(), X(!0), yield q(), X(!0), hr(), $n(), !!(yield function() {
					return E(this, null, function* () {
						if (!z.value) return !0;
						for (let e = 0; e < 4; e++) {
							let e = $n();
							X(!0), Zn(e), Qn(e), yield v(), yield q();
							let t = C.value?.querySelector("pre.code-pre-fallback");
							if (!t) return !1;
							if (e == null) return Ar();
							let n = t.getBoundingClientRect().height;
							if (n > 0 && Math.abs(n - e) <= 2) return !0;
						}
						return !1;
					});
				}()) && (H.value = !0, yield v(), $n(), X(!0), hr(), Z(), m(() => {
					M || m(() => {
						M || (function() {
							let e = C.value?.querySelector(".code-block-shell-content"), t = C.value?.querySelector(".code-editor-layer");
							e && t && (t.style.removeProperty("height"), t.style.removeProperty("min-height"), e.style.removeProperty("height"), e.style.removeProperty("min-height"));
						}(), Q(!0));
					});
				}), Q(), !0)) : !(jt && !(yield jt()) || ($t.value = !0, yield v(), X(!0), H.value = !0, yield v(), Q(), 0));
			});
		}
		function Zn(e) {
			if (!z.value) return;
			let t = S.value, n = C.value?.querySelector("pre.code-pre-fallback");
			if (!t || !n) return;
			let r = e ?? Number.parseFloat(t.style.height || "");
			if (!Number.isFinite(r) || r <= 0) return;
			let i = Math.ceil(r), a = `${i}px`;
			wn.value = i;
			let o = C.value;
			o && (o.dataset.markstreamDiffHandoffHeight = a), n.dataset.markstreamDiffHandoffHeight = a, n.style.setProperty("height", a), n.style.setProperty("min-height", a);
		}
		function Qn(e) {
			if (!z.value) return;
			let t = C.value?.querySelector(".code-block-shell-content"), n = C.value?.querySelector(".code-editor-layer");
			if (!t || !n) return;
			let r = typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.ceil(e) : Number.parseFloat(S.value?.style.height || "");
			if (!Number.isFinite(r) || r <= 0) return;
			let i = `${r}px`;
			n.style.height = i, n.style.minHeight = i, t.style.height = i, t.style.minHeight = i;
		}
		function $n() {
			let e = S.value;
			if (e && Ar(e)) {
				Z();
				let t = pr(e);
				if (t != null && t > 0) {
					let n = Math.ceil(t), r = Math.ceil(Rr()), i = Math.min(n, r), a = `${i}px`;
					return e.style.height = a, e.style.minHeight = "0px", e.style.maxHeight = `${r}px`, e.style.overflow = n > r + 1 ? "auto" : "hidden", pn.value && (wn.value = i, Zn(i)), Er(), i;
				}
				return Y({ preferModelDiffHeight: !0 }), Zn(), Er(), Number.parseFloat(e.style.height || "") || null;
			}
			return _r();
		}
		function er(e, t = !1, n = {}) {
			let r = Math.ceil(e), i = Vn();
			if (i == null) return r;
			let a = !0 === n.allowBelowEstimatedFloor;
			return r >= i || a ? ((t || a) && j.value && Jn(), r) : i;
		}
		function q() {
			return new Promise((e) => {
				let t = !1, n = null, r = null, i = () => {
					t || (t = !0, r != null && globalThis.clearTimeout(r), n != null && ue(n), e());
				};
				r = globalThis.setTimeout(i, 50), n = m(i);
			});
		}
		function tr() {
			try {
				let e = S.value;
				if (!e) return null;
				let t = e.querySelector(".stream-diffs-shell .stream-diffs-surface") ?? e.querySelector(".stream-diffs-shell");
				if (t) {
					let e = Math.ceil(t.getBoundingClientRect().height);
					if (e > 0) return e;
				}
			} catch {}
			return null;
		}
		function nr() {
			var e;
			try {
				let t = z.value ? ((e = I())?.getModifiedEditor)?.call(e) ?? I() : F(), n = Dt()?.EditorOption?.fontInfo;
				if (t && n != null) {
					let e = t.getOption?.call(t, n)?.fontSize;
					if (typeof e == "number" && Number.isFinite(e) && e > 0) return e;
				}
			} catch {}
			try {
				let e = S.value;
				if (e) {
					let t = e.querySelector(".stream-diffs-shell .stream-diffs-surface") ?? e.querySelector(".stream-diffs-shell");
					if (t) try {
						if (typeof window < "u" && typeof window.getComputedStyle == "function") {
							let e = window.getComputedStyle(t).fontSize, n = e && e.match(/^(\d+(?:\.\d+)?)/);
							if (n) return Number.parseFloat(n[1]);
						}
					} catch {}
				}
			} catch {}
			return null;
		}
		function rr(e) {
			try {
				let t = Dt()?.EditorOption?.lineHeight;
				if (t != null) {
					let n = (e?.getOption)?.call(e, t);
					if (typeof n == "number" && n > 0) return n;
				}
			} catch {}
			let t = tr();
			if (t && t > 0) return t;
			let n = Number.isFinite(K.value) && K.value > 0 ? K.value : 14;
			return Math.max(12, Math.round(1.35 * n));
		}
		function ir() {
			let e = h.codeBlockOptions?.padding;
			return typeof e == "number" && Number.isFinite(e) ? 2 * Math.max(0, e) : z.value ? 24 : 0;
		}
		function ar(e) {
			return !!Je.value || !!e && ($(e) || jt != null);
		}
		function or() {
			z.value ? Vt.value = d(String(h.node.originalCode ?? ""), String(h.node.updatedCode ?? "")) : Vt.value = {
				removed: 0,
				added: 0
			};
		}
		function sr() {
			if (Number.isFinite(K.value) && K.value > 0 && Number.isFinite(G.value)) return K.value;
			if (typeof h.codeBlockOptions?.fontSize == "number") return G.value = h.codeBlockOptions.fontSize, K.value = h.codeBlockOptions.fontSize, h.codeBlockOptions.fontSize;
			let e = nr();
			return e && e > 0 ? (G.value = e, K.value = e, e) : (G.value = 12, K.value = 12, 12);
		}
		function cr() {
			let e = sr(), t = Math.min(36, e + 1);
			K.value = t;
		}
		function lr() {
			let e = sr(), t = Math.max(10, e - 1);
			K.value = t;
		}
		function ur() {
			sr(), Number.isFinite(G.value) && (K.value = G.value);
		}
		function dr() {
			var e, t, n, r, i;
			try {
				let a = z.value ? I() : null, o = z.value ? a : F();
				if (!o) return null;
				if (a?.getOriginalEditor && a?.getModifiedEditor) {
					let i = a.getOriginalEditor?.call(a), o = a.getModifiedEditor?.call(a);
					(e = i?.layout) == null || e.call(i), (t = o?.layout) == null || t.call(o);
					let s = (i?.getContentHeight)?.call(i) || 0, c = (o?.getContentHeight)?.call(o) || 0, l = Math.max(s, c);
					if (l > 0) return Math.ceil(l);
					let ee = ((n = (i?.getModel)?.call(i))?.getLineCount)?.call(n) || 1, u = ((r = (o?.getModel)?.call(o))?.getLineCount)?.call(r) || 1, d = Math.max(ee, u), f = Math.max(rr(i), rr(o)), te = ir();
					return Math.ceil(d * f + te + 0);
				}
				if (o?.getContentHeight) {
					(i = o?.layout) == null || i.call(o);
					let e = o.getContentHeight();
					if (e > 0) return z.value || (rn.value = !0), Math.ceil(e);
				}
				let s = (o?.getModel)?.call(o), c = 1;
				s && typeof s.getLineCount == "function" && (c = s.getLineCount());
				let l = rr(o);
				return Math.ceil(c * (l + 1.5) + 0);
			} catch {
				return null;
			}
		}
		function fr() {
			var e;
			if (z.value) return !1;
			try {
				let t = ((e = F())?.getContentHeight)?.call(e), n = typeof t == "number" && Number.isFinite(t) && t > 0;
				return n && (rn.value = !0), n;
			} catch {
				return !1;
			}
		}
		function pr(e) {
			if (typeof window > "u") return null;
			try {
				if (window.getComputedStyle(e).display === "none") return null;
				let t = e.querySelector("diffs-container");
				if (t instanceof HTMLElement) {
					let e = t.getBoundingClientRect();
					if (e.height > 0) return Math.ceil(e.height);
				}
				let n = e.querySelector(".stream-diffs-shell");
				if (n) {
					let e = n.getBoundingClientRect();
					if (e.height > 0) return Math.ceil(e.height);
				}
				return null;
			} catch {
				return null;
			}
		}
		function mr(e) {
			let t = String(e ?? "").trim(), n = t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
			if (n) {
				let e = n.length === 3 ? n.split("").map((e) => `${e}${e}`).join("") : n;
				return .2126 * Number.parseInt(e.slice(0, 2), 16) + .7152 * Number.parseInt(e.slice(2, 4), 16) + .0722 * Number.parseInt(e.slice(4, 6), 16);
			}
			let r = t.match(/\d+(?:\.\d+)?/g);
			if (!r || r.length < 3) return null;
			let [i, a, o] = r.slice(0, 3).map(Number);
			return .2126 * i + .7152 * a + .0722 * o;
		}
		function hr() {
			var e;
			if (gr()) return;
			let t = nr();
			t && t > 0 && (xn.value = t, K.value = t, G.value = t);
			try {
				let t = rr(z.value ? ((e = I())?.getModifiedEditor)?.call(e) ?? I() : F());
				t && t > 0 && (Sn.value = t);
			} catch {}
			try {
				let e = tr();
				e && e > 0 && (Sn.value = e);
			} catch {}
		}
		function gr() {
			return z.value && mn.value;
		}
		function _r() {
			if (!pn.value) return null;
			let e = S.value, t = C.value?.querySelector("pre.code-pre-fallback");
			if (!e || !t) return null;
			let n = Math.ceil(t.getBoundingClientRect().height), r = z.value ? pr(e) : null, i = Math.max(n, r != null && r > 0 ? Math.ceil(r) : 0), a = Math.ceil(Rr()), o = Math.min(i, a);
			return !Number.isFinite(o) || o <= 0 ? null : (z.value && o > n && (wn.value = o), e.style.height = `${o}px`, e.style.minHeight = `${o}px`, e.style.maxHeight = `${a}px`, e.style.overflow = i > a + 1 ? "auto" : "hidden", o);
		}
		function vr() {
			let e = S.value, t = C.value;
			if (!e || !t) return;
			let n = e;
			n.style.setProperty("--markstream-diff-metadata-bg", B.value.background), n.style.setProperty("--markstream-diff-metadata-fg", B.value.lineNumber), n.style.setProperty("--diffs-tab-size", String(kn.value)), n.style.setProperty("--diffs-scrollbar-gutter-override", "0px"), typeof h.codeBlockOptions?.padding == "number" ? n.style.setProperty("--diffs-gap-block", `${An.value.top}px`) : n.style.removeProperty("--diffs-gap-block");
			let r = e.querySelector(".stream-diffs-shell") || e, i = r, a = r, o = null, s = null, c = null;
			try {
				typeof window < "u" && typeof window.getComputedStyle == "function" && (o = window.getComputedStyle(r), s = i === r ? o : window.getComputedStyle(i), c = a === r ? o : window.getComputedStyle(a));
			} catch {
				o = null, s = null, c = null;
			}
			let l = String(o?.getPropertyValue("--vscode-editor-foreground") ?? "").trim(), ee = String(o?.getPropertyValue("--vscode-editor-background") ?? "").trim(), u = String(o?.getPropertyValue("--vscode-editor-selectionBackground") ?? o?.getPropertyValue("--vscode-editor-hoverHighlightBackground") ?? "").trim(), d = l || String(c?.color ?? o?.color ?? "").trim(), f = ee || String(s?.backgroundColor ?? o?.backgroundColor ?? "").trim(), te = function() {
				var e;
				try {
					let t = z.value ? ((e = I())?.getModifiedEditor)?.call(e) ?? I() : F(), n = Dt()?.EditorOption?.fontInfo;
					if (t && n != null) {
						let e = t.getOption?.call(t, n)?.typicalHalfwidthCharacterWidth;
						if (typeof e == "number" && Number.isFinite(e) && e > 0) return e;
					}
				} catch {}
				return null;
			}();
			if (te != null && (Cn.value = te), z.value) {
				let e = (e, r) => {
					r ? (t.style.setProperty(e, r), n.style.setProperty(e, r)) : (t.style.removeProperty(e), n.style.removeProperty(e));
				};
				for (let [n, r] of Object.entries(Un(t.classList.contains("is-dark")))) e(n, r);
				d ? (t.style.setProperty("--markstream-diff-editor-fg", d), n.style.setProperty("--vscode-editor-foreground", d)) : (t.style.removeProperty("--markstream-diff-editor-fg"), n.style.removeProperty("--vscode-editor-foreground")), f ? (t.style.setProperty("--markstream-diff-editor-bg", f), t.style.setProperty("--markstream-diff-panel-bg", f), t.style.setProperty("--markstream-diff-panel-bg-soft", f), t.style.setProperty("--markstream-diff-panel-bg-strong", f), n.style.setProperty("--vscode-editor-background", f), n.style.backgroundColor = f) : (t.style.removeProperty("--markstream-diff-editor-bg"), t.style.removeProperty("--markstream-diff-panel-bg"), t.style.removeProperty("--markstream-diff-panel-bg-soft"), t.style.removeProperty("--markstream-diff-panel-bg-strong"), n.style.removeProperty("--vscode-editor-background"), n.style.backgroundColor = ""), u ? n.style.setProperty("--vscode-editor-selectionBackground", u) : n.style.removeProperty("--vscode-editor-selectionBackground");
			} else {
				if (function(e, t, n) {
					if (!Je.value) return !1;
					let r = mr(e), i = mr(t);
					return n ? r != null && r > 170 || i != null && i < 110 : r != null && r < 85 || i != null && i > 190;
				}(f, d, t.classList.contains("is-dark"))) return n.style.removeProperty("--vscode-editor-foreground"), n.style.removeProperty("--vscode-editor-background"), void n.style.removeProperty("--vscode-editor-selectionBackground");
				d && n.style.setProperty("--vscode-editor-foreground", d), f && n.style.setProperty("--vscode-editor-background", f), u && n.style.setProperty("--vscode-editor-selectionBackground", u);
			}
		}
		b(() => [
			h.stream,
			h.loading,
			h.node.loading,
			z.value
		], ([e, t, n, r]) => {
			r || !1 === e || !1 === t || Fn.value ? (r || !1 === e) && Fn.value && (Fn.value = !1) : (Fn.value = !0, Jn());
		}, { immediate: !0 });
		let yr = 0, br = 0, xr = /auto|scroll|overlay/i;
		function J(e, t, n) {
			if (typeof window > "u" || z.value || function(e) {
				return fn.value || dn(e);
			}(e)) return;
			let r = Math.ceil(n) - Math.ceil(t);
			if (Math.abs(r) <= 1) return;
			let i = function(e) {
				if (typeof window > "u") return null;
				let t = e?.ownerDocument ?? document, n = t.scrollingElement || t.documentElement || t.body, r = e?.parentElement ?? null;
				for (; r && r !== t.body && r !== n;) {
					let e = window.getComputedStyle(r), t = (e.overflowY || "").toLowerCase(), n = (e.overflow || "").toLowerCase();
					if (xr.test(t) || xr.test(n)) return r;
					r = r.parentElement;
				}
				return n;
			}(e);
			if (!i) return;
			let a = e.ownerDocument ?? document, o = i === a.body || i === a.documentElement || i === a.scrollingElement, s = o ? 0 : i.getBoundingClientRect().top;
			e.getBoundingClientRect().top - s >= 0 || (o && typeof window.scrollBy == "function" ? window.scrollBy(0, r) : i.scrollTop += r);
		}
		function Sr() {
			try {
				let e = S.value;
				if (!e) return;
				let t = e.getBoundingClientRect().height, n = dr();
				if (n != null && n > 0) {
					let r = er(n, !0, { allowBelowEstimatedFloor: !z.value && j.value && fr() }), i = Vn();
					e.style.minHeight = i == null ? "0px" : `${i}px`, e.style.height = `${r}px`, e.style.maxHeight = "none", e.style.overflow = "visible", J(e, t, r);
					return;
				}
				let r = Vn();
				r != null && (e.style.minHeight = `${r}px`, e.style.height = `${r}px`, e.style.maxHeight = "none", e.style.overflow = "visible", J(e, t, r));
			} catch {}
		}
		function Cr() {
			for (var e, t; Rt.length > 0;) try {
				(t = (e = Rt.pop())?.dispose) == null || t.call(e);
			} catch {}
			ot != null && (ue(ot), ot = null), st != null && (ue(st), st = null), ct != null && (ue(ct), ct = null), lt = 0, ut = !1;
		}
		function wr() {
			for (var e; zt.length > 0;) try {
				(e = zt.pop()) == null || e();
			} catch {}
		}
		function Y(e = !1) {
			O.value || (Ye.value ? Sr() : function(e = {}) {
				try {
					let t = S.value;
					if (!t) return;
					let n = t.getBoundingClientRect().height, r = Math.ceil(n || 0), i = Rr(), a = r, o = Number.parseFloat(t.style.height || ""), s = a > 0 ? a : Number.isFinite(o) && o > 0 ? Math.ceil(o) : 0, c = z.value ? function() {
						var e, t;
						if ($()) return null;
						try {
							let n = I(), r = (n?.getOriginalEditor)?.call(n), i = (n?.getModifiedEditor)?.call(n);
							if (!r || !i) return null;
							let a = ((e = r.getModel?.call(r))?.getLineCount)?.call(e) || 1, o = ((t = i.getModel?.call(i))?.getLineCount)?.call(t) || 1, s = Math.max(a, o), c = Math.max(rr(r), rr(i)), l = ir(), ee = Math.max(r.getContentHeight?.call(r) ?? 0, i.getContentHeight?.call(i) ?? 0);
							return Math.ceil(Math.max(ee, s * c + l + 0));
						} catch {
							return null;
						}
					}() : null, l = z.value && Ar(t);
					if (pt > 0 && (pt--, ft.value != null)) return void J(t, n, Dr(t, ft.value, i, { preserveScrollableOverflow: kr(t) }));
					if (z.value && !l && pn.value) {
						let e = _r();
						if (e != null) {
							let r = Dr(t, e, i, { allowBelowEstimatedFloor: !0 });
							X(!0), J(t, n, r);
							return;
						}
					}
					let ee = z.value && !0 === e.preferModelDiffHeight, u = z.value ? pr(t) : null, d = !z.value && j.value && fr(), f = z.value && !1 !== h.loading && (u != null || c != null && a > 0 && c < a - 1), te = c != null, p;
					if (z.value) {
						if (ee) {
							let e = c != null && !1 === h.loading && s > 0 && c < s - 1;
							p = !1 === h.loading && u != null ? c == null ? u : Math.max(u, c) : e ? c : u != null && c != null ? Math.max(u, c, !1 === h.loading ? 0 : s) : Math.max(u ?? 0, c ?? 0, !1 === h.loading ? 0 : s) || null;
						} else p = ln.value && u != null || u != null ? te ? Math.max(u, c) : u : z.value && !1 !== h.loading ? c != null && s > 0 && c < s - 1 ? c : s > 0 ? s : null : c;
					} else p = dr();
					if (z.value && p != null && s > 0 && (!1 !== h.loading || !0 === e.holdCurrentDiffHeight) && (p = Math.max(p, s)), p != null && p > 0) return void J(t, n, Dr(t, p, i, {
						clearEstimatedFloor: !0,
						allowBelowEstimatedFloor: d || f,
						preserveScrollableOverflow: kr(t),
						renderedStreamingDiffHeight: u
					}));
					if (ft.value != null) return void J(t, n, Dr(t, ft.value, i, { preserveScrollableOverflow: kr(t) }));
					let ne = z.value && !1 !== h.loading ? a : Math.max(a, c != null && c > 0 ? c : 0);
					if (ne > 0) return void J(t, n, Dr(t, ne, i));
					let re = Vn();
					if (!(re == null || z.value && !1 !== h.loading && l)) return void J(t, n, Dr(t, re, i));
					let ie = Number.parseFloat(t.style.height);
					!Number.isNaN(ie) && ie > 0 ? J(t, n, Dr(t, ie, i)) : z.value || J(t, n, Dr(t, i, i));
				} catch {}
			}(typeof e == "object" ? e : {}));
		}
		function Tr() {
			yr = 0, br = 0;
		}
		function X(e = !1) {
			if (O.value) return;
			let t = S.value;
			if (!t) return;
			let n = z.value ? I() : F();
			if (n && typeof n.layout == "function") try {
				let r = t.getBoundingClientRect?.call(t), i = Math.ceil((r?.width ?? 0) || t.clientWidth || 0), a = Math.ceil((r?.height ?? 0) || t.clientHeight || Number.parseFloat(t.style.height || "") || 0);
				if (i > 0 && a > 0) {
					if (!e && i === yr && a === br) return;
					yr = i, br = a, n.layout({
						width: i,
						height: a
					});
				} else Tr(), n.layout();
			} catch {}
		}
		function Z() {
			wr();
		}
		function Q(e = !1) {
			if (M || ot != null) return;
			let t = () => {
				M || (Z(), Y(e), X());
			};
			ot = m(() => {
				ot = null, t(), st = m(() => {
					st = null, t();
				});
			}), Er();
		}
		function Er(e = !1) {
			if (!z.value || M || !e && !1 === h.loading || (ut ||= e, lt = Math.max(lt, e ? 18 : 6), ct != null)) return;
			let t = () => {
				if (ct = null, !z.value || M || lt <= 0 || !ut && !1 === h.loading) return lt = 0, void (ut = !1);
				lt--, Z(), Y({
					preferModelDiffHeight: !0,
					holdCurrentDiffHeight: ut
				}), X(), lt > 0 ? ct = m(t) : ut = !1;
			};
			ct = m(t);
		}
		function Dr(e, t, n, r = {}) {
			var i;
			let a = z.value && !1 !== h.loading, o = "renderedStreamingDiffHeight" in r ? a && (i = r.renderedStreamingDiffHeight) != null ? i : null : a ? pr(e) : null, s = o != null && o > t + 1 ? o : t, c = Math.min(s, n), l = !0 === r.allowBelowEstimatedFloor, ee = er(c, !0 === r.clearEstimatedFloor, { allowBelowEstimatedFloor: l }), u = Vn();
			e.style.minHeight = u == null || l ? "0px" : `${Math.min(u, Math.ceil(n))}px`, e.style.height = `${ee}px`, e.style.maxHeight = `${Math.ceil(n)}px`;
			let d = !0 === r.preserveScrollableOverflow || s > n + 1 || Or(e, ee);
			return e.style.overflow = d ? "auto" : "hidden", ee;
		}
		function Or(e, t = 0) {
			let n = Math.ceil(e.getBoundingClientRect?.call(e).height || 0), r = Math.max(t, e.clientHeight || 0, n);
			return r > 0 && e.scrollHeight > r + 1;
		}
		function kr(e) {
			return mt || Or(e, ft.value ?? 0);
		}
		function Ar(e = S.value) {
			return $(e);
		}
		function jr(e = S.value) {
			return $(e);
		}
		function Mr() {
			var e;
			if ($()) return !0;
			let t = ((e = F())?.getModel)?.call(e);
			return typeof t?.getValue == "function" && t.getValue() === W.value;
		}
		function $(e = S.value) {
			return !!e?.querySelector("diffs-container");
		}
		function Nr() {
			return !1 !== h.loading || H.value;
		}
		function Pr() {
			let e = I();
			return typeof e?.getOriginalEditor == "function" || typeof e?.getModifiedEditor == "function" || typeof e?.getLineChanges == "function";
		}
		function Fr() {
			return E(this, null, function* () {
				if (!z.value) return !0;
				for (let e = 0; e < 30; e++) {
					if (M) return !1;
					if ($()) return yield v(), yield q(), !M && $();
					yield v(), yield q();
				}
				return !1;
			});
		}
		let Ir = "";
		function Lr(e, t, n) {
			return E(this, null, function* () {
				let r = `${e}\0${t}\0${n}`;
				if (Ir !== r) {
					try {
						yield wt(e, t, n), Ir = r;
						return;
					} catch (e) {
						if (!Gt(e)) throw e;
					}
					if (yield v(), yield q(), !M && z.value) try {
						yield wt(e, t, n), Ir = r;
					} catch (e) {
						if (!Gt(e)) throw e;
					}
				}
			});
		}
		function Rr() {
			return h.codeBlockOptions?.maxHeight ?? 500;
		}
		let zr = g(() => h.isShowPreview && (w.value === "html" || w.value === "svg"));
		function Br() {
			return typeof h.node.loading == "boolean" ? h.node.loading : !0 === h.loading;
		}
		function Vr(e, t, n) {
			return !n || function() {
				if (!Br()) return !0;
				let e = String(h.node.raw ?? ""), t = e.split(/\r\n|\n|\r/, 1)[0]?.trimStart() ?? "";
				return !/^(?:`{3,}|~{3,})/.test(t) || /\r\n|\n|\r/.test(e);
			}() && String(t ?? "") ? o(String(e ?? "")) : "plain";
		}
		function Hr() {
			return Br();
		}
		let Ur = null, Wr = !1, Gr = 0;
		function Kr() {
			Ur = null, Gr++;
		}
		function qr() {
			return E(this, arguments, function* (e = Gr) {
				if (!Wr) {
					Wr = !0;
					try {
						for (; Ur && !M && !z.value && e === Gr;) {
							let e = Ur;
							Ur = null;
							try {
								yield Promise.resolve(Ct(e.code, e.language)), yield v(), M || z.value || (Y(!1), X());
							} catch {}
						}
					} finally {
						Wr = !1, !Ur || M || z.value || qr();
					}
				}
			});
		}
		function Jr(e, t) {
			Ur = {
				code: e,
				language: t
			}, qr(Gr);
		}
		b(() => [
			h.node.language,
			h.node.code,
			h.node.raw,
			h.node.loading,
			h.loading
		], ([e, t, n, r, i]) => {
			w.value = Vr(e, t, typeof r == "boolean" ? r : !0 === i);
		}), b(() => [
			h.node.originalCode,
			h.node.updatedCode,
			z.value
		], () => {
			m(() => or());
		}, { immediate: !0 });
		let Yr = 0;
		b(() => [
			h.node.originalCode,
			h.node.updatedCode,
			D.value,
			z.value,
			h.stream
		], (e) => E(null, [e], function* ([, , , e, t]) {
			let n = ++Yr;
			if (!e || Br() || !1 === t && !k.value) return;
			if (!1 !== t && P && !k.value && S.value) try {
				yield si(S.value);
			} catch {}
			let r = Mt;
			if (r && !A.value) {
				try {
					yield r;
				} catch {}
				if (M || !z.value || n !== Yr) return;
			}
			if (n !== Yr) return;
			let i = Ut(String(h.node.originalCode ?? ""), String(h.node.updatedCode ?? "")), a = !1 === h.loading;
			a && gi();
			try {
				if (yield Lr(i.original, i.updated, D.value), M || !z.value || n !== Yr) return;
				yield v(), X(!0), Z(), Y(!1 === h.loading || { preferModelDiffHeight: !0 }), X(!0), Q(!0);
			} catch {
				return;
			}
			if (a) {
				if (M || !z.value) return;
				Kt(), Z(), or(), Q(), Er(!0);
			}
			Ye.value && m(() => Sr());
		})), b(() => h.node.code, (e) => E(null, null, function* () {
			if (Br() || !1 === h.stream || (w.value ||= o(Pt(e)), z.value)) return;
			let t = Mt;
			if (t && !A.value) {
				try {
					yield t;
				} catch {}
				if (M || z.value) return;
			}
			if (P && !k.value && S.value) try {
				yield si(S.value);
			} catch {}
			Jr(Wt(h.node.code), D.value), Ye.value && m(() => Sr());
		}));
		let Xr = g(() => {
			let e = w.value;
			return e ? te[e] || e.charAt(0).toUpperCase() + e.slice(1) : te[""] || "Plain Text";
		}), Zr = g(() => re(String(h.node.raw ?? ""), Xr.value, z.value)), Qr = g(() => Zr.value.title), $r = g(() => Zr.value.caption), ei = g(() => (u.value, de(w.value || "", ze))), ti = g(() => {
			let e = {};
			e["--markstream-code-layout-character-width"] = Cn.value == null ? "1ch" : `${Cn.value}px`, e["--markstream-code-fallback-bg"] = B.value.background, e["--markstream-code-fallback-fg"] = B.value.foreground, B.value.builtin && (e["--markstream-code-theme-bg"] = B.value.background, e["--markstream-code-theme-fg"] = B.value.foreground, e["--markstream-code-theme-line-number"] = B.value.lineNumber), e["--markstream-diff-added-line-fill"] = B.value.diffAddedLine, e["--markstream-diff-added-number-fill"] = B.value.diffAddedNumber, e["--markstream-diff-editor-bg"] = B.value.background, e["--markstream-diff-removed-line-fill"] = B.value.diffRemovedLine, e["--markstream-diff-removed-number-fill"] = B.value.diffRemovedNumber, e["--markstream-diff-shell-bg"] = B.value.background, e["--markstream-pre-resolved-theme-bg"] = B.value.background, e["--markstream-pre-resolved-theme-fg"] = B.value.foreground, e["--markstream-pre-resolved-theme-line-number"] = B.value.lineNumber;
			let t = (e) => {
				if (e != null) return typeof e == "number" ? `${e}px` : String(e);
			}, n = t(h.minWidth), r = t(h.maxWidth);
			if (n && (e.minWidth = n), r && (e.maxWidth = r), Gn.value && !z.value && !O.value) {
				let t = Kn.value;
				t != null && (e.minHeight = `${t}px`);
			}
			return e.color = "var(--markstream-code-fallback-fg, var(--markstream-code-theme-fg, var(--markstream-pre-resolved-theme-fg)))", e.backgroundColor = "var(--markstream-code-fallback-bg, var(--markstream-code-theme-bg, var(--markstream-pre-resolved-theme-bg)))", z.value || (e.borderColor = "var(--markstream-code-border-color, var(--code-border))"), e;
		}), ni = g(() => !1 !== h.showTooltips);
		function ri() {
			return E(this, null, function* () {
				let e = h.node.code;
				try {
					h.clipboardWriter ? yield h.clipboardWriter(e) : typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function" && (yield navigator.clipboard.writeText(e)), Ge.value = !0, ye("copy", e), setTimeout(() => {
						Ge.value = !1;
					}, 1e3);
				} catch (e) {
					console.error("复制失败:", e);
				}
			});
		}
		function ii() {
			Ye.value = !Ye.value;
			let e = z.value ? I() : F(), t = S.value;
			e && t && (Ye.value ? (t.style.maxHeight = "none", t.style.overflow = "visible", Y(!0)) : (t.style.overflow = "auto", Y(!0)));
		}
		function ai() {
			var e;
			if (O.value = !O.value, O.value) {
				if (mt = !1, S.value) {
					let t = Math.ceil((e = S.value).getBoundingClientRect?.call(e).height || 0);
					mt = Or(S.value, t) || S.value.style.overflow === "auto" || S.value.style.overflowY === "auto", t > 0 && (ft.value = t);
				}
			} else S.value && ft.value != null && (S.value.style.height = `${ft.value}px`), pt = 2, v(() => {
				O.value || M || (Y(!0), X(!0));
			});
		}
		function oi() {
			if (!zr.value) return;
			let e = w.value;
			if (Ue.value) {
				let t = e === "html" ? "text/html" : "image/svg+xml", n = e === "html" ? We("artifacts.htmlPreviewTitle") || "HTML Preview" : We("artifacts.svgPreviewTitle") || "SVG Preview";
				ye("previewCode", {
					node: h.node,
					artifactType: t,
					artifactTitle: n,
					id: `temp-${e}-${Date.now()}`
				});
			} else e === "html" && (vn.value = !vn.value);
		}
		function si(e, n = {}) {
			if (!P || M || !1 === h.stream && !1 !== h.loading || (Si(), Ci()) || V.value || S.value !== e || Hr()) return null;
			if (L) return L;
			if (k.value && j.value) return Promise.resolve();
			let r = bi(), i = tn.value, a = !1;
			k.value = !0, function() {
				let e = Be.value;
				x && e && dt !== e && (dt && x.markSettled(dt), dt = e, x.markPending(e));
			}();
			let o = E(null, null, function* () {
				try {
					yield function(e) {
						return E(this, null, function* () {
							var n;
							if (!P || M) return;
							at = !1;
							let r = Zt.value;
							if (cn = !1, U.value = !1, en.value = null, A.value = !1, H.value = !1, $t.value = !1, xn.value = null, Sn.value = null, Cn.value = null, wn.value = null, Tr(), function() {
								if (rn.value = !1, In()) return void (Bn.value = null);
								let e = Rn.value;
								Bn.value = j.value || e == null ? null : e;
							}(), Cr(), wr(), function(e) {
								e.replaceChildren();
							}(e), gi(), yield t(mi()), M) return;
							let i = E(null, null, function* () {
								if (r === "diff") {
									(function() {
										if (It || typeof window > "u") return;
										It = !0;
										let e = (e) => {
											Gt("reason" in e ? e.reason : e.error ?? e.message) && (e.preventDefault(), e.stopImmediatePropagation());
										};
										window.addEventListener("error", e, !0), window.addEventListener("unhandledrejection", e, !0), Lt = () => {
											window.removeEventListener("error", e, !0), window.removeEventListener("unhandledrejection", e, !0), It = !1, Lt = null;
										};
									})(), kt();
									let t = Ut(String(h.node.originalCode ?? ""), String(h.node.updatedCode ?? ""));
									St ? yield St(e, t.original, t.updated, D.value) : yield P(e, h.node.code, D.value);
								} else yield P(e, W.value, D.value);
								A.value = !0;
							}).finally(() => {
								Mt === i && (Mt = null);
							});
							if (Mt = i, yield function(e) {
								return E(this, null, function* () {
									if (!z.value) return void (yield e);
									let t, n = !1;
									for (e.then(() => {
										n = !0;
									}, (e) => {
										n = !0, t = e;
									});;) {
										if (M) return;
										if (n) {
											if (t) throw t;
											return;
										}
										if (Ar() && Pr()) return;
										yield v(), yield q();
									}
								});
							}(i), M || Zt.value !== r) return;
							A.value = !0;
							let a = h.codeBlockOptions?.fontSize;
							if (typeof a == "number" && Number.isFinite(a) && a > 0) {
								let e = r === "diff" ? I() : F();
								(n = e?.updateOptions) == null || n.call(e, { fontSize: a }), G.value = a, K.value = a;
							} else if (!gr()) {
								let e = nr();
								e && e > 0 ? (G.value = e, K.value = e) : (G.value = 12, K.value = 12);
							}
							for (hr(); at;) if (at = !1, yield pi(), M) return;
							Ye.value || O.value || Y(!1), j.value = !0, Qt.value = r, function() {
								if (Cr(), z.value) {
									let e = I(), t = (e?.getOriginalEditor)?.call(e), n = (e?.getModifiedEditor)?.call(e), r = (e, t) => {
										try {
											let n = e?.[t];
											if (typeof n != "function") return;
											let r = n.call(e, () => Q());
											r && Rt.push(r);
										} catch {}
									};
									try {
										let t = (e?.onDidUpdateDiff)?.call(e, () => {
											Q(), m(() => or());
										});
										t && Rt.push(t);
									} catch {}
									r(t, "onDidContentSizeChange"), r(n, "onDidContentSizeChange");
									let i = S.value;
									if (i && typeof MutationObserver < "u") {
										let e = "diffs-container,.stream-diffs-shell,.stream-diffs-surface", t = (t) => {
											let n = t instanceof HTMLElement ? t : t.parentElement;
											return !!(n?.closest)?.call(n, e);
										}, n = (t) => {
											let n = t instanceof HTMLElement ? t : t.parentElement;
											return !!((n?.closest)?.call(n, e) || (n?.querySelector)?.call(n, e));
										}, r = new MutationObserver((e) => {
											z.value && Nr() && e.some((e) => t(e.target) || Array.from(e.addedNodes).some(n) || Array.from(e.removedNodes).some(t)) && (Z(), Y({ preferModelDiffHeight: !0 }), X(), Er());
										});
										r.observe(i, {
											attributeFilter: ["class"],
											attributes: !0,
											childList: !0,
											characterData: !0,
											subtree: !0
										}), Rt.push({ dispose: () => r.disconnect() });
									}
									if (i && typeof ResizeObserver < "u") {
										let e = new ResizeObserver(() => {
											if (!z.value || (X(), !Nr())) return;
											let e = pr(i);
											e != null && (Math.ceil(i.getBoundingClientRect().height || 0) <= e + 1 || (Z(), Y({ preferModelDiffHeight: !0 }), X()));
										});
										e.observe(i), Rt.push({ dispose: () => e.disconnect() });
									}
									return;
								}
								let e = F();
								try {
									let t = (e?.onDidContentSizeChange)?.call(e, () => Q());
									t && Rt.push(t);
								} catch {}
								try {
									let t = (e?.onDidLayoutChange)?.call(e, () => Q());
									t && Rt.push(t);
								} catch {}
							}(), vr(), hr(), Z(), or(), Q(), yield v();
							let o = null;
							jt && (o = yield jt(), o && (yield v(), yield q()));
							let s = o ?? (r === "diff" ? yield Fr() : yield function() {
								return E(this, null, function* () {
									if ($()) return yield v(), yield q(), $();
									for (let e = 0; e < 30; e++) {
										if (M || z.value) return !1;
										let e = S.value, t = Mr(), n = jr(e), r = !W.value.trim() || ar(e);
										if (t && n && r && (yield v(), yield q(), !M && !z.value && Mr() && jr(S.value) && (!W.value.trim() || ar(S.value)))) return !0;
										yield v(), yield q();
									}
									return !1;
								});
							}());
							M || (s ? (hr(), $n(), (yield Xn()) || wi()) : wi());
						});
					}(e), an = null;
				} catch (e) {
					let t = bi(), o = i !== tn.value, s = !1 !== n.allowStaleContentRetry && o && an !== t;
					if (r !== t || s) return s && (an = t), a = !0, k.value = !1, j.value = !1, A.value = !1, void (H.value = !1);
					throw wi(r), e;
				}
			}).finally(() => {
				L === o && (L = null), function() {
					let e = dt;
					x && e && (dt = "", v(() => {
						if (!M) {
							let t = C.value?.offsetHeight ?? 0;
							t > 0 && x.reportHeight(e, t);
						}
						x.markSettled(e);
					}));
				}(), a && !M && queueMicrotask(() => {
					var e;
					let t = S.value;
					t && !M && ((e = si(t)) == null || e.catch((e) => {
						j.value = !1, H.value = !1, wi();
					}));
				});
			});
			return L = o, o;
		}
		b(ni, (e) => {
			e || le();
		}), b(() => K.value, (e, t) => {
			var n;
			let r = z.value ? I() : F();
			r && typeof e == "number" && Number.isFinite(e) && e > 0 && ((n = r.updateOptions) == null || n.call(r, { fontSize: e }), O.value || Y(!0));
		}, {
			flush: "post",
			immediate: !1
		});
		let ci = 0, li = b(() => [
			S.value,
			z.value,
			h.stream,
			h.loading,
			it.value,
			N.value,
			h.node.language,
			h.node.raw,
			h.node.code,
			h.node.loading
		], (e) => E(null, [e], function* ([e, t, n, r, i, a]) {
			let o = ++ci;
			if (!e || !a || Br() || on || !1 === n && !1 !== r || !P && (yield function() {
				return E(this, null, function* () {
					if (typeof window > "u" || M || it.value || V.value) return;
					if (Nt) return Nt;
					let e = E(null, null, function* () {
						try {
							let e = yield Ve();
							if (M) return;
							if (!e) return void (V.value = !0);
							bn(e);
						} catch {
							if (M) return;
							V.value = !0;
						}
					}).finally(() => {
						Nt === e && (Nt = null);
					});
					return Nt = e, e;
				});
			}(), o !== ci || !1 === h.stream && !1 !== h.loading || Hr() || !N.value || !P || V.value || k.value || Ci() || M || S.value !== e) || Hr()) return;
			let s = si(e);
			if (s) {
				try {
					yield s;
				} catch {
					j.value = !1, H.value = !1, wi();
				}
				j.value && H.value && li();
			}
		}));
		function ui(e) {
			return typeof e == "string" ? e : null;
		}
		function di(e, t) {
			if (e === t) return !0;
			let n = ui(e), r = ui(t);
			return !!n && n === r;
		}
		function fi() {
			return c({
				darkTheme: h.darkTheme,
				isDark: h.isDark,
				lightTheme: h.lightTheme,
				theme: h.theme,
				themes: h.themes
			});
		}
		function pi() {
			return E(this, arguments, function* (e = {}) {
				gi();
				let n = () => {
					z.value && Kt(), m(() => {
						vr(), Q();
					});
				};
				if (e.appearanceOnly) return void n();
				let r = fi();
				if (r) try {
					yield t(mi()), yield Ft(r), n();
				} catch {}
				else n();
			});
		}
		function mi() {
			let e = h.themes;
			return e && typeof e[0] == "string" && typeof e[1] == "string" ? {
				dark: e[0],
				light: e[1]
			} : fi();
		}
		function hi() {
			let e = jn.value, t = Ke(T({}, qt.value || {}), {
				wordWrap: e.overflow === "wrap" ? "on" : "off",
				overflow: e.overflow,
				themes: h.themes,
				stream: !1,
				MAX_HEIGHT: h.codeBlockOptions?.maxHeight ?? 500,
				fontSize: En.value,
				lineHeight: On.value,
				theme: fi(),
				themeType: h.isDark ? "dark" : "light",
				disableLineNumbers: !Ie.value,
				disableFileHeader: !0,
				workerManager: qt.value?.workerManager ?? ce() ?? void 0,
				onThemeChange() {
					vr();
				}
			}), n = function() {
				let e = qt.value?.fontFamily;
				return typeof e == "string" && e.trim() ? e.trim() : z.value ? function() {
					if (typeof window > "u") return;
					let e = C.value?.querySelector("pre.code-pre-fallback");
					if (e) return window.getComputedStyle(e).fontFamily.trim() || void 0;
				}() : void 0;
			}();
			n && (t.fontFamily ??= n);
			let r = typeof t.unsafeCSS == "string" ? t.unsafeCSS : "", i = `\n[data-file] [data-line],\n[data-diff] [data-line] {\n  white-space: ${(a = e.overflow) === "wrap" ? "pre-wrap" : "pre"} !important;\n  overflow-wrap: ${a === "wrap" ? "anywhere" : "normal"} !important;\n  word-break: normal !important;\n}`;
			var a;
			return t.unsafeCSS = `[data-file], [data-diff] { --diffs-min-number-column-width-default: 2ch !important; }\n${i}\n\n[data-no-newline],\n[data-gutter-buffer="metadata"] {\n  --diffs-computed-decoration-bg: var(--markstream-diff-metadata-bg) !important;\n  --diffs-computed-diff-line-bg: var(--markstream-diff-metadata-bg) !important;\n  --diffs-computed-selected-line-bg: var(--markstream-diff-metadata-bg) !important;\n  --diffs-line-bg: var(--markstream-diff-metadata-bg) !important;\n  color: var(--markstream-diff-metadata-fg) !important;\n  background-color: var(--markstream-diff-metadata-bg) !important;\n}\n${r}`.trim(), t;
		}
		function gi() {
			let e = hi();
			if (!R) return R = e, R;
			for (let t of Object.keys(R)) t in e || delete R[t];
			return Object.assign(R, e), R;
		}
		b(Zt, (e, t) => E(null, null, function* () {
			if (e === t || U.value || on || (Kr(), !P || !S.value) || !k.value || !1 === h.stream && !1 !== h.loading || !N.value) return;
			let n = L;
			if (n) {
				try {
					yield n;
				} catch {}
				if (M || !S.value) return;
			}
			if (Qt.value !== e || !k.value || !j.value) try {
				j.value = !1, H.value = !1, k.value = !1, A.value = !1, Cr(), wr(), kt(), yield v(), yield si(S.value);
			} catch {
				j.value = !1, H.value = !1, wi();
			}
		}));
		let _i = y(0), vi = g(() => String(_i.value)), yi = !1;
		function bi() {
			let e = fi();
			return JSON.stringify({
				kind: Zt.value,
				language: D.value,
				structural: vi.value,
				optionsRevision: _i.value,
				settledContentGeneration: nn.value,
				theme: ui(e) ?? (e == null ? null : "custom"),
				isDark: h.isDark
			});
		}
		b(() => h.codeBlockOptions?.fontSize, (e) => {
			let t = typeof e == "number" && Number.isFinite(e) && e > 0 ? e : 12;
			G.value = t, K.value = t, xn.value = null, Sn.value = null, Cn.value = null;
		}), b(() => [h.codeBlockOptions, h.showLineNumbers], () => {
			_i.value += 1, !1 === h.stream && !1 !== h.loading && (yi = !0);
		}, { deep: !0 }), b(() => [
			W.value,
			h.node.originalCode,
			h.node.updatedCode
		], () => {
			tn.value += 1, Br() || (nn.value += 1);
		});
		let xi = g(() => bi());
		function Si() {
			U.value && en.value !== xi.value && (U.value = !1, en.value = null, an = null, sn = null, k.value = !1, j.value = !1, A.value = !1, H.value = !1, $t.value = !1);
		}
		function Ci() {
			return Si(), U.value && en.value === xi.value;
		}
		function wi(e = xi.value) {
			en.value = e, U.value = !0, $t.value = !1;
		}
		return b(xi, () => E(null, null, function* () {
			if (on || !U.value || en.value === xi.value || !P || !S.value || V.value || M || !N.value || !1 === h.stream && !1 !== h.loading || Hr()) return;
			let e = xi.value;
			on = !0;
			try {
				if (Si(), U.value) return;
				yield si(S.value);
			} catch {
				j.value = !1, H.value = !1, wi();
			} finally {
				sn = e, yield v(), on = !1;
			}
		})), b(() => [h.codeBlockOptions, N.value], () => {
			var e;
			if (gi(), !P || !N.value) return;
			let t = z.value ? I() : F(), n = typeof h.codeBlockOptions?.fontSize == "number" ? h.codeBlockOptions.fontSize : Number.isFinite(K.value) ? K.value : void 0;
			typeof n == "number" && Number.isFinite(n) && n > 0 && ((e = t?.updateOptions) == null || e.call(t, { fontSize: n })), Y(!1);
		}, { deep: !0 }), b(() => [
			fi(),
			Yt.value,
			it.value,
			k.value,
			N.value
		], ([e, t], n) => {
			if (!it.value || !N.value) return;
			let r = n != null && di(e, n[0]), i = n != null && t !== n[1];
			j.value ? (at = !1, pi({ appearanceOnly: r })) : r && !i || (at = !0);
		}, { flush: "post" }), b(() => [
			vi.value,
			it.value,
			N.value
		], (e, t) => E(null, [e, t], function* ([e, t, n], [r]) {
			if (gi(), !t || !n || !P || !S.value || !k.value || e === r) return;
			if (!1 === h.stream && !1 !== h.loading) return void (yi = !0);
			yi = !1;
			let i = L;
			if (i) {
				try {
					yield i;
				} catch {}
				if (M || !S.value) return;
			}
			try {
				j.value = !1, H.value = !1, k.value = !1, A.value = !1, Cr(), wr(), kt(), Bt && bn(Bt), yield v(), yield si(S.value, { allowStaleContentRetry: !1 });
			} catch {
				j.value = !1, H.value = !1, wi();
			}
		}), { flush: "post" }), b(() => [h.loading, N.value], ([e, t]) => {
			!1 === e && t && yi && (yi = !1, _i.value += 1);
		}, { flush: "post" }), b(() => [h.loading, N.value], (e, t) => E(null, [e, t], function* ([e, t], n) {
			if (!t) return;
			let r = n?.[0];
			if (!1 === r && !1 !== e && z.value && k.value && (yield v(), m(() => {
				E(null, null, function* () {
					let e = L;
					if (e) try {
						yield e;
					} catch {}
					!M && z.value && !1 !== h.loading && (gi(), Kt(), Q());
				});
			})), e) return;
			let i = r !== void 0 && !1 !== r;
			yield v(), m(() => {
				E(null, null, function* () {
					try {
						if (i && (yield function() {
							return E(this, null, function* () {
								if (!U.value || !P || !S.value || V.value || M || !N.value) return !1;
								if (sn === xi.value) return !0;
								on = !0;
								try {
									U.value = !1, en.value = null, an = null, k.value = !1, j.value = !1, A.value = !1, H.value = !1, Cr(), wr(), kt(), Bt && bn(Bt), yield v();
									try {
										yield si(S.value);
									} catch {
										j.value = !1, H.value = !1, wi();
									}
								} finally {
									yield v(), on = !1;
								}
								return !0;
							});
						}())) return void Y(!1);
						if (i && z.value && k.value && cn && S.value) return cn = !1, j.value = !1, H.value = !1, k.value = !1, A.value = !1, Cr(), wr(), kt(), yield v(), yield si(S.value, { allowStaleContentRetry: !1 }), void Er(!0);
						if (i && k.value) {
							if (z.value && S.value) {
								let e = L;
								if (e) try {
									yield e;
								} catch {}
								gi();
								let t = Ut(String(h.node.originalCode ?? ""), String(h.node.updatedCode ?? ""));
								if (yield Lr(t.original, t.updated, D.value), M || !z.value) return;
								yield Promise.resolve(Et()), Kt(), X(!0), Yn(), Z(), or();
								let n = yield Fr();
								M || !n || H.value || (yield Xn()), Q(), Er(!0);
							} else Kr(), Jr(W.value, D.value), yield new Promise((e) => {
								let t = () => {
									M ? e() : Wr || Ur ? setTimeout(t, 16) : e();
								};
								t();
							}), M || z.value || (yield Promise.resolve(Tt()));
						}
						i && z.value ? (Y({
							preferModelDiffHeight: !0,
							holdCurrentDiffHeight: !0
						}), Er(!0)) : Y(!1);
					} catch {}
				});
			});
		}), {
			immediate: !0,
			flush: "post"
		}), Ee(() => {
			Cr(), wr(), Ot(), Lt?.();
		}), (t, n) => {
			var r;
			return V.value ? (De(), me(pe, {
				key: 0,
				style: Ce(Wn.value),
				node: yn.value,
				loading: h.loading,
				"show-line-numbers": Ie.value,
				"diff-inline": ln.value,
				"diff-hide-unchanged-regions": un.value,
				"code-block-options": h.codeBlockOptions,
				"resolved-visual-options": jn.value,
				"reserved-height-px": z.value && (r = wn.value) != null ? r : void 0,
				"is-dark": h.isDark,
				theme: h.theme,
				"dark-theme": h.darkTheme,
				"light-theme": h.lightTheme,
				themes: h.themes,
				"show-header": h.showHeader,
				"show-copy-button": h.showCopyButton,
				"clipboard-writer": h.clipboardWriter,
				"show-tooltips": h.showTooltips,
				onCopy: n[0] ||= (e) => ye("copy", e)
			}, _e({ _: 2 }, [t.$slots["header-left"] ? {
				name: "header-left",
				fn: Pe(() => [Oe(t.$slots, "header-left", {}, void 0, !0)]),
				key: "0"
			} : void 0, t.$slots["header-right"] ? {
				name: "header-right",
				fn: Pe(() => [Oe(t.$slots, "header-right", {}, void 0, !0)]),
				key: "1"
			} : void 0]), 1032, [
				"style",
				"node",
				"loading",
				"show-line-numbers",
				"diff-inline",
				"diff-hide-unchanged-regions",
				"code-block-options",
				"resolved-visual-options",
				"reserved-height-px",
				"is-dark",
				"theme",
				"dark-theme",
				"light-theme",
				"themes",
				"show-header",
				"show-copy-button",
				"clipboard-writer",
				"show-tooltips"
			])) : (De(), ge("div", {
				key: 1,
				ref_key: "container",
				ref: C,
				style: Ce(ti.value),
				class: Se(["code-block-container rounded-lg border", [{
					dark: h.isDark,
					"is-rendering": h.loading,
					"is-dark": Xt.value,
					"is-diff": z.value,
					"is-plain-text": Je.value
				}]]),
				"data-markstream-code-block": "1",
				"data-markstream-enhanced": H.value && !V.value ? "true" : "false",
				"data-markstream-enhancement-state": _n.value,
				"data-markstream-code-block-state": Br() ? "streaming" : "settled",
				"data-markstream-pending": gn.value ? "true" : void 0,
				"data-markstream-viewport-pending": xt.value && je(_t) && !N.value ? "true" : void 0
			}, [ve(fe, {
				"show-header": h.showHeader,
				"show-collapse-button": h.showCollapseButton,
				"show-font-size-buttons": h.showFontSizeButtons,
				"enable-font-size-control": h.enableFontSizeControl,
				"show-copy-button": h.showCopyButton,
				"show-expand-button": h.showExpandButton,
				"show-preview-button": h.showPreviewButton,
				"show-tooltips": h.showTooltips,
				"is-dark": h.isDark,
				loading: h.loading,
				stream: e.stream,
				"is-collapsed": O.value,
				"is-expanded": Ye.value,
				"copy-text": Ge.value,
				"is-previewable": zr.value,
				"code-font-size": K.value,
				"code-font-min": 10,
				"code-font-max": 36,
				"default-code-font-size": G.value,
				"font-baseline-ready": Tn.value,
				"diff-stats": z.value ? Vt.value : null,
				"diff-stats-aria-label": Ht.value,
				onToggleCollapse: ai,
				onDecreaseFont: lr,
				onResetFont: ur,
				onIncreaseFont: cr,
				onCopy: ri,
				onToggleExpand: ii,
				onPreview: oi
			}, _e({
				"header-left": Pe(() => [Oe(t.$slots, "header-left", {}, () => [_("div", Qe, [_("span", {
					class: "icon-slot h-4 w-4 flex-shrink-0",
					innerHTML: ei.value
				}, null, 8, $e), _("div", et, [_("div", tt, Ae(Qr.value), 1), $r.value ? (De(), ge("div", nt, Ae($r.value), 1)) : he("", !0)])])], !0)]),
				loading: Pe(() => [Oe(t.$slots, "loading", {
					loading: e.loading,
					stream: e.stream
				}, () => [n[1] ||= _("div", { class: "loading-skeleton" }, [
					_("div", { class: "skeleton-line" }),
					_("div", { class: "skeleton-line" }),
					_("div", { class: "skeleton-line short" })
				], -1)], !0)]),
				default: Pe(() => {
					var t;
					return [Fe(_("div", { class: Se(["code-editor-layer", { "code-editor-layer--collapsed": O.value }]) }, [_("div", {
						ref_key: "codeEditor",
						ref: S,
						class: Se(["code-editor-container", e.stream ? "" : "code-height-placeholder"]),
						"data-markstream-host-hidden": hn.value ? "true" : void 0,
						style: Ce(qn.value)
					}, null, 14, rt), mn.value ? (De(), me(pe, {
						key: 0,
						style: Ce(Wn.value),
						node: yn.value,
						loading: h.loading,
						"show-line-numbers": Ie.value,
						"diff-inline": ln.value,
						"diff-hide-unchanged-regions": un.value,
						"code-block-options": h.codeBlockOptions,
						"resolved-visual-options": jn.value,
						"reserved-height-px": z.value && (t = wn.value) != null ? t : void 0,
						"is-dark": h.isDark,
						theme: h.theme,
						"dark-theme": h.darkTheme,
						"light-theme": h.lightTheme,
						themes: h.themes,
						"show-toolbar": !1
					}, null, 8, [
						"style",
						"node",
						"loading",
						"show-line-numbers",
						"diff-inline",
						"diff-hide-unchanged-regions",
						"code-block-options",
						"resolved-visual-options",
						"reserved-height-px",
						"is-dark",
						"theme",
						"dark-theme",
						"light-theme",
						"themes"
					])) : he("", !0)], 2), [[Ne, !!e.stream || !e.loading]]), vn.value && !Ue.value && zr.value && w.value === "html" ? (De(), me(Xe, {
						key: 0,
						code: h.node.code,
						"html-preview-allow-scripts": h.htmlPreviewAllowScripts,
						"html-preview-sandbox": h.htmlPreviewSandbox,
						"is-dark": h.isDark,
						"on-close": () => vn.value = !1
					}, null, 8, [
						"code",
						"html-preview-allow-scripts",
						"html-preview-sandbox",
						"is-dark",
						"on-close"
					])) : he("", !0)];
				}),
				_: 2
			}, [t.$slots["header-right"] ? {
				name: "header-right",
				fn: Pe(() => [Oe(t.$slots, "header-right", {}, void 0, !0)]),
				key: "0"
			} : void 0]), 1032, [
				"show-header",
				"show-collapse-button",
				"show-font-size-buttons",
				"enable-font-size-control",
				"show-copy-button",
				"show-expand-button",
				"show-preview-button",
				"show-tooltips",
				"is-dark",
				"loading",
				"stream",
				"is-collapsed",
				"is-expanded",
				"copy-text",
				"is-previewable",
				"code-font-size",
				"default-code-font-size",
				"font-baseline-ready",
				"diff-stats",
				"diff-stats-aria-label"
			])], 14, Ze));
		};
	}
}), [["__scopeId", "data-v-2c9e024e"]]);
export { O as default };
