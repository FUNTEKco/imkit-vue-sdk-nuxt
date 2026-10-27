import { B as e, D as t, F as n, G as r, H as i, L as a, P as o, R as s, S as c, V as l, W as ee, at as te, g as ne, j as re, st as ie, w as ae, y as oe } from "./exports-6b6bM4Be.js";
import { t as se } from "./safeRaf-D_Code67.js";
import { Teleport as ce, Transition as le, computed as u, createBlock as ue, createCommentVNode as de, createElementBlock as d, createElementVNode as f, createVNode as fe, defineComponent as pe, inject as me, mergeProps as he, nextTick as p, normalizeClass as m, normalizeStyle as ge, onBeforeUnmount as _e, onMounted as ve, onUnmounted as ye, openBlock as h, ref as g, renderSlot as be, toDisplayString as xe, toHandlers as Se, unref as _, useAttrs as Ce, vShow as we, watch as v, withCtx as Te, withDirectives as Ee, withModifiers as De } from "vue";
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/workers-mermaidWorkerClient.js
var y = Object.defineProperty, Oe = Object.defineProperties, ke = Object.getOwnPropertyDescriptors, b = Object.getOwnPropertySymbols, Ae = Object.prototype.hasOwnProperty, je = Object.prototype.propertyIsEnumerable, Me = (e, t, n) => t in e ? y(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ne = (e, t) => {
	for (var n in t ||= {}) Ae.call(t, n) && Me(e, n, t[n]);
	if (b) for (var n of b(t)) je.call(t, n) && Me(e, n, t[n]);
	return e;
}, Pe = (e, t, n) => new Promise((r, i) => {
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
}), x = () => import("./__vite-optional-peer-dep_mermaid_markstream-vue-D8K0GIWL.js"), S = null, C = x, w = null, T = !1, E = !1, D = 0;
function Fe() {
	return typeof C == "function";
}
function Ie(e) {
	if (!e) return e;
	let t = e && e.default ? e.default : e;
	if (t && (typeof t.render == "function" || typeof t.parse == "function" || typeof t.initialize == "function")) return t;
	if (t && t.mermaidAPI && (typeof t.mermaidAPI.render == "function" || typeof t.mermaidAPI.parse == "function")) {
		let e = t.mermaidAPI;
		return n = Ne({}, t), r = {
			render: e.render.bind(e),
			parse: e.parse ? e.parse.bind(e) : void 0,
			initialize: (n) => typeof t.initialize == "function" ? t.initialize(n) : e.initialize ? e.initialize(n) : void 0
		}, Oe(n, ke(r));
	}
	var n, r;
	return e.mermaid && typeof e.mermaid.render == "function" ? e.mermaid : t;
}
function O(e) {
	if (e) try {
		let t = e?.initialize;
		e.initialize = (n) => {
			let r = Ne({ suppressErrorRendering: !0 }, n || {});
			return typeof t == "function" ? t.call(e, r) : e?.mermaidAPI && typeof e.mermaidAPI.initialize == "function" ? e.mermaidAPI.initialize(r) : void 0;
		};
	} catch {}
}
function Le() {
	return Pe(this, null, function* () {
		if (S) return S;
		let e = function() {
			try {
				return Ie(globalThis?.mermaid);
			} catch {
				return null;
			}
		}();
		if (e) return S = e, O(S), S;
		let t = C, n = D;
		return t ? t === x && T ? null : w || (w = Pe(null, null, function* () {
			let e;
			try {
				e = yield t();
			} catch (e) {
				if (t === x) return n === D && t === C && (T = !0, function(e) {
					E || (E = !0, console.warn("[markstream-vue] Optional dependency \"mermaid\" is not installed. Mermaid blocks will render as source.", e));
				}(e)), null;
				throw e;
			} finally {
				n === D && t === C && (w = null);
			}
			return n !== D || t !== C ? null : e ? (S = Ie(e), O(S), S) : null;
		}), w) : null;
	});
}
var Re = null, k = null, A = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), ze = 5, Be = "MERMAID_DISABLED";
function Ve(e, t, n, r) {
	if (!Fe()) {
		let e = /* @__PURE__ */ Error("Mermaid rendering disabled");
		return e.name = "MermaidDisabled", e.code = Be, Promise.reject(e);
	}
	let i = `${e}\0${t.theme}\0${n}\0${t.code}`, a = j.get(i);
	return a || (a = function(e, t, n = 1400) {
		if (!Fe()) {
			let e = /* @__PURE__ */ Error("Mermaid rendering disabled");
			return e.name = "MermaidDisabled", e.code = "MERMAID_DISABLED", Promise.reject(e);
		}
		if (k) return Promise.reject(k);
		let r = Re || (k = /* @__PURE__ */ Error("[mermaidWorkerClient] No worker instance set. Please inject a Worker via setMermaidWorker()."), k.name = "WorkerInitError", k.code = "WORKER_INIT_ERROR", null);
		if (!r) return Promise.reject(k);
		if (A.size >= ze) {
			let e = /* @__PURE__ */ Error("Worker busy");
			return e.name = "WorkerBusy", e.code = "WORKER_BUSY", e.inFlight = A.size, e.max = ze, Promise.reject(e);
		}
		return new Promise((i, a) => {
			let o = Math.random().toString(36).slice(2), s, c = !1, l = () => {
				c || (c = !0, s != null && globalThis.clearTimeout(s), A.delete(o));
			};
			A.set(o, {
				resolve: (e) => {
					l(), i(e);
				},
				reject: (e) => {
					l(), a(e);
				}
			});
			try {
				r.postMessage({
					id: o,
					action: e,
					payload: t
				});
			} catch (e) {
				A.delete(o), a(e);
				return;
			}
			s = globalThis.setTimeout(() => {
				let e = /* @__PURE__ */ Error("Worker call timed out");
				e.name = "WorkerTimeout", e.code = "WORKER_TIMEOUT";
				let t = A.get(o);
				t && t.reject(e);
			}, n);
		});
	}(e, t, n), j.set(i, a), a.then(() => {
		j.get(i) === a && j.delete(i);
	}, () => {
		j.get(i) === a && j.delete(i);
	})), function(e, t) {
		if (!t) return e;
		if (t.aborted) {
			let e = /* @__PURE__ */ Error("Aborted");
			return e.name = "AbortError", Promise.reject(e);
		}
		return new Promise((n, r) => {
			let i = () => {}, a = () => t.removeEventListener("abort", i);
			i = () => {
				a();
				let e = /* @__PURE__ */ Error("Aborted");
				e.name = "AbortError", r(e);
			}, t.addEventListener("abort", i, { once: !0 }), e.then((e) => {
				a(), n(e);
			}, (e) => {
				a(), r(e);
			});
		});
	}(a, r);
}
function He(e, t, n = 1400, r) {
	return Ve("canParse", {
		code: e,
		theme: t
	}, n, r);
}
function Ue(e, t, n = 1400, r) {
	return Ve("findPrefix", {
		code: e,
		theme: t
	}, n, r);
}
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/mermaidSequenceSemicolons.js
function M(e, t) {
	return /(?:&#\d+|#\d+|&[a-z]+)$/i.test(e.slice(Math.max(0, t - 12), t));
}
function We(e) {
	return e.includes("->") || e.includes("-->") || e.includes("->>") || e.includes("-->>") || e.includes("-x") || e.includes("--x") || e.includes("-)") || e.includes("--)") || e.includes("-+") || e.includes("--+");
}
function Ge(e) {
	let t = e.trimStart();
	return /^(?:accDescr|accTitle|activate|actor|and|alt|autonumber|box|break|critical|create\s+(?:actor|participant)|deactivate|destroy|else|end|link|links|loop|Note|opt|option|par|participant|properties|rect)\b/i.test(t) || function(e) {
		let t = e.split(";", 1)[0], n = t.indexOf(":");
		return n > 0 && We(t.slice(0, n));
	}(t);
}
function N(e) {
	if (!e.includes(";")) return e;
	let t = e.indexOf(":");
	if (t === -1 || !function(e, t) {
		let n = e.slice(0, t);
		return /^\s*Note\b/i.test(n) || We(n);
	}(e, t)) return e;
	let n = e.slice(0, t + 1), r = e.slice(t + 1), i = function(e) {
		let t = "", n = !1;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			i !== ";" || M(e, r) || Ge(e.slice(r + 1)) ? t += i : (t += "#59;", n = !0);
		}
		return n ? t : e;
	}(r);
	return i === r ? e : `${n}${i}`;
}
function Ke(e) {
	if (a(e) !== "sequencediagram") return e;
	let t = e.split(/(\r\n|\n|\r)/), n = !1;
	for (let e = 0; e < t.length; e += 2) {
		let r = t[e], i = N(r);
		i !== r && (t[e] = i, n = !0);
	}
	return n ? t.join("") : e;
}
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/index10.js
var qe = Object.defineProperty, Je = Object.defineProperties, Ye = Object.getOwnPropertyDescriptors, Xe = Object.getOwnPropertySymbols, Ze = Object.prototype.hasOwnProperty, Qe = Object.prototype.propertyIsEnumerable, $e = Math.pow, et = (e, t, n) => t in e ? qe(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, tt = (e, t) => {
	for (var n in t ||= {}) Ze.call(t, n) && et(e, n, t[n]);
	if (Xe) for (var n of Xe(t)) Qe.call(t, n) && et(e, n, t[n]);
	return e;
}, P = (e, t, n) => new Promise((r, i) => {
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
}), nt = ["data-markstream-mode", "data-markstream-pending"], rt = {
	key: 0,
	class: "mermaid-block-header flex items-center justify-between border-b px-[var(--ms-inset-panel-x)] py-[var(--ms-inset-panel-y)]"
}, it = { key: 0 }, at = {
	key: 1,
	class: "flex items-center gap-x-2 overflow-hidden"
}, ot = ["innerHTML"], st = { key: 2 }, ct = {
	key: 3,
	class: "mermaid-mode-toggle-group flex items-center gap-0.5"
}, lt = { class: "flex items-center gap-x-1" }, ut = { class: "flex items-center gap-x-1" }, dt = { key: 4 }, ft = {
	key: 5,
	class: "mermaid-header-actions flex items-center"
}, pt = ["aria-pressed"], mt = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": "true",
	role: "img",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, ht = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": "true",
	role: "img",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, gt = ["aria-label", "disabled"], _t = ["aria-label", "disabled"], vt = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": "true",
	role: "img",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, yt = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": "true",
	role: "img",
	width: "1em",
	height: "1em",
	viewBox: "0 0 24 24",
	class: "action-icon"
}, bt = { class: "mermaid-source-code text-sm font-mono whitespace-pre-wrap" }, xt = {
	key: 1,
	class: "relative"
}, St = {
	key: 0,
	class: "absolute top-2 right-2 z-10 rounded-lg"
}, Ct = { class: "flex items-center gap-2 backdrop-blur rounded-lg" }, wt = { class: "dialog-panel mermaid-modal-panel relative w-full h-full max-w-full max-h-full rounded overflow-hidden" }, Tt = { class: "absolute top-6 right-6 z-50 flex items-center gap-2" }, Et = "mermaid-action-btn p-[var(--ms-action-btn-padding)] rounded", Dt = /* @__PURE__ */ c(/* @__PURE__ */ pe({
	__name: "MermaidBlockNode",
	props: {
		node: {},
		maxHeight: { default: void 0 },
		estimatedPreviewHeightPx: {},
		loading: {
			type: Boolean,
			default: !0
		},
		isDark: { type: Boolean },
		workerTimeoutMs: { default: 1400 },
		parseTimeoutMs: { default: 1800 },
		renderTimeoutMs: { default: 2500 },
		fullRenderTimeoutMs: { default: 4e3 },
		renderDebounceMs: { default: 300 },
		contentStableDelayMs: { default: 500 },
		previewPollDelayMs: { default: 800 },
		previewPollMaxDelayMs: { default: 4e3 },
		previewPollMaxAttempts: { default: 12 },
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
		showFullscreenButton: {
			type: Boolean,
			default: !0
		},
		showCollapseButton: {
			type: Boolean,
			default: !0
		},
		showZoomControls: {
			type: Boolean,
			default: !0
		},
		enableWheelZoom: {
			type: Boolean,
			default: !1
		},
		isStrict: {
			type: Boolean,
			default: !0
		},
		enableMermaidInteractions: {
			type: Boolean,
			default: !1
		},
		showTooltips: {
			type: Boolean,
			default: !0
		},
		fitPreviewHeight: {
			type: Boolean,
			default: !1
		},
		onRenderError: {}
	},
	emits: [
		"copy",
		"export",
		"openModal",
		"toggleMode"
	],
	setup(c, { emit: pe }) {
		let y = c, Oe = pe, ke = {
			USE_PROFILES: { svg: !0 },
			FORBID_TAGS: ["script"],
			FORBID_ATTR: [/^on/i],
			ADD_TAGS: ["style", "br"],
			ADD_ATTR: ["style"],
			SAFE_FOR_TEMPLATES: !0
		}, b = g(!1), Ae = g(typeof window > "u"), je = ae(), Me = n(), Ne = u(() => y.isStrict ? "strict" : "loose"), Pe = u(() => ({
			startOnLoad: !1,
			securityLevel: Ne.value,
			dompurifyConfig: Ne.value === "strict" ? ke : void 0,
			htmlLabels: Ne.value !== "strict" && void 0,
			flowchart: Ne.value === "strict" ? { htmlLabels: !1 } : void 0
		}));
		function x(e) {
			if (e) try {
				e.replaceChildren();
			} catch {
				e.innerHTML = "";
			}
		}
		function S(e, t, n = {}) {
			if (!e) return null;
			let r = function(e, t) {
				if (!e) return null;
				let n = ie(t);
				if (!n) return null;
				let r = function(e, t) {
					let n = Array.from(e.childNodes), r = document.createElement("div");
					return r.dataset.mermaidSvgLayer = "1", r.style.zIndex = "1", r.appendChild(t), e.insertBefore(r, e.firstChild), n.length > 0 && function(e) {
						let t = () => {
							var t;
							for (let n of e) (t = n.parentNode) == null || t.removeChild(n);
						};
						typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
							requestAnimationFrame(t);
						}) : setTimeout(t, 32);
					}(n), r;
				}(e, n);
				return {
					svg: n.outerHTML,
					bindTarget: r
				};
			}(e, t);
			return r || n.keepPreviousOnFailure || x(e), r;
		}
		let C = null;
		function w(e) {
			if (y.enableMermaidInteractions && e?.querySelector("svg")) try {
				C?.(e);
			} catch {}
		}
		let { t: T } = o(), E = !1, D = 0;
		function Fe() {
			return P(this, null, function* () {
				try {
					let e = yield Le();
					return E ? null : (b.value = !!e, e);
				} catch (e) {
					throw E || (b.value = !1), e;
				} finally {
					E || (Ae.value = !0);
				}
			});
		}
		let Ie = g(!1), O = g(!1), Re = g(), k = g(), A = g(), j = g(), ze = g(null), Be = t(), Ve = g(null), M = g(typeof window > "u" || !je.value), We = Ce(), Ge = me(te, null), N = "", qe = 0, Xe = 0, Ze = u(() => re(y, We));
		function Qe() {
			let e = Ze.value;
			e && (N && N !== e && (Ge?.markSettled(N), qe = 0), N = e, qe += 1, Xe += 1, qe === 1 && Ge?.markPending(e));
		}
		function et() {
			return P(this, null, function* () {
				let e = N;
				if (!e || (qe = Math.max(0, qe - 1), qe > 0)) return;
				N = "";
				let t = ++Xe;
				yield p(), t === Xe && (function(e = Ze.value) {
					e && Re.value && Ge?.reportHeight(e, Re.value.offsetHeight);
				}(e), Ge?.markSettled(e));
			});
		}
		function Dt() {
			let e = N;
			e && (N = "", qe = 0, Xe += 1, Ge?.markSettled(e));
		}
		let Ot = g(), F = u(() => y.node.code.replace(/\]::([^:])/g, "]:::$1").replace(/:::subgraphNode$/gm, "::subgraphNode"));
		function kt(e, t = F.value) {
			return In(t, e);
		}
		let At = u(() => l(y.estimatedPreviewHeightPx) ?? i(F.value));
		function jt() {
			return function(t) {
				let n = function() {
					let e = k.value ? getComputedStyle(k.value).getPropertyValue("--ms-size-diagram-min-height").trim() : "";
					return l(e) ?? 360;
				}(), r = Wn();
				return e(t, n, r);
			}(At.value);
		}
		function Mt() {
			return `${jt()}px`;
		}
		let Nt = g(null);
		function Pt() {
			return !!A.value?.querySelector("svg");
		}
		function Ft() {
			return !1 !== y.loading && (Pt() || !!Nt.value);
		}
		let I = g(1), L = g(0), R = g(0), It = g(!1), z = g(!0), Lt = g(!1), B = g(!1), V = g(null), Rt = g(!1), zt = null;
		function Bt() {
			zt != null && (clearTimeout(zt), zt = null);
		}
		v([M, Ae], ([e, t]) => {
			Bt(), Rt.value = !1, e && !t && (zt = setTimeout(() => {
				zt = null, Rt.value = !0;
			}, 15e3));
		}, { immediate: !0 });
		let Vt = u(() => {
			if ((!Ae.value || b.value) && z.value && !Lt.value && !Rt.value) return Mt();
		}), Ht = "", Ut = !1, Wt = "", Gt = g(0), Kt = g(!1), qt = u(() => Math.max(0, y.renderDebounceMs ?? 300)), Jt = u(() => Math.max(0, y.contentStableDelayMs ?? 500)), Yt = u(() => Math.max(120, y.previewPollDelayMs ?? 800)), Xt = u(() => Math.max(Yt.value, y.previewPollMaxDelayMs ?? 4e3)), Zt = u(() => Math.max(1, Math.trunc(y.previewPollMaxAttempts ?? 12))), Qt = u(() => !1 !== y.loading), $t = null, en = null, tn = null, nn = null, rn = 0, an = globalThis.requestIdleCallback ?? ((e, t) => setTimeout(() => e({ didTimeout: !0 }), 16)), on = globalThis.cancelIdleCallback ?? ((e) => clearTimeout(e));
		function H(e = D) {
			return !E && e === D;
		}
		function U() {
			return H() && M.value && !O.value;
		}
		function sn() {
			tn != null && (globalThis.clearTimeout(tn), tn = null), nn != null && (on(nn), nn = null);
		}
		function cn() {
			E || tn == null && nn == null && (tn = globalThis.setTimeout(() => {
				tn = null, U() && (nn = an(() => {
					nn = null, U() && mr();
				}, { timeout: 500 }));
			}, qt.value));
		}
		function ln() {
			en != null && (globalThis.clearTimeout(en), en = null);
		}
		function un(e = 600) {
			if (typeof globalThis > "u" || E) return;
			let t = Math.max(0, e);
			ln(), en = globalThis.setTimeout(() => {
				if (en = null, !E) {
					if (y.loading || B.value || !U()) return void un(Math.min(1200, Math.max(300, 1.2 * t)));
					cn();
				}
			}, t);
		}
		let W = g(Mt()), dn = g(W.value), fn = u(() => y.fitPreviewHeight ? "120px" : void 0), pn = null, G = g(!1), mn = g(!1), hn = g({}), gn = g(0), K = null, _n = null, q = g(!1), vn = u(() => !(O.value || z.value || Ae.value && !B.value && !V.value && (G.value || q.value && (A.value?.textContent)?.trim()))), yn = g({
			zoom: 1,
			translateX: 0,
			translateY: 0,
			containerHeight: W.value
		}), bn = u(() => y.enableWheelZoom ? { wheel: rr } : {}), J = u(() => ({
			worker: y.workerTimeoutMs ?? 1400,
			parse: y.parseTimeoutMs ?? 1800,
			render: y.renderTimeoutMs ?? 2500,
			fullRender: y.fullRenderTimeoutMs ?? 4e3
		})), xn = null, Sn = null, Cn = !1, wn = Yt.value, Y = null, Tn = 0, En = !0, Dn = 0;
		function On(e, t) {
			let n = t?.timeoutMs, r = t?.signal;
			if (r?.aborted) return Promise.reject(new DOMException("Aborted", "AbortError"));
			let i = null, a = !1, o = null;
			return new Promise((t, s) => {
				let c = () => {
					i != null && clearTimeout(i), o && r && r.removeEventListener("abort", o);
				};
				n && n > 0 && (i = globalThis.setTimeout(() => {
					a || (a = !0, c(), s(/* @__PURE__ */ Error("Operation timed out")));
				}, n)), r && (o = () => {
					a || (a = !0, c(), s(new DOMException("Aborted", "AbortError")));
				}, r.addEventListener("abort", o)), e().then((e) => {
					a || (a = !0, c(), t(e));
				}).catch((e) => {
					a || (a = !0, c(), s(e));
				});
			});
		}
		function kn(e) {
			if (typeof document > "u" || !A.value) return;
			if (typeof y.onRenderError == "function" && !0 === y.onRenderError(e, F.value, A.value)) return q.value = !0, void $();
			let t = document.createElement("div");
			t.style.padding = "var(--ms-inset-panel-body)", t.style.color = "hsl(var(--ms-destructive))", t.textContent = "Failed to render diagram: ";
			let n = document.createElement("span");
			n.textContent = e instanceof Error ? e.message : "Unknown error", t.appendChild(n), x(A.value), A.value.appendChild(t);
			let r = A.value ? getComputedStyle(A.value).getPropertyValue("--ms-size-diagram-min-height").trim() : "";
			W.value = r || "360px", dn.value = W.value, q.value = !0, $();
		}
		function An(e) {
			let t = typeof e == "string" ? e : typeof e?.message == "string" ? e.message : "";
			return typeof t == "string" && /timed out/i.test(t);
		}
		function jn(e) {
			return e?.name === "AbortError";
		}
		function Mn(e) {
			return !An(e) && !jn(e);
		}
		typeof window < "u" && v([() => Re.value, je], ([e, t]) => {
			var n;
			if ((n = Ve.value) == null || n.destroy(), Ve.value = null, !t || M.value) return void (M.value = !0);
			if (!e) return void (M.value = !1);
			let r = Be(e, {
				rootMargin: Me?.value.heavyBlockMargin,
				allowIdle: !1
			});
			Ve.value = r, M.value = r.isVisible.value, r.whenVisible.then(() => {
				M.value = !0;
			});
		}, { immediate: !0 }), _e(() => {
			var e;
			E = !0, D += 1, gn.value += 1, (e = Ve.value) == null || e.destroy(), Ve.value = null, Dt(), sn();
		});
		let Nn = u(() => !1 !== y.showTooltips);
		function Pn(e) {
			return !e || e.disabled;
		}
		function X(e, t, n = "top") {
			if (!Nn.value || Pn(e.currentTarget)) return;
			let r = e, i = r?.clientX != null && r?.clientY != null ? {
				x: r.clientX,
				y: r.clientY
			} : void 0;
			ne(e.currentTarget, t, n, !1, i, y.isDark);
		}
		function Z() {
			Nn.value && oe();
		}
		function Fn(e) {
			if (!Nn.value || Pn(e.currentTarget)) return;
			let t = Ie.value ? T("common.copied") || "Copied" : T("common.copy") || "Copy", n = e, r = n?.clientX != null && n?.clientY != null ? {
				x: n.clientX,
				y: n.clientY
			} : void 0;
			ne(e.currentTarget, t, "top", !1, r, y.isDark);
		}
		function In(e, t) {
			let n = { theme: t === "dark" ? "dark" : "default" };
			Ne.value === "strict" && (n.htmlLabels = !1, n.flowchart = { htmlLabels: !1 });
			let r = `%%{init: ${JSON.stringify(n)}}%%\n`;
			return ee(e, r);
		}
		function Ln() {
			return En && !z.value && !G.value && !q.value;
		}
		function Rn(e) {
			let t = e.trim();
			return !(!t || t.startsWith("%%")) && !/^(?:gantt|title|dateformat|axisformat|tickinterval|excludes|section|todaymarker|topaxis|weekday|weekend|acctitle|accdescr|accdescrmultiline)\b/i.test(t) && t.includes(":");
		}
		function zn(e) {
			if (a(e) === "gantt") return function(e) {
				let t = e.split(/\r?\n/);
				for (!/\r?\n$/.test(e) && t.length > 0 && t.pop(); t.length > 0;) {
					let e = t[t.length - 1]?.trim();
					if (e && !e.startsWith("%%")) {
						if (Rn(e)) break;
						t.pop();
					} else t.pop();
				}
				return t.some(Rn) ? t.join("\n") : "";
			}(e);
			let t = e.split(/\r?\n/);
			for (; t.length > 0;) {
				let e = t[t.length - 1].trimEnd();
				if (e !== "") {
					if (!(/^[-=~>|<\s]+$/.test(e.trim()) || /(?:--|==|~~|->|<-|-\||-\)|-x|o-|\|-|\.-)\s*$/.test(e) || /[-|><]$/.test(e) || /(?:graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|erDiagram|gantt)\s*$/i.test(e))) break;
					t.pop();
				} else t.pop();
			}
			return t.join("\n");
		}
		function Bn(e, t, n, r) {
			return P(this, null, function* () {
				try {
					return yield On(() => e.render(t, n), { timeoutMs: r });
				} catch (i) {
					if (!Mn(i)) throw i;
					let a = Ke(n);
					if (a === n) throw i;
					try {
						return yield On(() => e.render(`${t}-retry`, a), { timeoutMs: r });
					} catch {
						throw i;
					}
				}
			});
		}
		function Vn(e, t, n) {
			return P(this, null, function* () {
				try {
					return yield He(e, t, n?.timeoutMs ?? J.value.worker, n?.signal);
				} catch (r) {
					if (r?.name === "AbortError") throw r;
					let i = r?.code || r?.name;
					if (i !== "WORKER_BUSY" && i !== "WORKER_TIMEOUT" && i !== "WORKER_INIT_ERROR" && i !== "MERMAID_DISABLED" && i !== "WORKER_REPLACED" || r?.fallbackToRenderer || i === "WORKER_TIMEOUT") return yield function(e, t, n) {
						return P(this, null, function* () {
							let r = yield Fe();
							if (!r) return;
							let i = r, a = In(e, t);
							if (typeof i.parse == "function") {
								try {
									yield On(() => i.parse(a), {
										timeoutMs: n?.timeoutMs ?? J.value.parse,
										signal: n?.signal
									});
								} catch (e) {
									if (!Mn(e)) throw e;
									let t = Ke(a);
									if (t === a) throw e;
									try {
										yield On(() => i.parse(t), {
											timeoutMs: n?.timeoutMs ?? J.value.parse,
											signal: n?.signal
										});
									} catch {
										throw e;
									}
								}
								return !0;
							}
							let o = `mermaid-parse-${Math.random().toString(36).slice(2, 9)}`;
							try {
								yield On(() => r.render(o, a), {
									timeoutMs: n?.timeoutMs ?? J.value.render,
									signal: n?.signal
								});
							} catch (e) {
								if (!Mn(e)) throw e;
								let t = Ke(a);
								if (t === a) throw e;
								try {
									yield On(() => r.render(`${o}-retry`, t), {
										timeoutMs: n?.timeoutMs ?? J.value.render,
										signal: n?.signal
									});
								} catch {
									throw e;
								}
							}
							return !0;
						});
					}(e, t, n);
					throw r;
				}
			});
		}
		function Hn(e, t, n) {
			return P(this, null, function* () {
				if (a(e) === "gantt") {
					let r = zn(e);
					if (!r.trim()) return {
						fullOk: !1,
						prefixOk: !1
					};
					try {
						if (yield Vn(r, t, n)) return r === e ? {
							fullOk: !0,
							prefixOk: !1
						} : {
							fullOk: !1,
							prefixOk: !0,
							prefix: r
						};
					} catch (e) {
						if (e?.name === "AbortError") throw e;
					}
					return {
						fullOk: !1,
						prefixOk: !1
					};
				}
				try {
					if (yield Vn(e, t, n)) return {
						fullOk: !0,
						prefixOk: !1
					};
				} catch (e) {
					if (e?.name === "AbortError") throw e;
				}
				let r = zn(e);
				if (r && r.trim() && r !== e) try {
					try {
						let i = yield Ue(e, t, n?.timeoutMs ?? J.value.worker, n?.signal);
						i && i.trim() && (r = i);
					} catch {}
					if (yield Vn(r, t, n)) return {
						fullOk: !1,
						prefixOk: !0,
						prefix: r
					};
				} catch (e) {
					if (e?.name === "AbortError") throw e;
				}
				return {
					fullOk: !1,
					prefixOk: !1
				};
			});
		}
		let Un = u(() => z.value || B.value || O.value);
		function Wn() {
			if (y.maxHeight === "none") return null;
			if (y.maxHeight != null) {
				let e = Number.parseFloat(String(y.maxHeight));
				if (Number.isFinite(e)) return e;
			}
			let e = k.value;
			if (e) {
				let t = getComputedStyle(e).getPropertyValue("--ms-size-code-max-height").trim(), n = Number.parseFloat(t);
				if (Number.isFinite(n)) return n;
			}
			return 500;
		}
		function Gn(e, t) {
			if (!k.value || !A.value) return;
			let n = !t?.force && !1 !== y.loading && Pt(), r = A.value.querySelector("svg");
			if (!r) return;
			let i = 0, a = 0, o = r.getAttribute("viewBox"), c = r.getAttribute("width"), ee = r.getAttribute("height");
			if (o) {
				let e = o.split(" ");
				e.length === 4 && (i = Number.parseFloat(e[2]), a = Number.parseFloat(e[3]));
			}
			if (i && a || c && ee && (i = Number.parseFloat(c), a = Number.parseFloat(ee)), Number.isNaN(i) || Number.isNaN(a) || i <= 0 || a <= 0) try {
				let e = r.getBBox();
				e && e.width > 0 && e.height > 0 && (i = e.width, a = e.height);
			} catch (e) {
				console.error("Failed to get SVG BBox:", e);
				return;
			}
			if (i > 0 && a > 0) {
				let t = a / i, o = e ?? k.value.clientWidth, c = r.getBoundingClientRect().width, ee = c > 0 ? c / Math.max(.01, I.value) : o, te = Wn(), ne = ee * t, re = te == null ? ne : Math.min(ne, te), ie = y.fitPreviewHeight ? s(re, 120, te) : Math.max(re, jt());
				n || !y.fitPreviewHeight && l(y.estimatedPreviewHeightPx) != null || (W.value = `${ie}px`), dn.value = W.value;
			}
		}
		let Q = g(!1), Kn = u(() => ({ transform: `translate(${L.value}px, ${R.value}px) scale(${I.value})` }));
		function qn(e) {
			e.key === "Escape" && Q.value && Yn();
		}
		function Jn() {
			if (!k.value || !j.value) return !1;
			if (j.value.firstElementChild?.getAttribute("data-mermaid-modal-clone") === "1") return !0;
			let e = k.value.cloneNode(!0);
			e.dataset.mermaidModalClone = "1", e.classList.add("fullscreen"), e.style.height = "100%", e.style.maxHeight = "100%";
			let t = e.querySelector("._mermaid");
			t && (t.style.contain = "none", t.style.contentVisibility = "visible");
			let n = e.querySelector("[data-mermaid-wrapper]");
			return n && (ze.value = n, n.style.transform = Kn.value.transform), x(j.value), j.value.appendChild(e), w(e), !0;
		}
		function Yn() {
			if (Q.value = !1, j.value && x(j.value), ze.value = null, typeof document < "u") try {
				document.body.style.overflow = "";
			} catch {}
			if (typeof window < "u") try {
				window.removeEventListener("keydown", qn);
			} catch {}
		}
		function Xn() {
			I.value < 3 && (I.value += .1);
		}
		function Zn() {
			I.value > .5 && (I.value -= .1);
		}
		function Qn() {
			I.value = 1, L.value = 0, R.value = 0;
		}
		v(j, (e) => {
			Q.value && e && Jn();
		}), v(Kn, (e) => {
			Q.value && ze.value && (ze.value.style.transform = e.transform);
		}, { immediate: !0 });
		let $n = u(() => Q.value || I.value > 1), er = r({
			getTranslate: () => ({
				x: L.value,
				y: R.value
			}),
			setTranslate: (e) => {
				L.value = e.x, R.value = e.y;
			},
			canStart: (e) => !!Pt() && (e.pointerType !== "touch" || $n.value),
			onActiveChange: (e) => It.value = e
		}), tr = er.start, nr = er.stop;
		function rr(e) {
			if (y.enableWheelZoom && (e.ctrlKey || e.metaKey)) {
				if (e.preventDefault(), !k.value) return;
				let t = k.value.getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top, i = n - t.width / 2, a = r - t.height / 2, o = (i - L.value) / I.value, s = (a - R.value) / I.value, c = -e.deltaY * .01, l = Math.min(Math.max(I.value + c, .5), 3);
				l !== I.value && (L.value = i - o * l, R.value = a - s * l, I.value = l);
			}
		}
		function ir() {
			return P(this, null, function* () {
				try {
					let e = F.value, t = {
						payload: {
							type: "copy",
							text: e
						},
						defaultPrevented: !1,
						preventDefault() {
							this.defaultPrevented = !0;
						}
					};
					if (Oe("copy", t), t.defaultPrevented) return;
					typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function" && (yield navigator.clipboard.writeText(e)), Ie.value = !0, setTimeout(() => {
						Ie.value = !1;
					}, 1e3);
				} catch (e) {
					console.error("Failed to copy:", e);
				}
			});
		}
		function ar() {
			let e = A.value?.querySelector("svg");
			if (!e) return void console.error("SVG element not found");
			let t = new XMLSerializer().serializeToString(e), n = {
				payload: { type: "export" },
				defaultPrevented: !1,
				preventDefault() {
					this.defaultPrevented = !0;
				},
				svgElement: e,
				svgString: t
			};
			Oe("export", n), n.defaultPrevented || function(e, t = null) {
				P(this, null, function* () {
					try {
						let n = t ?? new XMLSerializer().serializeToString(e), r = new Blob([n], { type: "image/svg+xml;charset=utf-8" }), i = URL.createObjectURL(r);
						if (typeof document < "u") {
							let e = document.createElement("a");
							e.href = i, e.download = `mermaid-diagram-${Date.now()}.svg`;
							try {
								document.body.appendChild(e), e.click(), document.body.removeChild(e);
							} catch {}
							URL.revokeObjectURL(i);
						}
					} catch (e) {
						console.error("Failed to export SVG:", e);
					}
				});
			}(e, t);
		}
		function or() {
			let e = A.value?.querySelector("svg") ?? null, t = {
				payload: { type: "open-modal" },
				defaultPrevented: !1,
				preventDefault() {
					this.defaultPrevented = !0;
				},
				svgElement: e,
				svgString: e ? new XMLSerializer().serializeToString(e) : null
			};
			Oe("openModal", t), t.defaultPrevented || function() {
				if (Q.value = !0, typeof document < "u") try {
					document.body.style.overflow = "hidden";
				} catch {}
				if (typeof window < "u") try {
					window.addEventListener("keydown", qn);
				} catch {}
				p(() => {
					Jn() || p(Jn);
				});
			}();
		}
		function sr(e) {
			let t = {
				payload: {
					type: "toggle-mode",
					target: e
				},
				defaultPrevented: !1,
				preventDefault() {
					this.defaultPrevented = !0;
				}
			};
			Oe("toggleMode", e, t), t.defaultPrevented || cr(e);
		}
		function cr(e) {
			return P(this, null, function* () {
				let t = Ot.value;
				if (!t) return Lt.value = !0, void (z.value = e === "source");
				let n = t.getBoundingClientRect().height;
				t.style.height = `${n}px`, t.style.overflow = "hidden", Lt.value = !0, z.value = e === "source", yield p();
				let r = t.scrollHeight;
				t.style.transition = "height var(--ms-duration-standard) var(--ms-ease-standard)", t.offsetHeight, t.style.height = `${r}px`;
				let i = () => {
					t.style.transition = "", t.style.height = "", t.style.overflow = "", t.removeEventListener("transitionend", a);
				};
				function a() {
					i();
				}
				t.addEventListener("transitionend", a), setTimeout(() => i(), 220);
			});
		}
		function lr(e = F.value, t = y.isDark ? "dark" : "light", n = !1 === y.loading) {
			return {
				code: e,
				codeWithTheme: kt(t, e),
				final: n,
				signature: `${t}\0${e}`,
				theme: t
			};
		}
		function ur(e) {
			return e.signature === lr().signature;
		}
		function dr() {
			return P(this, arguments, function* (e = lr()) {
				let t = D;
				if (!H(t) || !ur(e)) return !1;
				if (B.value) {
					let n = V.value, r = Ut, i = Ht;
					if (!n) return !1;
					let a = yield n;
					return !(!H(t) || !ur(e)) && (i === e.signature ? !(!a || Wt !== e.signature) || !(!e.final || !1 !== y.loading || r) && dr(e) : dr(e));
				}
				if (!A.value) {
					if (yield p(), !H(t)) return !1;
					if (!A.value) return console.warn("Mermaid container not ready"), !1;
				}
				return !(!H(t) || !ur(e)) && (B.value = !0, Ut = e.final, Ht = e.signature, Qe(), V.value = P(null, null, function* () {
					var n, r, i;
					try {
						let a = yield Fe();
						if (!H(t) || !a) return !1;
						let o = `mermaid-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
						G.value || mn.value || (n = a.initialize) == null || n.call(a, (r = tt({}, Pe.value), i = { dompurifyConfig: tt({}, ke) }, Je(r, Ye(i))));
						let s = yield Bn(a, o, e.codeWithTheme, J.value.fullRender);
						if (!H(t) || !function(e) {
							return ur(e) || !e.final && !1 !== y.loading && F.value.startsWith(e.code);
						}(e)) return mn.value &&= !1, !1;
						if (!A.value) return !1;
						let c = S(A.value, s?.svg, { keepPreviousOnFailure: !e.final || !1 !== y.loading });
						if (!c) return mn.value &&= !1, !1;
						let l = s?.bindFunctions ?? null;
						return C = l, w(c.bindTarget), se(() => Gn()), G.value || mn.value || (G.value = !0, yn.value = {
							zoom: I.value,
							translateX: L.value,
							translateY: R.value,
							containerHeight: W.value
						}), hn.value[e.theme] = {
							svg: c.svg,
							bindFunctions: l
						}, mn.value &&= !1, Wt = e.signature, Nt.value = A.value.innerHTML, q.value = !1, rn = 0, ln(), !0;
					} catch (n) {
						if (!H(t) || !ur(e)) return mn.value &&= !1, !1;
						let r = An(n), i = rn + 1;
						return r && i <= 3 ? (rn = i, un(Math.min(1200, 600 * i))) : (rn = 0, ln(), e.final && !1 === y.loading && console.error("Failed to render mermaid diagram:", n), e.final && !1 === y.loading && kn(n)), !1;
					} finally {
						Ut = !1, Ht = "", B.value = !1, V.value = null, H(t) && et();
					}
				}), V.value);
			});
		}
		function fr() {
			return P(this, null, function* () {
				var e;
				let t = F.value;
				if (!t.trim()) {
					if (Ft()) return;
					A.value && x(A.value), Nt.value = null, Wt = "", q.value = !1;
					return;
				}
				if (!b.value || !U()) return;
				let n = lr(t);
				G.value && n.signature === Wt && (e = A.value) != null && e.querySelector("svg") || (yield dr(n)) && (q.value = !1);
			});
		}
		function pr(e, t, n, r) {
			return P(this, null, function* () {
				let i = D;
				if (!H(i) || !Ln() || !A.value && (yield p(), !H(i) || !A.value) || B.value) return;
				B.value = !0, Qe();
				let a = lr(t, n), o = P(null, null, function* () {
					try {
						let t = yield Fe();
						if (!H(i) || !t) return !1;
						let o = `mermaid-partial-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, s = zn(e), c = yield Bn(t, o, In(s && s.trim() ? s : e, n), J.value.render);
						if (!H(i) || gn.value !== r || !1 === y.loading || !Ln() || !ur(a)) return !1;
						let l = c?.svg;
						if (!A.value || !l) return !1;
						let ee = S(A.value, l, { keepPreviousOnFailure: !0 });
						return !!ee && (C = c?.bindFunctions ?? null, w(ee.bindTarget), se(() => Gn()), !1);
					} catch {
						return !1;
					} finally {
						V.value === o && (B.value = !1, V.value = null), H(i) && et();
					}
				});
				return V.value = o, o;
			});
		}
		function mr() {
			return P(this, null, function* () {
				if (!U()) return;
				let e = D, t = Date.now(), n = ++gn.value;
				Qe();
				try {
					K && K.abort(), K = new AbortController();
					let r = K.signal, i = y.isDark ? "dark" : "light", a = F.value;
					if (!a.trim()) {
						if (Ft()) return;
						A.value && x(A.value), Nt.value = null, Wt = "", q.value = !1;
						return;
					}
					if (lr(a, i).signature === Wt) return;
					try {
						let o = yield Hn(a, i, {
							signal: r,
							timeoutMs: J.value.worker
						});
						if (!H(e)) return;
						if (o.fullOk) {
							if (r.aborted || gn.value !== n || !(yield dr(lr(a, i)))) return;
							H(e) && gn.value === n && (q.value = !1);
							return;
						}
						let s = Tn && t <= Tn;
						if (o.prefixOk && o.prefix && !r.aborted && gn.value === n && Ln() && !s) return void (yield pr(o.prefix, a, i, n));
					} catch (e) {
						if (e?.name === "AbortError") return;
					}
					if (!H(e) || gn.value !== n || q.value) return;
					let o = hn.value[i];
					if (o && A.value) {
						let e = S(A.value, o.svg);
						e && (C = o.bindFunctions ?? null, w(e.bindTarget));
					}
				} finally {
					H(e) && et();
				}
			});
		}
		function $() {
			Cn && (Cn = !1, wn = Yt.value, En = !1, Y &&= (Y.abort(), null), xn &&= (globalThis.clearTimeout(xn), null), Sn &&= (on(Sn), null), Tn = Date.now());
		}
		function hr() {
			if ($(), sn(), K) {
				try {
					K.abort();
				} catch {}
				K = null;
			}
			if (Y) {
				try {
					Y.abort();
				} catch {}
				Y = null;
			}
			ln(), rn = 0;
		}
		function gr() {
			_n?.abort(), _n = null;
		}
		function _r(e = Yt.value) {
			Cn && (Dn >= Zt.value ? $() : (xn && globalThis.clearTimeout(xn), xn = globalThis.setTimeout(() => {
				Sn = an(() => P(null, null, function* () {
					if (!Cn) return;
					if (!U() || z.value || G.value) return void $();
					let e = y.isDark ? "dark" : "light", t = F.value;
					if (!t.trim()) return !1 === y.loading ? void $() : void _r(wn);
					if (Dn++, Dn > Zt.value) $();
					else {
						Y && Y.abort(), Y = new AbortController();
						try {
							let n = yield Hn(t, e, {
								signal: Y.signal,
								timeoutMs: J.value.worker
							});
							if (n.fullOk) {
								if ((yield dr(lr(t, e))) && G.value) return void $();
							} else n.prefixOk && n.prefix && Ln() && (yield pr(n.prefix, t, e, gn.value));
						} catch {}
						wn = Math.min(Math.floor(1.5 * wn), Xt.value), _r(wn);
					}
				}), { timeout: 500 });
			}, e)));
		}
		function vr() {
			Cn || Qt.value && b.value && U() && (z.value || G.value || (Cn = !0, Tn = 0, En = !0, Dn = 0, wn = Yt.value, _r(wn)));
		}
		function yr() {
			return P(this, null, function* () {
				let e = D;
				H(e) && (yield Fe().catch((t) => {
					H(e) && (b.value = !1, console.warn("[markstream-vue] Failed to initialize mermaid renderer. Call enableMermaid() to configure a loader.", t));
				}), H(e) && (yield p(), H(e) && (Lt.value || (z.value = !b.value), U() && (Qt.value ? (cn(), Gt.value = F.value.length) : z.value || fr()))));
			});
		}
		return _e(nr), v(Nn, (e) => {
			e || oe();
		}), v(() => F.value, (e) => {
			if ((e.trim() || !1 === y.loading) && (G.value = !1, hn.value = {}), !Qt.value) return $(), void (U() && !z.value && fr());
			U() && cn(), !z.value && b.value && U() ? vr() : $(), function() {
				if (!Qt.value || !z.value || !b.value) return;
				let e = F.value.length;
				e !== Gt.value && (Kt.value = !0, Gt.value = e, $t && clearTimeout($t), $t = setTimeout(() => {
					Kt.value && z.value && F.value.trim() && (Kt.value = !1, cr("preview"));
				}, Jt.value));
			}();
		}), v(() => y.isDark, () => P(null, null, function* () {
			if (q.value) return;
			let e = y.isDark ? "dark" : "light", t = hn.value[e];
			if (t) {
				if (A.value) {
					let e = S(A.value, t.svg);
					e && (C = t.bindFunctions ?? null, w(e.bindTarget));
				}
				return;
			}
			let n = {
				zoom: I.value,
				translateX: L.value,
				translateY: R.value,
				containerHeight: W.value
			}, r = I.value !== 1 || L.value !== 0 || R.value !== 0;
			mn.value = !0, r && (I.value = 1, L.value = 0, R.value = 0, yield p()), yield dr(), r && (yield p(), I.value = n.zoom, L.value = n.translateX, R.value = n.translateY, W.value = n.containerHeight, yn.value = n);
		})), v(() => z.value, (e) => P(null, null, function* () {
			if (e) $(), G.value && (yn.value = {
				zoom: I.value,
				translateX: L.value,
				translateY: R.value,
				containerHeight: W.value
			});
			else {
				if (q.value) return;
				let e = y.isDark ? "dark" : "light";
				if (G.value && hn.value[e]) {
					if (yield p(), A.value) {
						let t = hn.value[e], n = S(A.value, t.svg);
						n && (C = t.bindFunctions ?? null, w(n.bindTarget));
					}
					I.value = yn.value.zoom, L.value = yn.value.translateX, R.value = yn.value.translateY, W.value = yn.value.containerHeight;
					return;
				}
				if (yield p(), !b.value || !U()) return;
				if (!Qt.value) return $(), void (yield fr());
				vr(), yield mr();
			}
		})), v(() => y.loading, (e, t) => P(null, null, function* () {
			if (e) gr();
			else if (!0 === t) {
				gr();
				let e = F.value, t = e.trim();
				if (!t) return A.value && x(A.value), Nt.value = null, Wt = "", q.value = !1, hr();
				if (!U()) return void hr();
				let n = y.isDark ? "dark" : "light", r = lr(e, n);
				if (G.value && r.signature === Wt) {
					if (yield p(), A.value && !A.value.querySelector("svg") && hn.value[n]) {
						let e = hn.value[n], t = S(A.value, e.svg);
						t && (C = e.bindFunctions ?? null, w(t.bindTarget));
					}
					Gn(void 0, { force: !0 }), hr();
					return;
				}
				let i = new AbortController();
				_n = i;
				try {
					let e = 0;
					for (;;) try {
						yield Vn(t, n, {
							signal: i.signal,
							timeoutMs: J.value.worker
						});
						break;
					} catch (t) {
						let n = t?.code === "WORKER_BUSY" || t?.code === "WORKER_TIMEOUT", r = t?.code === "WORKER_TIMEOUT" ? 2 : 8;
						if (!n || e >= r) throw t;
						let a = Math.min(50 * $e(2, e), 400);
						e++, yield On(() => new Promise((e) => setTimeout(e, a)), { signal: i.signal });
					}
					if (!(yield dr(r))) return;
					q.value = !1, hr();
				} catch (e) {
					if (jn(e)) return;
					hr(), kn(e);
				} finally {
					_n === i && (_n = null);
				}
			}
		})), v(k, (e) => {
			pn && pn.disconnect(), e && (pn = new ResizeObserver((e) => {
				e && e.length > 0 && !z.value && !O.value && se(() => {
					Gn(e[0].contentRect.width);
				});
			}), pn.observe(e));
		}, { immediate: !0 }), ve(() => {
			je.value && !U() || yr();
		}), v(() => b.value, (e) => {
			Lt.value || (z.value = !e);
		}), v(() => y.maxHeight, () => {
			p(() => {
				Gn();
			});
		}), v([() => y.estimatedPreviewHeightPx, () => F.value], () => {
			G.value || Pt() || z.value || (W.value = Mt(), dn.value = W.value);
		}), v(() => M.value, (e) => P(null, null, function* () {
			e && (Ae.value ? (G.value || (Qt.value ? (cn(), Gt.value = F.value.length) : fr()), y.loading || G.value || fr(), !z.value && b.value && Qt.value && vr()) : yield yr());
		}), { immediate: !1 }), ye(() => {
			$t && clearTimeout($t), Bt(), sn(), pn && pn.disconnect(), K &&= (K.abort(), null), gr(), $(), ln(), Dt();
		}), v(() => O.value, (e) => P(null, null, function* () {
			e ? ($(), K && K.abort()) : U() && !G.value && (yield p(), Qt.value ? (cn(), vr()) : z.value || fr());
		}), { immediate: !1 }), (e, t) => (h(), d("div", {
			ref_key: "blockContainer",
			ref: Re,
			class: m(["mermaid-block-container rounded-lg border overflow-hidden", [{
				"is-rendering": y.loading,
				dark: y.isDark
			}]]),
			"data-markstream-mermaid": "1",
			"data-markstream-mode": z.value ? "fallback" : G.value ? "preview" : "pending",
			"data-markstream-pending": vn.value ? "true" : void 0
		}, [y.showHeader ? (h(), d("div", rt, [
			e.$slots["header-left"] ? (h(), d("div", it, [be(e.$slots, "header-left", {}, void 0, !0)])) : (h(), d("div", at, [f("span", {
				class: "icon-slot action-icon shrink-0",
				innerHTML: _("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\">\n  <path fill=\"none\" stroke=\"#ca9ee6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.5 2.5c0 6 2.25 5.75 4 7 .83.67 1.17 2 1 4h3c-.17-2 .17-3.33 1-4 1.75-1.25 4-1 4-7C12 2.5 10 3 8 7 6 3 4 2.5 1.5 2.5\" />\n</svg>\n")
			}, null, 8, ot), t[23] ||= f("span", { class: "mermaid-label-text text-[length:var(--ms-text-label)] font-medium font-mono truncate" }, "Mermaid", -1)])),
			e.$slots["header-center"] ? (h(), d("div", st, [be(e.$slots, "header-center", {}, void 0, !0)])) : y.showModeToggle && b.value ? (h(), d("div", ct, [f("button", {
				class: m(["mermaid-mode-btn px-2 py-0.5 rounded transition-colors", [z.value ? "" : "is-active"]]),
				onClick: t[0] ||= () => sr("preview"),
				onMouseenter: t[1] ||= (e) => X(e, _(T)("common.preview") || "Preview"),
				onFocus: t[2] ||= (e) => X(e, _(T)("common.preview") || "Preview"),
				onMouseleave: Z,
				onBlur: Z
			}, [f("div", lt, [t[24] ||= f("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				"xmlns:xlink": "http://www.w3.org/1999/xlink",
				"aria-hidden": "true",
				role: "img",
				width: "1em",
				height: "1em",
				viewBox: "0 0 24 24",
				class: "action-icon"
			}, [f("g", {
				fill: "none",
				stroke: "currentColor",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"stroke-width": "2"
			}, [f("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0" }), f("circle", {
				cx: "12",
				cy: "12",
				r: "3"
			})])], -1), f("span", null, xe(_(T)("common.preview") || "Preview"), 1)])], 34), f("button", {
				class: m(["mermaid-mode-btn px-2 py-0.5 rounded transition-colors", [z.value ? "is-active" : ""]]),
				onClick: t[3] ||= () => sr("source"),
				onMouseenter: t[4] ||= (e) => X(e, _(T)("common.source") || "Source"),
				onFocus: t[5] ||= (e) => X(e, _(T)("common.source") || "Source"),
				onMouseleave: Z,
				onBlur: Z
			}, [f("div", ut, [t[25] ||= f("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				"xmlns:xlink": "http://www.w3.org/1999/xlink",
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
				d: "m16 18l6-6l-6-6M8 6l-6 6l6 6"
			})], -1), f("span", null, xe(_(T)("common.source") || "Source"), 1)])], 34)])) : de("", !0),
			e.$slots["header-right"] ? (h(), d("div", dt, [be(e.$slots, "header-right", {}, void 0, !0)])) : (h(), d("div", ft, [
				y.showCollapseButton ? (h(), d("button", {
					key: 0,
					class: m(Et),
					"aria-pressed": O.value,
					onClick: t[6] ||= (e) => O.value = !O.value,
					onMouseenter: t[7] ||= (e) => X(e, O.value ? _(T)("common.expand") || "Expand" : _(T)("common.collapse") || "Collapse"),
					onFocus: t[8] ||= (e) => X(e, O.value ? _(T)("common.expand") || "Expand" : _(T)("common.collapse") || "Collapse"),
					onMouseleave: Z,
					onBlur: Z
				}, [(h(), d("svg", {
					style: ge({ rotate: O.value ? "0deg" : "90deg" }),
					xmlns: "http://www.w3.org/2000/svg",
					"xmlns:xlink": "http://www.w3.org/1999/xlink",
					"aria-hidden": "true",
					role: "img",
					width: "1em",
					height: "1em",
					viewBox: "0 0 24 24",
					class: "action-icon"
				}, [...t[26] ||= [f("path", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "m9 18l6-6l-6-6"
				}, null, -1)]], 4))], 40, pt)) : de("", !0),
				y.showCopyButton ? (h(), d("button", {
					key: 1,
					class: m(Et),
					onClick: ir,
					onMouseenter: t[9] ||= (e) => Fn(e),
					onFocus: t[10] ||= (e) => Fn(e),
					onMouseleave: Z,
					onBlur: Z
				}, [Ie.value ? (h(), d("svg", ht, [...t[28] ||= [f("path", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "M20 6L9 17l-5-5"
				}, null, -1)]])) : (h(), d("svg", mt, [...t[27] ||= [f("g", {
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
				}), f("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })], -1)]]))], 32)) : de("", !0),
				y.showExportButton && b.value ? (h(), d("button", {
					key: 2,
					class: m(`${Et} ${Un.value ? "opacity-50 cursor-not-allowed" : ""}`),
					"aria-label": _(T)("common.export") || "Export",
					disabled: Un.value,
					onClick: ar,
					onMouseenter: t[11] ||= (e) => X(e, _(T)("common.export") || "Export"),
					onFocus: t[12] ||= (e) => X(e, _(T)("common.export") || "Export"),
					onMouseleave: Z,
					onBlur: Z
				}, [...t[29] ||= [f("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					"xmlns:xlink": "http://www.w3.org/1999/xlink",
					"aria-hidden": "true",
					role: "img",
					width: "1em",
					height: "1em",
					viewBox: "0 0 24 24",
					class: "action-icon"
				}, [f("g", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2"
				}, [f("path", { d: "M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), f("path", { d: "m7 10l5 5l5-5" })])], -1)]], 42, gt)) : de("", !0),
				y.showFullscreenButton && b.value ? (h(), d("button", {
					key: 3,
					class: m(`${Et} ${Un.value ? "opacity-50 cursor-not-allowed" : ""}`),
					"aria-label": Q.value ? _(T)("common.minimize") || "Minimize" : _(T)("common.open") || "Open",
					disabled: Un.value,
					onClick: or,
					onMouseenter: t[13] ||= (e) => X(e, Q.value ? _(T)("common.minimize") || "Minimize" : _(T)("common.open") || "Open"),
					onFocus: t[14] ||= (e) => X(e, Q.value ? _(T)("common.minimize") || "Minimize" : _(T)("common.open") || "Open"),
					onMouseleave: Z,
					onBlur: Z
				}, [Q.value ? (h(), d("svg", yt, [...t[31] ||= [f("path", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "m14 10l7-7m-1 7h-6V4M3 21l7-7m-6 0h6v6"
				}, null, -1)]])) : (h(), d("svg", vt, [...t[30] ||= [f("path", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2",
					d: "M15 3h6v6m0-6l-7 7M3 21l7-7m-1 7H3v-6"
				}, null, -1)]]))], 42, _t)) : de("", !0)
			]))
		])) : de("", !0), Ee(f("div", {
			ref_key: "modeContainerRef",
			ref: Ot
		}, [z.value ? (h(), d("div", {
			key: 0,
			class: "mermaid-source-panel",
			style: ge({ minHeight: Vt.value })
		}, [f("pre", bt, xe(F.value), 1)], 4)) : (h(), d("div", xt, [
			y.showZoomControls ? (h(), d("div", St, [f("div", Ct, [
				f("button", {
					class: "mermaid-action-btn p-[var(--ms-action-btn-padding)] rounded transition-colors",
					onClick: Xn,
					onMouseenter: t[15] ||= (e) => X(e, _(T)("common.zoomIn") || "Zoom in"),
					onFocus: t[16] ||= (e) => X(e, _(T)("common.zoomIn") || "Zoom in"),
					onMouseleave: Z,
					onBlur: Z
				}, [...t[32] ||= [f("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					"xmlns:xlink": "http://www.w3.org/1999/xlink",
					"aria-hidden": "true",
					role: "img",
					width: "1em",
					height: "1em",
					viewBox: "0 0 24 24",
					class: "action-icon"
				}, [f("g", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2"
				}, [f("circle", {
					cx: "11",
					cy: "11",
					r: "8"
				}), f("path", { d: "m21 21l-4.35-4.35M11 8v6m-3-3h6" })])], -1)]], 32),
				f("button", {
					class: "mermaid-action-btn p-[var(--ms-action-btn-padding)] rounded transition-colors",
					onClick: Zn,
					onMouseenter: t[17] ||= (e) => X(e, _(T)("common.zoomOut") || "Zoom out"),
					onFocus: t[18] ||= (e) => X(e, _(T)("common.zoomOut") || "Zoom out"),
					onMouseleave: Z,
					onBlur: Z
				}, [...t[33] ||= [f("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					"xmlns:xlink": "http://www.w3.org/1999/xlink",
					"aria-hidden": "true",
					role: "img",
					width: "1em",
					height: "1em",
					viewBox: "0 0 24 24",
					class: "action-icon"
				}, [f("g", {
					fill: "none",
					stroke: "currentColor",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"stroke-width": "2"
				}, [f("circle", {
					cx: "11",
					cy: "11",
					r: "8"
				}), f("path", { d: "m21 21l-4.35-4.35M8 11h6" })])], -1)]], 32),
				f("button", {
					class: "mermaid-action-btn p-[var(--ms-action-btn-padding)] text-[length:var(--ms-text-label)] rounded transition-colors",
					onClick: Qn,
					onMouseenter: t[19] ||= (e) => X(e, _(T)("common.resetZoom") || "Reset zoom"),
					onFocus: t[20] ||= (e) => X(e, _(T)("common.resetZoom") || "Reset zoom"),
					onMouseleave: Z,
					onBlur: Z
				}, xe(Math.round(100 * I.value)) + "% ", 33)
			])])) : de("", !0),
			f("div", he({
				ref_key: "mermaidContainer",
				ref: k,
				class: ["mermaid-preview-area relative overflow-hidden block transition-[height] ease-out", { "mermaid-pan-touch": $n.value }],
				style: {
					height: W.value,
					minHeight: fn.value
				}
			}, Se(bn.value, !0), { onPointerdown: t[21] ||= (...e) => _(tr) && _(tr)(...e) }), [f("div", {
				"data-mermaid-wrapper": "",
				class: m(["absolute inset-0 cursor-grab", { "cursor-grabbing": It.value }]),
				style: ge(Kn.value)
			}, [f("div", {
				ref_key: "mermaidContent",
				ref: A,
				class: "_mermaid w-full text-center flex items-center justify-center min-h-full",
				style: ge({ height: dn.value })
			}, null, 4)], 6)], 16),
			(h(), ue(ce, { to: "body" }, [f("div", { class: m(["markstream-vue", { dark: y.isDark }]) }, [fe(le, {
				name: "mermaid-dialog",
				appear: ""
			}, {
				default: Te(() => [Q.value ? (h(), d("div", {
					key: 0,
					class: "mermaid-modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4",
					onClick: De(Yn, ["self"])
				}, [f("div", wt, [f("div", Tt, [
					f("button", {
						class: "mermaid-action-btn p-[var(--ms-action-btn-padding)] rounded transition-colors",
						onClick: Xn
					}, [...t[34] ||= [f("svg", {
						xmlns: "http://www.w3.org/2000/svg",
						"xmlns:xlink": "http://www.w3.org/1999/xlink",
						"aria-hidden": "true",
						role: "img",
						width: "1em",
						height: "1em",
						viewBox: "0 0 24 24",
						class: "action-icon"
					}, [f("g", {
						fill: "none",
						stroke: "currentColor",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"stroke-width": "2"
					}, [f("circle", {
						cx: "11",
						cy: "11",
						r: "8"
					}), f("path", { d: "m21 21l-4.35-4.35M11 8v6m-3-3h6" })])], -1)]]),
					f("button", {
						class: "mermaid-action-btn p-[var(--ms-action-btn-padding)] rounded transition-colors",
						onClick: Zn
					}, [...t[35] ||= [f("svg", {
						xmlns: "http://www.w3.org/2000/svg",
						"xmlns:xlink": "http://www.w3.org/1999/xlink",
						"aria-hidden": "true",
						role: "img",
						width: "1em",
						height: "1em",
						viewBox: "0 0 24 24",
						class: "action-icon"
					}, [f("g", {
						fill: "none",
						stroke: "currentColor",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"stroke-width": "2"
					}, [f("circle", {
						cx: "11",
						cy: "11",
						r: "8"
					}), f("path", { d: "m21 21l-4.35-4.35M8 11h6" })])], -1)]]),
					f("button", {
						class: "mermaid-action-btn p-[var(--ms-action-btn-padding)] text-[length:var(--ms-text-label)] rounded transition-colors",
						onClick: Qn
					}, xe(Math.round(100 * I.value)) + "% ", 1),
					f("button", {
						class: "mermaid-action-btn inline-flex items-center justify-center p-[var(--ms-action-btn-padding)] rounded transition-colors",
						onClick: Yn
					}, [...t[36] ||= [f("svg", {
						xmlns: "http://www.w3.org/2000/svg",
						"xmlns:xlink": "http://www.w3.org/1999/xlink",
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
						d: "M18 6L6 18M6 6l12 12"
					})], -1)]])
				]), f("div", he({
					ref_key: "modalContent",
					ref: j,
					class: ["w-full h-full flex items-center justify-center p-4 overflow-hidden", { "mermaid-pan-touch": $n.value }]
				}, Se(bn.value, !0), { onPointerdown: t[22] ||= (...e) => _(tr) && _(tr)(...e) }), null, 16)])])) : de("", !0)]),
				_: 1
			})], 2)]))
		]))], 512), [[we, !O.value]])], 10, nt));
	}
}), [["__scopeId", "data-v-2664a19d"]]);
Dt.install = (e) => {
	e.component(Dt.__name, Dt);
};
export { Dt as default };
