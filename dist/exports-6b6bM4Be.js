import { Fragment as e, Transition as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createTextVNode as s, createVNode as c, defineAsyncComponent as l, defineComponent as u, getCurrentInstance as d, getCurrentScope as f, guardReactiveProps as p, h as m, inject as h, markRaw as g, mergeProps as _, nextTick as v, normalizeClass as y, normalizeProps as b, normalizeStyle as x, onBeforeUnmount as S, onMounted as C, onScopeDispose as w, openBlock as T, provide as E, reactive as D, ref as O, renderList as k, renderSlot as A, resolveComponent as j, resolveDynamicComponent as M, shallowRef as ee, toDisplayString as N, triggerRef as te, unref as P, useAttrs as ne, vShow as F, watch as I, watchEffect as re, withCtx as ie, withDirectives as ae } from "vue";
// node_modules/.pnpm/stream-markdown-parser@1.2.21/node_modules/stream-markdown-parser/dist/index.js
var oe = Object.create, se = Object.defineProperty, ce = Object.getOwnPropertyDescriptor, le = Object.getOwnPropertyNames, ue = Object.getPrototypeOf, de = Object.prototype.hasOwnProperty, fe = (e, t) => function() {
	return t || (0, e[le(e)[0]])((t = { exports: {} }).exports, t), t.exports;
}, pe = (e) => {
	let t = {};
	for (var n in e) se(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
}, me = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = le(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !de.call(e, s) && s !== n && se(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = ce(t, s)) || r.enumerable
	});
	return e;
}, he = (e, t, n) => (n = e == null ? {} : oe(ue(e)), me(t || !e || !e.__esModule ? se(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
function ge(e, t, n, r) {
	let i = Number(e[t].meta.id + 1).toString(), a = "";
	return typeof r.docId == "string" && (a = `-${r.docId}-`), a + i;
}
function _e(e, t) {
	let n = Number(e[t].meta.id + 1).toString();
	return e[t].meta.subId > 0 && (n += `:${e[t].meta.subId}`), `[${n}]`;
}
function ve(e, t, n, r, i) {
	let a = i.rules.footnote_anchor_name(e, t, n, r, i), o = i.rules.footnote_caption(e, t, n, r, i), s = a;
	return e[t].meta.subId > 0 && (s += `:${e[t].meta.subId}`), `<sup class="footnote-ref"><a href="#fn${a}" id="fnref${s}">${o}</a></sup>`;
}
function ye(e, t, n) {
	return (n.xhtmlOut ? "<hr class=\"footnotes-sep\" />\n" : "<hr class=\"footnotes-sep\">\n") + "<section class=\"footnotes\">\n<ol class=\"footnotes-list\">\n";
}
function be() {
	return "</ol>\n</section>\n";
}
function xe(e, t, n, r, i) {
	let a = i.rules.footnote_anchor_name(e, t, n, r, i);
	return e[t].meta.subId > 0 && (a += `:${e[t].meta.subId}`), `<li id="fn${a}" class="footnote-item">`;
}
function Se() {
	return "</li>\n";
}
function L(e, t, n, r, i) {
	let a = i.rules.footnote_anchor_name(e, t, n, r, i);
	return e[t].meta.subId > 0 && (a += `:${e[t].meta.subId}`), ` <a href="#fnref${a}" class="footnote-backref">\u21a9\uFE0E</a>`;
}
function Ce(e) {
	let t = e.helpers.parseLinkLabel, n = e.utils.isSpace;
	e.renderer.rules.footnote_ref = ve, e.renderer.rules.footnote_block_open = ye, e.renderer.rules.footnote_block_close = be, e.renderer.rules.footnote_open = xe, e.renderer.rules.footnote_close = Se, e.renderer.rules.footnote_anchor = L, e.renderer.rules.footnote_caption = _e, e.renderer.rules.footnote_anchor_name = ge;
	function r(e, t, r, i) {
		let a = e.bMarks[t] + e.tShift[t], o = e.eMarks[t];
		if (a + 4 > o || e.src.charCodeAt(a) !== 91 || e.src.charCodeAt(a + 1) !== 94) return !1;
		let s;
		for (s = a + 2; s < o; s++) {
			if (e.src.charCodeAt(s) === 32) return !1;
			if (e.src.charCodeAt(s) === 93) break;
		}
		if (s === a + 2 || s + 1 >= o || e.src.charCodeAt(++s) !== 58) return !1;
		if (i) return !0;
		s++, e.env.footnotes || (e.env.footnotes = {}), e.env.footnotes.refs || (e.env.footnotes.refs = {});
		let c = e.src.slice(a + 2, s - 2);
		e.env.footnotes.refs[`:${c}`] = -1;
		let l = new e.Token("footnote_reference_open", "", 1);
		l.meta = { label: c }, l.level = e.level++, e.tokens.push(l);
		let u = e.bMarks[t], d = e.tShift[t], f = e.sCount[t], p = e.parentType, m = s, h = e.sCount[t] + s - (e.bMarks[t] + e.tShift[t]), g = h;
		for (; s < o;) {
			let t = e.src.charCodeAt(s);
			if (n(t)) t === 9 ? g += 4 - g % 4 : g++;
			else break;
			s++;
		}
		e.tShift[t] = s - m, e.sCount[t] = g - h, e.bMarks[t] = m, e.blkIndent += 4, e.parentType = "footnote", e.sCount[t] < e.blkIndent && (e.sCount[t] += e.blkIndent), e.md.block.tokenize(e, t, r, !0), e.parentType = p, e.blkIndent -= 4, e.tShift[t] = d, e.sCount[t] = f, e.bMarks[t] = u;
		let _ = new e.Token("footnote_reference_close", "", -1);
		return _.level = --e.level, e.tokens.push(_), !0;
	}
	function i(e, n) {
		let r = e.posMax, i = e.pos;
		if (i + 2 >= r || e.src.charCodeAt(i) !== 94 || e.src.charCodeAt(i + 1) !== 91) return !1;
		let a = i + 2, o = t(e, i + 1);
		if (o < 0) return !1;
		if (!n) {
			e.env.footnotes || (e.env.footnotes = {}), e.env.footnotes.list || (e.env.footnotes.list = []);
			let t = e.env.footnotes.list.length, n = [];
			e.md.inline.parse(e.src.slice(a, o), e.md, e.env, n);
			let r = e.push("footnote_ref", "", 0);
			r.meta = { id: t }, e.env.footnotes.list[t] = {
				content: e.src.slice(a, o),
				tokens: n
			};
		}
		return e.pos = o + 1, e.posMax = r, !0;
	}
	function a(e, t) {
		let n = e.posMax, r = e.pos;
		if (r + 3 > n || !e.env.footnotes || !e.env.footnotes.refs || e.src.charCodeAt(r) !== 91 || e.src.charCodeAt(r + 1) !== 94) return !1;
		let i;
		for (i = r + 2; i < n; i++) {
			if (e.src.charCodeAt(i) === 32 || e.src.charCodeAt(i) === 10) return !1;
			if (e.src.charCodeAt(i) === 93) break;
		}
		if (i === r + 2 || i >= n) return !1;
		i++;
		let a = e.src.slice(r + 2, i - 1);
		if (e.env.footnotes.refs[`:${a}`] === void 0) return !1;
		if (!t) {
			e.env.footnotes.list || (e.env.footnotes.list = []);
			let t;
			e.env.footnotes.refs[`:${a}`] < 0 ? (t = e.env.footnotes.list.length, e.env.footnotes.list[t] = {
				label: a,
				count: 0
			}, e.env.footnotes.refs[`:${a}`] = t) : t = e.env.footnotes.refs[`:${a}`];
			let n = e.env.footnotes.list[t].count;
			e.env.footnotes.list[t].count++;
			let r = e.push("footnote_ref", "", 0);
			r.meta = {
				id: t,
				subId: n,
				label: a
			};
		}
		return e.pos = i, e.posMax = n, !0;
	}
	function o(e) {
		let t, n, r, i = !1, a = {};
		if (!e.env.footnotes || (e.tokens = e.tokens.filter(function(e) {
			return e.type === "footnote_reference_open" ? (i = !0, n = [], r = e.meta.label, !1) : e.type === "footnote_reference_close" ? (i = !1, a[":" + r] = n, !1) : (i && n.push(e), !i);
		}), !e.env.footnotes.list)) return;
		let o = e.env.footnotes.list;
		e.tokens.push(new e.Token("footnote_block_open", "", 1));
		for (let n = 0, r = o.length; n < r; n++) {
			let r = new e.Token("footnote_open", "", 1);
			if (r.meta = {
				id: n,
				label: o[n].label
			}, e.tokens.push(r), o[n].tokens) {
				t = [];
				let r = new e.Token("paragraph_open", "p", 1);
				r.block = !0, t.push(r);
				let i = new e.Token("inline", "", 0);
				i.children = o[n].tokens, i.content = o[n].content, t.push(i);
				let a = new e.Token("paragraph_close", "p", -1);
				a.block = !0, t.push(a);
			} else o[n].label && (t = a[`:${o[n].label}`]);
			t && (e.tokens = e.tokens.concat(t));
			let i;
			i = e.tokens[e.tokens.length - 1].type === "paragraph_close" ? e.tokens.pop() : null;
			let s = o[n].count > 0 ? o[n].count : 1;
			for (let t = 0; t < s; t++) {
				let r = new e.Token("footnote_anchor", "", 0);
				r.meta = {
					id: n,
					subId: t,
					label: o[n].label
				}, e.tokens.push(r);
			}
			i && e.tokens.push(i), e.tokens.push(new e.Token("footnote_close", "", -1));
		}
		e.tokens.push(new e.Token("footnote_block_close", "", -1));
	}
	e.block.ruler.before("reference", "footnote_def", r, { alt: ["paragraph", "reference"] }), e.inline.ruler.after("image", "footnote_inline", i), e.inline.ruler.after("footnote_inline", "footnote_ref", a), e.core.ruler.after("inline", "footnote_tail", o);
}
function we(e) {
	function t(e, t) {
		let n = e.pos, r = e.src.charCodeAt(n);
		if (t || r !== 43) return !1;
		let i = e.scanDelims(e.pos, !0), a = i.length, o = String.fromCharCode(r);
		if (a < 2) return !1;
		if (a % 2) {
			let t = e.push("text", "", 0);
			t.content = o, a--;
		}
		for (let t = 0; t < a; t += 2) {
			let n = e.push("text", "", 0);
			n.content = o + o, (i.can_open || i.can_close) && e.delimiters.push({
				marker: r,
				length: 0,
				jump: t / 2,
				token: e.tokens.length - 1,
				end: -1,
				open: i.can_open,
				close: i.can_close
			});
		}
		return e.pos += i.length, !0;
	}
	function n(e, t) {
		let n, r = [], i = t.length;
		for (let a = 0; a < i; a++) {
			let i = t[a];
			if (i.marker !== 43 || i.end === -1) continue;
			let o = t[i.end];
			n = e.tokens[i.token], n.type = "ins_open", n.tag = "ins", n.nesting = 1, n.markup = "++", n.content = "", n = e.tokens[o.token], n.type = "ins_close", n.tag = "ins", n.nesting = -1, n.markup = "++", n.content = "", e.tokens[o.token - 1].type === "text" && e.tokens[o.token - 1].content === "+" && r.push(o.token - 1);
		}
		for (; r.length;) {
			let t = r.pop(), i = t + 1;
			for (; i < e.tokens.length && e.tokens[i].type === "ins_close";) i++;
			i--, t !== i && (n = e.tokens[i], e.tokens[i] = e.tokens[t], e.tokens[t] = n);
		}
	}
	e.inline.ruler.before("emphasis", "ins", t), e.inline.ruler2.before("emphasis", "ins", function(e) {
		let t = e.tokens_meta, r = (e.tokens_meta || []).length;
		n(e, e.delimiters);
		for (let i = 0; i < r; i++) t[i] && t[i].delimiters && n(e, t[i].delimiters);
	});
}
function Te(e) {
	function t(e, t) {
		let n = e.pos, r = e.src.charCodeAt(n);
		if (t || r !== 61) return !1;
		let i = e.scanDelims(e.pos, !0), a = i.length, o = String.fromCharCode(r);
		if (a < 2) return !1;
		if (a % 2) {
			let t = e.push("text", "", 0);
			t.content = o, a--;
		}
		for (let t = 0; t < a; t += 2) {
			let n = e.push("text", "", 0);
			n.content = o + o, (i.can_open || i.can_close) && e.delimiters.push({
				marker: r,
				length: 0,
				jump: t / 2,
				token: e.tokens.length - 1,
				end: -1,
				open: i.can_open,
				close: i.can_close
			});
		}
		return e.pos += i.length, !0;
	}
	function n(e, t) {
		let n = [], r = t.length;
		for (let i = 0; i < r; i++) {
			let r = t[i];
			if (r.marker !== 61 || r.end === -1) continue;
			let a = t[r.end], o = e.tokens[r.token];
			o.type = "mark_open", o.tag = "mark", o.nesting = 1, o.markup = "==", o.content = "";
			let s = e.tokens[a.token];
			s.type = "mark_close", s.tag = "mark", s.nesting = -1, s.markup = "==", s.content = "", e.tokens[a.token - 1].type === "text" && e.tokens[a.token - 1].content === "=" && n.push(a.token - 1);
		}
		for (; n.length;) {
			let t = n.pop(), r = t + 1;
			for (; r < e.tokens.length && e.tokens[r].type === "mark_close";) r++;
			if (r--, t !== r) {
				let n = e.tokens[r];
				e.tokens[r] = e.tokens[t], e.tokens[t] = n;
			}
		}
	}
	e.inline.ruler.before("emphasis", "mark", t), e.inline.ruler2.before("emphasis", "mark", function(e) {
		let t, r = e.tokens_meta, i = (e.tokens_meta || []).length;
		for (n(e, e.delimiters), t = 0; t < i; t++) r[t] && r[t].delimiters && n(e, r[t].delimiters);
	});
}
var R = /\\([ \\!"#$%&'()*+,./:;<=>?@[\]^_`{|}~-])/g;
function Ee(e, t) {
	let n = e.posMax, r = e.pos;
	if (e.src.charCodeAt(r) !== 94 || t || r + 2 >= n) return !1;
	e.pos = r + 1;
	let i = !1;
	for (; e.pos < n;) {
		if (e.src.charCodeAt(e.pos) === 94) {
			i = !0;
			break;
		}
		e.md.inline.skipToken(e);
	}
	if (!i || r + 1 === e.pos) return e.pos = r, !1;
	let a = e.src.slice(r + 1, e.pos);
	if (a.match(/(^|[^\\])(\\\\)*\s/)) return e.pos = r, !1;
	e.posMax = e.pos, e.pos = r + 1;
	let o = e.push("sup_open", "sup", 1);
	o.markup = "^";
	let s = e.push("text", "", 0);
	s.content = a.replace(R, "$1");
	let c = e.push("sup_close", "sup", -1);
	return c.markup = "^", e.pos = e.posMax + 1, e.posMax = n, !0;
}
function De(e) {
	e.inline.ruler.after("emphasis", "sup", Ee);
}
var Oe = /* @__PURE__ */ he((/* @__PURE__ */ fe({ "../../node_modules/.pnpm/markdown-it-task-checkbox@1.0.6/node_modules/markdown-it-task-checkbox/index.js": ((e, t) => {
	t.exports = function(e, t) {
		t = Object.assign({}, {
			disabled: !0,
			divWrap: !1,
			divClass: "checkbox",
			idPrefix: "cbx_",
			ulClass: "task-list",
			liClass: "task-list-item"
		}, t), e.core.ruler.after("inline", "github-task-lists", function(e) {
			for (var o = e.tokens, s = 0, c = 2; c < o.length; c++) i(o, c) && (a(o[c], s, t, e.Token), s += 1, n(o[c - 2], "class", t.liClass), n(o[r(o, c - 2)], "class", t.ulClass));
		});
	};
	function n(e, t, n) {
		var r = e.attrIndex(t), i = [t, n];
		r < 0 ? e.attrPush(i) : e.attrs[r] = i;
	}
	function r(e, t) {
		for (var n = e[t].level - 1, r = t - 1; r >= 0; r--) if (e[r].level === n) return r;
		return -1;
	}
	function i(e, t) {
		return d(e[t]) && f(e[t - 1]) && p(e[t - 2]) && m(e[t]);
	}
	function a(e, t, n, r) {
		var i = n.idPrefix + t;
		e.children[0].content = e.children[0].content.slice(3), e.children.unshift(s(i, r)), e.children.push(c(r)), e.children.unshift(o(e, i, n, r)), n.divWrap && (e.children.unshift(l(n, r)), e.children.push(u(r)));
	}
	function o(e, t, n, r) {
		var i = new r("checkbox_input", "input", 0);
		return i.attrs = [["type", "checkbox"], ["id", t]], /^\[[xX]\][ \u00A0]/.test(e.content) === !0 && i.attrs.push(["checked", "true"]), n.disabled === !0 && i.attrs.push(["disabled", "true"]), i;
	}
	function s(e, t) {
		var n = new t("label_open", "label", 1);
		return n.attrs = [["for", e]], n;
	}
	function c(e) {
		return new e("label_close", "label", -1);
	}
	function l(e, t) {
		var n = new t("checkbox_open", "div", 0);
		return n.attrs = [["class", e.divClass]], n;
	}
	function u(e) {
		return new e("checkbox_close", "div", -1);
	}
	function d(e) {
		return e.type === "inline";
	}
	function f(e) {
		return e.type === "paragraph_open";
	}
	function p(e) {
		return e.type === "list_item_open";
	}
	function m(e) {
		return /^\[[xX \u00A0]\][ \u00A0]/.test(e.content);
	}
}) }))(), 1), ke = 161, Ae = 1114109, je = [
	161,
	161,
	164,
	164,
	167,
	168,
	170,
	170,
	173,
	174,
	176,
	180,
	182,
	186,
	188,
	191,
	198,
	198,
	208,
	208,
	215,
	216,
	222,
	225,
	230,
	230,
	232,
	234,
	236,
	237,
	240,
	240,
	242,
	243,
	247,
	250,
	252,
	252,
	254,
	254,
	257,
	257,
	273,
	273,
	275,
	275,
	283,
	283,
	294,
	295,
	299,
	299,
	305,
	307,
	312,
	312,
	319,
	322,
	324,
	324,
	328,
	331,
	333,
	333,
	338,
	339,
	358,
	359,
	363,
	363,
	462,
	462,
	464,
	464,
	466,
	466,
	468,
	468,
	470,
	470,
	472,
	472,
	474,
	474,
	476,
	476,
	593,
	593,
	609,
	609,
	708,
	708,
	711,
	711,
	713,
	715,
	717,
	717,
	720,
	720,
	728,
	731,
	733,
	733,
	735,
	735,
	768,
	879,
	913,
	929,
	931,
	937,
	945,
	961,
	963,
	969,
	1025,
	1025,
	1040,
	1103,
	1105,
	1105,
	8208,
	8208,
	8211,
	8214,
	8216,
	8217,
	8220,
	8221,
	8224,
	8226,
	8228,
	8231,
	8240,
	8240,
	8242,
	8243,
	8245,
	8245,
	8251,
	8251,
	8254,
	8254,
	8308,
	8308,
	8319,
	8319,
	8321,
	8324,
	8364,
	8364,
	8451,
	8451,
	8453,
	8453,
	8457,
	8457,
	8467,
	8467,
	8470,
	8470,
	8481,
	8482,
	8486,
	8486,
	8491,
	8491,
	8531,
	8532,
	8539,
	8542,
	8544,
	8555,
	8560,
	8569,
	8585,
	8585,
	8592,
	8601,
	8632,
	8633,
	8658,
	8658,
	8660,
	8660,
	8679,
	8679,
	8704,
	8704,
	8706,
	8707,
	8711,
	8712,
	8715,
	8715,
	8719,
	8719,
	8721,
	8721,
	8725,
	8725,
	8730,
	8730,
	8733,
	8736,
	8739,
	8739,
	8741,
	8741,
	8743,
	8748,
	8750,
	8750,
	8756,
	8759,
	8764,
	8765,
	8776,
	8776,
	8780,
	8780,
	8786,
	8786,
	8800,
	8801,
	8804,
	8807,
	8810,
	8811,
	8814,
	8815,
	8834,
	8835,
	8838,
	8839,
	8853,
	8853,
	8857,
	8857,
	8869,
	8869,
	8895,
	8895,
	8978,
	8978,
	9312,
	9449,
	9451,
	9547,
	9552,
	9587,
	9600,
	9615,
	9618,
	9621,
	9632,
	9633,
	9635,
	9641,
	9650,
	9651,
	9654,
	9655,
	9660,
	9661,
	9664,
	9665,
	9670,
	9672,
	9675,
	9675,
	9678,
	9681,
	9698,
	9701,
	9711,
	9711,
	9733,
	9734,
	9737,
	9737,
	9742,
	9743,
	9756,
	9756,
	9758,
	9758,
	9792,
	9792,
	9794,
	9794,
	9824,
	9825,
	9827,
	9829,
	9831,
	9834,
	9836,
	9837,
	9839,
	9839,
	9886,
	9887,
	9919,
	9919,
	9926,
	9933,
	9935,
	9939,
	9941,
	9953,
	9955,
	9955,
	9960,
	9961,
	9963,
	9969,
	9972,
	9972,
	9974,
	9977,
	9979,
	9980,
	9982,
	9983,
	10045,
	10045,
	10102,
	10111,
	11094,
	11097,
	12872,
	12879,
	57344,
	63743,
	65024,
	65039,
	65533,
	65533,
	127232,
	127242,
	127248,
	127277,
	127280,
	127337,
	127344,
	127373,
	127375,
	127376,
	127387,
	127404,
	917760,
	917999,
	983040,
	1048573,
	1048576,
	1114109
], Me = 12288, Ne = 65510, Pe = [
	12288,
	12288,
	65281,
	65376,
	65504,
	65510
], Fe = 8361, Ie = 65518, Le = [
	8361,
	8361,
	65377,
	65470,
	65474,
	65479,
	65482,
	65487,
	65490,
	65495,
	65498,
	65500,
	65512,
	65518
], Re = 32, ze = 10630, Be = [
	32,
	126,
	162,
	163,
	165,
	166,
	172,
	172,
	175,
	175,
	10214,
	10221,
	10629,
	10630
], Ve = 4352, He = 262141, z = [
	4352,
	4447,
	8986,
	8987,
	9001,
	9002,
	9193,
	9196,
	9200,
	9200,
	9203,
	9203,
	9725,
	9726,
	9748,
	9749,
	9776,
	9783,
	9800,
	9811,
	9855,
	9855,
	9866,
	9871,
	9875,
	9875,
	9889,
	9889,
	9898,
	9899,
	9917,
	9918,
	9924,
	9925,
	9934,
	9934,
	9940,
	9940,
	9962,
	9962,
	9970,
	9971,
	9973,
	9973,
	9978,
	9978,
	9981,
	9981,
	9989,
	9989,
	9994,
	9995,
	10024,
	10024,
	10060,
	10060,
	10062,
	10062,
	10067,
	10069,
	10071,
	10071,
	10133,
	10135,
	10160,
	10160,
	10175,
	10175,
	11035,
	11036,
	11088,
	11088,
	11093,
	11093,
	11904,
	11929,
	11931,
	12019,
	12032,
	12245,
	12272,
	12287,
	12289,
	12350,
	12353,
	12438,
	12441,
	12543,
	12549,
	12591,
	12593,
	12686,
	12688,
	12773,
	12783,
	12830,
	12832,
	12871,
	12880,
	42124,
	42128,
	42182,
	43360,
	43388,
	44032,
	55203,
	63744,
	64255,
	65040,
	65049,
	65072,
	65106,
	65108,
	65126,
	65128,
	65131,
	94176,
	94180,
	94192,
	94198,
	94208,
	101589,
	101631,
	101662,
	101760,
	101874,
	110576,
	110579,
	110581,
	110587,
	110589,
	110590,
	110592,
	110882,
	110898,
	110898,
	110928,
	110930,
	110933,
	110933,
	110948,
	110951,
	110960,
	111355,
	119552,
	119638,
	119648,
	119670,
	126980,
	126980,
	127183,
	127183,
	127374,
	127374,
	127377,
	127386,
	127488,
	127490,
	127504,
	127547,
	127552,
	127560,
	127568,
	127569,
	127584,
	127589,
	127744,
	127776,
	127789,
	127797,
	127799,
	127868,
	127870,
	127891,
	127904,
	127946,
	127951,
	127955,
	127968,
	127984,
	127988,
	127988,
	127992,
	128062,
	128064,
	128064,
	128066,
	128252,
	128255,
	128317,
	128331,
	128334,
	128336,
	128359,
	128378,
	128378,
	128405,
	128406,
	128420,
	128420,
	128507,
	128591,
	128640,
	128709,
	128716,
	128716,
	128720,
	128722,
	128725,
	128728,
	128732,
	128735,
	128747,
	128748,
	128756,
	128764,
	128992,
	129003,
	129008,
	129008,
	129292,
	129338,
	129340,
	129349,
	129351,
	129535,
	129648,
	129660,
	129664,
	129674,
	129678,
	129734,
	129736,
	129736,
	129741,
	129756,
	129759,
	129770,
	129775,
	129784,
	131072,
	196605,
	196608,
	262141
], Ue = (e, t) => {
	let n = 0, r = Math.floor(e.length / 2) - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = i * 2;
		if (t < e[a]) r = i - 1;
		else if (t > e[a + 1]) n = i + 1;
		else return !0;
	}
	return !1;
}, We = 19968, [Ge, Ke] = /* @__PURE__ */ qe(z);
function qe(e) {
	let t = e[0], n = e[1];
	for (let r = 0; r < e.length; r += 2) {
		let i = e[r], a = e[r + 1];
		if (We >= i && We <= a) return [i, a];
		a - i > n - t && (t = i, n = a);
	}
	return [t, n];
}
var Je = (e) => e < ke || e > Ae ? !1 : Ue(je, e), Ye = (e) => e < Me || e > Ne ? !1 : Ue(Pe, e), Xe = (e) => e < Fe || e > Ie ? !1 : Ue(Le, e), Ze = (e) => e < Re || e > ze ? !1 : Ue(Be, e), Qe = (e) => e >= Ge && e <= Ke ? !0 : e < Ve || e > He ? !1 : Ue(z, e);
function $e(e) {
	return Je(e) ? "ambiguous" : Ye(e) ? "fullwidth" : Xe(e) ? "halfwidth" : Ze(e) ? "narrow" : Qe(e) ? "wide" : "neutral";
}
function et(e) {
	if (!Number.isSafeInteger(e)) throw TypeError(`Expected a code point, got \`${typeof e}\`.`);
}
function tt(e) {
	return et(e), $e(e);
}
function nt(e) {
	return /^\p{Emoji_Presentation}/u.test(String.fromCodePoint(e));
}
function rt(e) {
	if (e < 4352) return !1;
	switch (tt(e)) {
		case "fullwidth":
		case "halfwidth": return !0;
		case "wide": return !nt(e);
		case "narrow": return !1;
		case "ambiguous": return null;
		case "neutral": return /^\p{sc=Hangul}/u.test(String.fromCodePoint(e));
	}
}
function it(e, t) {
	return rt(e) ?? (t === 65025 && n(e));
	function n(e) {
		return e === 8216 || e === 8217 || e === 8220 || e === 8221;
	}
}
function at(e) {
	return rt(e) ?? (917760 <= e && e <= 917999);
}
function ot(e) {
	return rt(e) ?? !1;
}
function st(e) {
	return e >= 65024 && e <= 65038;
}
function ct(e) {
	let t = e.inline.State;
	class n extends t {
		scanDelims(t, n) {
			let r = this.posMax, i = this.src.charCodeAt(t), [a, o] = v(this.src, t), s = a, c = null;
			st(a) && (c = v(this.src, o)[0], /^\p{Zs}/u.test(String.fromCodePoint(c)) || (s = c));
			let l = t;
			for (; l < r && this.src.charCodeAt(l) === i;) l++;
			let u = l - t, d = l < r ? this.src.codePointAt(l) : 32, f = e.utils.isWhiteSpace(s), p = e.utils.isWhiteSpace(d);
			if (f || p) return {
				can_open: !p,
				can_close: !f,
				length: u
			};
			let m = e.utils.isMdAsciiPunct(s) || e.utils.isPunctChar(String.fromCodePoint(s)), h = e.utils.isMdAsciiPunct(d) || e.utils.isPunctChar(String.fromCodePoint(d)), g = m, _ = h;
			if (n) {
				let e = ot(d) || (c === null ? at(a) : it(c, a));
				g ||= e || !h, _ ||= e || !m;
			}
			return {
				can_open: g,
				can_close: _,
				length: u
			};
			function v(e, t) {
				if (t <= 0) return [32, -1];
				let n = e.charCodeAt(t - 1);
				if ((n & 64512) != 56320) return [n, t - 1];
				let r = e.codePointAt(t - 2);
				return r > 65535 ? [r, t - 2] : [n, t - 1];
			}
		}
	}
	e.inline.State = n;
}
var lt = /* @__PURE__ */ new Map([
	[0, 65533],
	[128, 8364],
	[130, 8218],
	[131, 402],
	[132, 8222],
	[133, 8230],
	[134, 8224],
	[135, 8225],
	[136, 710],
	[137, 8240],
	[138, 352],
	[139, 8249],
	[140, 338],
	[142, 381],
	[145, 8216],
	[146, 8217],
	[147, 8220],
	[148, 8221],
	[149, 8226],
	[150, 8211],
	[151, 8212],
	[152, 732],
	[153, 8482],
	[154, 353],
	[155, 8250],
	[156, 339],
	[158, 382],
	[159, 376]
]);
function ut(e) {
	return e >= 55296 && e <= 57343 || e > 1114111 ? 65533 : lt.get(e) ?? e;
}
function dt(e) {
	let t = atob(e), n = t.length & -2, r = new Uint16Array(n / 2);
	for (let e = 0, i = 0; e < n; e += 2) {
		let n = t.charCodeAt(e), a = t.charCodeAt(e + 1);
		r[i++] = n | a << 8;
	}
	return r;
}
var ft = /* @__PURE__ */ dt("QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IAAOA12J/c8iFvaxBhAAhOVGFjZGZnbG1vcHFzdHV4owOlA6kDsAO/A8IDxgPNA9ID8gP9AwEEFAQeBCAEJQRHAEphSAA7gNAA0EBjAHUAdABlADuAyQDJQIABYWl5ALYDuQO+A/Ihb24aYXIAYwA7gMoAykAtZG8AdAAWYXIAAOA12AjdcgBhAHYAZQA7gMgAyEDlIm1lbnQAoAgiAAFhcNYD2QNjAHIAEmF0AHkAUwLhAwAAAADpA20lYWxsU3F1YXJlAACg+yVlJ3J5U21hbGxTcXVhcmUAAKCrJQABZ3D2A/kDbwBuABhhZgAA4DXYPN3zImlsb26VY3UAAAFhaQYEDgRsAFSgdSppImxkZQAAoEIi7CNpYnJpdW0AoMwhAAFjaRgEGwRyAACgMCFtAACgcyphAJdjbQBsADuAywDLQAABaXApBC0E8yF0cwCgAyLvJG5lbnRpYWxFAKBHIYACY2Zpb3MAPQQ/BEMEXQRyBHkAJGRyAADgNdgJ3WwibGVkAFMCTAQAAAAAVARtJWFsbFNxdWFyZQAAoPwlZSdyeVNtYWxsU3F1YXJlAACgqiVwA2UEAABpBAAAAABtBGYAAOA12D3dwSFsbACgACLyI2llcnRyZgCgMSFjAPIAcQQABkpUYWJjZGZnb3JzdIgEiwSOBJMElwSkBKcEqwStBLIE5QTqBGMAeQADZDuAPgA+QO0hbWFkoJMD3GNyImV2ZQAeYYABZWl5AJ0EoASjBOQhaWwiYXIAYwAcYRNkbwB0ACBhcgAA4DXYCt0AoNkicABmAADgNdg+3eUiYXRlcgADRUZHTFNUvwTIBM8E1QTZBOAEcSJ1YWwATKBlIuUhc3MAoNsidSRsbEVxdWFsAACgZyJyI2VhdGVyAACgoirlIXNzAKB3IuwkYW50RXF1YWwAoH4qaSJsZGUAAKBzImMAcgAA4DXYotwAoGsiAARBYWNmaW9zdfkE/QQFBQgFCwUTBSIFKwVSIkRjeQAqZAABY3QBBQQFZQBrAMdiXmDpIXJjJGFyAACgDCFsJWJlcnRTcGFjZQAAoAsh8AEYBQAAGwVmAACgDSHpJXpvbnRhbExpbmUAoAAlAAFjdCYFKAXyABIF8iFvayZhbQBwAEQBMQU5BW8AdwBuAEgAdQBtAPAAAAFxInVhbAAAoE8iAAdFSk9hY2RmZ21ub3N0dVMFVgVZBVwFYwVtBXAFcwV6BZAFtgXFBckFzQVjAHkAFWTsIWlnMmFjAHkAAWRjAHUAdABlADuAzQDNQAABaXlnBWwFcgBjADuAzgDOQBhkbwB0ADBhcgAAoBEhcgBhAHYAZQA7gMwAzEAAoREhYXB/BYsFAAFjZ4MFhQVyACphaSNuYXJ5SQAAoEghbABpAGUA8wD6AvQBlQUAAKUFZaAsIgABZ3KaBZ4F8iFhbACgKyLzI2VjdGlvbgCgwiJpI3NpYmxlAAABQ1SsBbEFbyJtbWEAAKBjIGkibWVzAACgYiCAAWdwdAC8Bb8FwwVvAG4ALmFmAADgNdhA3WEAmWNjAHIAAKAQIWkibGRlAChh6wHSBQAA1QVjAHkABmRsADuAzwDPQIACY2Zvc3UA4QXpBe0F8gX9BQABaXnlBegFcgBjADRhGWRyAADgNdgN3XAAZgAA4DXYQd3jAfcFAAD7BXIAAOA12KXc8iFjeQhk6yFjeQRkgANISmFjZm9zAAwGDwYSBhUGHQYhBiYGYwB5ACVkYwB5AAxk8CFwYZpjAAFleRkGHAbkIWlsNmEaZHIAAOA12A7dcABmAADgNdhC3WMAcgAA4DXYptyABUpUYWNlZmxtb3N0AD0GQAZDBl4GawZkB2gHcAd0B80H2gdjAHkACWQ7gDwAPECAAmNtbnByAEwGTwZSBlUGWwb1IXRlOWHiIWRhm2NnAACg6ifsI2FjZXRyZgCgEiFyAACgniGAAWFleQBkBmcGagbyIW9uPWHkIWlsO2EbZAABZnNvBjQHdAAABUFDREZSVFVWYXKABp4GpAbGBssG3AYDByEHwQIqBwABbnKEBowGZyVsZUJyYWNrZXQAAKDoJ/Ihb3cAoZAhQlKTBpcGYQByAACg5CHpJGdodEFycm93AKDGIWUjaWxpbmcAAKAII28A9QGqBgAAsgZiJWxlQnJhY2tldAAAoOYnbgDUAbcGAAC+BmUkZVZlY3RvcgAAoGEp5SJjdG9yQqDDIWEAcgAAoFkpbCJvb3IAAKAKI2kiZ2h0AAABQVbSBtcGciJyb3cAAKCUIeUiY3RvcgCgTikAAWVy4AbwBmUAAKGjIkFW5gbrBnIicm93AACgpCHlImN0b3IAoFopaSNhbmdsZQBCorIi+wYAAAAA/wZhAHIAAKDPKXEidWFsAACgtCJwAIABRFRWAAoHEQcYB+8kd25WZWN0b3IAoFEpZSRlVmVjdG9yAACgYCnlImN0b3JCoL8hYQByAACgWCnlImN0b3JCoLwhYQByAACgUilpAGcAaAB0AGEAcgByAG8A9wDMAnMAAANFRkdMU1Q/B0cHTgdUB1gHXwfxJXVhbEdyZWF0ZXIAoNoidSRsbEVxdWFsAACgZiJyI2VhdGVyAACgdiLlIXNzAKChKuwkYW50RXF1YWwAoH0qaSJsZGUAAKByInIAAOA12A/dZaDYIuYjdGFycm93AKDaIWkiZG90AD9hgAFucHcAege1B7kHZwAAAkxSbHKCB5QHmwerB+UhZnQAAUFSiAeNB3Iicm93AACg9SfpJGdodEFycm93AKD3J+kkZ2h0QXJyb3cAoPYn5SFmdAABYXLcAqEHaQBnAGgAdABhAHIAcgBvAPcA5wJpAGcAaAB0AGEAcgByAG8A9wDuAmYAAOA12EPdZQByAAABTFK/B8YHZSRmdEFycm93AACgmSHpJGdodEFycm93AKCYIYABY2h0ANMH1QfXB/IAWgYAoLAh8iFva0FhAKBqIgAEYWNlZmlvc3XpB+wH7gf/BwMICQgOCBEIcAAAoAUpeQAcZAABZGzyB/kHaSR1bVNwYWNlAACgXyBsI2ludHJmAACgMyFyAADgNdgQ3e4jdXNQbHVzAKATInAAZgAA4DXYRN1jAPIA/gecY4AESmFjZWZvc3R1ACEIJAgoCDUIgQiFCDsKQApHCmMAeQAKZGMidXRlAENhgAFhZXkALggxCDQI8iFvbkdh5CFpbEVhHWSAAWdzdwA7CGEIfQjhInRpdmWAAU1UVgBECEwIWQhlJWRpdW1TcGFjZQAAoAsgaABpAAABY25SCFMIawBTAHAAYQBjAOUASwhlAHIAeQBUAGgAaQDuAFQI9CFlZAABR0xnCHUIcgBlAGEAdABlAHIARwByAGUAYQB0AGUA8gDrBGUAcwBzAEwAZQBzAPMA2wdMImluZQAKYHIAAOA12BHdAAJCbnB0jAiRCJkInAhyImVhawAAoGAgwiZyZWFraW5nU3BhY2WgYGYAAKAVIUOq7CqzCMIIzQgAAOcIGwkAAAAAAAAtCQAAbwkAAIcJAACdCcAJGQoAADQKAAFvdbYIvAjuI2dydWVudACgYiJwIkNhcAAAoG0ibyh1YmxlVmVydGljYWxCYXIAAKAmIoABbHF4ANII1wjhCOUibWVudACgCSL1IWFsVKBgImkibGRlAADgQiI4A2kic3RzAACgBCJyI2VhdGVyAACjbyJFRkdMU1T1CPoIAgkJCQ0JFQlxInVhbAAAoHEidSRsbEVxdWFsAADgZyI4A3IjZWF0ZXIAAOBrIjgD5SFzcwCgeSLsJGFudEVxdWFsAOB+KjgDaSJsZGUAAKB1IvUhbXBEASAJJwnvI3duSHVtcADgTiI4A3EidWFsAADgTyI4A2UAAAFmczEJRgn0JFRyaWFuZ2xlQqLqIj0JAAAAAEIJYQByAADgzyk4A3EidWFsAACg7CJzAICibiJFR0xTVABRCVYJXAlhCWkJcSJ1YWwAAKBwInIjZWF0ZXIAAKB4IuUhc3MA4GoiOAPsJGFudEVxdWFsAOB9KjgDaSJsZGUAAKB0IuUic3RlZAABR0x1CX8J8iZlYXRlckdyZWF0ZXIA4KIqOAPlI3NzTGVzcwDgoSo4A/IjZWNlZGVzAKGAIkVTjwmVCXEidWFsAADgryo4A+wkYW50RXF1YWwAoOAiAAFlaaAJqQl2JmVyc2VFbGVtZW50AACgDCLnJWh0VHJpYW5nbGVCousitgkAAAAAuwlhAHIAAODQKTgDcSJ1YWwAAKDtIgABcXXDCeAJdSNhcmVTdQAAAWJwywnVCfMhZXRF4I8iOANxInVhbAAAoOIi5SJyc2V0ReCQIjgDcSJ1YWwAAKDjIoABYmNwAOYJ8AkNCvMhZXRF4IIi0iBxInVhbAAAoIgi4yJlZWRzgKGBIkVTVAD6CQAKBwpxInVhbAAA4LAqOAPsJGFudEVxdWFsAKDhImkibGRlAADgfyI4A+UicnNldEXggyLSIHEidWFsAACgiSJpImxkZQCAoUEiRUZUACIKJwouCnEidWFsAACgRCJ1JGxsRXF1YWwAAKBHImkibGRlAACgSSJlJXJ0aWNhbEJhcgAAoCQiYwByAADgNdip3GkAbABkAGUAO4DRANFAnWMAB0VhY2RmZ21vcHJzdHV2XgphCmgKcgp2CnoKgQqRCpYKqwqtCrsKyArNCuwhaWdSYWMAdQB0AGUAO4DTANNAAAFpeWwKcQpyAGMAO4DUANRAHmRiImxhYwBQYXIAAOA12BLdcgBhAHYAZQA7gNIA0kCAAWFlaQCHCooKjQpjAHIATGFnAGEAqWNjInJvbgCfY3AAZgAA4DXYRt3lI25DdXJseQABRFGeCqYKbyV1YmxlUXVvdGUAAKAcIHUib3RlAACgGCAAoFQqAAFjbLEKtQpyAADgNdiq3GEAcwBoADuA2ADYQGkAbAHACsUKZABlADuA1QDVQGUAcwAAoDcqbQBsADuA1gDWQGUAcgAAAUJQ0wrmCgABYXLXCtoKcgAAoD4gYQBjAAABZWvgCuIKAKDeI2UAdAAAoLQjYSVyZW50aGVzaXMAAKDcI4AEYWNmaGlsb3JzAP0KAwsFCwkLCwsMCxELIwtaC3IjdGlhbEQAAKACInkAH2RyAADgNdgT3WkApmOgY/Ujc01pbnVzsWAAAWlwFQsgC24AYwBhAHIAZQBwAGwAYQBuAOUACgVmAACgGSGAobsqZWlvACoLRQtJC+MiZWRlc4CheiJFU1QANAs5C0ALcSJ1YWwAAKCvKuwkYW50RXF1YWwAoHwiaSJsZGUAAKB+Im0AZQAAoDMgAAFkcE0LUQv1IWN0AKAPIm8jcnRpb24AYaA3ImwAAKAdIgABY2leC2ILcgAA4DXYq9yoYwACVWZvc2oLbwtzC3cLTwBUADuAIgAiQHIAAOA12BTdcABmAACgGiFjAHIAAOA12KzcAAZCRWFjZWZoaW9yc3WPC5MLlwupC7YL2AvbC90LhQyTDJoMowzhIXJyAKAQKUcAO4CuAK5AgAFjbnIAnQugC6ML9SF0ZVRhZwAAoOsncgB0oKAhbAAAoBYpgAFhZXkArwuyC7UL8iFvblhh5CFpbFZhIGR2oBwhZSJyc2UAAAFFVb8LzwsAAWxxwwvIC+UibWVudACgCyL1JGlsaWJyaXVtAKDLIXAmRXF1aWxpYnJpdW0AAKBvKXIAAKAcIW8AoWPnIWh0AARBQ0RGVFVWYewLCgwQDDIMNwxeDHwM9gIAAW5y8Av4C2clbGVCcmFja2V0AACg6SfyIW93AKGSIUJM/wsDDGEAcgAAoOUhZSRmdEFycm93AACgxCFlI2lsaW5nAACgCSNvAPUBFgwAAB4MYiVsZUJyYWNrZXQAAKDnJ24A1AEjDAAAKgxlJGVWZWN0b3IAAKBdKeUiY3RvckKgwiFhAHIAAKBVKWwib29yAACgCyMAAWVyOwxLDGUAAKGiIkFWQQxGDHIicm93AACgpiHlImN0b3IAoFspaSNhbmdsZQBCorMiVgwAAAAAWgxhAHIAAKDQKXEidWFsAACgtSJwAIABRFRWAGUMbAxzDO8kd25WZWN0b3IAoE8pZSRlVmVjdG9yAACgXCnlImN0b3JCoL4hYQByAACgVCnlImN0b3JCoMAhYQByAACgUykAAXB1iQyMDGYAAKAdIe4kZEltcGxpZXMAoHAp6SRnaHRhcnJvdwCg2yEAAWNongyhDHIAAKAbIQCgsSHsJGVEZWxheWVkAKD0KYAGSE9hY2ZoaW1vcXN0dQC/DMgMzAzQDOIM5gwKDQ0NFA0ZDU8NVA1YDQABQ2PDDMYMyCFjeSlkeQAoZEYiVGN5ACxkYyJ1dGUAWmEAorwqYWVpedgM2wzeDOEM8iFvbmBh5CFpbF5hcgBjAFxhIWRyAADgNdgW3e8hcnQAAkRMUlXvDPYM/QwEDW8kd25BcnJvdwAAoJMhZSRmdEFycm93AACgkCHpJGdodEFycm93AKCSIXAjQXJyb3cAAKCRIechbWGjY+EkbGxDaXJjbGUAoBgicABmAADgNdhK3XICHw0AAAAAIg10AACgGiLhIXJlgKGhJUlTVQAqDTINSg3uJXRlcnNlY3Rpb24AoJMidQAAAWJwNw1ADfMhZXRFoI8icSJ1YWwAAKCRIuUicnNldEWgkCJxInVhbAAAoJIibiJpb24AAKCUImMAcgAA4DXYrtxhAHIAAKDGIgACYmNtcF8Nag2ODZANc6DQImUAdABFoNAicSJ1YWwAAKCGIgABY2huDYkNZSJlZHMAgKF7IkVTVAB4DX0NhA1xInVhbAAAoLAq7CRhbnRFcXVhbACgfSJpImxkZQAAoH8iVABoAGEA9ADHCwCgESIAodEiZXOVDZ8NciJzZXQARaCDInEidWFsAACghyJlAHQAAKDRIoAFSFJTYWNmaGlvcnMAtQ27Db8NyA3ODdsN3w3+DRgOHQ4jDk8AUgBOADuA3gDeQMEhREUAoCIhAAFIY8MNxg1jAHkAC2R5ACZkAAFidcwNzQ0JYKRjgAFhZXkA1A3XDdoN8iFvbmRh5CFpbGJhImRyAADgNdgX3QABZWnjDe4N8gHoDQAA7Q3lImZvcmUAoDQiYQCYYwABY27yDfkNayNTcGFjZQAA4F8gCiDTInBhY2UAoAkg7CFkZYChPCJFRlQABw4MDhMOcSJ1YWwAAKBDInUkbGxFcXVhbAAAoEUiaSJsZGUAAKBIInAAZgAA4DXYS93pI3BsZURvdACg2yAAAWN0Jw4rDnIAAOA12K/c8iFva2Zh4QpFDlYOYA5qDgAAbg5yDgAAAAAAAAAAAAB5DnwOqA6zDgAADg8RDxYPGg8AAWNySA5ODnUAdABlADuA2gDaQHIAb6CfIeMhaXIAoEkpcgDjAVsOAABdDnkADmR2AGUAbGEAAWl5Yw5oDnIAYwA7gNsA20AjZGIibGFjAHBhcgAA4DXYGN1yAGEAdgBlADuA2QDZQOEhY3JqYQABZGl/Dp8OZQByAAABQlCFDpcOAAFhcokOiw5yAF9gYQBjAAABZWuRDpMOAKDfI2UAdAAAoLUjYSVyZW50aGVzaXMAAKDdI28AbgBQoMMi7CF1cwCgjiIAAWdwqw6uDm8AbgByYWYAAOA12EzdAARBREVUYWRwc78O0g7ZDuEOBQPqDvMOBw9yInJvdwDCoZEhyA4AAMwOYQByAACgEilvJHduQXJyb3cAAKDFIW8kd25BcnJvdwAAoJUhcSV1aWxpYnJpdW0AAKBuKWUAZQBBoKUiciJyb3cAAKClIW8AdwBuAGEAcgByAG8A9wAQA2UAcgAAAUxS+Q4AD2UkZnRBcnJvdwAAoJYh6SRnaHRBcnJvdwCglyFpAGyg0gNvAG4ApWPpIW5nbmFjAHIAAOA12LDcaSJsZGUAaGFtAGwAO4DcANxAgAREYmNkZWZvc3YALQ8xDzUPNw89D3IPdg97D4AP4SFzaACgqyJhAHIAAKDrKnkAEmThIXNobKCpIgCg5ioAAWVyQQ9DDwCgwSKAAWJ0eQBJD00Paw9hAHIAAKAWIGmgFiDjIWFsAAJCTFNUWA9cD18PZg9hAHIAAKAjIukhbmV8YGUkcGFyYXRvcgAAoFgnaSJsZGUAAKBAItQkaGluU3BhY2UAoAogcgAA4DXYGd1wAGYAAOA12E3dYwByAADgNdix3GQiYXNoAACgqiKAAmNlZm9zAI4PkQ+VD5kPng/pIXJjdGHkIWdlAKDAInIAAOA12BrdcABmAADgNdhO3WMAcgAA4DXYstwAAmZpb3OqD64Prw+0D3IAAOA12BvdnmNwAGYAAOA12E/dYwByAADgNdiz3IAEQUlVYWNmb3N1AMgPyw/OD9EP2A/gD+QP6Q/uD2MAeQAvZGMAeQAHZGMAeQAuZGMAdQB0AGUAO4DdAN1AAAFpedwP3w9yAGMAdmErZHIAAOA12BzdcABmAADgNdhQ3WMAcgAA4DXYtNxtAGwAeGEABEhhY2RlZm9z/g8BEAUQDRAQEB0QIBAkEGMAeQAWZGMidXRlAHlhAAFheQkQDBDyIW9ufWEXZG8AdAB7YfIBFRAAABwQbwBXAGkAZAB0AOgAVAhhAJZjcgAAoCghcABmAACgJCFjAHIAAOA12LXc4QtCEEkQTRAAAGcQbRByEAAAAAAAAAAAeRCKEJcQ8hD9EAAAGxEhETIROREAAD4RYwB1AHQAZQA7gOEA4UByImV2ZQADYYCiPiJFZGl1eQBWEFkQWxBgEGUQAOA+IjMDAKA/InIAYwA7gOIA4kB0AGUAO4C0ALRAMGRsAGkAZwA7gOYA5kByoGEgAOA12B7dcgBhAHYAZQA7gOAA4EAAAWVwfBCGEAABZnCAEIQQ8yF5bQCgNSHoAIMQaABhALFjAAFhcI0QWwAAAWNskRCTEHIAAWFnAACgPypkApwQAAAAALEQAKInImFkc3ajEKcQqRCuEG4AZAAAoFUqAKBcKmwib3BlAACgWCoAoFoqAKMgImVsbXJzersQvRDAEN0Q5RDtEACgpCllAACgICJzAGQAYaAhImEEzhDQENIQ1BDWENgQ2hDcEACgqCkAoKkpAKCqKQCgqykAoKwpAKCtKQCgrikAoK8pdAB2oB8iYgBkoL4iAKCdKQABcHTpEOwQaAAAoCIixWDhIXJyAKB8IwABZ3D1EPgQbwBuAAVhZgAA4DXYUt0Ao0giRWFlaW9wBxEJEQ0RDxESERQRAKBwKuMhaXIAoG8qAKBKImQAAKBLInMAJ2DyIW94ZaBIIvEADhFpAG4AZwA7gOUA5UCAAWN0eQAmESoRKxFyAADgNdi23CpgbQBwAGWgSCLxAPgBaQBsAGQAZQA7gOMA40BtAGwAO4DkAORAAAFjaUERRxFvAG4AaQBuAPQA6AFuAHQAAKARKgAITmFiY2RlZmlrbG5vcHJzdWQRaBGXEZ8RpxGrEdIR1hErEjASexKKEn0RThNbE3oTbwB0AACg7SoAAWNybBGJEWsAAAJjZXBzdBF4EX0RghHvIW5nAKBMInAjc2lsb24A9mNyImltZQAAoDUgaQBtAGWgPSJxAACgzSJ2AY0RkRFlAGUAAKC9ImUAZABnoAUjZQAAoAUjcgBrAHSgtSPiIXJrAKC2IwABb3mjEaYRbgDnAHcRMWTxIXVvAKAeIIACY21wcnQAtBG5Eb4RwRHFEeEhdXPloDUi5ABwInR5dgAAoLApcwDpAH0RbgBvAPUA6gCAAWFodwDLEcwRzhGyYwCgNiHlIWVuAKBsInIAAOA12B/dZwCAA2Nvc3R1dncA4xHyEQUSEhIhEiYSKRKAAWFpdQDpEesR7xHwAKMFcgBjAACg7yVwAACgwyKAAWRwdAD4EfwRABJvAHQAAKAAKuwhdXMAoAEqaSJtZXMAAKACKnECCxIAAAAADxLjIXVwAKAGKmEAcgAAoAUm8iNpYW5nbGUAAWR1GhIeEu8hd24AoL0lcAAAoLMlcCJsdXMAAKAEKmUA5QBCD+UAkg9hInJvdwAAoA0pgAFha28ANhJoEncSAAFjbjoSZRJrAIABbHN0AEESRxJNEm8jemVuZ2UAAKDrKXEAdQBhAHIA5QBcBPIjaWFuZ2xlgKG0JWRscgBYElwSYBLvIXduAKC+JeUhZnQAoMIlaSJnaHQAAKC4JWsAAKAjJLEBbRIAAHUSsgFxEgAAcxIAoJIlAKCRJTQAAKCTJWMAawAAoIglAAFlb38ShxJx4D0A5SD1IWl2AOBhIuUgdAAAoBAjAAJwdHd4kRKVEpsSnxJmAADgNdhT3XSgpSJvAG0AAKClIvQhaWUAoMgiAAZESFVWYmRobXB0dXayEsES0RLgEvcS+xIKExoTHxMjEygTNxMAAkxSbHK5ErsSvRK/EgCgVyUAoFQlAKBWJQCgUyUAolAlRFVkdckSyxLNEs8SAKBmJQCgaSUAoGQlAKBnJQACTFJsctgS2hLcEt4SAKBdJQCgWiUAoFwlAKBZJQCjUSVITFJobHLrEu0S7xLxEvMS9RIAoGwlAKBjJQCgYCUAoGslAKBiJQCgXyVvAHgAAKDJKQACTFJscgITBBMGEwgTAKBVJQCgUiUAoBAlAKAMJQCiACVEVWR1EhMUExYTGBMAoGUlAKBoJQCgLCUAoDQlaSJudXMAAKCfIuwhdXMAoJ4iaSJtZXMAAKCgIgACTFJsci8TMRMzEzUTAKBbJQCgWCUAoBglAKAUJQCjAiVITFJobHJCE0QTRhNIE0oTTBMAoGolAKBhJQCgXiUAoDwlAKAkJQCgHCUAAWV2UhNVE3YA5QD5AGIAYQByADuApgCmQAACY2Vpb2ITZhNqE24TcgAA4DXYt9xtAGkAAKBPIG0A5aA9IogRbAAAoVwAYmh0E3YTAKDFKfMhdWIAoMgnbAF+E4QTbABloCIgdAAAoCIgcAAAoU4iRWWJE4sTAKCuKvGgTyI8BeEMqRMAAN8TABQDFB8UAAAjFDQUAAAAAIUUAAAAAI0UAAAAANcU4xT3FPsUAACIFQAAlhWAAWNwcgCuE7ET1RP1IXRlB2GAoikiYWJjZHMAuxO/E8QTzhPSE24AZAAAoEQqciJjdXAAAKBJKgABYXXIE8sTcAAAoEsqcAAAoEcqbwB0AACgQCoA4CkiAP4AAWVv2RPcE3QAAKBBIO4ABAUAAmFlaXXlE+8T9RP4E/AB6hMAAO0TcwAAoE0qbwBuAA1hZABpAGwAO4DnAOdAcgBjAAlhcABzAHOgTCptAACgUCpvAHQAC2GAAWRtbgAIFA0UEhRpAGwAO4C4ALhAcCJ0eXYAAKCyKXQAAIGiADtlGBQZFKJAcgBkAG8A9ABiAXIAAOA12CDdgAFjZWkAKBQqFDIUeQBHZGMAawBtoBMn4SFyawCgEyfHY3IAAKPLJUVjZWZtcz8UQRRHFHcUfBSAFACgwykAocYCZWxGFEkUcQAAoFciZQBhAlAUAAAAAGAUciJyb3cAAAFsclYUWhTlIWZ0AKC6IWkiZ2h0AACguyGAAlJTYWNkAGgUaRRrFG8UcxSuYACgyCRzAHQAAKCbIukhcmMAoJoi4SFzaACgnSJuImludAAAoBAqaQBkAACg7yrjIWlyAKDCKfUhYnN1oGMmaQB0AACgYybsApMUmhS2FAAAwxRvAG4AZaA6APGgVCKrAG0CnxQAAAAAoxRhAHSgLABAYAChASJmbKcUqRTuABMNZQAAAW14rhSyFOUhbnQAoAEiZQDzANIB5wG6FAAAwBRkoEUibwB0AACgbSpuAPQAzAGAAWZyeQDIFMsUzhQA4DXYVN1vAOQA1wEAgakAO3MeAdMUcgAAoBchAAFhb9oU3hRyAHIAAKC1IXMAcwAAoBcnAAFjdeYU6hRyAADgNdi43AABYnDuFPIUZaDPKgCg0SploNAqAKDSKuQhb3QAoO8igANkZWxwcnZ3AAYVEBUbFSEVRBVlFYQV4SFycgABbHIMFQ4VAKA4KQCgNSlwAhYVAAAAABkVcgAAoN4iYwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWlsN2E6ZHIAAOA12CjdciJlZW4AOGFjAHkARWRjAHkAXGRwAGYAAOA12FzdYwByAADgNdjA3IALQUJFSGFiY2RlZmdoamxtbm9wcnN0dXYAXhxtHHEcdRx5HN8cBx0dHTwd3B3tHfEdAR4EHh0eLB5FHrwewx7hHgkfPR9LH4ABYXJ0AGQcZxxpHHIA8gBvB/IAxQLhIWlsAKAbKeEhcnIAoA4pZ6BmIgCgiyphAHIAAKBiKWMJjRwAAJAcAACVHAAAAAAAAAAAAACZHJwcAACmHKgcrRwAANIc9SF0ZTph7SJwdHl2AKC0KXIAYQDuAFoG4iFkYbtjZwAAoegnZGyhHKMcAKCRKeUAiwYAoIUqdQBvADuAqwCrQHIAgKOQIWJmaGxwc3QAuhy/HMIcxBzHHMoczhxmoOQhcwAAoB8pcwAAoB0p6wCyGnAAAKCrIWwAAKA5KWkAbQAAoHMpbAAAoKIhAKGrKmFl1hzaHGkAbAAAoBkpc6CtKgDgrSoA/oABYWJyAOUc6RztHHIAcgAAoAwpcgBrAACgcicAAWFr8Rz4HGMAAAFla/Yc9xx7YFtgAAFlc/wc/hwAoIspbAAAAWR1Ax0FHQCgjykAoI0pAAJhZXV5Dh0RHRodHB3yIW9uPmEAAWRpFR0YHWkAbAA8YewAowbiAPccO2QAAmNxcnMkHScdLB05HWEAAKA2KXUAbwDyoBwgqhEAAWR1MB00HeghYXIAoGcpcyJoYXIAAKBLKWgAAKCyIQCiZCJmZ3FzRB1FB5Qdnh10AIACYWhscnQATh1WHWUdbB2NHXIicm93AHSgkCFhAOkAzxxhI3Jwb29uAAABZHVeHWId7yF3bgCgvSFwAACgvCHlJGZ0YXJyb3dzAKDHIWkiZ2h0AIABYWhzAHUdex2DHXIicm93APOglCGdBmEAcgBwAG8AbwBuAPMAzgtxAHUAaQBnAGEAcgByAG8A9wBlGugkcmVldGltZXMAoMsi8aFkIk0HAACaHWwAYQBuAPQAXgcAon0qY2Rnc6YdqR2xHbcdYwAAoKgqbwB0AG+gfypyoIEqAKCDKmXg2iIA/nMAAKCTKoACYWRlZ3MAwB3GHcod1h3ZHXAAcAByAG8A+ACmHG8AdAAAoNYicQAAAWdxzx3SHXQA8gBGB2cAdADyAHQcdADyAFMHaQDtAGMHgAFpbHIA4h3mHeod8yFodACgfClvAG8A8gDKBgDgNdgp3UWgdiIAoJEqYQH1Hf4dcgAAAWR1YB35HWygvCEAoGopbABrAACghCVjAHkAWWQAomoiYWNodAweDx4VHhkecgDyAGsdbwByAG4AZQDyAGAW4SFyZACgaylyAGkAAKD6JQABaW8hHiQe5CFvdEBh9SFzdGGgsCPjIWhlAKCwIwACRWFlczMeNR48HkEeAKBoInAAcKCJKvIhb3gAoIkqcaCHKvGghyo0HmkAbQAAoOYiAARhYm5vcHR3elIeXB5fHoUelh6mHqsetB4AAW5yVh5ZHmcAAKDsJ3IAAKD9IXIA6wCwBmcAgAFsbXIAZh52Hnse5SFmdAABYXKIB2weaQBnAGgAdABhAHIAcgBvAPcAkwfhInBzdG8AoPwnaQBnAGgAdABhAHIAcgBvAPcAmgdwI2Fycm93AAABbHKNHpEeZQBmAPQAxhxpImdodAAAoKwhgAFhZmwAnB6fHqIecgAAoIUpAOA12F3ddQBzAACgLSppIm1lcwAAoDQqYQGvHrMecwB0AACgFyLhAIoOZaHKJbkeRhLuIWdlAKDKJWEAcgBsoCgAdAAAoJMpgAJhY2htdADMHs8e1R7bHt0ecgDyAJ0GbwByAG4AZQDyANYWYQByAGSgyyEAoG0pAKAOIHIAaQAAoL8iAANhY2hpcXTrHu8e1QfzHv0eBh/xIXVvAKA5IHIAAOA12MHcbQDloXIi+h4AAPweAKCNKgCgjyoAAWJ19xwBH28AcqAYIACgGiDyIW9rQmEAhDwAO2NkaGlscXJCBhcfxh0gHyQfKB8sHzEfAAFjaRsfHR8AoKYqcgAAoHkqcgBlAOUAkx3tIWVzAKDJIuEhcnIAoHYpdSJlc3QAAKB7KgABUGk1HzkfYQByAACglillocMlAgdfEnIAAAFkdUIfRx9zImhhcgAAoEop6CFhcgCgZikAAWVuTx9WH3IjdG5lcXEAAOBoIgD+xQBUHwAHRGFjZGVmaGlsbm9wc3VuH3Ifoh+rH68ftx+7H74f5h/uH/MfBwj/HwsgxCFvdACgOiIAAmNscHJ5H30fiR+eH3IAO4CvAK9AAAFldIEfgx8AoEImZaAgJ3MAZQAAoCAnc6CmIXQAbwCAoaYhZGx1AJQfmB+cH28AdwDuAHkDZQBmAPQA6gbwAOkO6yFlcgCgriUAAW95ph+qH+0hbWEAoCkqPGThIXNoAKAUIOElc3VyZWRhbmdsZQCgISJyAADgNdgq3W8AAKAnIYABY2RuAMQfyR/bH3IAbwA7gLUAtUBhoiMi0B8AANMf1x9zAPQAKxFpAHIAAKDwKm8AdAA7gLcAt0B1AHMA4qESIh4TAADjH3WgOCIAoCoqYwHqH+0fcAAAoNsq8gB+GnAAbAB1APMACAgAAWRw9x/7H+UhbHMAoKciZgAA4DXYXt0AAWN0AyAHIHIAAOA12MLc8CFvcwCgPiJsobwDECAVIPQiaW1hcACguCJhAPAAEyAADEdMUlZhYmNkZWZnaGlqbG1vcHJzdHV2dzwgRyBmIG0geSCqILgg2iDeIBEhFSEyIUMhTSFQIZwhnyHSIQAiIyKLIrEivyIUIwABZ3RAIEMgAODZIjgD9uBrItIgBwmAAWVsdABNIF8gYiBmAHQAAAFhclMgWCByInJvdwAAoM0h6SRnaHRhcnJvdwCgziEA4NgiOAP24Goi0iBfCekkZ2h0YXJyb3cAoM8hAAFEZHEgdSDhIXNoAKCvIuEhc2gAoK4igAJiY25wdACCIIYgiSCNIKIgbABhAACgByL1IXRlRGFnAADgICLSIACiSSJFaW9wlSCYIJwgniAA4HAqOANkAADgSyI4A3MASWFyAG8A+AAyCnUAcgBhoG4mbADzoG4mmwjzAa8gAACzIHAAO4CgAKBAbQBwAOXgTiI4AyoJgAJhZW91eQDBIMogzSDWINkg8AHGIAAAyCAAoEMqbwBuAEhh5CFpbEZhbgBnAGSgRyJvAHQAAOBtKjgDcAAAoEIqPWThIXNoAKATIACjYCJBYWRxc3jpIO0g+SD+IAIhDCFyAHIAAKDXIXIAAAFocvIg9SBrAACgJClvoJch9wAGD28AdAAA4FAiOAN1AGkA9gC7CAABZWkGIQohYQByAACgKCntAN8I6SFzdPOgBCLlCHIAAOA12CvdAAJFZXN0/wgcISshLiHxoXEiIiEAABMJ8aFxIgAJAAAnIWwAYQBuAPQAEwlpAO0AGQlyoG8iAKBvIoABQWFwADghOyE/IXIA8gBeIHIAcgAAoK4hYQByAACg8ipzogsiSiEAAAAAxwtkoPwiAKD6ImMAeQBaZIADQUVhZGVzdABcIV8hYiFmIWkhkyGWIXIA8gBXIADgZiI4A3IAcgAAoJohcgAAoCUggKFwImZxcwBwIYQhjiF0AAABYXJ1IXohcgByAG8A9wBlIWkAZwBoAHQAYQByAHIAbwD3AD4h8aFwImAhAACKIWwAYQBuAPQAZwlz4H0qOAMAoG4iaQDtAG0JcqBuImkA5aDqIkUJaQDkADoKAAFwdKMhpyFmAADgNdhf3YCBrAA7aW4AriGvIcchrEBuAIChCSJFZHYAtyG6Ib8hAOD5IjgDbwB0AADg9SI4A+EB1gjEIcYhAKD3IgCg9iJpAHagDCLhAagJzyHRIQCg/iIAoP0igAFhb3IA2CHsIfEhcgCAoSYiYXN0AOAh5SHpIWwAbABlAOwAywhsAADg/SrlIADgAiI4A2wiaW50AACgFCrjoYAi9yEAAPohdQDlAJsJY+CvKjgDZaCAIvEAkwkAAkFhaXQHIgoiFyIeInIA8gBsIHIAcgAAoZshY3cRIhQiAOAzKTgDAOCdITgDZyRodGFycm93AACgmyFyAGkA5aDrIr4JgANjaGltcHF1AC8iPCJHIpwhTSJQIloigKGBImNlcgA2Iv0JOSJ1AOUABgoA4DXYw9zvIXJ0bQKdIQAAAABEImEAcgDhAOEhbQBloEEi8aBEIiYKYQDyAMsIcwB1AAABYnBWIlgi5QDUCeUA3wmAAWJjcABgInMieCKAoYQiRWVzAGci7glqIgDgxSo4A2UAdABl4IIi0iBxAPGgiCJoImMAZaCBIvEA/gmAoYUiRWVzAH8iFgqCIgDgxio4A2UAdABl4IMi0iBxAPGgiSKAIgACZ2lscpIilCKaIpwi7AAMCWwAZABlADuA8QDxQOcAWwlpI2FuZ2xlAAABbHKkIqoi5SFmdGWg6iLxAEUJaSJnaHQAZaDrIvEAvgltoL0DAKEjAGVzuCK8InIAbwAAoBYhcAAAoAcggARESGFkZ2lscnMAziLSItYi2iLeIugi7SICIw8j4SFzaACgrSLhIXJyAKAEKXAAAOBNItIg4SFzaACgrCIAAWV04iLlIgDgZSLSIADgPgDSIG4iZmluAACg3imAAUFldADzIvci+iJyAHIAAKACKQDgZCLSIHLgPADSIGkAZQAA4LQi0iAAAUF0BiMKI3IAcgAAoAMp8iFpZQDgtSLSIGkAbQAA4Dwi0iCAAUFhbgAaIx4jKiNyAHIAAKDWIXIAAAFociMjJiNrAACgIylvoJYh9wD/DuUhYXIAoCcpUxJqFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVCMAAF4jaSN/I4IjjSOeI8AUAAAAAKYjwCMAANoj3yMAAO8jHiQvJD8kRCQAAWNzVyNsFHUAdABlADuA8wDzQAABaXlhI2cjcgBjoJoiO4D0APRAPmSAAmFiaW9zAHEjdCN3I3EBeiNzAOgAdhTsIWFjUWF2AACgOCrvIWxkAKC8KewhaWdTYQABY3KFI4kjaQByAACgvykA4DXYLN1vA5QjAAAAAJYjAACcI24A22JhAHYAZQA7gPIA8kAAoMEpAAFibaEjjAphAHIAAKC1KQACYWNpdKwjryO6I70jcgDyAFkUAAFpcrMjtiNyAACgvinvIXNzAKC7KW4A5QDZCgCgwCmAAWFlaQDFI8gjyyNjAHIATWFnAGEAyWOAAWNkbgDRI9Qj1iPyIW9uv2MAoLYpdQDzAHgBcABmAADgNdhg3YABYWVsAOQj5yPrI3IAAKC3KXIAcAAAoLkpdQDzAHwBAKMoImFkaW9zdvkj/CMPJBMkFiQbJHIA8gBeFIChXSplZm0AAyQJJAwkcgBvoDQhZgAAoDQhO4CqAKpAO4C6ALpA5yFvZgCgtiJyAACgVipsIm9wZQAAoFcqAKBbKoABY2xvACMkJSQrJPIACCRhAHMAaAA7gPgA+EBsAACgmCJpAGwBMyQ4JGQAZQA7gPUA9UBlAHMAYaCXInMAAKA2Km0AbAA7gPYA9kDiIWFyAKA9I+EKXiQAAHokAAB8JJQkAACYJKkkAAAAALUkEQsAAPAkAAAAAAQleiUAAIMlcgCAoSUiYXN0AGUkbyQBCwCBtgA7bGokayS2QGwAZQDsABgDaQJ1JAAAAAB4JG0AAKDzKgCg/Sp5AD9kcgCAAmNpbXB0AIUkiCSLJJkSjyRuAHQAJWBvAGQALmBpAGwAAKAwIOUhbmsAoDEgcgAA4DXYLd2AAWltbwCdJKAkpCR2oMYD1WNtAGEA9AD+B24AZQAAoA4m9KHAA64kAAC0JGMjaGZvcmsAAKDUItZjAAFhdbgkxCRuAAABY2u9JMIkawBooA8hAKAOIfYAaRpzAACkKwBhYmNkZW1zdNMkIRPXJNsk4STjJOck6yTjIWlyAKAjKmkAcgAAoCIqAAFvdYsW3yQAoCUqAKByKm4AO4CxALFAaQBtAACgJip3AG8AAKAnKoABaXB1APUk+iT+JO4idGludACgFSpmAADgNdhh3W4AZAA7gKMAo0CApHoiRWFjZWlub3N1ABMlFSUYJRslTCVRJVklSSV1JQCgsypwAACgtyp1AOUAPwtjoK8qgKJ6ImFjZW5zACclLSU0JTYlSSVwAHAAcgBvAPgAFyV1AHIAbAB5AGUA8QA/C/EAOAuAAWFlcwA8JUElRSXwInByb3gAoLkqcQBxAACgtSppAG0AAKDoImkA7QBEC20AZQDzoDIgIguAAUVhcwBDJVclRSXwAEAlgAFkZnAATwtfJXElgAFhbHMAZSVpJW0l7CFhcgCgLiPpIW5lAKASI/UhcmYAoBMjdKAdIu8AWQvyIWVsAKCwIgABY2l9JYElcgAA4DXYxdzIY24iY3NwAACgCCAAA2Zpb3BzdZElKxuVJZolnyWkJXIAAOA12C7dcABmAADgNdhi3XIiaW1lAACgVyBjAHIAAOA12MbcgAFhZW8AqiW6JcAldAAAAWVpryW2JXIAbgBpAG8AbgDzABkFbgB0AACgFipzAHQAZaA/APEACRj0AG0LgApBQkhhYmNkZWZoaWxtbm9wcnN0dXgA4yXyJfYl+iVpJpAmpia9JtUm5ib4JlonaCdxJ3UnnietJ7EnyCfiJ+cngAFhcnQA6SXsJe4lcgDyAJkM8gD6AuEhaWwAoBwpYQByAPIA3BVhAHIAAKBkKYADY2RlbnFydAAGJhAmEyYYJiYmKyZaJgABZXUKJg0mAOA9IjEDdABlAFVhaQDjACAN7SJwdHl2AKCzKWcAgKHpJ2RlbAAgJiImJCYAoJIpAKClKeUA9wt1AG8AO4C7ALtAcgAApZIhYWJjZmhscHN0dz0mQCZFJkcmSiZMJk4mUSZVJlgmcAAAoHUpZqDlIXMAAKAgKQCgMylzAACgHinrALka8ACVHmwAAKBFKWkAbQAAoHQpbAAAoKMhAKCdIQABYWleJmImaQBsAACgGilvAG6gNiJhAGwA8wB2C4ABYWJyAG8mciZ2JnIA8gAvEnIAawAAoHMnAAFha3omgSZjAAABZWt/JoAmfWBdYAABZXOFJocmAKCMKWwAAAFkdYwmjiYAoI4pAKCQKQACYWV1eZcmmiajJqUm8iFvbllhAAFkaZ4moSZpAGwAV2HsAA8M4gCAJkBkAAJjbHFzrSawJrUmuiZhAACgNylkImhhcgAAoGkpdQBvAPKgHSCjAWgAAKCzIYABYWNnAMMm0iaUC2wAgKEcIWlwcwDLJs4migxuAOUAoAxhAHIA9ADaC3QAAKCtJYABaWxyANsm3ybjJvMhaHQAoH0pbwBvAPIANgwA4DXYL90AAWFv6ib1JnIAAAFkde8m8SYAoMEhbKDAIQCgbCl2oMED8WOAAWducwD+Jk4nUCdoAHQAAANhaGxyc3QKJxInISc1Jz0nRydyInJvdwB0oJIhYQDpAFYmYSNycG9vbgAAAWR1GiceJ28AdwDuAPAmcAAAoMAh5SFmdAABYWgnJy0ncgByAG8AdwDzAAkMYQByAHAAbwBvAG4A8wATBGklZ2h0YXJyb3dzAACgySFxAHUAaQBnAGEAcgByAG8A9wBZJugkcmVldGltZXMAoMwiZwDaYmkAbgBnAGQAbwB0AHMAZQDxABwYgAFhaG0AYCdjJ2YncgDyAAkMYQDyABMEAKAPIG8idXN0AGGgsSPjIWhlAKCxI+0haWQAoO4qAAJhYnB0fCeGJ4knmScAAW5ygCeDJ2cAAKDtJ3IAAKD+IXIA6wAcDIABYWZsAI8nkieVJ3IAAKCGKQDgNdhj3XUAcwAAoC4qaSJtZXMAAKA1KgABYXCiJ6gncgBnoCkAdAAAoJQp7yJsaW50AKASKmEAcgDyADwnAAJhY2hxuCe8J6EMwCfxIXVvAKA6IHIAAOA12MfcAAFidYAmxCdvAPKgGSCoAYABaGlyAM4n0ifWJ3IAZQDlAE0n7SFlcwCgyiJpAIChuSVlZmwAXAxjEt4n9CFyaQCgzinsInVoYXIAoGgpAKAeIWENBSgJKA0oSyhVKIYoAACLKLAoAAAAAOMo5ygAABApJCkxKW0pcSmHKaYpAACYKgAAAACxKmMidXRlAFthcQB1AO8ABR+ApHsiRWFjZWlucHN5ABwoHignKCooLygyKEEoRihJKACgtCrwASMoAAAlKACguCpvAG4AYWF1AOUAgw1koLAqaQBsAF9hcgBjAF1hgAFFYXMAOCg6KD0oAKC2KnAAAKC6KmkAbQAAoOki7yJsaW50AKATKmkA7QCIDUFkbwB0AGKixSKRFgAAAABTKACgZiqAA0FhY21zdHgAYChkKG8ocyh1KHkogihyAHIAAKDYIXIAAAFocmkoayjrAJAab6CYIfcAzAd0ADuApwCnQGkAO2D3IWFyAKApKW0AAAFpbn4ozQBuAHUA8wDOAHQAAKA2J3IA7+A12DDdIxkAAmFjb3mRKJUonSisKHIAcAAAoG8mAAFoeZkonChjAHkASWRIZHIAdABtAqUoAAAAAKgoaQDkAFsPYQByAGEA7ABsJDuArQCtQAABZ22zKLsobQBhAAChwwNmdroouijCY4CjPCJkZWdsbnByAMgozCjPKNMo1yjaKN4obwB0AACgairxoEMiCw5FoJ4qAKCgKkWgnSoAoJ8qZQAAoEYi7CF1cwCgJCrhIXJyAKByKWEAcgDyAPwMAAJhZWl07Sj8KAEpCCkAAWxz8Sj4KGwAcwBlAHQAbQDpAH8oaABwAACgMyrwImFyc2wAoOQpAAFkbFoPBSllAACgIyNloKoqc6CsKgDgrCoA/oABZmxwABUpGCkfKfQhY3lMZGKgLwBhoMQpcgAAoD8jZgAA4DXYZN1hAAABZHIoKRcDZQBzAHWgYCZpAHQAAKBgJoABY3N1ADYpRilhKQABYXU6KUApcABzoJMiAOCTIgD+cABzoJQiAOCUIgD+dQAAAWJwSylWKQChjyJlcz4NUCllAHQAZaCPIvEAPw0AoZAiZXNIDVspZQB0AGWgkCLxAEkNAKGhJWFmZilbBHIAZQFrKVwEAKChJWEAcgDyAAMNAAJjZW10dyl7KX8pgilyAADgNdjI3HQAbQDuAM4AaQDsAAYpYQByAOYAVw0AAWFyiimOKXIA5qAGJhESAAFhbpIpoylpImdodAAAAWVwmSmgKXAAcwBpAGwAbwDuANkXaADpAKAkcwCvYIACYmNtbnAArin8KY4NJSooKgCkgiJFZGVtbnByc7wpvinCKcgpzCnUKdgp3CkAoMUqbwB0AACgvSpkoIYibwB0AACgwyr1IWx0AKDBKgABRWXQKdIpAKDLKgCgiiLsIXVzAKC/KuEhcnIAoHkpgAFlaXUA4inxKfQpdAAAoYIiZW7oKewpcQDxoIYivSllAHEA8aCKItEpbQAAoMcqAAFicPgp+ikAoNUqAKDTKmMAgKJ7ImFjZW5zAAcqDSoUKhYqRihwAHAAcgBvAPgAIyh1AHIAbAB5AGUA8QCDDfEAfA2AAWFlcwAcKiIqPShwAHAAcgBvAPgAPChxAPEAOShnAACgaiYApoMiMTIzRWRlaGxtbnBzPCo/KkIqRSpHKlIqWCpjKmcqaypzKncqO4C5ALlAO4CyALJAO4CzALNAAKDGKgABb3NLKk4qdAAAoL4qdQBiAACg2CpkoIcibwB0AACgxCpzAAABb3VdKmAqbAAAoMknYgAAoNcq4SFycgCgeyn1IWx0AKDCKgABRWVvKnEqAKDMKgCgiyLsIXVzAKDAKoABZWl1AH0qjCqPKnQAAKGDImVugyqHKnEA8aCHIkYqZQBxAPGgiyJwKm0AAKDIKgABYnCTKpUqAKDUKgCg1iqAAUFhbgCdKqEqrCpyAHIAAKDZIXIAAAFocqYqqCrrAJUab6CZIfcAxQf3IWFyAKAqKWwAaQBnADuA3wDfQOELzyrZKtwq6SrsKvEqAAD1KjQrAAAAAAAAAAAAAEwrbCsAAHErvSsAAAAAAADRK3IC1CoAAAAA2CrnIWV0AKAWI8RjcgDrAOUKgAFhZXkA4SrkKucq8iFvbmVh5CFpbGNhQmRvAPQAIg5sInJlYwAAoBUjcgAA4DXYMd0AAmVpa2/7KhIrKCsuK/IBACsAAAkrZQAAATRm6g0EK28AcgDlAOsNYQBzorgDECsAAAAAEit5AG0A0WMAAWNuFislK2sAAAFhcxsrIStwAHAAcgBvAPgAFw5pAG0AAKA8InMA8AD9DQABYXMsKyEr8AAXDnIAbgA7gP4A/kDsATgrOyswG2QA5QBnAmUAcwCAgdcAO2JkAEMrRCtJK9dAYaCgInIAAKAxKgCgMCqAAWVwcwBRK1MraSvhAAkh4qKkIlsrXysAAAAAYytvAHQAAKA2I2kAcgAAoPEqb+A12GXdcgBrAACg2irhAHgociJpbWUAAKA0IIABYWlwAHYreSu3K2QA5QC+DYADYWRlbXBzdACFK6MrmiunK6wrsCuzK24iZ2xlAACitSVkbHFykCuUK5ornCvvIXduAKC/JeUhZnRloMMl8QACBwCgXCJpImdodABloLkl8QBdDG8AdAAAoOwlaSJudXMAAKA6KuwhdXMAoDkqYgAAoM0p6SFtZQCgOyrlInppdW0AoOIjgAFjaHQAwivKK80rAAFyecYrySsA4DXYydxGZGMAeQBbZPIhb2tnYQABaW/UK9creAD0ANERaCJlYWQAAAFsct4r5ytlAGYAdABhAHIAcgBvAPcAXQbpJGdodGFycm93AKCgIQAJQUhhYmNkZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg"), pt;
(function(e) {
	e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.FLAG13 = 8192] = "FLAG13", e[e.BRANCH_LENGTH = 8064] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE";
})(pt ||= {});
var B;
(function(e) {
	e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_F = 102] = "LOWER_F", e[e.LOWER_X = 120] = "LOWER_X", e[e.LOWER_Z = 122] = "LOWER_Z", e[e.UPPER_A = 65] = "UPPER_A", e[e.UPPER_F = 70] = "UPPER_F", e[e.UPPER_Z = 90] = "UPPER_Z";
})(B ||= {});
var mt = 32;
function ht(e) {
	return e >= B.ZERO && e <= B.NINE;
}
function gt(e) {
	return e >= B.UPPER_A && e <= B.UPPER_F || e >= B.LOWER_A && e <= B.LOWER_F;
}
function _t(e) {
	return e >= B.UPPER_A && e <= B.UPPER_Z || e >= B.LOWER_A && e <= B.LOWER_Z || ht(e);
}
function vt(e) {
	return e === B.EQUALS || _t(e);
}
var yt;
(function(e) {
	e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity";
})(yt ||= {});
var bt;
(function(e) {
	e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
})(bt ||= {});
var V = class {
	decodeTree;
	emitCodePoint;
	errors;
	constructor(e, t, n) {
		this.decodeTree = e, this.emitCodePoint = t, this.errors = n;
	}
	state = yt.EntityStart;
	consumed = 1;
	result = 0;
	treeIndex = 0;
	excess = 1;
	decodeMode = bt.Strict;
	runConsumed = 0;
	startEntity(e) {
		this.decodeMode = e, this.state = yt.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1, this.runConsumed = 0;
	}
	write(e, t) {
		switch (this.state) {
			case yt.EntityStart: return e.charCodeAt(t) === B.NUM ? (this.state = yt.NumericStart, this.consumed += 1, this.stateNumericStart(e, t + 1)) : (this.state = yt.NamedEntity, this.stateNamedEntity(e, t));
			case yt.NumericStart: return this.stateNumericStart(e, t);
			case yt.NumericDecimal: return this.stateNumericDecimal(e, t);
			case yt.NumericHex: return this.stateNumericHex(e, t);
			case yt.NamedEntity: return this.stateNamedEntity(e, t);
		}
	}
	stateNumericStart(e, t) {
		return t >= e.length ? -1 : (e.charCodeAt(t) | mt) === B.LOWER_X ? (this.state = yt.NumericHex, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = yt.NumericDecimal, this.stateNumericDecimal(e, t));
	}
	stateNumericHex(e, t) {
		for (; t < e.length;) {
			let n = e.charCodeAt(t);
			if (ht(n) || gt(n)) {
				let e = n <= B.NINE ? n - B.ZERO : (n | mt) - B.LOWER_A + 10;
				this.result = this.result * 16 + e, this.consumed++, t++;
			} else return this.emitNumericEntity(n, 3);
		}
		return -1;
	}
	stateNumericDecimal(e, t) {
		for (; t < e.length;) {
			let n = e.charCodeAt(t);
			if (ht(n)) this.result = this.result * 10 + (n - B.ZERO), this.consumed++, t++;
			else return this.emitNumericEntity(n, 2);
		}
		return -1;
	}
	emitNumericEntity(e, t) {
		if (this.consumed <= t) return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
		if (e === B.SEMI) this.consumed += 1;
		else if (this.decodeMode === bt.Strict) return 0;
		return this.emitCodePoint(ut(this.result), this.consumed), this.errors && (e !== B.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
	}
	stateNamedEntity(e, t) {
		let { decodeTree: n } = this, r = n[this.treeIndex], i = (r & pt.VALUE_LENGTH) >> 14;
		for (; t < e.length;) {
			if (i === 0 && (r & pt.FLAG13) !== 0) {
				let a = (r & pt.BRANCH_LENGTH) >> 7;
				if (this.runConsumed === 0) {
					let n = r & pt.JUMP_TABLE;
					if (e.charCodeAt(t) !== n) return this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
					t++, this.excess++, this.runConsumed++;
				}
				for (; this.runConsumed < a;) {
					if (t >= e.length) return -1;
					let r = this.runConsumed - 1, i = n[this.treeIndex + 1 + (r >> 1)], a = r % 2 == 0 ? i & 255 : i >> 8 & 255;
					if (e.charCodeAt(t) !== a) return this.runConsumed = 0, this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
					t++, this.excess++, this.runConsumed++;
				}
				this.runConsumed = 0, this.treeIndex += 1 + (a >> 1), r = n[this.treeIndex], i = (r & pt.VALUE_LENGTH) >> 14;
			}
			if (t >= e.length) break;
			let a = e.charCodeAt(t);
			if (a === B.SEMI && i !== 0 && (r & pt.FLAG13) !== 0) return this.emitNamedEntityData(this.treeIndex, i, this.consumed + this.excess);
			if (this.treeIndex = St(n, r, this.treeIndex + Math.max(1, i), a), this.treeIndex < 0) return this.result === 0 || this.decodeMode === bt.Attribute && (i === 0 || vt(a)) ? 0 : this.emitNotTerminatedNamedEntity();
			if (r = n[this.treeIndex], i = (r & pt.VALUE_LENGTH) >> 14, i !== 0) {
				if (a === B.SEMI) return this.emitNamedEntityData(this.treeIndex, i, this.consumed + this.excess);
				this.decodeMode !== bt.Strict && (r & pt.FLAG13) === 0 && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
			}
			t++, this.excess++;
		}
		return -1;
	}
	emitNotTerminatedNamedEntity() {
		let { result: e, decodeTree: t } = this, n = (t[e] & pt.VALUE_LENGTH) >> 14;
		return this.emitNamedEntityData(e, n, this.consumed), this.errors?.missingSemicolonAfterCharacterReference(), this.consumed;
	}
	emitNamedEntityData(e, t, n) {
		let { decodeTree: r } = this;
		return this.emitCodePoint(t === 1 ? r[e] & ~(pt.VALUE_LENGTH | pt.FLAG13) : r[e + 1], n), t === 3 && this.emitCodePoint(r[e + 2], n), n;
	}
	end() {
		switch (this.state) {
			case yt.NamedEntity: return this.result !== 0 && (this.decodeMode !== bt.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
			case yt.NumericDecimal: return this.emitNumericEntity(0, 2);
			case yt.NumericHex: return this.emitNumericEntity(0, 3);
			case yt.NumericStart: return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
			case yt.EntityStart: return 0;
		}
	}
};
function xt(e) {
	let t = "", n = new V(e, (e) => t += String.fromCodePoint(e));
	return function(e, r) {
		let i = 0, a = 0;
		for (; (a = e.indexOf("&", a)) >= 0;) {
			t += e.slice(i, a), n.startEntity(r);
			let o = n.write(e, a + 1);
			if (o < 0) {
				i = a + n.end();
				break;
			}
			i = a + o, a = o === 0 ? i + 1 : i;
		}
		let o = t + e.slice(i);
		return t = "", o;
	};
}
function St(e, t, n, r) {
	let i = (t & pt.BRANCH_LENGTH) >> 7, a = t & pt.JUMP_TABLE;
	if (i === 0) return a !== 0 && r === a ? n : -1;
	if (a) {
		let t = r - a;
		return t < 0 || t >= i ? -1 : e[n + t] - 1;
	}
	let o = i + 1 >> 1, s = 0, c = i - 1;
	for (; s <= c;) {
		let t = s + c >>> 1, i = e[n + (t >> 1)] >> (t & 1) * 8 & 255;
		if (i < r) s = t + 1;
		else if (i > r) c = t - 1;
		else return e[n + o + t];
	}
	return -1;
}
var Ct = /* @__PURE__ */ xt(ft);
function wt(e, t = bt.Legacy) {
	return Ct(e, t);
}
var Tt = {};
function Et(e) {
	let t = Tt[e];
	if (t) return t;
	t = Tt[e] = [];
	for (let e = 0; e < 128; e++) {
		let n = String.fromCharCode(e);
		t.push(n);
	}
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		t[r] = "%" + ("0" + r.toString(16).toUpperCase()).slice(-2);
	}
	return t;
}
function Dt(e, t) {
	typeof t != "string" && (t = Dt.defaultChars);
	let n = Et(t);
	return e.replace(/(%[a-f0-9]{2})+/gi, function(e) {
		let t = "";
		for (let r = 0, i = e.length; r < i; r += 3) {
			let a = parseInt(e.slice(r + 1, r + 3), 16);
			if (a < 128) t += n[a];
			else {
				if ((a & 224) == 192 && r + 3 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16);
					if ((n & 192) == 128) {
						let e = a << 6 & 1984 | n & 63;
						t += e < 128 ? "��" : String.fromCharCode(e), r += 3;
						continue;
					}
				}
				if ((a & 240) == 224 && r + 6 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16), i = parseInt(e.slice(r + 7, r + 9), 16);
					if ((n & 192) == 128 && (i & 192) == 128) {
						let e = a << 12 & 61440 | n << 6 & 4032 | i & 63;
						t += e < 2048 || e >= 55296 && e <= 57343 ? "���" : String.fromCharCode(e), r += 6;
						continue;
					}
				}
				if ((a & 248) == 240 && r + 9 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16), i = parseInt(e.slice(r + 7, r + 9), 16), o = parseInt(e.slice(r + 10, r + 12), 16);
					if ((n & 192) == 128 && (i & 192) == 128 && (o & 192) == 128) {
						let e = a << 18 & 1835008 | n << 12 & 258048 | i << 6 & 4032 | o & 63;
						e < 65536 || e > 1114111 ? t += "����" : (e -= 65536, t += String.fromCharCode(55296 + (e >> 10), 56320 + (e & 1023))), r += 9;
						continue;
					}
				}
				t += "�";
			}
		}
		return t;
	});
}
Dt.defaultChars = ";/?:@&=+$,#", Dt.componentChars = "";
var H = Dt, Ot = {};
function kt(e) {
	let t = Ot[e];
	if (t) return t;
	t = Ot[e] = [];
	for (let e = 0; e < 128; e++) {
		let n = String.fromCharCode(e);
		/^[0-9a-z]$/i.test(n) ? t.push(n) : t.push("%" + ("0" + e.toString(16).toUpperCase()).slice(-2));
	}
	for (let n = 0; n < e.length; n++) t[e.charCodeAt(n)] = e[n];
	return t;
}
function At(e, t, n) {
	typeof t != "string" && (n = t, t = At.defaultChars), n === void 0 && (n = !0);
	let r = kt(t), i = "";
	for (let t = 0, a = e.length; t < a; t++) {
		let o = e.charCodeAt(t);
		if (n && o === 37 && t + 2 < a && /^[0-9a-f]{2}$/i.test(e.slice(t + 1, t + 3))) i += e.slice(t, t + 3), t += 2;
		else if (o < 128) i += r[o];
		else if (o >= 55296 && o <= 57343) {
			if (o >= 55296 && o <= 56319 && t + 1 < a) {
				let n = e.charCodeAt(t + 1);
				if (n >= 56320 && n <= 57343) {
					i += encodeURIComponent(e[t] + e[t + 1]), t++;
					continue;
				}
			}
			i += "%EF%BF%BD";
		} else i += encodeURIComponent(e[t]);
	}
	return i;
}
At.defaultChars = ";/?:@&=+$,-_.!~*'()#", At.componentChars = "-_.!~*'()";
var jt = At;
function Mt(e) {
	let t = "";
	return t += e.protocol || "", t += e.slashes ? "//" : "", t += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? t += "[" + e.hostname + "]" : t += e.hostname || "", t += e.port ? ":" + e.port : "", t += e.pathname || "", t += e.search || "", t += e.hash || "", t;
}
function Nt() {
	this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null;
}
var Pt = /^([a-z0-9.+-]+:)/i, Ft = /:[0-9]*$/, It = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/, Lt = [
	"%",
	"/",
	"?",
	";",
	"#",
	"'",
	"{",
	"}",
	"|",
	"\\",
	"^",
	"`",
	"<",
	">",
	"\"",
	"`",
	" ",
	"\r",
	"\n",
	"	"
], Rt = [
	"/",
	"?",
	"#"
], zt = 255, Bt = /^[+a-z0-9A-Z_-]{0,63}$/, Vt = /^([+a-z0-9A-Z_-]{0,63})(.*)$/, Ht = {
	javascript: !0,
	"javascript:": !0
}, Ut = {
	http: !0,
	https: !0,
	ftp: !0,
	gopher: !0,
	file: !0,
	"http:": !0,
	"https:": !0,
	"ftp:": !0,
	"gopher:": !0,
	"file:": !0
};
function Wt(e, t) {
	if (e && e instanceof Nt) return e;
	let n = new Nt();
	return n.parse(e, t), n;
}
Nt.prototype.parse = function(e, t) {
	let n, r, i, a = e;
	if (a = a.trim(), !t && e.split("#").length === 1) {
		let e = It.exec(a);
		if (e) return this.pathname = e[1], e[2] && (this.search = e[2]), this;
	}
	let o = Pt.exec(a);
	if (o && (o = o[0], n = o.toLowerCase(), this.protocol = o, a = a.substr(o.length)), (t || o || a.match(/^\/\/[^@\/]+@[^@\/]+/)) && (i = a.substr(0, 2) === "//", i && !(o && Ht[o]) && (a = a.substr(2), this.slashes = !0)), !Ht[o] && (i || o && !Ut[o])) {
		let e = -1;
		for (let t = 0; t < Rt.length; t++) r = a.indexOf(Rt[t]), r !== -1 && (e === -1 || r < e) && (e = r);
		let t, n;
		n = e === -1 ? a.lastIndexOf("@") : a.lastIndexOf("@", e), n !== -1 && (t = a.slice(0, n), a = a.slice(n + 1), this.auth = t), e = -1;
		for (let t = 0; t < Lt.length; t++) r = a.indexOf(Lt[t]), r !== -1 && (e === -1 || r < e) && (e = r);
		e === -1 && (e = a.length), a[e - 1] === ":" && e--;
		let i = a.slice(0, e);
		a = a.slice(e), this.parseHost(i), this.hostname = this.hostname || "";
		let o = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
		if (!o) {
			let e = this.hostname.split(/\./);
			for (let t = 0, n = e.length; t < n; t++) {
				let n = e[t];
				if (n && !n.match(Bt)) {
					let r = "";
					for (let e = 0, t = n.length; e < t; e++) n.charCodeAt(e) > 127 ? r += "x" : r += n[e];
					if (!r.match(Bt)) {
						let r = e.slice(0, t), i = e.slice(t + 1), o = n.match(Vt);
						o && (r.push(o[1]), i.unshift(o[2])), i.length && (a = i.join(".") + a), this.hostname = r.join(".");
						break;
					}
				}
			}
		}
		this.hostname.length > zt && (this.hostname = ""), o && (this.hostname = this.hostname.substr(1, this.hostname.length - 2));
	}
	let s = a.indexOf("#");
	s !== -1 && (this.hash = a.substr(s), a = a.slice(0, s));
	let c = a.indexOf("?");
	return c !== -1 && (this.search = a.substr(c), a = a.slice(0, c)), a && (this.pathname = a), Ut[n] && this.hostname && !this.pathname && (this.pathname = ""), this;
}, Nt.prototype.parseHost = function(e) {
	let t = Ft.exec(e);
	t && (t = t[0], t !== ":" && (this.port = t.substr(1)), e = e.substr(0, e.length - t.length)), e && (this.hostname = e);
};
var U = Wt, Gt = /* @__PURE__ */ pe({
	decode: () => H,
	encode: () => jt,
	format: () => Mt,
	parse: () => U
}), Kt = Object.defineProperty, qt = (e) => {
	let t = {};
	for (var n in e) Kt(t, n, {
		get: e[n],
		enumerable: !0
	});
	return t;
}, Jt = class {
	type;
	tag;
	attrs;
	map;
	nesting;
	level;
	children;
	content;
	markup;
	info;
	meta;
	block;
	hidden;
	constructor(e, t, n) {
		this.type = e, this.tag = t, this.attrs = null, this.map = null, this.nesting = n, this.level = 0, this.children = null, this.content = "", this.markup = "", this.info = "", this.meta = null, this.block = !1, this.hidden = !1;
	}
	attrIndex(e) {
		if (!this.attrs) return -1;
		let t = this.attrs;
		for (let n = 0, r = t.length; n < r; n++) if (t[n][0] === e) return n;
		return -1;
	}
	attrPush(e) {
		this.attrs ? this.attrs.push(e) : this.attrs = [e];
	}
	attrSet(e, t) {
		let n = this.attrIndex(e), r = [e, t];
		n < 0 ? this.attrPush(r) : this.attrs[n] = r;
	}
	attrGet(e) {
		let t = this.attrIndex(e), n = null;
		return t >= 0 && (n = this.attrs[t][1]), n;
	}
	attrJoin(e, t) {
		let n = this.attrIndex(e);
		n < 0 ? this.attrPush([e, t]) : this.attrs[n][1] = `${this.attrs[n][1]} ${t}`;
	}
}, Yt = /* @__PURE__ */ qt({
	arrayReplaceAt: () => ln,
	assign: () => en,
	countLines: () => G,
	escapeHtml: () => Sn,
	escapeRE: () => wn,
	fromCodePoint: () => dn,
	has: () => W,
	isMdAsciiPunct: () => sn,
	isPunctChar: () => rn,
	isPunctCode: () => on,
	isSpace: () => tn,
	isString: () => Qt,
	isValidEntityCode: () => un,
	isWhiteSpace: () => nn,
	lib: () => Tn,
	mdurl: () => Gt,
	normalizeReference: () => cn,
	ucmicro: () => Xt,
	unescapeAll: () => _n,
	unescapeMd: () => gn
}), Xt = {
	Any: /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
	Cc: /[\0-\x1F\x7F-\x9F]/,
	Cf: /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,
	P: /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,
	S: /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,
	Z: /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/
};
function Zt(e) {
	return Object.prototype.toString.call(e);
}
function Qt(e) {
	return Zt(e) === "[object String]";
}
var $t = Object.prototype.hasOwnProperty;
function W(e, t) {
	return $t.call(e, t);
}
function en(e, ...t) {
	return t.forEach((t) => {
		if (t) {
			if (typeof t != "object") throw TypeError(`${String(t)}must be object`);
			Object.keys(t).forEach((n) => {
				e[n] = t[n];
			});
		}
	}), e;
}
function tn(e) {
	return e === 9 || e === 32;
}
function nn(e) {
	if (e >= 8192 && e <= 8202) return !0;
	switch (e) {
		case 9:
		case 10:
		case 11:
		case 12:
		case 13:
		case 32:
		case 160:
		case 5760:
		case 8239:
		case 8287:
		case 12288: return !0;
	}
	return !1;
}
function rn(e) {
	return Xt.P.test(e) || Xt.S.test(e);
}
var an = /* @__PURE__ */ new Map();
function on(e) {
	if (sn(e)) return !0;
	if (e >= 0 && e < 128) return !1;
	let t = an.get(e);
	if (t !== void 0) return t;
	let n = rn(String.fromCharCode(e));
	return an.set(e, n), n;
}
function sn(e) {
	switch (e) {
		case 33:
		case 34:
		case 35:
		case 36:
		case 37:
		case 38:
		case 39:
		case 40:
		case 41:
		case 42:
		case 43:
		case 44:
		case 45:
		case 46:
		case 47:
		case 58:
		case 59:
		case 60:
		case 61:
		case 62:
		case 63:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 124:
		case 125:
		case 126: return !0;
		default: return !1;
	}
}
function cn(e) {
	return e = e.trim().replace(/\s+/g, " "), e.toLowerCase().toUpperCase();
}
function ln(e, t, n) {
	return [
		...e.slice(0, t),
		...n,
		...e.slice(t + 1)
	];
}
function un(e) {
	return !(e >= 55296 && e <= 57343 || e >= 64976 && e <= 65007 || (e & 65535) == 65535 || (e & 65535) == 65534 || e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e >= 127 && e <= 159 || e > 1114111);
}
function dn(e) {
	if (e > 65535) {
		e -= 65536;
		let t = 55296 + (e >> 10), n = 56320 + (e & 1023);
		return String.fromCharCode(t, n);
	}
	return String.fromCharCode(e);
}
var fn = /\\([!"#$%&'()*+,\-\./:;<=>?@[\\\]^_`{|}~])/g, pn = RegExp(`${fn.source}|&([a-z#][a-z0-9]{1,31});`, "gi"), mn = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
function hn(e, t) {
	if (t.charCodeAt(0) === 35 && mn.test(t)) {
		let n = t[1].toLowerCase() === "x" ? Number.parseInt(t.slice(2), 16) : Number.parseInt(t.slice(1), 10);
		return un(n) ? dn(n) : e;
	}
	let n = wt(e);
	return n === e ? e : n;
}
function gn(e) {
	return e.includes("\\") ? e.replace(fn, "$1") : e;
}
function _n(e) {
	return !e.includes("\\") && !e.includes("&") ? e : e.replace(pn, (e, t, n) => t || hn(e, n));
}
var vn = /[&<>"]/, yn = /[&<>"]/g, bn = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
};
function xn(e) {
	return bn[e];
}
function Sn(e) {
	return vn.test(e) ? e.replace(yn, xn) : e;
}
var Cn = /[.?*+^$[\]\\(){}|-]/g;
function wn(e) {
	return e.replace(Cn, "\\$&");
}
var Tn = {
	mdurl: Gt,
	ucmicro: Xt
};
function G(e) {
	if (e.length === 0) return 0;
	let t = 0, n = -1;
	for (; (n = e.indexOf("\n", n + 1)) !== -1;) t++;
	return t;
}
var En = /(?:^|\n)[ \t]{0,3}\[\^[^\]\n]+\]:/m, Dn = /(?:^|\n)[ \t]{0,3}\*\[[^\]\n]+\]:/m, On = [
	"references",
	"footnotes",
	"abbreviations",
	"abbr",
	"abbrs"
], kn = Symbol.for("markdown-it-ts.global-state"), An = Object.prototype.hasOwnProperty;
function jn(e) {
	let t = e.length, n = 0;
	for (; n < t;) {
		let r = e.indexOf("[", n);
		if (r === -1) return !1;
		let i = 0, a = r - 1;
		for (; a >= 0 && e.charCodeAt(a) !== 10;) {
			let t = e.charCodeAt(a);
			if (t === 32 || t === 9) i++, a--;
			else break;
		}
		if ((a < 0 || e.charCodeAt(a) === 10) && i <= 3 && e.charCodeAt(r + 1) !== 94) {
			let i = r + 1;
			if (i >= t || e.charCodeAt(i) === 93) {
				n = r + 1;
				continue;
			}
			for (; i < t;) {
				let n = e.charCodeAt(i);
				if (n === 93) {
					let n = i + 1;
					for (; n < t && (e.charCodeAt(n) === 32 || e.charCodeAt(n) === 9);) n++;
					if (n < t && e.charCodeAt(n) === 58) return !0;
					break;
				}
				if (n === 91) break;
				n === 92 ? i += 2 : i++;
			}
		}
		n = r + 1;
	}
	return !1;
}
function Mn(e) {
	return e === "reference-definition" || e === "footnote-definition" || e === "abbreviation-definition";
}
function Nn(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Pn(e) {
	if (Array.isArray(e)) return e.map((e) => Pn(e));
	if (Nn(e)) {
		let t = {};
		for (let n of Object.keys(e)) t[n] = Pn(e[n]);
		return t;
	}
	return e;
}
function Fn(e) {
	return Array.isArray(e) ? e.map((e, t) => String(t)) : Nn(e) ? Object.keys(e) : [];
}
function In(e, t) {
	if (Array.isArray(e) || Array.isArray(t)) {
		if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n++) if (!In(e[n], t[n])) return !1;
		return !0;
	}
	if (Nn(e) || Nn(t)) {
		if (!Nn(e) || !Nn(t)) return !1;
		let n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (let r of n) if (!An.call(t, r) || !In(e[r], t[r])) return !1;
		return !0;
	}
	return Object.is(e, t);
}
function Ln(e, t) {
	if (Array.isArray(e)) return e[Number(t)];
	if (Nn(e)) return e[t];
}
function Rn(e, t) {
	if (Array.isArray(e) && Array.isArray(t)) {
		e.length = t.length;
		for (let n = 0; n < t.length; n++) e[n] = Pn(t[n]);
		return e;
	}
	if (Nn(e) && Nn(t)) {
		for (let n of Object.keys(e)) An.call(t, n) || delete e[n];
		for (let n of Object.keys(t)) e[n] = Pn(t[n]);
		return e;
	}
	return Pn(t);
}
function zn(e, t, n) {
	let r = n.ownedKeys ?? [], i = e[t];
	if (Nn(i) || Array.isArray(i)) {
		let a = new Set(Fn(n.value));
		for (let e of r) n.existed && a.has(e) ? i[e] = Pn(Ln(n.value, e)) : delete i[e];
		!n.existed && Fn(i).length === 0 && delete e[t];
	} else n.existed ? e[t] = Pn(n.value) : delete e[t];
}
function Bn(e) {
	let t = e[kn];
	return Mn(t) ? {
		reason: t,
		snapshot: {}
	} : t && typeof t == "object" && Mn(t.reason) && t.snapshot && typeof t.snapshot == "object" ? t : null;
}
function Vn(e, t) {
	Object.defineProperty(e, kn, {
		value: t,
		enumerable: !1,
		configurable: !0,
		writable: !0
	});
}
function Hn(e) {
	return !e || !e.includes("]:") && !e.includes("*[") ? null : En.test(e) ? "footnote-definition" : Dn.test(e) ? "abbreviation-definition" : jn(e) ? "reference-definition" : null;
}
function Un(e) {
	return Bn(e)?.reason ?? null;
}
function Wn(e, t, n) {
	if (Un(e) && qn(e), !t) return n();
	Gn(e, t);
	try {
		let t = n();
		return Kn(e), t;
	} catch (t) {
		throw qn(e), t;
	}
}
function Gn(e, t) {
	try {
		qn(e);
		let n = {};
		for (let t of On) n[t] = An.call(e, t) ? {
			existed: !0,
			value: Pn(e[t])
		} : { existed: !1 };
		Vn(e, {
			reason: t,
			snapshot: n
		});
	} catch {}
}
function Kn(e) {
	let t = Bn(e);
	if (t) for (let n of On) {
		let r = t.snapshot[n];
		if (!r) continue;
		r.ownedKeys = [];
		let i = e[n];
		if (!Nn(i) && !Array.isArray(i)) continue;
		let a = new Set(Fn(r.existed ? r.value : void 0));
		r.ownedKeys = Fn(i).filter((e) => !a.has(e) || !In(i[e], Ln(r.value, e)));
	}
}
function qn(e) {
	let t = Bn(e);
	if (t) {
		for (let n of On) {
			let r = t.snapshot[n];
			r ? r.ownedKeys ? zn(e, n, r) : r.existed ? e[n] = Rn(e[n], r.value) : delete e[n] : delete e[n];
		}
		delete e[kn];
	}
}
function Jn(e) {
	return {
		area: e,
		attempted: !0,
		matched: !1,
		attemptMs: 0,
		blocks: 0,
		headings: 0,
		paragraphs: 0,
		lists: 0,
		fences: 0,
		paragraphCacheHits: 0,
		paragraphCacheMisses: 0,
		paragraphCacheBypasses: 0,
		listCacheHits: 0,
		listCacheMisses: 0,
		fenceCacheHits: 0,
		fenceCacheMisses: 0
	};
}
var Yn = Symbol.for("markdown-it-ts.diagnostics");
function Xn(e, t) {
	if (e) try {
		let n = e[Yn];
		if (n && typeof n == "object") return n;
		if (!t) return;
		let r = {};
		return e[Yn] = r, r;
	} catch {
		return;
	}
}
function Zn(e) {
	return Xn(e, !1);
}
function Qn(e) {
	if (e) try {
		let t = e[Yn];
		t && typeof t == "object" && (delete t.strategy, delete t.chunk, delete t.unbounded, delete t.editable, delete t.stockFast);
	} catch {}
}
function $n(e) {
	Qn(e);
}
function er(e, t) {
	let n = Xn(e, !0);
	n && (n.stockFast = t);
}
function tr(e, t) {
	let n = Xn(e, !0);
	n && (n.strategy = t);
}
function nr(e, t) {
	let n = Xn(e, !0);
	n && (n.chunk = t);
}
function rr(e, t) {
	let n = Xn(e, !0);
	n && (n.unbounded = t);
}
var ir = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, ar = /[\0-\x1F\x7F-\x9F]/, or = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B4E\u1B4F\u1B5A-\u1B60\u1B7D-\u1B7F\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDD6E\uDEAD\uDED0\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9\uDFD4\uDFD5\uDFD7\uDFD8]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09\uDFE1]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDD6D-\uDD6F\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD839\uDDFF|\uD83A[\uDD5E\uDD5F]/, sr = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/, cr = class {
	src_Any = ir.source;
	src_Cc = ar.source;
	src_Z = sr.source;
	src_P = or.source;
	src_ZPCc = [
		this.src_Z,
		this.src_P,
		this.src_Cc
	].join("|");
	src_ZCc = [this.src_Z, this.src_Cc].join("|");
	cache = {};
	opts = {
		maxLength: 1e4,
		urlAuth: !1,
		schema_names: []
	};
	constructor(e = {}) {
		this.opts = {
			...this.opts,
			...e
		};
	}
	set(e = {}) {
		return this.opts = {
			...this.opts,
			...e
		}, this.cache = {}, this;
	}
	escapeRE(e) {
		return e.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
	}
	nestedPairRE(e, t, n = 4) {
		let r = this.escapeRE(e), i = this.escapeRE(t), a = `(?:(?!${this.src_ZCc}|${r}|${i}).)`, o = `${r}${a}{0,1000}${i}`;
		for (let e = 2; e <= n; e++) o = `${r}(?:${a}|${o}){0,1000}${i}`;
		return o;
	}
	get_text_separators() {
		return this.cache.text_separators ??= /[><\uff5c]/;
	}
	get_pseudo_letter() {
		return this.cache.src_pseudo_letter ??= /* @__PURE__ */ RegExp(`(?:(?!${this.get_text_separators().source}|${this.src_ZPCc})${this.src_Any})`);
	}
	get_ipv4_addr() {
		return this.cache.src_ip4 ??= /* @__PURE__ */ RegExp("(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])[.]){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])");
	}
	get_ipv6_addr() {
		let e = "[0-9A-Fa-f]{1,4}", t = `(?:(?:${e}:${e})|${this.get_ipv4_addr().source})`;
		return this.cache.src_ip6_addr ??= /* @__PURE__ */ RegExp(`(?:(?:${e}:){6}${t}|::(?:${e}:){5}${t}|(?:${e})?::(?:${e}:){4}${t}|(?:(?:${e}:){0,1}${e})?::(?:${e}:){3}${t}|(?:(?:${e}:){0,2}${e})?::(?:${e}:){2}${t}|(?:(?:${e}:){0,3}${e})?::${e}:${t}|(?:(?:${e}:){0,4}${e})?::${t}|(?:(?:${e}:){0,5}${e})?::${e}|(?:(?:${e}:){0,6}${e})?::)`);
	}
	get_ipv6_url_host() {
		return this.cache.src_ip6_host ??= /* @__PURE__ */ RegExp(`\\[${this.get_ipv6_addr().source}\\]`);
	}
	get_ipv6_mail_host() {
		return this.cache.src_ipv6_mail_host ??= /* @__PURE__ */ RegExp(`\\[IPv6:${this.get_ipv6_addr().source}\\]`);
	}
	get_auth() {
		return this.cache.src_auth ??= /* @__PURE__ */ RegExp(`(?:(?:(?!${this.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`);
	}
	get_port() {
		return this.cache.src_port ??= /* @__PURE__ */ RegExp("(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?");
	}
	get_host_terminator() {
		return this.cache.src_host_terminator ??= /* @__PURE__ */ RegExp(`(?=$|${this.get_text_separators().source}|${this.src_ZPCc})(?!${this.opts["---"] ? "-(?!--)|" : "-|"}_|:\\d|\\.-|\\.(?!$|${this.src_ZPCc}))`);
	}
	get_path_terminator() {
		return this.cache.src_path_terminator ??= /* @__PURE__ */ RegExp(`${this.src_ZPCc}|${this.get_text_separators().source}`);
	}
	get_path() {
		return this.cache.src_path ??= /* @__PURE__ */ RegExp(`(?:[/?#](?:${this.nestedPairRE("[", "]")}|${this.nestedPairRE("(", ")")}|${this.nestedPairRE("{", "}")}|\\"(?:(?!${this.src_ZCc}|["]).){1,100}\\"|\\'(?:(?!${this.src_ZCc}|[']).){1,100}\\'|\\'(?=${this.get_pseudo_letter().source}|[-])|\\.{2,20}[:]?[a-zA-Z0-9%/&]|\\.(?!${this.src_ZCc}|[.]|$)|` + (this.opts["---"] ? "\\-(?!--(?:[^-]|$))(?:-{0,19})|" : "\\-{1,20}|") + `,(?!${this.src_ZCc}|$)|;(?!${this.src_ZCc}|$)|\\!{1,20}(?!${this.src_ZCc}|[!]|$)|\\?(?!${this.src_ZCc}|[?]|$)|` + this.get_path_extra().source + `[\\\\/:%@#&=_~*]|(?!${this.get_path_terminator().source}).){1,${this.opts.maxLength}}|\\/)?`);
	}
	get_mail_name() {
		return this.cache.src_mail_name ??= /* @__PURE__ */ RegExp("[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9](?:[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9]|[.](?=[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9])){0,63}");
	}
	get_xn() {
		return this.cache.src_xn ??= /* @__PURE__ */ RegExp("xn--[a-z0-9\\-]{1,59}");
	}
	get_tld() {
		if (this.cache.tld) return this.cache.tld;
		let e = [...new Set(this.opts.tlds || [])].sort().reverse().join("|");
		return this.cache.tld = /* @__PURE__ */ RegExp(`${e || "$#none#$"}|${this.get_xn().source}`), this.cache.tld;
	}
	get_domain_root() {
		return this.cache.src_domain_root ??= /* @__PURE__ */ RegExp("(?:" + this.get_xn().source + `|${this.get_pseudo_letter().source}{1,63})`);
	}
	get_domain() {
		return this.cache.src_domain ??= /* @__PURE__ */ RegExp("(?:" + this.get_xn().source + `|(?:${this.get_pseudo_letter().source})|(?:${this.get_pseudo_letter().source}(?:-|${this.get_pseudo_letter().source}){0,61}${this.get_pseudo_letter().source}))`);
	}
	get_url_host_port() {
		return this.cache.url_host_port ??= /* @__PURE__ */ RegExp("(?:" + this.get_ipv6_url_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,10}${this.get_domain().source}))` + this.get_port().source + this.get_host_terminator().source);
	}
	get_fuzzy_url_host_port() {
		return this.cache.fuzzy_url_host_port ??= /* @__PURE__ */ RegExp("(?:" + (this.opts.fuzzyIP ? this.get_ipv4_addr().source + "|" : "") + `(?:(?:(?:${this.get_domain().source})\\.){1,10}(?:${this.get_tld().source})))` + this.get_host_terminator().source);
	}
	get_mail_host() {
		return this.cache.src_mail_host ??= /* @__PURE__ */ RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,4}${this.get_domain().source}))` + this.get_host_terminator().source);
	}
	get_fuzzy_mail_host() {
		return this.cache.src_fuzzy_mail_host ??= /* @__PURE__ */ RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})[.]){1,4}${this.get_domain_root().source}))` + this.get_host_terminator().source);
	}
	get_path_extra() {
		return this.cache.src_path_extra ??= /* @__PURE__ */ RegExp("");
	}
	get_fuzzy_mail_host_search() {
		return this.cache.mail_fuzzy_host_search ??= RegExp(`@${this.get_fuzzy_mail_host().source}`, "ig");
	}
	get_fuzzy_link_search() {
		return this.cache.link_fuzzy_search ??= RegExp(`(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uff5c]|${this.src_ZPCc}))(?:(?![$+<=>^\`|\uff5c])${this.get_fuzzy_url_host_port().source}${this.get_path().source})`, "ig");
	}
	get_http_validator() {
		return this.cache.http_validator ??= RegExp("\\/\\/" + (this.opts.urlAuth ? this.get_auth().source : "") + this.get_url_host_port().source + this.get_path().source, "iy");
	}
	get_relative_proto_validator() {
		return this.cache.relative_proto_validator ??= RegExp((this.opts.urlAuth ? this.get_auth().source : "") + `(?:localhost|${this.get_ipv6_url_host().source}|(?:(?:${this.get_domain().source})[.]){1,10}${this.get_domain_root().source})` + this.get_port().source + this.get_host_terminator().source + this.get_path().source, "iy");
	}
	get_mail_name_validator() {
		return this.cache.mail_name_validator ??= /* @__PURE__ */ RegExp(`(?:^|${this.get_text_separators().source}|"|\\(|${this.src_ZCc})(${this.get_mail_name().source})$`);
	}
	get_mailto_validator() {
		return this.cache.mailto_validator ??= RegExp(`${this.get_mail_name().source}@${this.get_mail_host().source}`, "iy");
	}
	get_schema_names() {
		return this.cache.schema_names ??= new RegExp((this.opts.schema_names || []).map((e) => this.escapeRE(e)).join("|"));
	}
	get_schema_search() {
		return this.cache.schema_search ??= RegExp(`(^|(?!_)(?:[><\uff5c]|${this.src_ZPCc}))(${this.get_schema_names().source})`, "ig");
	}
	get_schema_at_start() {
		return this.cache.schema_at_start ??= RegExp(`^${this.get_schema_search().source}`, "i");
	}
}, lr = {
	validate: (e, t, n) => {
		let r = n.re.get_http_validator();
		r.lastIndex = t;
		let i = r.exec(e);
		return i ? i[0].length : 0;
	},
	normalize: (e, t) => t.normalize(e)
}, ur = {
	"http:": lr,
	"https:": lr,
	"ftp:": lr,
	"//": {
		validate: function(e, t, n) {
			let r = n.re.get_relative_proto_validator();
			r.lastIndex = t;
			let i = r.exec(e);
			return i ? t >= 3 && e[t - 3] === ":" || t >= 3 && e[t - 3] === "/" ? 0 : i[0].length : 0;
		},
		normalize: (e, t) => t.normalize(e)
	},
	"mailto:": {
		validate: function(e, t, n) {
			let r = n.re.get_mailto_validator();
			r.lastIndex = t;
			let i = r.exec(e);
			return i ? i[0].length : 0;
		},
		normalize: (e, t) => t.normalize(e)
	}
}, dr = "a:cdefgilmnoqrstuwxz|b:abdefghijmnorstvwyz|c:acdfghiklmnoruvwxyz|d:ejkmoz|e:cegrstu|f:ijkmor|g:abdefghilmnpqrstuwy|h:kmnrtu|i:delmnoqrst|j:emop|k:eghimnprwyz|l:abcikrstuvy|m:acdeghklmnopqrstuvwxyz|n:acefgilopruz|o:m|p:aefghklmnrstwy|q:a|r:eosuw|s:abcdeghijklmnortuvxyz|t:cdfghjklmnortvwz|u:agksyz|v:aceginu|w:fs|y:et|z:amw", fr = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф";
function pr() {
	let e = fr.split("|");
	return dr.split("|").forEach((t) => {
		let n = t.indexOf(":"), r = t.slice(0, n);
		for (let i of t.slice(n + 1)) e.push(r + i);
	}), e;
}
var mr = {
	fuzzyLink: !1,
	fuzzyEmail: !0,
	fuzzyIP: !1,
	"---": !1,
	tlds: pr(),
	urlAuth: !1,
	maxLength: 1e4
}, hr = class {
	schema;
	index;
	lastIndex;
	raw;
	text;
	url;
	constructor(e, t, n, r) {
		let i = e.slice(n, r);
		this.schema = t.toLowerCase(), this.index = n, this.lastIndex = r, this.raw = i, this.text = i, this.url = i;
	}
}, gr = class {
	__opts__;
	__schemas__;
	re;
	constructor(e = {}) {
		let { rebuilder: t, ...n } = e;
		this.__opts__ = {
			...mr,
			...n
		}, this.__schemas__ = { ...ur }, this.re = t || new cr(), this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		});
	}
	add(e, t = null) {
		if (!t) delete this.__schemas__[e];
		else {
			let n = {
				normalize: (e, t) => t.normalize(e),
				...t
			};
			this.__schemas__[e] = n;
		}
		return this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		}), this;
	}
	set(e = {}) {
		return this.__opts__ = {
			...this.__opts__,
			...e
		}, this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		}), this;
	}
	test(e) {
		if (!e.length) return !1;
		let t, n;
		for (n = this.re.get_schema_search(), n.lastIndex = 0; (t = n.exec(e)) !== null;) if (this.testSchemaAt(e, t[2], n.lastIndex)) return !0;
		if (this.__opts__.fuzzyLink && this.__schemas__["http:"] && (n = this.re.get_fuzzy_link_search(), n.lastIndex = 0, n.exec(e) !== null)) return !0;
		if (this.__opts__.fuzzyEmail && this.__schemas__["mailto:"] && e.indexOf("@") >= 0) {
			let n = this.re.get_fuzzy_mail_host_search(), r = this.re.get_mail_name_validator();
			for (n.lastIndex = 0; (t = n.exec(e)) !== null;) {
				let n = e.slice(Math.max(0, t.index - 65), t.index);
				if (r.test(n)) return !0;
			}
		}
		return !1;
	}
	testSchemaAt(e, t, n) {
		return this.__schemas__[t.toLowerCase()] ? this.__schemas__[t.toLowerCase()].validate(e.slice(0, n + this.__opts__.maxLength), n, this) : 0;
	}
	match(e) {
		let t = [], n = this.re.get_schema_search(), r, i, a, o, s, c, l = !1, u = !1, d = !1, f = 0;
		if (!e.length) return null;
		for (n.lastIndex = 0, this.__opts__.fuzzyLink && this.__schemas__["http:"] && (r = this.re.get_fuzzy_link_search(), r.lastIndex = 0), this.__opts__.fuzzyEmail && this.__schemas__["mailto:"] && (i = this.re.get_fuzzy_mail_host_search(), i.lastIndex = 0, a = this.re.get_mail_name_validator());;) {
			let p = Math.max(f - 1, 0);
			if (i && a && !d && (!s || s.index < f)) for (i.lastIndex < p && (i.lastIndex = p);;) {
				let t = i.exec(e);
				if (!t) {
					d = !0, s = void 0;
					break;
				}
				let n = a.exec(e.slice(Math.max(0, t.index - 65), t.index));
				if (n) {
					if (s = {
						schema: "mailto:",
						index: t.index - n[1].length,
						lastIndex: t.index + t[0].length
					}, s.index >= f) break;
					i.lastIndex < p && (i.lastIndex = p);
				}
			}
			if (r && !u && (!o || o.index < f)) for (r.lastIndex < p && (r.lastIndex = p);;) {
				let t = r.exec(e);
				if (!t) {
					u = !0, o = void 0;
					break;
				}
				if (o = {
					schema: "",
					index: t.index + t[1].length,
					lastIndex: t.index + t[0].length
				}, o.index >= f) break;
				r.lastIndex < p && (r.lastIndex = p);
			}
			let m = s;
			(!m || o && (o.index < m.index || o.index === m.index && o.lastIndex > m.lastIndex)) && (m = o);
			let h;
			if (!l) for (;;) {
				if (!c) {
					n.lastIndex < p && (n.lastIndex = p);
					let t = n.exec(e);
					if (!t) {
						l = !0;
						break;
					}
					c = {
						schema: t[2],
						index: t.index + t[1].length,
						lastIndex: t.index + t[0].length
					};
				}
				if (c.index < f) {
					c = void 0;
					continue;
				}
				if (m && c.index > m.index) break;
				let t = c;
				c = void 0;
				let r = this.testSchemaAt(e, t.schema, t.lastIndex);
				if (r) {
					h = {
						schema: t.schema,
						index: t.index,
						lastIndex: t.lastIndex + r
					};
					break;
				}
			}
			let g = h;
			if ((!g || s && (s.index < g.index || s.index === g.index && s.lastIndex > g.lastIndex)) && (g = s), (!g || o && (o.index < g.index || o.index === g.index && o.lastIndex > g.lastIndex)) && (g = o), !g) break;
			g === s ? s = void 0 : g === o && (o = void 0);
			let _ = new hr(e, g.schema, g.index, g.lastIndex);
			_.schema ? this.__schemas__[_.schema].normalize(_, this) : this.normalize(_), t.push(_), f = g.lastIndex;
		}
		return t.length ? t : null;
	}
	matchAtStart(e) {
		if (!e.length) return null;
		let t = this.re.get_schema_at_start().exec(e);
		if (!t) return null;
		let n = this.testSchemaAt(e, t[2], t[0].length);
		if (!n) return null;
		let r = new hr(e, t[2], t.index + t[1].length, t.index + t[0].length + n);
		return this.__schemas__[r.schema].normalize(r, this), r;
	}
	tlds(e, t = !1) {
		return e = Array.isArray(e) ? e : [e], t ? this.__opts__.tlds = this.__opts__.tlds.concat(e) : this.__opts__.tlds = e, this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		}), this;
	}
	normalize(e) {
		e.schema || (e.url = `http://${e.url}`), e.schema === "mailto:" && !/^mailto:/i.test(e.url) && (e.url = `mailto:${e.url}`);
	}
}, _r = /* @__PURE__ */ he((/* @__PURE__ */ fe({ "../../node_modules/.pnpm/punycode.js@2.3.1/node_modules/punycode.js/punycode.js": ((e, t) => {
	let n = 2147483647, r = /^xn--/, i = /[^\0-\x7F]/, a = /[\x2E\u3002\uFF0E\uFF61]/g, o = {
		overflow: "Overflow: input needs wider integers to process",
		"not-basic": "Illegal input >= 0x80 (not a basic code point)",
		"invalid-input": "Invalid input"
	}, s = Math.floor, c = String.fromCharCode;
	function l(e) {
		throw RangeError(o[e]);
	}
	function u(e, t) {
		let n = [], r = e.length;
		for (; r--;) n[r] = t(e[r]);
		return n;
	}
	function d(e, t) {
		let n = e.split("@"), r = "";
		n.length > 1 && (r = n[0] + "@", e = n[1]), e = e.replace(a, ".");
		let i = u(e.split("."), t).join(".");
		return r + i;
	}
	function f(e) {
		let t = [], n = 0, r = e.length;
		for (; n < r;) {
			let i = e.charCodeAt(n++);
			if (i >= 55296 && i <= 56319 && n < r) {
				let r = e.charCodeAt(n++);
				(r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i), n--);
			} else t.push(i);
		}
		return t;
	}
	let p = (e) => String.fromCodePoint(...e), m = function(e) {
		return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : 36;
	}, h = function(e, t) {
		return e + 22 + 75 * (e < 26) - ((t != 0) << 5);
	}, g = function(e, t, n) {
		let r = 0;
		for (e = n ? s(e / 700) : e >> 1, e += s(e / t); e > 455; r += 36) e = s(e / 35);
		return s(r + 36 * e / (e + 38));
	}, _ = function(e) {
		let t = [], r = e.length, i = 0, a = 128, o = 72, c = e.lastIndexOf("-");
		c < 0 && (c = 0);
		for (let n = 0; n < c; ++n) e.charCodeAt(n) >= 128 && l("not-basic"), t.push(e.charCodeAt(n));
		for (let u = c > 0 ? c + 1 : 0; u < r;) {
			let c = i;
			for (let t = 1, a = 36;; a += 36) {
				u >= r && l("invalid-input");
				let c = m(e.charCodeAt(u++));
				c >= 36 && l("invalid-input"), c > s((n - i) / t) && l("overflow"), i += c * t;
				let d = a <= o ? 1 : a >= o + 26 ? 26 : a - o;
				if (c < d) break;
				let f = 36 - d;
				t > s(n / f) && l("overflow"), t *= f;
			}
			let d = t.length + 1;
			o = g(i - c, d, c == 0), s(i / d) > n - a && l("overflow"), a += s(i / d), i %= d, t.splice(i++, 0, a);
		}
		return String.fromCodePoint(...t);
	}, v = function(e) {
		let t = [];
		e = f(e);
		let r = e.length, i = 128, a = 0, o = 72;
		for (let n of e) n < 128 && t.push(c(n));
		let u = t.length, d = u;
		for (u && t.push("-"); d < r;) {
			let r = n;
			for (let t of e) t >= i && t < r && (r = t);
			let f = d + 1;
			r - i > s((n - a) / f) && l("overflow"), a += (r - i) * f, i = r;
			for (let r of e) if (r < i && ++a > n && l("overflow"), r === i) {
				let e = a;
				for (let n = 36;; n += 36) {
					let r = n <= o ? 1 : n >= o + 26 ? 26 : n - o;
					if (e < r) break;
					let i = e - r, a = 36 - r;
					t.push(c(h(r + i % a, 0))), e = s(i / a);
				}
				t.push(c(h(e, 0))), o = g(a, f, d === u), a = 0, ++d;
			}
			++a, ++i;
		}
		return t.join("");
	};
	t.exports = {
		version: "2.3.1",
		ucs2: {
			decode: f,
			encode: p
		},
		decode: _,
		encode: v,
		toASCII: function(e) {
			return d(e, function(e) {
				return i.test(e) ? "xn--" + v(e) : e;
			});
		},
		toUnicode: function(e) {
			return d(e, function(e) {
				return r.test(e) ? _(e.slice(4).toLowerCase()) : e;
			});
		}
	};
}) }))(), 1);
function vr(e, t, n) {
	let r, i = t, a = {
		ok: !1,
		pos: 0,
		str: ""
	};
	if (e.charCodeAt(i) === 60) {
		for (i++; i < n;) {
			if (r = e.charCodeAt(i), r === 10 || r === 60) return a;
			if (r === 62) return a.pos = i + 1, a.str = _n(e.slice(t + 1, i)), a.ok = !0, a;
			r === 92 && i + 1 < n ? i += 2 : i++;
		}
		return a;
	}
	let o = 0;
	for (; i < n && (r = e.charCodeAt(i), !(r === 32 || r < 32 || r === 127));) if (r === 92 && i + 1 < n) {
		if (e.charCodeAt(i + 1) === 32) break;
		i += 2;
	} else {
		if (r === 40 && (o++, o > 32)) return a;
		if (r === 41) {
			if (o === 0) break;
			o--;
		}
		i++;
	}
	return t === i || o !== 0 || (a.str = _n(e.slice(t, i)), a.pos = i, a.ok = !0), a;
}
var yr = vr, br = -2;
function xr(e, t, n, r) {
	let i = 1, a = t + 1;
	for (; a < n;) {
		let t = e.charCodeAt(a);
		if (t === 93) {
			if (i--, i === 0) return a;
			if (r) {
				let t = a + 1 < n ? e.charCodeAt(a + 1) : 0;
				if (t === 40 || t === 91) return br;
			}
			a++;
		} else if (t === 92) a += 2;
		else {
			if (t === 96 || t === 60 || t === 33 && a + 1 < n && e.charCodeAt(a + 1) === 91) return br;
			t === 91 && i++, a++;
		}
	}
	return -1;
}
function Sr(e, t, n) {
	let r = 1, i = !1, a, o, s = e.src, c = e.posMax, l = e.pos, u = e.linkLabelNoCloseFrom;
	if (u >= 0 && t + 1 >= u) return -1;
	let d = s.indexOf("]", t + 1);
	if (d < 0 || d >= c) return e.linkLabelNoCloseFrom = t + 1, -1;
	let f = xr(s, t, c, n);
	if (f !== br) return f;
	for (e.pos = t + 1; e.pos < c;) {
		if (a = s.charCodeAt(e.pos), a === 93 && (r--, r === 0)) {
			i = !0;
			break;
		}
		if (o = e.pos, e.md.inline.skipToken(e), a === 91) {
			if (o === e.pos - 1) r++;
			else if (n) return e.pos = l, -1;
		}
	}
	let p = -1;
	return i && (p = e.pos), e.pos = l, p;
}
var Cr = Sr;
function wr(e, t, n, r) {
	let i, a = t, o = {
		ok: !1,
		can_continue: !1,
		pos: 0,
		str: "",
		marker: 0
	};
	if (r) o.str = r.str, o.marker = r.marker;
	else {
		if (a >= n) return o;
		let r = e.charCodeAt(a);
		if (r !== 34 && r !== 39 && r !== 40) return o;
		t++, a++, r === 40 && (r = 41), o.marker = r;
	}
	for (; a < n;) {
		if (i = e.charCodeAt(a), i === o.marker) return o.pos = a + 1, o.str += _n(e.slice(t, a)), o.ok = !0, o;
		if (i === 40 && o.marker === 41) return o;
		i === 92 && a + 1 < n && a++, a++;
	}
	return o.can_continue = !0, o.str += _n(e.slice(t, a)), o;
}
var Tr = wr;
function Er(e, t) {
	if (!e.attrs) return -1;
	for (let n = 0; n < e.attrs.length; n++) if (e.attrs[n][0] === t) return n;
	return -1;
}
function Dr(e, t) {
	e.attrs ||= [], e.attrs.push(t);
}
function Or(e, t, n) {
	let r = Er(e, t), i = [t, n];
	r < 0 ? Dr(e, i) : e.attrs[r] = i;
}
function kr(e, t) {
	let n = Er(e, t);
	return n >= 0 ? e.attrs[n][1] : null;
}
function Ar(e, t, n) {
	let r = Er(e, t);
	r < 0 ? Dr(e, [t, n]) : e.attrs[r][1] = `${e.attrs[r][1]} ${n}`;
}
var jr = /* @__PURE__ */ qt({
	attrGet: () => kr,
	attrIndex: () => Er,
	attrJoin: () => Ar,
	attrPush: () => Dr,
	attrSet: () => Or,
	parseLinkDestination: () => vr,
	parseLinkLabel: () => Sr,
	parseLinkTitle: () => wr
});
function Mr(e) {
	return e.includes("\r") || e.includes("\0");
}
function Nr(e) {
	return typeof e == "string" ? e : e.toString();
}
function Pr(e) {
	if (e.inlineMode) {
		let t = new Jt("inline", "", 0);
		t.content = Nr(e.src), t.map = [0, 1], t.children = [], t.level = 0, e.tokens.push(t);
	} else e.md && e.md.block && e.md.block.parse(e.src, e.md, e.env, e.tokens);
}
var Fr = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/, Ir = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
function Lr(e, t) {
	let n = e.pos, r = e.src;
	if (r.charCodeAt(n) !== 60) return !1;
	let i = n, a = e.posMax;
	for (;;) {
		if (++n >= a) return !1;
		let e = r.charCodeAt(n);
		if (e === 60) return !1;
		if (e === 62) break;
	}
	let o = r.slice(i + 1, n);
	if (Ir.test(o)) {
		let n = e.md.normalizeLink(o);
		if (!e.md.validateLink(n)) return !1;
		if (!t) {
			let t = e.push("link_open", "a", 1);
			t.attrs = [["href", n]], t.markup = "autolink", t.info = "auto";
			let r = e.push("text", "", 0);
			r.content = e.md.normalizeLinkText(o);
			let i = e.push("link_close", "a", -1);
			i.markup = "autolink", i.info = "auto";
		}
		return e.pos += o.length + 2, !0;
	}
	if (Fr.test(o)) {
		let n = e.md.normalizeLink(`mailto:${o}`);
		if (!e.md.validateLink(n)) return !1;
		if (!t) {
			let t = e.push("link_open", "a", 1);
			t.attrs = [["href", n]], t.markup = "autolink", t.info = "auto";
			let r = e.push("text", "", 0);
			r.content = e.md.normalizeLinkText(o);
			let i = e.push("link_close", "a", -1);
			i.markup = "autolink", i.info = "auto";
		}
		return e.pos += o.length + 2, !0;
	}
	return !1;
}
var Rr = Lr;
function zr(e, t) {
	let n = e.src, r = e.pos;
	if (n.charCodeAt(r) !== 96) return !1;
	let i = r;
	r++;
	let a = e.posMax;
	for (; r < a && n.charCodeAt(r) === 96;) r++;
	let o = n.slice(i, r), s = o.length;
	if (e.backticksScanned && (e.backticks[s] || 0) <= i) return t || (e.pending += o), e.pos += s, !0;
	let c = r, l;
	for (; (l = n.indexOf("`", c)) !== -1;) {
		for (c = l + 1; c < a && n.charCodeAt(c) === 96;) c++;
		let i = c - l;
		if (i === s) {
			if (!t) {
				let t = e.push("code_inline", "code", 0);
				t.markup = o;
				let i = n.slice(r, l);
				i.includes("\n") && (i = i.replace(/\n/g, " ")), i.length > 2 && i.charCodeAt(0) === 32 && i.charCodeAt(i.length - 1) === 32 && (i = i.slice(1, -1)), t.content = i;
			}
			return e.pos = c, !0;
		}
		e.backticks[i] = l;
	}
	return e.backticksScanned = !0, t || (e.pending += o), e.pos += s, !0;
}
var Br = zr;
function Vr(e) {
	let t = {}, n = e.length;
	if (!n) return;
	let r = 0, i = -2, a = [];
	for (let o = 0; o < n; o++) {
		let n = e[o];
		if (a.push(0), (e[r].marker !== n.marker || i !== n.token - 1) && (r = o), i = n.token, n.length = n.length || 0, !n.close) continue;
		Object.prototype.hasOwnProperty.call(t, n.marker) || (t[n.marker] = [
			-1,
			-1,
			-1,
			-1,
			-1,
			-1
		]);
		let s = t[n.marker][(n.open ? 3 : 0) + n.length % 3], c = r - a[r] - 1, l = c;
		for (; c > s; c -= a[c] + 1) {
			let t = e[c];
			if (t.marker === n.marker && t.open && t.end < 0) {
				let r = !1;
				if ((t.close || n.open) && (t.length + n.length) % 3 == 0 && (t.length % 3 != 0 || n.length % 3 != 0) && (r = !0), !r) {
					let r = c > 0 && !e[c - 1].open ? a[c - 1] + 1 : 0;
					a[o] = o - c + r, a[c] = r, n.open = !1, t.end = o, t.close = !1, l = -1, i = -2;
					break;
				}
			}
		}
		l !== -1 && (t[n.marker][(n.open ? 3 : 0) + (n.length || 0) % 3] = l);
	}
}
function Hr(e) {
	let t = e.tokens_meta, n = e.tokens_meta.length;
	Vr(e.delimiters);
	for (let e = 0; e < n; e++) t[e] && t[e].delimiters && Vr(t[e].delimiters);
}
var Ur = Hr, Wr = "*", Gr = "_";
function Kr(e, t) {
	if (t) return !1;
	let n = e.src.charCodeAt(e.pos);
	if (n !== 95 && n !== 42) return !1;
	let r = e.scanDelims(e.pos, n === 42);
	if (!r || r.length === 0) return !1;
	let i = n === 42 ? Wr : Gr, a = r.length, o = r.can_open, s = r.can_close, c = e.tokens, l = e.delimiters;
	for (let t = 0; t < a; t++) {
		let t = e.push("text", "", 0);
		t.content = i, l.push({
			marker: n,
			length: a,
			token: c.length - 1,
			end: -1,
			open: o,
			close: s
		});
	}
	return e.pos += a, !0;
}
function qr(e, t) {
	let n = t.length, r = e.tokens;
	for (let e = n - 1; e >= 0; e--) {
		let n = t[e], i = n.marker;
		if (i !== 95 && i !== 42 || n.end === -1) continue;
		let a = t[n.end], o = n.token, s = a.token, c = e > 0 && t[e - 1].end === n.end + 1 && t[e - 1].marker === i && t[e - 1].token === o - 1 && t[n.end + 1].token === s + 1, l = i === 42 ? Wr : Gr, u = r[o];
		c ? (u.type = "strong_open", u.tag = "strong", u.nesting = 1, u.markup = l + l, u.content = "") : (u.type = "em_open", u.tag = "em", u.nesting = 1, u.markup = l, u.content = "");
		let d = r[s];
		c ? (d.type = "strong_close", d.tag = "strong", d.nesting = -1, d.markup = l + l, d.content = "") : (d.type = "em_close", d.tag = "em", d.nesting = -1, d.markup = l, d.content = ""), c && (r[t[e - 1].token].content = "", r[t[n.end + 1].token].content = "", e--);
	}
}
function Jr(e) {
	let t = e.tokens_meta, n = e.tokens_meta.length;
	qr(e, e.delimiters);
	for (let r = 0; r < n; r++) t[r] && t[r].delimiters && qr(e, t[r].delimiters);
}
var Yr = {
	tokenize: Kr,
	postProcess: Jr
};
function Xr(e) {
	return wt(e);
}
function Zr(e) {
	return e >= 48 && e <= 57;
}
function Qr(e) {
	let t = e | 32;
	return Zr(e) || t >= 97 && t <= 102;
}
function $r(e) {
	let t = e | 32;
	return t >= 97 && t <= 122;
}
function ei(e) {
	return $r(e) || Zr(e);
}
function ti(e, t, n) {
	let r = t + 2;
	if (r >= n) return null;
	let i = !1, a = 7, o = r;
	for ((e.charCodeAt(r) | 32) == 120 && (i = !0, a = 6, r++, o = r); r < n && r - o < a;) {
		let t = e.charCodeAt(r);
		if (!(i ? Qr(t) : Zr(t))) break;
		r++;
	}
	return r === o || r >= n || e.charCodeAt(r) !== 59 ? null : e.slice(t, r + 1);
}
function ni(e, t, n) {
	let r = t + 1;
	if (r >= n || !$r(e.charCodeAt(r))) return null;
	for (r++; r < n && r - t - 1 < 32 && ei(e.charCodeAt(r));) r++;
	if (r - t - 1 < 2 || r >= n || e.charCodeAt(r) !== 59) return null;
	let i = e.slice(t, r + 1);
	return Xr(i) === i ? null : i;
}
function ri(e, t) {
	let n = e.pos, r = e.posMax;
	if (e.src.charCodeAt(n) !== 38 || n + 1 >= r) return !1;
	if (e.src.charCodeAt(n + 1) === 35) {
		let i = ti(e.src, n, r);
		if (i) {
			if (!t) {
				let t = (i.charCodeAt(2) | 32) == 120 ? Number.parseInt(i.slice(3, -1), 16) : Number.parseInt(i.slice(2, -1), 10), n = e.push("text_special", "", 0);
				n.content = un(t) ? dn(t) : dn(65533), n.markup = i, n.info = "entity";
			}
			return e.pos += i.length, !0;
		}
	} else {
		let i = ni(e.src, n, r);
		if (i) {
			let n = Xr(i);
			if (!t) {
				let t = e.push("text_special", "", 0);
				t.content = n, t.markup = i, t.info = "entity";
			}
			return e.pos += i.length, !0;
		}
	}
	return !1;
}
var ii = ri, ai = (() => {
	let e = Array(256).fill(0);
	for (let t = 0; t < 32; t++) e["\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".charCodeAt(t)] = 1;
	return e;
})(), oi = Array(128), si = Array(128);
for (let e = 0; e < 128; e++) {
	let t = String.fromCharCode(e);
	oi[e] = `\\${t}`, si[e] = ai[e] ? t : oi[e];
}
function ci(e, t, n) {
	e.pending && e.pushPending();
	let r = new Jt("text_special", "", 0);
	r.level = e.level, r.content = t, r.markup = n, r.info = "escape", e.pendingLevel = e.level, e.tokens.push(r), e.tokens_meta.push(null);
}
function li(e, t) {
	let n = e.pos, r = e.posMax, i = e.src;
	if (i.charCodeAt(n) !== 92 || (n++, n >= r)) return !1;
	let a = i.charCodeAt(n);
	if (a === 10) {
		for (t || e.push("hardbreak", "br", 0), n++; n < r && (a = i.charCodeAt(n), a === 9 || a === 32);) n++;
		return e.pos = n, !0;
	}
	if (a < 128) return t ? (e.pos = n + 1, !0) : (ci(e, si[a], oi[a]), e.pos = n + 1, !0);
	if (t) {
		if (a >= 55296 && a <= 56319 && n + 1 < r) {
			let e = i.charCodeAt(n + 1);
			e >= 56320 && e <= 57343 && n++;
		}
		return e.pos = n + 1, !0;
	}
	let o = i.charAt(n);
	if (a >= 55296 && a <= 56319 && n + 1 < r) {
		let e = i.charCodeAt(n + 1);
		e >= 56320 && e <= 57343 && (o += i.charAt(n + 1), n++);
	}
	let s = `\\${o}`;
	return ci(e, a < 256 && ai[a] ? o : s, s), e.pos = n + 1, !0;
}
var ui = li;
function di(e) {
	let t, n, r = 0, i = e.tokens, a = e.tokens.length;
	for (t = n = 0; t < a; t++) {
		let e = i[t];
		e && (e.nesting && e.nesting < 0 && r--, e.level = r, e.nesting && e.nesting > 0 && r++, e.type === "text" && t + 1 < a && i[t + 1]?.type === "text" ? i[t + 1].content = e.content + i[t + 1].content : (t !== n && (i[n] = e), n++));
	}
	t !== n && (i.length = n);
}
var fi = di, pi = "<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^\"'=<>`\\x00-\\x20]+|'[^']*'|\"[^\"]*\"))?)*\\s*\\/?>", mi = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>", hi = /* @__PURE__ */ RegExp(`^(?:${pi}|${mi}|<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->|<\\?[\\s\\S]*?\\?>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)`), gi = /* @__PURE__ */ RegExp(`^(?:${pi}|${mi})`);
function _i(e) {
	return e === 32 || e === 9 || e === 10 || e === 12 || e === 13;
}
function vi(e) {
	if (e.length < 3 || e.charCodeAt(0) !== 60 || (e.charCodeAt(1) | 32) != 97) return !1;
	let t = e.charCodeAt(2);
	return t === 62 || _i(t);
}
function yi(e) {
	if (e.length < 4 || e.charCodeAt(0) !== 60 || e.charCodeAt(1) !== 47 || (e.charCodeAt(2) | 32) != 97) return !1;
	for (let t = 3; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n === 62) return !0;
		if (!_i(n)) return !1;
	}
	return !1;
}
function bi(e) {
	let t = e | 32;
	return t >= 97 && t <= 122;
}
function xi(e, t) {
	if (!e.md.options.html) return !1;
	let n = e.posMax, r = e.pos, i = e.src;
	if (i.charCodeAt(r) !== 60 || r + 2 >= n) return !1;
	let a = i.charCodeAt(r + 1);
	if (a !== 33 && a !== 63 && a !== 47 && !bi(a)) return !1;
	let o = i.slice(r).match(hi);
	if (!o) return !1;
	let s = o[0];
	if (!t) {
		let t = e.pushSimple("html_inline", "");
		t.content = s, vi(s) && e.linkLevel++, yi(s) && e.linkLevel--;
	}
	return e.pos += s.length, !0;
}
var Si = xi;
function Ci(e, t) {
	let n, r, i, a, o, s, c, l, u = "", d = e.pos, f = e.posMax;
	if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91) return !1;
	let p = e.pos + 2, m = Cr(e, e.pos + 1, !1);
	if (m < 0) return !1;
	if (a = m + 1, a < f && e.src.charCodeAt(a) === 40) {
		for (a++; a < f && (n = e.src.charCodeAt(a), n === 32 || n === 10); a++);
		if (a >= f) return !1;
		if (s = yr(e.src, a, e.posMax), s.ok) {
			for (u = e.md.normalizeLink(s.str), e.md.validateLink(u) ? a = s.pos : u = "", l = a; a < f && (n = e.src.charCodeAt(a), n === 32 || n === 10); a++);
			if (s = Tr(e.src, a, e.posMax), a < f && l !== a && s.ok) for (c = s.str, a = s.pos; a < f && (n = e.src.charCodeAt(a), n === 32 || n === 10); a++);
			else c = "";
		}
		if (a >= f || e.src.charCodeAt(a) !== 41) return e.pos = d, !1;
		a++;
	} else {
		if (e.env.references === void 0) return !1;
		if (a < f && e.src.charCodeAt(a) === 91 ? (l = a + 1, a = Cr(e, a), a >= 0 ? i = e.src.slice(l, a++) : a = m + 1) : a = m + 1, i ||= e.src.slice(p, m), o = e.env.references[cn(i)], !o) return e.pos = d, !1;
		u = o.href, c = o.title;
	}
	if (!t) {
		r = e.src.slice(p, m);
		let t = [];
		e.md.inline.parse(r, e.md, e.env, t);
		let n = e.push("image", "img", 0);
		n.attrs = [["src", u], ["alt", ""]], n.children = t, n.content = r, c && n.attrs.push(["title", c]);
	}
	return e.pos = a, e.posMax = f, !0;
}
var wi = Ci;
function Ti(e, t, n) {
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n !== 32 && n !== 10) break;
		t++;
	}
	return t;
}
function Ei(e, t) {
	if (e.src.charCodeAt(e.pos) !== 91) return !1;
	let n = e.src, r = e.pos, i = e.posMax, a = e.pos + 1, o = Cr(e, e.pos, !0);
	if (o < 0) return !1;
	let s = o + 1, c = "", l = "", u = !0;
	if (s < i && n.charCodeAt(s) === 40) {
		s = Ti(n, s + 1, i);
		let t = yr(n, s, i);
		if (t.ok) {
			let n = e.md.normalizeLink(t.str);
			e.md.validateLink(n) && (c = n, s = t.pos, u = !1);
		} else s < i && n.charCodeAt(s) === 41 && (c = "", u = !1);
		if (!u) {
			if (s = Ti(n, s, i), s < i && n.charCodeAt(s) !== 41) {
				let e = Tr(n, s, i);
				e.ok && (l = e.str, s = Ti(n, e.pos, i));
			}
			s < i && n.charCodeAt(s) === 41 ? s++ : u = !0;
		}
	}
	if (u) {
		if (e.env.references === void 0) return !1;
		let t;
		if (s = o + 1, s < i && n.charCodeAt(s) === 91) {
			let r = s + 1, i = Cr(e, s);
			i >= 0 ? (t = n.slice(r, i), t ||= n.slice(a, o), s = i + 1) : t = n.slice(a, o);
		} else t = n.slice(a, o);
		let u = e.env.references[cn(t)];
		if (!u) return e.pos = r, !1;
		c = u.href, l = u.title;
	}
	if (!t) {
		e.pos = a, e.posMax = o;
		let t = e.push("link_open", "a", 1);
		t.attrs = l ? [["href", c], ["title", l]] : [["href", c]], e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push("link_close", "a", -1);
	}
	return e.pos = s, e.posMax = i, !0;
}
var Di = Ei;
function Oi(e) {
	let t = e | 32;
	return t >= 97 && t <= 122;
}
function ki(e) {
	return e >= 48 && e <= 57;
}
function Ai(e) {
	return Oi(e) || ki(e) || e === 43 || e === 45 || e === 46;
}
function ji(e) {
	if (e.length === 0) return null;
	let t = e.length - 1;
	for (; t >= 0 && Ai(e.charCodeAt(t));) t--;
	return t++, t >= e.length || !Oi(e.charCodeAt(t)) ? null : e.slice(t);
}
function Mi(e, t, n) {
	let r = t;
	for (; r < n;) {
		let t = e.charCodeAt(r);
		if (t <= 32 || t === 127 || t === 60) break;
		r++;
	}
	return e.slice(t, r);
}
function Ni(e, t) {
	if (!e.md.options.linkify || e.linkLevel > 0) return !1;
	let n = e.pos, r = e.posMax;
	if (n + 3 > r || e.src.charCodeAt(n) !== 58 || e.src.charCodeAt(n + 1) !== 47 || e.src.charCodeAt(n + 2) !== 47) return !1;
	let i = ji(e.pending);
	if (!i) return !1;
	let a = Mi(e.src, n - i.length, r), o = e.md.linkify.matchAtStart(a);
	if (!o) return !1;
	let s = o.url;
	if (s.length <= i.length) return !1;
	let c = s.length;
	for (; c > 0 && s.charCodeAt(c - 1) === 42;) c--;
	c !== s.length && (s = s.slice(0, c));
	let l = e.md.normalizeLink(s);
	if (!e.md.validateLink(l)) return !1;
	if (!t) {
		e.pending = e.pending.slice(0, -i.length);
		let t = e.push("link_open", "a", 1);
		t.attrs = [["href", l]], t.markup = "linkify", t.info = "auto";
		let n = e.push("text", "", 0);
		n.content = e.md.normalizeLinkText(s);
		let r = e.push("link_close", "a", -1);
		r.markup = "linkify", r.info = "auto";
	}
	return e.pos += s.length - i.length, !0;
}
function Pi(e, t) {
	let n = e.pos;
	if (e.src.charCodeAt(n) !== 10) return !1;
	let r = e.pending.length - 1, i = e.posMax;
	if (!t) {
		if (r >= 0 && e.pending.charCodeAt(r) === 32) {
			if (r >= 1 && e.pending.charCodeAt(r - 1) === 32) {
				let t = r - 1;
				for (; t >= 1 && e.pending.charCodeAt(t - 1) === 32;) t--;
				e.pending = e.pending.slice(0, t), e.pushSimple("hardbreak", "br");
			} else e.pending = e.pending.slice(0, -1), e.pushSimple("softbreak", "br");
		} else e.pushSimple("softbreak", "br");
	}
	for (n++; n < i;) {
		let t = e.src.charCodeAt(n);
		if (t !== 9 && t !== 32) break;
		n++;
	}
	return e.pos = n, !0;
}
var Fi = Pi;
function Ii(e, t) {
	let n = e.pos, r = e.src.charCodeAt(n);
	if (t || r !== 126) return !1;
	let i = e.scanDelims(e.pos, !0);
	if (!i) return !1;
	let a = i.length, o = String.fromCharCode(r);
	if (a < 2) return !1;
	let s;
	a % 2 && (s = e.push("text", "", 0), s.content = o, a--);
	for (let t = 0; t < a; t += 2) s = e.push("text", "", 0), s.content = o + o, e.delimiters.push({
		marker: r,
		length: 0,
		token: e.tokens.length - 1,
		end: -1,
		open: i.can_open,
		close: i.can_close
	});
	return e.pos += i.length, !0;
}
function Li(e, t) {
	let n, r = [], i = t.length;
	for (let a = 0; a < i; a++) {
		let i = t[a];
		if (i.marker !== 126 || i.end === -1) continue;
		let o = t[i.end];
		n = e.tokens[i.token], n.type = "s_open", n.tag = "s", n.nesting = 1, n.markup = "~~", n.content = "", n = e.tokens[o.token], n.type = "s_close", n.tag = "s", n.nesting = -1, n.markup = "~~", n.content = "", e.tokens[o.token - 1].type === "text" && e.tokens[o.token - 1].content === "~" && r.push(o.token - 1);
	}
	for (; r.length;) {
		let t = r.pop(), i = t + 1;
		for (; i < e.tokens.length && e.tokens[i].type === "s_close";) i++;
		i--, t !== i && (n = e.tokens[i], e.tokens[i] = e.tokens[t], e.tokens[t] = n);
	}
}
function Ri(e) {
	let t = e.delimiters;
	Li(e, t);
	let n = e.tokens_meta;
	if (n) for (let t = 0; t < n.length; t++) n[t] && n[t].delimiters && Li(e, n[t].delimiters);
}
var zi = {
	tokenize: Ii,
	postProcess: Ri
}, Bi = /* @__PURE__ */ new Uint8Array(256);
for (let e of [
	10,
	33,
	35,
	36,
	37,
	38,
	42,
	43,
	45,
	58,
	60,
	61,
	62,
	64,
	91,
	92,
	93,
	94,
	95,
	96,
	123,
	125,
	126
]) Bi[e] = 1;
function Vi(e) {
	return e < 256 && Bi[e] === 1;
}
function Hi(e, t) {
	let n = e.src, r = e.pos, i = e.posMax;
	if (r >= i || Vi(n.charCodeAt(r))) return !1;
	let a = r + 1;
	for (; a < i && !Vi(n.charCodeAt(a));) a++;
	return t || (e.pending += a === r + 1 ? n.charAt(r) : n.slice(r, a)), e.pos = a, !0;
}
var Ui = Hi;
function K() {
	return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Wi(e) {
	if (e.length === 0) return 0;
	let t = e.slice().sort((e, t) => e - t), n = Math.floor(t.length / 2);
	return t.length % 2 == 0 ? (t[n - 1] + t[n]) / 2 : t[n];
}
function Gi(e, t) {
	return {
		chain: e,
		name: t,
		calls: 0,
		hits: 0,
		inclusiveMs: 0,
		medianMs: 0,
		maxMs: 0,
		normalCalls: 0,
		normalHits: 0,
		silentCalls: 0,
		silentHits: 0,
		samples: []
	};
}
function Ki(e) {
	let t = e;
	if (!t) return null;
	if (t.__mdtsRuleProfile) return t.__mdtsRuleProfile;
	if (!t.__mdtsProfileRules) return null;
	let n = t.__mdtsProfileRules === !0 ? {} : t.__mdtsProfileRules, r = {
		enabled: !0,
		fixture: n.fixture,
		mode: n.mode,
		startedAt: K(),
		records: Object.create(null)
	};
	return t.__mdtsRuleProfile = r, r;
}
function qi(e, t, n, r, i, a) {
	let o = Ki(e);
	if (!o) return;
	let s = `${t}:${n}`, c = o.records[s] ?? (o.records[s] = Gi(t, n));
	c.calls++, c.inclusiveMs += r, r > c.maxMs && (c.maxMs = r), c.samples.push(r), a ? (c.silentCalls++, i && c.silentHits++) : (c.normalCalls++, i && c.normalHits++), i && c.hits++, o.completedAt = K();
}
function Ji(e) {
	let t = Ki(e);
	if (!t) return null;
	let n = Object.keys(t.records);
	for (let e = 0; e < n.length; e++) {
		let r = t.records[n[e]];
		r.medianMs = Wi(r.samples);
	}
	return t.completedAt = K(), t;
}
var Yi = class {
	rules = [];
	cache = null;
	namedCache = null;
	version = 0;
	invalidateCache() {
		this.cache = null, this.namedCache = null, this.version++;
	}
	push(e, t, n) {
		let r = this.rules.findIndex((t) => t.name === e);
		r >= 0 && this.rules.splice(r, 1), this.rules.push({
			name: e,
			fn: t,
			alt: n?.alt || [],
			enabled: !0
		}), this.invalidateCache();
	}
	at(e, t, n) {
		let r = this.rules.findIndex((t) => t.name === e);
		if (t === void 0) {
			if (r < 0) return;
			let e = this.rules[r];
			return Object.freeze({
				name: e.name,
				fn: e.fn,
				alt: e.alt ? Object.freeze(e.alt.slice()) : void 0,
				enabled: e.enabled
			});
		}
		if (r < 0) throw Error(`Parser rule not found: ${e}`);
		this.rules[r].fn = t, n?.alt !== void 0 && (this.rules[r].alt = n.alt), this.invalidateCache();
	}
	before(e, t, n, r) {
		let i = this.rules.findIndex((t) => t.name === e);
		if (i < 0) throw Error(`Parser rule not found: ${e}`);
		let a = this.rules.findIndex((e) => e.name === t);
		a >= 0 && this.rules.splice(a, 1), this.rules.splice(i, 0, {
			name: t,
			fn: n,
			alt: r?.alt || [],
			enabled: !0
		}), this.invalidateCache();
	}
	after(e, t, n, r) {
		let i = this.rules.findIndex((t) => t.name === e);
		if (i < 0) throw Error(`Parser rule not found: ${e}`);
		let a = this.rules.findIndex((e) => e.name === t);
		a >= 0 && this.rules.splice(a, 1), this.rules.splice(i + 1, 0, {
			name: t,
			fn: n,
			alt: r?.alt || [],
			enabled: !0
		}), this.invalidateCache();
	}
	enable(e, t) {
		let n = Array.isArray(e) ? e : [e], r = [], i = !1;
		for (let e of n) {
			let n = this.rules.findIndex((t) => t.name === e);
			if (n < 0) {
				if (!t) throw Error(`Rules manager: invalid rule name ${e}`);
			} else r.push(e), this.rules[n].enabled || (this.rules[n].enabled = !0, i = !0);
		}
		return i && this.invalidateCache(), r;
	}
	disable(e, t) {
		let n = Array.isArray(e) ? e : [e], r = [], i = !1;
		for (let e of n) {
			let n = this.rules.findIndex((t) => t.name === e);
			if (n < 0) {
				if (!t) throw Error(`Rules manager: invalid rule name ${e}`);
			} else r.push(e), this.rules[n].enabled && (this.rules[n].enabled = !1, i = !0);
		}
		return i && this.invalidateCache(), r;
	}
	enableOnly(e) {
		let t = new Set(e), n = !1;
		for (let e of this.rules) {
			let r = t.has(e.name);
			e.enabled !== r && (e.enabled = r, n = !0);
		}
		n && this.invalidateCache();
	}
	getRules(e) {
		let t = e || "";
		return this.cache || this.compileCache(), this.cache.get(t) ?? [];
	}
	getNamedRules(e) {
		let t = e || "";
		return this.namedCache || this.compileCache(), this.namedCache.get(t) ?? [];
	}
	compileCache() {
		let e = /* @__PURE__ */ new Set([""]);
		for (let t of this.rules) if (t.enabled && t.alt) for (let n of t.alt) e.add(n);
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		for (let r of e) {
			let e = [], i = [];
			for (let t of this.rules) t.enabled && (r === "" || t.alt?.includes(r)) && (e.push(t.fn), i.push({
				name: t.name,
				fn: t.fn
			}));
			t.set(r, e), n.set(r, i);
		}
		this.cache = t, this.namedCache = n;
	}
}, Xi = class {
	src;
	md;
	env;
	tokens;
	tokens_meta;
	pos;
	posMax;
	level;
	pending;
	pendingLevel;
	cache;
	delimiters;
	_prev_delimiters;
	backticks;
	backticksScanned;
	linkLevel;
	linkLabelNoCloseFrom;
	maxNesting;
	constructor(e, t, n, r) {
		this.src = e, this.md = t, this.env = n, this.tokens = r, this.tokens_meta = Array(r.length), this.pos = 0, this.posMax = e.length, this.level = 0, this.pending = "", this.pendingLevel = 0, this.cache = [], this.delimiters = [], this._prev_delimiters = [], this.backticks = {}, this.backticksScanned = !1, this.linkLevel = 0, this.linkLabelNoCloseFrom = -1, this.maxNesting = t.options.maxNesting;
	}
	pushPending() {
		let e = new Jt("text", "", 0);
		return e.content = this.pending, e.level = this.pendingLevel, this.tokens.push(e), this.pending = "", e;
	}
	pushSimple(e, t) {
		this.pending && this.pushPending();
		let n = new Jt(e, t, 0);
		return n.level = this.level, this.pendingLevel = this.level, this.tokens.push(n), this.tokens_meta.push(null), n;
	}
	push(e, t, n) {
		if (this.pending && this.pushPending(), n === 0) return this.pushSimple(e, t);
		let r = new Jt(e, t, n), i = null;
		return n < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), r.level = this.level, n > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], i = { delimiters: this.delimiters }), this.pendingLevel = this.level, this.tokens.push(r), this.tokens_meta.push(i), r;
	}
	scanDelims(e, t) {
		let { src: n, posMax: r } = this, i = n.charCodeAt(e), a = e;
		for (; a < r && n.charCodeAt(a) === i;) a++;
		let o = a - e, s = e > 0 ? n.charCodeAt(e - 1) : 32, c = a < r ? n.charCodeAt(a) : 32, l = nn(s), u = nn(c), d = on(s), f = on(c), p = !u && (!f || l || d), m = !l && (!d || u || f);
		return {
			can_open: p && (t || !m || d),
			can_close: m && (t || !p || f),
			length: o
		};
	}
};
Xi.prototype.Token = Jt;
var Zi = /[\n!#$%&*+\-:<=>@[\]\\^_`{}~]/;
function Qi(e, t) {
	switch (e.src.charCodeAt(e.pos)) {
		case 10: return Fi(e, t);
		case 33: return wi(e, t);
		case 38: return ii(e, t);
		case 42:
		case 95: return Yr.tokenize(e, t);
		case 58: return e.md.options.linkify && Ni(e, t);
		case 60: return Rr(e, t) || Si(e, t);
		case 91: return Di(e, t);
		case 92: return ui(e, t);
		case 96: return Br(e, t);
		case 126: return zi.tokenize(e, t);
		default: return Ui(e, t);
	}
}
function $i(e) {
	return !Zi.test(e);
}
var ea = class {
	ruler;
	ruler2;
	State = Xi;
	cachedRulesVersion = -1;
	cachedRules = [];
	cachedRules2Version = -1;
	cachedRules2 = [];
	defaultRulerVersion;
	defaultRuler2Version;
	constructor() {
		this.ruler = new Yi(), this.ruler2 = new Yi(), this.ruler.push("text", Ui), this.ruler.push("linkify", Ni), this.ruler.push("newline", Fi), this.ruler.push("escape", ui), this.ruler.push("backticks", Br), this.ruler.push("strikethrough", zi.tokenize), this.ruler.push("emphasis", Yr.tokenize), this.ruler.push("link", Di), this.ruler.push("image", wi), this.ruler.push("autolink", Rr), this.ruler.push("html_inline", Si), this.ruler.push("entity", ii), this.ruler2.push("balance_pairs", Ur), this.ruler2.push("strikethrough", zi.postProcess), this.ruler2.push("emphasis", Yr.postProcess), this.ruler2.push("fragments_join", fi), this.defaultRulerVersion = this.ruler.version, this.defaultRuler2Version = this.ruler2.version;
	}
	skipToken(e) {
		let t = e.pos, n = this.getRules(), r = n.length, i = e.cache, a = i[t], o = !!e.env && (Object.prototype.hasOwnProperty.call(e.env, "__mdtsRuleProfile") || Object.prototype.hasOwnProperty.call(e.env, "__mdtsProfileRules"));
		if (a !== void 0) {
			e.pos = a;
			return;
		}
		let s = !1;
		if (e.level < e.maxNesting) {
			if (o) {
				let n = this.ruler.getNamedRules("");
				for (let i = 0; i < r; i++) {
					e.level++;
					let r = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
					s = n[i].fn(e, !0);
					let a = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
					if (qi(e.env, "inline", n[i].name, a - r, !!s, !0), e.level--, s) {
						if (t >= e.pos) throw Error("inline rule didn't increment state.pos");
						break;
					}
				}
			} else if (this.isDefaultRuleset()) {
				if (e.level++, s = Qi(e, !0), e.level--, s && t >= e.pos) throw Error("inline rule didn't increment state.pos");
			} else for (let i = 0; i < r; i++) if (e.level++, s = n[i](e, !0), e.level--, s) {
				if (t >= e.pos) throw Error("inline rule didn't increment state.pos");
				break;
			}
		} else e.pos = e.posMax;
		s || e.pos++, i[t] = e.pos;
	}
	tokenize(e) {
		let t = this.getRules(), n = t.length, r = e.posMax;
		if (!(e.env && (Object.prototype.hasOwnProperty.call(e.env, "__mdtsRuleProfile") || Object.prototype.hasOwnProperty.call(e.env, "__mdtsProfileRules")))) {
			let i = this.isDefaultRuleset();
			for (; e.pos < r;) {
				let a = e.pos, o = !1;
				if (e.level < e.maxNesting) {
					if (i) o = Qi(e, !1);
					else for (let r = 0; r < n && (o = t[r](e, !1), !o); r++);
					if (o && a >= e.pos) throw Error("inline rule didn't increment state.pos");
				}
				if (o) {
					if (e.pos >= r) break;
				} else e.pending += e.src.charAt(e.pos++);
			}
			e.pending && e.pushPending();
			return;
		}
		let i = this.ruler.getNamedRules("");
		for (; e.pos < r;) {
			let t = e.pos, a = !1;
			if (e.level < e.maxNesting) for (let r = 0; r < n; r++) {
				let n = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
				a = i[r].fn(e, !1);
				let o = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
				if (qi(e.env, "inline", i[r].name, o - n, !!a, !1), a) {
					if (t >= e.pos) throw Error("inline rule didn't increment state.pos");
					break;
				}
			}
			if (a) {
				if (e.pos >= r) break;
			} else e.pending += e.src.charAt(e.pos++);
		}
		e.pending && e.pushPending();
	}
	isDefaultRuleset() {
		return this.ruler.version === this.defaultRulerVersion && this.ruler2.version === this.defaultRuler2Version;
	}
	usesDefaultState() {
		return this.State === Xi;
	}
	parseSource(e, t, n, r) {
		if (typeof e == "string" && e.length > 0 && this.isDefaultRuleset() && this.usesDefaultState() && $i(e)) {
			let t = new Jt("text", "", 0);
			t.content = e, r.push(t);
			return;
		}
		let i = new this.State(e, t, n, r);
		this.tokenize(i);
		let a = this.getRules2(), o = a.length;
		if (!(i.env && (Object.prototype.hasOwnProperty.call(i.env, "__mdtsRuleProfile") || Object.prototype.hasOwnProperty.call(i.env, "__mdtsProfileRules")))) {
			for (let e = 0; e < o; e++) a[e](i, !1);
			return;
		}
		let s = this.ruler2.getNamedRules("");
		for (let e = 0; e < o; e++) {
			let t = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
			s[e].fn(i, !1);
			let n = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
			qi(i.env, "inline2", s[e].name, n - t, !0, !1);
		}
	}
	parse(e, t, n, r) {
		this.parseSource(e, t, n, r);
	}
	getRules() {
		return this.cachedRulesVersion !== this.ruler.version && (this.cachedRules = this.ruler.getRules(""), this.cachedRulesVersion = this.ruler.version), this.cachedRules;
	}
	getRules2() {
		return this.cachedRules2Version !== this.ruler2.version && (this.cachedRules2 = this.ruler2.getRules(""), this.cachedRules2Version = this.ruler2.version), this.cachedRules2;
	}
};
function ta(e) {
	let t = e.tokens, n = e.md?.inline, r = !!n?.isDefaultRuleset?.() && n?.usesDefaultState?.() !== !1;
	for (let n = 0, i = t.length; n < i; n++) {
		let i = t[n];
		if (i.type === "inline" && e.md) {
			if (i.children ||= [], r && i.content.length > 0 && $i(i.content)) {
				let e = new Jt("text", "", 0);
				e.content = i.content, i.children.push(e);
				continue;
			}
			e.md.inline.parse(i.content, e.md, e.env, i.children);
		}
	}
}
var na = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u, ra = /[0-9a-z]/i;
function ia(e) {
	return e.includes(".") || e.includes("@") || e.includes(":");
}
var aa = /* @__PURE__ */ new WeakMap();
function oa(e) {
	let t = e.re?.get_schema_search?.();
	if (!t) return !1;
	let n = aa.get(e);
	if (n && n.schemaSearch === t) return n.safe;
	let r = e.__schemas__, i = !0;
	if (r) {
		for (let e in r) if (e.charCodeAt(e.length - 1) !== 58) {
			i = !1;
			break;
		}
	}
	return aa.set(e, {
		schemaSearch: t,
		safe: i
	}), i;
}
function sa(e) {
	return /^<a[>\s]/i.test(e);
}
function ca(e) {
	return /^<\/a\s*>/i.test(e);
}
function la(e, t) {
	if (t.schema || t.index !== 0 || !t.raw) return t;
	for (let n = 1; n < t.raw.length; n++) {
		let r = t.raw[n - 1], i = t.raw[n];
		if (!na.test(r) || !ra.test(i)) continue;
		let a = t.raw.slice(n), o = e.match(a)?.[0];
		if (o && o.index === 0 && o.lastIndex === a.length) return {
			...o,
			index: t.index + n,
			lastIndex: t.index + n + o.lastIndex
		};
	}
	return t;
}
function ua(e) {
	let t = e.tokens;
	if (!e.md?.options?.linkify) return;
	let n = oa(e.md.linkify), r = (e) => !n || ia(e);
	for (let n = 0; n < t.length; n++) {
		let i = t[n];
		if (i.type !== "inline" || !r(i.content)) continue;
		let a = i.children;
		a || (a = [], i.children = a);
		let o = 0;
		for (let t = a.length - 1; t >= 0; t--) {
			let n = a[t];
			if (n.type === "link_close") {
				for (t--; t >= 0 && a[t].level !== n.level && a[t].type !== "link_open";) t--;
				continue;
			}
			if (n.type === "html_inline" && (sa(n.content) && o > 0 && o--, ca(n.content) && o++), o > 0 || n.type !== "text" || !r(n.content)) continue;
			let i = n.content, s = (e.md.linkify.match(i) || []).map((t) => la(e.md.linkify, t));
			if (s.length === 0) continue;
			let c = [], l = n.level, u = 0;
			s.length > 0 && s[0].index === 0 && t > 0 && a[t - 1].type === "text_special" && (s = s.slice(1));
			for (let t = 0; t < s.length; t++) {
				let n = s[t], r = e.md.normalizeLink(n.url);
				if (!e.md.validateLink(r)) continue;
				let a = n.text;
				a = n.schema ? n.schema === "mailto:" && !/^mailto:/i.test(a) ? e.md.normalizeLinkText(`mailto:${a}`).replace(/^mailto:/, "") : e.md.normalizeLinkText(a) : e.md.normalizeLinkText(`http://${a}`).replace(/^http:\/\//, "");
				let o = n.index;
				if (o > u) {
					let e = new Jt("text", "", 0);
					e.content = i.slice(u, o), e.level = l, c.push(e);
				}
				let d = new Jt("link_open", "a", 1);
				d.attrs = [["href", r]], d.level = l++, d.markup = "linkify", d.info = "auto", c.push(d);
				let f = new Jt("text", "", 0);
				f.content = a, f.level = l, c.push(f);
				let p = new Jt("link_close", "a", -1);
				p.level = --l, p.markup = "linkify", p.info = "auto", c.push(p), u = n.lastIndex;
			}
			if (u !== 0) {
				if (u < i.length) {
					let e = new Jt("text", "", 0);
					e.content = i.slice(u), e.level = l, c.push(e);
				}
				a.splice(t, 1, ...c);
			}
		}
	}
}
var da = /\r\n?|\n/g, fa = /\0/g;
function pa(e) {
	if (!e || typeof e.src != "string") return;
	let t = e.src, n = t.includes("\r"), r = t.includes("\0");
	if (!n && !r) return;
	let i = t;
	n && (i = i.replace(da, "\n")), r && (i = i.replace(fa, "�")), e.src = i;
}
var ma = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/, ha = /\((?:c|tm|r)\)/i, ga = /\((c|tm|r)\)/gi, _a = {
	c: "©",
	r: "®",
	tm: "™"
};
function va(e, t) {
	return _a[t.toLowerCase()];
}
function ya(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		r.type === "text" && !t && (r.content = r.content.replace(ga, va)), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
	}
}
function ba(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		r.type === "text" && !t && ma.test(r.content) && (r.content = r.content.replace(/\+-/g, "±").replace(/\.{2,}/g, "…").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/gm, "$1—").replace(/(^|\s)--(?=\s|$)/gm, "$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1–")), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
	}
}
function xa(e) {
	if (e.md?.options?.typographer) for (let t = e.tokens.length - 1; t >= 0; t--) {
		let n = e.tokens[t];
		if (n.type !== "inline") continue;
		let r = n.content || (Array.isArray(n.children) ? n.children.map((e) => e.type === "text" ? e.content : "").join("") : "");
		ha.test(r) && ya(n.children || []), ma.test(r) && ba(n.children || []);
	}
}
var Sa = class {
	rules = [];
	cache = null;
	namedCache = null;
	version = 0;
	invalidateCache() {
		this.cache = null, this.namedCache = null, this.version++;
	}
	push(e, t) {
		let n = this.rules.findIndex((t) => t.name === e);
		n >= 0 && this.rules.splice(n, 1), this.rules.push({
			name: e,
			fn: t,
			enabled: !0
		}), this.invalidateCache();
	}
	at(e, t) {
		let n = this.rules.findIndex((t) => t.name === e);
		if (n < 0) throw Error(`Parser rule not found: ${e}`);
		this.rules[n].fn = t, this.invalidateCache();
	}
	before(e, t, n) {
		let r = this.rules.findIndex((t) => t.name === e);
		if (r < 0) throw Error(`Parser rule not found: ${e}`);
		let i = this.rules.findIndex((e) => e.name === t);
		i >= 0 && this.rules.splice(i, 1), this.rules.splice(r, 0, {
			name: t,
			fn: n,
			enabled: !0
		}), this.invalidateCache();
	}
	after(e, t, n) {
		let r = this.rules.findIndex((t) => t.name === e);
		if (r < 0) throw Error(`Parser rule not found: ${e}`);
		let i = this.rules.findIndex((e) => e.name === t);
		i >= 0 && this.rules.splice(i, 1), this.rules.splice(r + 1, 0, {
			name: t,
			fn: n,
			enabled: !0
		}), this.invalidateCache();
	}
	enable(e, t) {
		let n = Array.isArray(e) ? e : [e], r = [], i = !1;
		for (let e of n) {
			let n = this.rules.findIndex((t) => t.name === e);
			if (n < 0) {
				if (!t) throw Error(`Rules manager: invalid rule name ${e}`);
			} else r.push(e), this.rules[n].enabled || (this.rules[n].enabled = !0, i = !0);
		}
		return i && this.invalidateCache(), r;
	}
	disable(e, t) {
		let n = Array.isArray(e) ? e : [e], r = [], i = !1;
		for (let e of n) {
			let n = this.rules.findIndex((t) => t.name === e);
			if (n < 0) {
				if (!t) throw Error(`Rules manager: invalid rule name ${e}`);
			} else r.push(e), this.rules[n].enabled && (this.rules[n].enabled = !1, i = !0);
		}
		return i && this.invalidateCache(), r;
	}
	enableOnly(e) {
		let t = new Set(e), n = !1;
		for (let e of this.rules) {
			let r = t.has(e.name);
			e.enabled !== r && (e.enabled = r, n = !0);
		}
		n && this.invalidateCache();
	}
	compileCache() {
		this.cache = this.rules.filter((e) => e.enabled).map((e) => e.fn), this.namedCache = this.rules.filter((e) => e.enabled).map((e) => ({
			name: e.name,
			fn: e.fn
		}));
	}
	getRules(e = "") {
		return this.cache || this.compileCache(), this.cache;
	}
	getNamedRules(e = "") {
		return this.namedCache || this.compileCache(), this.namedCache;
	}
}, Ca = /['"]/, wa = /['"]/g, Ta = "’";
function Ea(e, t, n) {
	return e.slice(0, t) + n + e.slice(t + 1);
}
function Da(e, t) {
	let n, r = [], i = t.md && t.md.options && t.md.options.quotes || "“”‘’";
	for (let t = 0; t < e.length; t++) {
		let a = e[t], o = e[t].level;
		for (n = r.length - 1; n >= 0 && !(r[n].level <= o); n--);
		if (r.length = n + 1, a.type !== "text") continue;
		let s = a.content, c = 0, l = s.length;
		OUTER: for (; c < l;) {
			wa.lastIndex = c;
			let u = wa.exec(s);
			if (!u) break;
			let d = !0, f = !0;
			c = u.index + 1;
			let p = u[0] === "'", m = 32;
			if (u.index - 1 >= 0) m = s.charCodeAt(u.index - 1);
			else for (n = t - 1; n >= 0 && e[n].type !== "softbreak" && e[n].type !== "hardbreak"; n--) if (e[n].content) {
				m = e[n].content.charCodeAt(e[n].content.length - 1);
				break;
			}
			let h = 32;
			if (c < l) h = s.charCodeAt(c);
			else for (n = t + 1; n < e.length && e[n].type !== "softbreak" && e[n].type !== "hardbreak"; n++) if (e[n].content) {
				h = e[n].content.charCodeAt(0);
				break;
			}
			let g = on(m), _ = on(h), v = nn(m), y = nn(h);
			if (y ? d = !1 : _ && (v || g || (d = !1)), v ? f = !1 : g && (y || _ || (f = !1)), h === 34 && u[0] === "\"" && m >= 48 && m <= 57 && (f = d = !1), d && f && (d = g, f = _), !d && !f) p && (a.content = Ea(a.content, u.index, Ta));
			else {
				if (f) for (n = r.length - 1; n >= 0; n--) {
					let d = r[n];
					if (r[n].level < o) break;
					if (d.single === p && r[n].level === o) {
						d = r[n];
						let o, f;
						p ? (o = i[2] || "‘", f = i[3] || "’") : (o = i[0] || "“", f = i[1] || "”"), a.content = Ea(a.content, u.index, f), e[d.token].content = Ea(e[d.token].content, d.pos, o), c += f.length - 1, d.token === t && (c += o.length - 1), s = a.content, l = s.length, r.length = n;
						continue OUTER;
					}
				}
				d ? r.push({
					token: t,
					pos: u.index,
					single: p,
					level: o
				}) : f && p && (a.content = Ea(a.content, u.index, Ta));
			}
		}
	}
}
function Oa(e) {
	if (e.md.options.typographer) for (let t = e.tokens.length - 1; t >= 0; t--) {
		let n = e.tokens[t];
		if (n.type !== "inline") continue;
		let r = typeof n.content == "string" ? n.content : (n.children || []).map((e) => e.content || "").join("");
		Ca.test(r) && n.children && Da(n.children, e);
	}
}
function ka(e) {
	let t = e.tokens || [], n = t.length;
	for (let e = 0; e < n; e++) {
		let n = t[e];
		if (n.type !== "inline" || !Array.isArray(n.children)) continue;
		let r = n.children, i = r.length;
		for (let e = 0; e < i; e++) r[e].type === "text_special" && (r[e].type = "text");
		let a = 0, o = 0;
		for (; o < i; o++) r[o].type === "text" && o + 1 < i && r[o + 1].type === "text" ? r[o + 1].content = r[o].content + r[o + 1].content : (o !== a && (r[a] = r[o]), a++);
		o !== a && (r.length = a);
	}
}
var Aa = /^(?:vbscript|javascript|file|data):/, ja = /^data:image\/(?:gif|png|jpeg|webp);/, Ma = [
	"http:",
	"https:",
	"mailto:"
], Na = /[^\0-\x7F]/, Pa = /xn--/, Fa = /%(?![0-9a-f]{2})|[^\w;/?:@&=+$,\-.!~*'()#%]/i, Ia = /%[0-9a-f]{2}/i;
function La(e) {
	let t = e.trim().toLowerCase();
	return !Aa.test(t) || ja.test(t);
}
function Ra(e) {
	let t = U(e, !0);
	if (t.hostname && (!t.protocol || Ma.includes(t.protocol)) && Na.test(t.hostname)) try {
		t.hostname = _r.default.toASCII(t.hostname);
	} catch {}
	let n = Mt(t);
	return Fa.test(n) ? jt(n) : n;
}
function za(e) {
	let t = U(e, !0);
	if (t.hostname && (!t.protocol || Ma.includes(t.protocol)) && (Na.test(t.hostname) || Pa.test(t.hostname))) try {
		t.hostname = _r.default.toUnicode(t.hostname);
	} catch {}
	let n = Mt(t);
	return Ia.test(n) ? H(n, `${H.defaultChars}%`) : n;
}
function Ba(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
function Va(e, t, n, r) {
	let i = e.src, a = e.bMarks, o = e.eMarks, s = e.tShift, c = e.sCount, l = e.bsCount, u = a[t] + s[t], d = o[t], f = e.lineMax;
	if (c[t] - e.blkIndent >= 4 || i.charCodeAt(u) !== 62) return !1;
	if (r) return !0;
	let p = [], m = [], h = [], g = [], _ = e.md.block.ruler.getRulesForState(e, "blockquote"), v = e.parentType;
	e.parentType = "blockquote";
	let y = !1, b;
	for (b = t; b < n; b++) {
		let t = c[b] < e.blkIndent;
		if (u = a[b] + s[b], d = o[b], u >= d) break;
		if (i.charCodeAt(u++) === 62 && !t) {
			let e = c[b] + 1, t, n;
			i.charCodeAt(u) === 32 ? (u++, e++, n = !1, t = !0) : i.charCodeAt(u) === 9 ? (t = !0, (l[b] + e) % 4 == 3 ? (u++, e++, n = !1) : n = !0) : t = !1;
			let r = e;
			for (p.push(a[b]), a[b] = u; u < d;) {
				let e = i.charCodeAt(u);
				if (Ba(e)) e === 9 ? r += 4 - (r + l[b] + +!!n) % 4 : r++;
				else break;
				u++;
			}
			y = u >= d, m.push(l[b]), l[b] = c[b] + 1 + +!!t, h.push(c[b]), c[b] = r - e, g.push(s[b]), s[b] = u - a[b];
			continue;
		}
		if (y) break;
		let r = !1;
		for (let t = 0, i = _.length; t < i; t++) if (_[t](e, b, n, !0)) {
			r = !0;
			break;
		}
		if (r) {
			e.lineMax = b, e.blkIndent !== 0 && (p.push(a[b]), m.push(l[b]), g.push(s[b]), h.push(c[b]), c[b] -= e.blkIndent);
			break;
		}
		p.push(a[b]), m.push(l[b]), g.push(s[b]), h.push(c[b]), c[b] = -1;
	}
	let x = e.blkIndent;
	e.blkIndent = 0;
	let S = e.push("blockquote_open", "blockquote", 1);
	S.markup = ">";
	let C = [t, 0];
	S.map = C, e.md.block.tokenize(e, t, b);
	let w = e.push("blockquote_close", "blockquote", -1);
	w.markup = ">", e.lineMax = f, e.parentType = v, C[1] = e.line;
	for (let e = 0; e < g.length; e++) a[e + t] = p[e], s[e + t] = g[e], c[e + t] = h[e], l[e + t] = m[e];
	return e.blkIndent = x, !0;
}
function Ha(e, t, n) {
	if (e.sCount[t] - e.blkIndent < 4) return !1;
	let r = t + 1, i = r;
	for (; r < n;) if (e.isEmpty(r)) r++;
	else if (e.sCount[r] - e.blkIndent >= 4) r++, i = r;
	else break;
	e.line = i;
	let a = e.push("code_block", "code", 0);
	return a.content = `${e.getLines(t, i, 4 + e.blkIndent, !1)}\n`, a.map = [t, e.line], !0;
}
function Ua(e, t, n, r) {
	let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4 || i + 3 > a) return !1;
	let o = e.src.charCodeAt(i);
	if (o !== 126 && o !== 96) return !1;
	let s = i;
	i = e.skipChars(i, o);
	let c = i - s;
	if (c < 3) return !1;
	let l = e.src.slice(s, i), u = e.src.slice(i, a);
	if (o === 96 && u.includes(String.fromCharCode(o))) return !1;
	if (r) return !0;
	let d = t, f = !1;
	for (; d++, !(d >= n || (i = s = e.bMarks[d] + e.tShift[d], a = e.eMarks[d], i < a && e.sCount[d] < e.blkIndent));) if (e.src.charCodeAt(i) === o && !(e.sCount[d] - e.blkIndent >= 4) && (i = e.skipChars(i, o), !(i - s < c) && (i = e.skipSpaces(i), !(i < a)))) {
		f = !0;
		break;
	}
	c = e.sCount[t], e.line = d + +!!f;
	let p = e.push("fence", "code", 0);
	return p.info = u, p.content = e.getLines(t + 1, d, c, !0), p.markup = l, p.map = [t, e.line], !0;
}
var Wa = [
	"",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6"
], Ga = [
	"",
	"#",
	"##",
	"###",
	"####",
	"#####",
	"######"
];
function Ka(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
function qa(e, t, n, r) {
	let i = e.src, a = e.bMarks, o = e.tShift, s = e.eMarks, c = a[t] + o[t], l = s[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let u = i.charCodeAt(c);
	if (u !== 35 || c >= l) return !1;
	let d = 1;
	for (u = i.charCodeAt(++c); u === 35 && c < l && d <= 6;) d++, u = i.charCodeAt(++c);
	if (d > 6 || c < l && !Ka(u)) return !1;
	if (r) return !0;
	l = e.skipSpacesBack(l, c);
	let f = e.skipCharsBack(l, 35, c);
	f > c && Ka(i.charCodeAt(f - 1)) && (l = f), e.line = t + 1;
	let p = e.push("heading_open", Wa[d], 1);
	p.markup = Ga[d], p.map = [t, e.line];
	let m = e.push("inline", "", 0);
	m.content = i.slice(c, l).trim(), m.map = [t, e.line], m.children = [];
	let h = e.push("heading_close", Wa[d], -1);
	return h.markup = Ga[d], !0;
}
function Ja(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
function Ya(e, t, n, r) {
	let i = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let a = e.bMarks[t] + e.tShift[t], o = e.src.charCodeAt(a++);
	if (o !== 42 && o !== 45 && o !== 95) return !1;
	let s = 1;
	for (; a < i;) {
		let t = e.src.charCodeAt(a++);
		if (t !== o && !Ja(t)) return !1;
		t === o && s++;
	}
	if (s < 3) return !1;
	if (r) return !0;
	e.line = t + 1;
	let c = e.push("hr", "hr", 0);
	return c.map = [t, e.line], c.markup = String.fromCharCode(o).repeat(s), !0;
}
var Xa = [
	[
		/^<(script|pre|style|textarea)(?=(\s|>|$))/i,
		/<\/(script|pre|style|textarea)>/i,
		!0
	],
	[
		/^<!--/,
		/-->/,
		!0
	],
	[
		/^<\?/,
		/\?>/,
		!0
	],
	[
		/^<![A-Z]/,
		/>/,
		!0
	],
	[
		/^<!\[CDATA\[/,
		/\]\]>/,
		!0
	],
	[
		RegExp(`^</?(${(/* @__PURE__ */ "address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul".split(".")).join("|")})(?=(\\s|/?>|$))`, "i"),
		/^$/,
		!0
	],
	[
		/* @__PURE__ */ RegExp(`${gi.source}\\s*$`),
		/^$/,
		!1
	]
];
function Za(e, t, n, r) {
	let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(i) !== 60) return !1;
	let o = e.src.slice(i, a), s = 0;
	for (; s < Xa.length && !Xa[s][0].test(o); s++);
	if (s === Xa.length) return !1;
	if (r) return Xa[s][2];
	let c = t + 1;
	if (!Xa[s][1].test(o)) {
		for (; c < n && !(e.sCount[c] < e.blkIndent); c++) if (i = e.bMarks[c] + e.tShift[c], a = e.eMarks[c], o = e.src.slice(i, a), Xa[s][1].test(o)) {
			o.length !== 0 && c++;
			break;
		}
	}
	e.line = c;
	let l = e.push("html_block", "", 0);
	return l.map = [t, c], l.content = e.getLines(t, c, e.blkIndent, !0), !0;
}
function Qa(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
var $a = {
	Pipe: 1,
	ParagraphTerminator: 2
}, eo = /* @__PURE__ */ new Uint8Array(256);
for (let e of [
	35,
	42,
	43,
	45,
	60,
	62,
	95,
	96,
	124,
	126,
	48,
	49,
	50,
	51,
	52,
	53,
	54,
	55,
	56,
	57
]) eo[e] = 1;
var to = class {
	src;
	md;
	env;
	tokens;
	bMarks = [];
	eMarks = [];
	tShift = [];
	sCount = [];
	bsCount = [];
	lineFlags = [];
	blkIndent = 0;
	line = 0;
	lineMax = 0;
	tight = !1;
	ddIndent = -1;
	listIndent = -1;
	parentType = "root";
	level = 0;
	constructor(e, t, n, r) {
		this.src = e, this.md = t, this.env = n, this.tokens = r;
		let i = this.src, a = i.length, o = this.bMarks, s = this.eMarks, c = this.tShift, l = this.sCount, u = this.bsCount, d = this.lineFlags, f = 0, p = i.indexOf("|");
		for (; f < a;) {
			let e = f;
			for (; e < a && e - f < 4 && i.charCodeAt(e) !== 10;) e++;
			if (e - f === 4 && e < a) {
				let t = i.indexOf("\n", e);
				e = t === -1 ? a : t;
			}
			let t = 0, n = 0, r = f;
			for (; r < e;) {
				let e = i.charCodeAt(r);
				if (e === 32) t++, n++, r++;
				else if (e === 9) t++, n += 4 - n % 4, r++;
				else break;
			}
			let m = 0;
			r < e && (eo[i.charCodeAt(r)] === 1 && (m |= $a.ParagraphTerminator), p < f && (p = i.indexOf("|", f)), p !== -1 && p < e && (m |= $a.Pipe | $a.ParagraphTerminator), p === -1 && (p = a)), o.push(f), s.push(e), c.push(t), l.push(n), u.push(0), d.push(m), f = e + 1;
		}
		o.push(a), s.push(a), c.push(0), l.push(0), u.push(0), d.push(0), this.lineMax = o.length - 1;
	}
	push(e, t, n) {
		if (n === 0) {
			let n = new Jt(e, t, 0);
			return n.block = !0, n.level = this.level, this.tokens.push(n), n;
		}
		let r = new Jt(e, t, n);
		return r.block = !0, n < 0 && this.level--, r.level = this.level, n > 0 && this.level++, this.tokens.push(r), r;
	}
	isEmpty(e) {
		return this.bMarks[e] + this.tShift[e] >= this.eMarks[e];
	}
	skipEmptyLines(e) {
		let t = this.bMarks, n = this.tShift, r = this.eMarks;
		for (let i = this.lineMax; e < i && !(t[e] + n[e] < r[e]); e++);
		return e;
	}
	skipSpaces(e) {
		let t = this.src;
		for (let n = t.length; e < n; e++) {
			let n = t.charCodeAt(e);
			if (n !== 9 && n !== 32) break;
		}
		return e;
	}
	skipSpacesBack(e, t) {
		if (e <= t) return e;
		let n = this.src;
		for (; e > t;) {
			let t = n.charCodeAt(--e);
			if (t !== 9 && t !== 32) return e + 1;
		}
		return e;
	}
	skipChars(e, t) {
		let n = this.src;
		for (let r = n.length; e < r && n.charCodeAt(e) === t; e++);
		return e;
	}
	skipCharsBack(e, t, n) {
		if (e <= n) return e;
		let r = this.src;
		for (; e > n;) if (t !== r.charCodeAt(--e)) return e + 1;
		return e;
	}
	getLines(e, t, n, r) {
		if (e >= t) return "";
		if (e + 1 === t) {
			let t = e, i = this.bMarks[t], a = i, o = r ? this.eMarks[t] + 1 : this.eMarks[t], s = 0, c = this.src, l = this.bsCount, u = this.tShift;
			for (; a < o && s < n;) {
				let e = c.charCodeAt(a);
				if (e === 9 || e === 32) e === 9 ? s += 4 - (s + l[t]) % 4 : s++;
				else if (a - i < u[t]) s++;
				else break;
				a++;
			}
			return s > n ? " ".repeat(s - n) + c.slice(a, o) : c.slice(a, o);
		}
		let i = Array(t - e), a = this.src, o = this.bMarks, s = this.eMarks, c = this.bsCount, l = this.tShift;
		for (let u = 0, d = e; d < t; d++, u++) {
			let e = 0, f = o[d], p = f, m;
			for (m = d + 1 < t || r ? s[d] + 1 : s[d]; p < m && e < n;) {
				let t = a.charCodeAt(p);
				if (Qa(t)) t === 9 ? e += 4 - (e + c[d]) % 4 : e++;
				else if (p - f < l[d]) e++;
				else break;
				p++;
			}
			e > n ? i[u] = " ".repeat(e - n) + a.slice(p, m) : i[u] = a.slice(p, m);
		}
		return i.join("");
	}
};
to.prototype.Token = Jt;
function no(e, t, n) {
	for (let r = t; r < n; r++) if (e.charCodeAt(r) === 124) return !0;
	return !1;
}
function ro(e) {
	let t = e?.md?.block?.ruler;
	return t ? t.version === t.__mdtsDefaultVersion : !1;
}
function io(e, t, n, r, i) {
	if (e.lineFlags && (e.lineFlags[t] & $a.ParagraphTerminator) === 0 || r >= i) return !1;
	let a = n.charCodeAt(r);
	switch (a) {
		case 35:
		case 42:
		case 43:
		case 45:
		case 60:
		case 62:
		case 95:
		case 96:
		case 126: return !0;
	}
	return a >= 48 && a <= 57 || no(n, r, i);
}
var ao = [
	"",
	"h1",
	"h2"
];
function oo(e, t, n) {
	let r = e.md.block.ruler.getRulesForState(e, "paragraph"), i = e.src, a = e.bMarks, o = e.tShift, s = e.eMarks, c = e.sCount, l = e.blkIndent, u = ro(e);
	if (c[t] - l >= 4) return !1;
	let d = e.parentType;
	e.parentType = "paragraph";
	let f = 0, p, m = t + 1;
	for (; m < n; m++) {
		let t = a[m] + o[m], d = s[m];
		if (t >= d) break;
		if (c[m] - l > 3) continue;
		if (c[m] >= l && (p = i.charCodeAt(t), p === 45 || p === 61)) {
			let e = t + 1, n = e;
			for (; e < d && i.charCodeAt(e) === p;) e++;
			for (n = e; e < d;) {
				let t = i.charCodeAt(e);
				if (t !== 9 && t !== 32) break;
				e++;
			}
			if (e >= d) {
				f = p === 61 ? 1 : 2;
				break;
			}
			if (n - t > 1) continue;
		}
		if (c[m] < 0 || u && !io(e, m, i, t, d)) continue;
		let h = !1;
		for (let t = 0, i = r.length; t < i; t++) if (r[t](e, m, n, !0)) {
			h = !0;
			break;
		}
		if (h) break;
	}
	if (!f) return !1;
	let h;
	if (m === t + 1) {
		let e = a[t] + o[t], n = s[t];
		for (; n > e;) {
			let e = i.charCodeAt(n - 1);
			if (e !== 9 && e !== 32) break;
			n--;
		}
		h = i.slice(e, n);
	} else h = e.getLines(t, m, l, !1).trim();
	e.line = m + 1;
	let g = p === 61 ? "=" : "-", _ = e.push("heading_open", ao[f], 1);
	_.markup = g, _.map = [t, e.line];
	let v = e.push("inline", "", 0);
	v.content = h, v.map = [t, e.line - 1], v.children = [];
	let y = e.push("heading_close", ao[f], -1);
	return y.markup = g, e.parentType = d, !0;
}
function so(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
function co(e, t) {
	let n = e.eMarks, r = e.bMarks, i = e.tShift, a = e.src, o = n[t], s = r[t] + i[t], c = a.charCodeAt(s++);
	return c !== 42 && c !== 45 && c !== 43 || s < o && !so(a.charCodeAt(s)) ? -1 : s;
}
function lo(e, t) {
	let n = e.bMarks, r = e.tShift, i = e.eMarks, a = e.src, o = n[t] + r[t], s = i[t], c = o;
	if (c + 1 >= s) return -1;
	let l = a.charCodeAt(c++);
	if (l < 48 || l > 57) return -1;
	for (;;) {
		if (c >= s) return -1;
		if (l = a.charCodeAt(c++), l >= 48 && l <= 57) {
			if (c - o >= 10) return -1;
		} else {
			if (l === 41 || l === 46) break;
			return -1;
		}
	}
	return c < s && (l = a.charCodeAt(c), !so(l)) ? -1 : c;
}
function uo(e, t, n) {
	let r = e.bMarks, i = e.tShift, a = e.src, o = r[t] + i[t], s = 0;
	for (let e = o; e < n - 1; e++) s = s * 10 + a.charCodeAt(e) - 48;
	return s;
}
var fo = [
	"0",
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9"
];
function po(e, t) {
	let n = e.level + 2, r = e.tokens;
	for (let e = t + 2, i = r.length - 2; e < i; e++) {
		let t = r[e];
		if (t.level === n) {
			if (t.type === "paragraph_open") t.hidden = !0, r[e + 2].hidden = !0, e += 2;
			else if (t.nesting === 1) {
				let t = 1;
				for (; t > 0 && ++e < i;) t += r[e].nesting;
			}
		}
	}
}
function mo(e, t, n, r) {
	let i, a, o = 0, s = t, c = !0;
	if (e.sCount[s] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[s] - e.listIndent >= 4 && e.sCount[s] < e.blkIndent) return !1;
	let l = !1;
	r && e.parentType === "paragraph" && e.sCount[s] >= e.blkIndent && (l = !0);
	let u, d, f, p = e.src, m = e.bMarks, h = e.tShift, g = e.eMarks, _ = e.sCount, v = e.bsCount, y = m[s] + h[s];
	if (y >= g[s]) return !1;
	let b = p.charCodeAt(y);
	if (b >= 48 && b <= 57) {
		if (f = lo(e, s), f < 0 || (u = !0, o = y, d = uo(e, s, f), l && d !== 1)) return !1;
	} else if (b === 42 || b === 45 || b === 43) {
		if (f = co(e, s), f < 0) return !1;
		u = !1;
	} else return !1;
	if (l && e.skipSpaces(f) >= g[s]) return !1;
	if (r) return !0;
	let x = p.charCodeAt(f - 1), S = String.fromCharCode(x);
	if (u) {
		let t = e.push("ordered_list_open", "ol", 1);
		d !== void 0 && d !== 1 && (t.attrs = [["start", String(d)]]);
	} else e.push("bullet_list_open", "ul", 1);
	let C = [s, 0];
	e.tokens[e.tokens.length - 1].map = C, e.tokens[e.tokens.length - 1].markup = S;
	let w = !1, T = e.tokens.length - 1, E = e.md.block.ruler.getRulesForState(e, "list"), D = e.parentType;
	for (e.parentType = "list"; s < n;) {
		a = f, i = g[s];
		let t = _[s] + f - (m[s] + h[s]), r = t;
		for (; a < i;) {
			let e = p.charCodeAt(a);
			if (e === 9) r += 4 - (r + v[s]) % 4;
			else if (e === 32) r++;
			else break;
			a++;
		}
		let l = a, d;
		d = l >= i ? 1 : r - t, d > 4 && (d = 1);
		let y = t + d, b = e.push("list_item_open", "li", 1);
		b.markup = S;
		let C = [s, 0];
		b.map = C, u && (b.info = f - o - 1 == 1 ? fo[p.charCodeAt(o) - 48] : p.slice(o, f - 1));
		let T = e.tight, D = e.tShift[s], O = e.sCount[s], k = e.listIndent;
		if (e.listIndent = e.blkIndent, e.blkIndent = y, e.tight = !0, e.tShift[s] = l - m[s], e.sCount[s] = r, l >= i && e.isEmpty(s + 1) ? e.line = Math.min(e.line + 2, n) : e.md.block.tokenize(e, s, n, !0), (!e.tight || w) && (c = !1), w = e.line - s > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = k, e.tShift[s] = D, e.sCount[s] = O, e.tight = T, e.push("list_item_close", "li", -1).markup = S, s = e.line, C[1] = s, s >= n || e.sCount[s] < e.blkIndent || e.sCount[s] - e.blkIndent >= 4) break;
		let A = !1;
		for (let t = 0, r = E.length; t < r; t++) if (E[t](e, s, n, !0)) {
			A = !0;
			break;
		}
		if (A) break;
		if (u) {
			if (f = lo(e, s), f < 0) break;
			o = m[s] + h[s];
		} else if (f = co(e, s), f < 0) break;
		if (x !== p.charCodeAt(f - 1)) break;
	}
	return u ? e.push("ordered_list_close", "ol", -1).markup = S : e.push("bullet_list_close", "ul", -1).markup = S, C[1] = s, e.line = s, e.parentType = D, c && po(e, T), !0;
}
function ho(e) {
	return e === 9 || e === 32;
}
function go(e, t, n) {
	let r = e.md.block.ruler.getRulesForState(e, "paragraph"), i = e.parentType, a = e.src, o = e.bMarks, s = e.tShift, c = e.eMarks, l = e.sCount, u = e.blkIndent, d = ro(e), f = t + 1;
	for (e.parentType = "paragraph"; f < n && !e.isEmpty(f); f++) {
		if (l[f] - u > 3 || l[f] < 0) continue;
		if (i === "list" && l[f] >= u) {
			let e = o[f] + s[f], t = c[f];
			if (e < t) {
				let n = a.charCodeAt(e);
				if (n === 42 || n === 45 || n === 43) {
					if (e + 1 >= t || ho(a.charCodeAt(e + 1))) break;
				} else if (n >= 48 && n <= 57 && e + 1 < t) {
					let n = e + 1;
					for (;;) {
						if (n >= t) {
							n = -1;
							break;
						}
						let r = a.charCodeAt(n++);
						if (r >= 48 && r <= 57) {
							if (n - e >= 10) {
								n = -1;
								break;
							}
						} else {
							if ((r === 41 || r === 46) && (n >= t || ho(a.charCodeAt(n)))) break;
							n = -1;
							break;
						}
					}
					if (n >= 0) break;
				}
			}
		}
		let t = o[f] + s[f], p = c[f];
		if (d && !io(e, f, a, t, p)) continue;
		let m = !1;
		for (let t = 0, i = r.length; t < i; t++) if (r[t](e, f, n, !0)) {
			m = !0;
			break;
		}
		if (m) break;
	}
	let p = e.getLines(t, f, u, !1).trim();
	e.line = f;
	let m = e.push("paragraph_open", "p", 1);
	m.map = [t, e.line];
	let h = e.push("inline", "", 0);
	return h.content = p, h.map = [t, e.line], h.children = [], e.push("paragraph_close", "p", -1), e.parentType = i, !0;
}
function _o(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
function vo(e, t, n, r) {
	let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t], o = t + 1, s = e.md.block.ruler.getRulesForState(e, "reference");
	if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(i) !== 91) return !1;
	function c(t) {
		let n = e.lineMax;
		if (t >= n || e.isEmpty(t)) return null;
		let r = !1;
		if (e.sCount[t] - e.blkIndent > 3 && (r = !0), e.sCount[t] < 0 && (r = !0), !r) {
			let r = e.parentType;
			e.parentType = "reference";
			let i = !1;
			for (let r = 0, a = s.length; r < a; r++) if (s[r](e, t, n, !0)) {
				i = !0;
				break;
			}
			if (e.parentType = r, i) return null;
		}
		let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
		return e.src.slice(i, a + 1);
	}
	let l = e.src.slice(i, a + 1);
	a = l.length;
	let u = -1;
	for (i = 1; i < a; i++) {
		let e = l.charCodeAt(i);
		if (e === 91) return !1;
		if (e === 93) {
			u = i;
			break;
		}
		if (e === 10) {
			let e = c(o);
			e !== null && (l += e, a = l.length, o++);
		} else if (e === 92 && (i++, i < a && l.charCodeAt(i) === 10)) {
			let e = c(o);
			e !== null && (l += e, a = l.length, o++);
		}
	}
	if (u < 0 || l.charCodeAt(u + 1) !== 58) return !1;
	for (i = u + 2; i < a; i++) {
		let e = l.charCodeAt(i);
		if (e === 10) {
			let e = c(o);
			e !== null && (l += e, a = l.length, o++);
		} else if (!_o(e)) break;
	}
	let d = e.md.helpers.parseLinkDestination(l, i, a);
	if (!d.ok) return !1;
	let f = e.md.normalizeLink(d.str);
	if (!e.md.validateLink(f)) return !1;
	i = d.pos;
	let p = i, m = o, h = i;
	for (; i < a; i++) {
		let e = l.charCodeAt(i);
		if (e === 10) {
			let e = c(o);
			e !== null && (l += e, a = l.length, o++);
		} else if (!_o(e)) break;
	}
	let g = e.md.helpers.parseLinkTitle(l, i, a);
	for (; g.can_continue;) {
		let t = c(o);
		if (t === null) break;
		l += t, i = a, a = l.length, o++, g = e.md.helpers.parseLinkTitle(l, i, a, g);
	}
	let _;
	for (i < a && h !== i && g.ok ? (_ = g.str, i = g.pos) : (_ = "", i = p, o = m); i < a && _o(l.charCodeAt(i));) i++;
	if (i < a && l.charCodeAt(i) !== 10 && _) for (_ = "", i = p, o = m; i < a && _o(l.charCodeAt(i));) i++;
	if (i < a && l.charCodeAt(i) !== 10) return !1;
	let v = cn(l.slice(1, u));
	return v ? (r || (e.env.references === void 0 && (e.env.references = {}), e.env.references[v] === void 0 && (e.env.references[v] = {
		title: _,
		href: f
	}), e.line = o), !0) : !1;
}
function yo(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
var bo = 65536;
function xo(e, t) {
	let n = e.bMarks[t] + e.tShift[t], r = e.eMarks[t];
	return e.src.slice(n, r);
}
function So(e, t) {
	if (e.lineFlags) return (e.lineFlags[t] & $a.Pipe) !== 0;
	for (let n = e.bMarks[t] + e.tShift[t], r = e.eMarks[t]; n < r; n++) if (e.src.charCodeAt(n) === 124) return !0;
	return !1;
}
function Co(e) {
	if (!e.includes("\\")) return e.split("|");
	let t = [], n = e.length, r = 0, i = e.charCodeAt(r), a = !1, o = 0, s = "";
	for (; r < n;) i === 124 && (a ? (s += e.substring(o, r - 1), o = r) : (t.push(s + e.substring(o, r)), s = "", o = r + 1)), a = i === 92, r++, i = e.charCodeAt(r);
	return t.push(s + e.substring(o)), t;
}
function wo(e, t, n, r) {
	if (t + 2 > n) return !1;
	let i = t + 1;
	if (e.sCount[i] < e.blkIndent || e.sCount[i] - e.blkIndent >= 4) return !1;
	let a = e.bMarks[i] + e.tShift[i];
	if (a >= e.eMarks[i]) return !1;
	let o = e.src.charCodeAt(a++);
	if (o !== 124 && o !== 45 && o !== 58 || a >= e.eMarks[i]) return !1;
	let s = e.src.charCodeAt(a++);
	if (s !== 124 && s !== 45 && s !== 58 && !yo(s) || o === 45 && yo(s) || !So(e, t)) return !1;
	for (; a < e.eMarks[i];) {
		let t = e.src.charCodeAt(a);
		if (t !== 124 && t !== 45 && t !== 58 && !yo(t)) return !1;
		a++;
	}
	let c = xo(e, t + 1), l = c.split("|"), u = [];
	for (let e = 0; e < l.length; e++) {
		let t = l[e].trim();
		if (!t) {
			if (e === 0 || e === l.length - 1) continue;
			return !1;
		}
		if (!/^:?-+:?$/.test(t)) return !1;
		t.charCodeAt(t.length - 1) === 58 ? u.push(t.charCodeAt(0) === 58 ? "center" : "right") : t.charCodeAt(0) === 58 ? u.push("left") : u.push("");
	}
	if (c = xo(e, t).trim(), e.sCount[t] - e.blkIndent >= 4) return !1;
	l = Co(c), l.length && l[0] === "" && l.shift(), l.length && l[l.length - 1] === "" && l.pop();
	let d = l.length;
	if (d === 0 || d !== u.length) return !1;
	if (r) return !0;
	let f = e.parentType;
	e.parentType = "table";
	let p = e.md.block.ruler.getRulesForState(e, "blockquote"), m = e.push("table_open", "table", 1), h = [t, 0];
	m.map = h;
	let g = e.push("thead_open", "thead", 1);
	g.map = [t, t + 1];
	let _ = e.push("tr_open", "tr", 1);
	_.map = [t, t + 1];
	for (let t = 0; t < l.length; t++) {
		let n = e.push("th_open", "th", 1);
		u[t] && (n.attrs = [["style", `text-align:${u[t]}`]]);
		let r = e.push("inline", "", 0);
		r.content = l[t].trim(), r.children = [], e.push("th_close", "th", -1);
	}
	e.push("tr_close", "tr", -1), e.push("thead_close", "thead", -1);
	let v, y = 0;
	for (i = t + 2; i < n && !(e.sCount[i] < e.blkIndent); i++) {
		let r = !1;
		for (let t = 0, a = p.length; t < a; t++) if (p[t](e, i, n, !0)) {
			r = !0;
			break;
		}
		if (r || (c = xo(e, i).trim(), !c) || e.sCount[i] - e.blkIndent >= 4 || (l = Co(c), l.length && l[0] === "" && l.shift(), l.length && l[l.length - 1] === "" && l.pop(), y += d - l.length, y > bo)) break;
		if (i === t + 2) {
			let n = e.push("tbody_open", "tbody", 1);
			n.map = v = [t + 2, 0];
		}
		let a = e.push("tr_open", "tr", 1);
		a.map = [i, i + 1];
		for (let t = 0; t < d; t++) {
			let n = e.push("td_open", "td", 1);
			u[t] && (n.attrs = [["style", `text-align:${u[t]}`]]);
			let r = e.push("inline", "", 0);
			r.content = l[t] ? l[t].trim() : "", r.children = [], e.push("td_close", "td", -1);
		}
		e.push("tr_close", "tr", -1);
	}
	return v && (e.push("tbody_close", "tbody", -1), v[1] = i), e.push("table_close", "table", -1), h[1] = i, e.parentType = f, e.line = i, !0;
}
var To = class {
	_rules = [];
	cache = null;
	namedCache = null;
	version = 0;
	invalidateCache() {
		this.cache = null, this.namedCache = null, this.version++;
	}
	push(e, t, n) {
		this._rules.push({
			name: e,
			enabled: !0,
			fn: t,
			alt: n?.alt || []
		}), this.invalidateCache();
	}
	before(e, t, n, r) {
		let i = this._rules.findIndex((t) => t.name === e);
		if (i < 0) throw Error(`Parser rule not found: ${e}`);
		let a = this._rules.findIndex((e) => e.name === t);
		a >= 0 && this._rules.splice(a, 1), this._rules.splice(i, 0, {
			name: t,
			enabled: !0,
			fn: n,
			alt: r?.alt || []
		}), this.invalidateCache();
	}
	after(e, t, n, r) {
		let i = this._rules.findIndex((t) => t.name === e);
		if (i < 0) throw Error(`Parser rule not found: ${e}`);
		let a = this._rules.findIndex((e) => e.name === t);
		a >= 0 && this._rules.splice(a, 1), this._rules.splice(i + 1, 0, {
			name: t,
			enabled: !0,
			fn: n,
			alt: r?.alt || []
		}), this.invalidateCache();
	}
	getRules(e) {
		let t = e || "";
		return this.cache || this.compileCache(), this.cache[t] ?? [];
	}
	getNamedRules(e) {
		let t = e || "";
		return this.namedCache || this.compileCache(), this.namedCache[t] ?? [];
	}
	getRulesForState(e, t) {
		let n = e?.env;
		return n && (Object.prototype.hasOwnProperty.call(n, "__mdtsRuleProfile") || Object.prototype.hasOwnProperty.call(n, "__mdtsProfileRules")) ? this.getNamedRules(t).map(({ name: e, fn: t }) => (n, r, i, a) => {
			let o = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now(), s = t(n, r, i, a), c = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
			return qi(n?.env, "block", e, c - o, s, !!a), s;
		}) : this.getRules(t);
	}
	at(e, t, n) {
		let r = this._rules.findIndex((t) => t.name === e);
		if (r === -1) throw Error(`Parser rule not found: ${e}`);
		this._rules[r].fn = t, n?.alt && (this._rules[r].alt = n.alt), this.invalidateCache();
	}
	enable(e, t) {
		let n = Array.isArray(e) ? e : [e], r = [], i = !1;
		return n.forEach((e) => {
			let n = this._rules.findIndex((t) => t.name === e);
			if (n === -1) {
				if (t) return;
				throw Error(`Rules manager: invalid rule name ${e}`);
			}
			r.push(e), this._rules[n].enabled || (this._rules[n].enabled = !0, i = !0);
		}), i && this.invalidateCache(), r;
	}
	disable(e, t) {
		let n = Array.isArray(e) ? e : [e], r = [], i = !1;
		return n.forEach((e) => {
			let n = this._rules.findIndex((t) => t.name === e);
			if (n === -1) {
				if (t) return;
				throw Error(`Rules manager: invalid rule name ${e}`);
			}
			r.push(e), this._rules[n].enabled && (this._rules[n].enabled = !1, i = !0);
		}), i && this.invalidateCache(), r;
	}
	enableOnly(e) {
		let t = new Set(e), n = !1;
		for (let e of this._rules) {
			let r = t.has(e.name);
			e.enabled !== r && (e.enabled = r, n = !0);
		}
		n && this.invalidateCache();
	}
	compileCache() {
		let e = /* @__PURE__ */ new Set([""]);
		for (let t of this._rules) if (t.enabled) for (let n of t.alt) e.add(n);
		let t = Object.create(null), n = Object.create(null);
		for (let r of e) {
			let e = [], i = [];
			for (let t of this._rules) t.enabled && (r === "" || t.alt.includes(r)) && (e.push(t.fn), i.push({
				name: t.name,
				fn: t.fn
			}));
			t[r] = e, n[r] = i;
		}
		this.cache = t, this.namedCache = n;
	}
}, Eo = [
	[
		"table",
		wo,
		["paragraph", "reference"]
	],
	["code", Ha],
	[
		"fence",
		Ua,
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"blockquote",
		Va,
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"hr",
		Ya,
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"list",
		mo,
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	["reference", vo],
	[
		"html_block",
		Za,
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	[
		"heading",
		qa,
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	["lheading", oo],
	["paragraph", go]
], Do = class {
	ruler;
	cachedRulesVersion = -1;
	cachedRules = [];
	constructor() {
		this.ruler = new To();
		for (let e = 0; e < Eo.length; e++) this.ruler.push(Eo[e][0], Eo[e][1], { alt: (Eo[e][2] || []).slice() });
		this.ruler.__mdtsDefaultVersion = this.ruler.version;
	}
	tokenize(e, t, n) {
		let r = this.getRules(), i = r.length, a = e.md.options.maxNesting, o = e.bMarks, s = e.tShift, c = e.eMarks, l = e.sCount, u = t, d = !1;
		if (!(e.env && (Object.prototype.hasOwnProperty.call(e.env, "__mdtsRuleProfile") || Object.prototype.hasOwnProperty.call(e.env, "__mdtsProfileRules")))) {
			for (; u < n;) {
				for (; u < n && o[u] + s[u] >= c[u];) u++;
				if (e.line = u, u >= n || l[u] < e.blkIndent) break;
				if (e.level >= a) {
					e.line = n;
					break;
				}
				let t = e.line, f = !1;
				for (let a = 0; a < i; a++) if (f = r[a](e, u, n, !1), f) {
					if (t >= e.line) throw Error("block rule didn't increment state.line");
					break;
				}
				if (!f) throw Error("none of the block rules matched");
				e.tight = !d, o[e.line - 1] + s[e.line - 1] >= c[e.line - 1] && (d = !0), u = e.line, u < n && o[u] + s[u] >= c[u] && (d = !0, u++, e.line = u);
			}
			return;
		}
		let f = this.ruler.getNamedRules("");
		for (; u < n;) {
			for (; u < n && o[u] + s[u] >= c[u];) u++;
			if (e.line = u, u >= n || l[u] < e.blkIndent) break;
			if (e.level >= a) {
				e.line = n;
				break;
			}
			let t = e.line, r = !1;
			for (let a = 0; a < i; a++) {
				let i = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
				r = f[a].fn(e, u, n, !1);
				let o = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
				if (qi(e.env, "block", f[a].name, o - i, r, !1), r) {
					if (t >= e.line) throw Error("block rule didn't increment state.line");
					break;
				}
			}
			if (!r) throw Error("none of the block rules matched");
			e.tight = !d, o[e.line - 1] + s[e.line - 1] >= c[e.line - 1] && (d = !0), u = e.line, u < n && o[u] + s[u] >= c[u] && (d = !0, u++, e.line = u);
		}
	}
	parse(e, t, n, r) {
		if (!e || e.length === 0) return;
		let i = new to(e, t, n, r);
		this.tokenize(i, i.line, i.lineMax);
	}
	getRules() {
		return this.cachedRulesVersion !== this.ruler.version && (this.cachedRules = this.ruler.getRules(""), this.cachedRulesVersion = this.ruler.version), this.cachedRules;
	}
}, Oo = class {
	src;
	env;
	tokens;
	inlineMode;
	md;
	constructor(e, t, n = {}) {
		this.src = typeof e == "string" ? e || "" : e, this.env = n, this.tokens = [], this.inlineMode = !1, this.md = t;
	}
};
Oo.prototype.Token = Jt;
var ko = [
	["normalize", pa],
	["block", Pr],
	["inline", ta],
	["linkify", ua],
	["replacements", xa],
	["smartquotes", Oa],
	["text_join", ka]
], Ao = {
	html: !1,
	xhtmlOut: !1,
	breaks: !1,
	langPrefix: "language-",
	linkify: !1,
	typographer: !1,
	quotes: "“”‘’",
	maxNesting: 100
}, jo = {
	parseLinkLabel: Sr,
	parseLinkDestination: vr,
	parseLinkTitle: wr
};
function Mo() {
	return { ...Ao };
}
function No() {
	return { ...jo };
}
var Po = class {
	fallbackParser;
	lastState = null;
	block;
	inline;
	ruler;
	linkifyInstance = null;
	cachedCoreRulesVersion = -1;
	cachedCoreRules = [];
	cachedCoreNamedRulesVersion = -1;
	cachedCoreNamedRules = [];
	constructor() {
		this.block = new Do(), this.inline = new ea(), this.ruler = new Sa();
		for (let e = 0; e < ko.length; e++) {
			let [t, n] = ko[e];
			this.ruler.push(t, n);
		}
		this.fallbackParser = {
			block: this.block,
			inline: this.inline,
			core: this,
			options: Mo(),
			helpers: No(),
			normalizeLink: Ra,
			normalizeLinkText: za,
			validateLink: La,
			linkify: null
		};
	}
	resolveParser(e) {
		return e || (this.linkifyInstance ||= new gr({ fuzzyLink: !0 }), this.fallbackParser.block !== this.block && (this.fallbackParser.block = this.block), this.fallbackParser.inline !== this.inline && (this.fallbackParser.inline = this.inline), this.fallbackParser.core = this, this.fallbackParser.linkify = this.linkifyInstance, this.fallbackParser);
	}
	createState(e, t = {}, n) {
		return new Oo(e, this.resolveParser(n), t);
	}
	getCoreRules() {
		return this.cachedCoreRulesVersion !== this.ruler.version && (this.cachedCoreRules = this.ruler.getRules(""), this.cachedCoreRulesVersion = this.ruler.version), this.cachedCoreRules;
	}
	getCoreNamedRules() {
		return this.cachedCoreNamedRulesVersion !== this.ruler.version && (this.cachedCoreNamedRules = this.ruler.getNamedRules(""), this.cachedCoreNamedRulesVersion = this.ruler.version), this.cachedCoreNamedRules;
	}
	process(e, t) {
		let n = !!e.env && (Object.prototype.hasOwnProperty.call(e.env, "__mdtsRuleProfile") || Object.prototype.hasOwnProperty.call(e.env, "__mdtsProfileRules"));
		if (!n && !t) {
			let t = this.getCoreRules();
			for (let n = 0; n < t.length; n++) t[n](e);
			return;
		}
		let r = this.getCoreNamedRules();
		for (let i = 0; i < r.length; i++) {
			let a = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
			r[i].fn(e);
			let o = typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
			n && qi(e.env, "core", r[i].name, o - a, !0, !1), t?.(r[i], e);
		}
		n && Ji(e.env);
	}
	parseSource(e, t = {}, n) {
		if (typeof e != "string" && Mr(e)) return this.parse(Nr(e), t, n);
		let r = this.createState(e, t, n);
		return this.process(r), this.lastState = r, r;
	}
	parse(e, t = {}, n) {
		if (typeof e != "string") throw TypeError("Input data should be a String");
		return this.parseSource(e, t, n);
	}
	getTokens() {
		return this.lastState ? this.lastState.tokens : [];
	}
}, Fo = /[\n!#$%&*+\-:<=>@[\]\\^_`{}~]/;
function Io(e) {
	return !Fo.test(e);
}
function Lo(e, t) {
	let n = e.indexOf("\n", t);
	return n === -1 ? e.length : n;
}
function Ro(e, t, n) {
	for (let r = t; r < n; r++) {
		let t = e.charCodeAt(r);
		if (t !== 32 && t !== 9) return !1;
	}
	return !0;
}
function zo(e, t, n) {
	return t + 2 < n && e.charCodeAt(t) === 96 && e.charCodeAt(t + 1) === 96 && e.charCodeAt(t + 2) === 96;
}
function Bo(e, t, n) {
	return t + 1 < n && e.charCodeAt(t) === 45 && e.charCodeAt(t + 1) === 32;
}
function Vo(e) {
	if (e.length > 3) return Io(e);
	for (let t = 0; t < e.length; t++) switch (e.charCodeAt(t)) {
		case 10:
		case 33:
		case 35:
		case 36:
		case 37:
		case 38:
		case 42:
		case 43:
		case 45:
		case 58:
		case 60:
		case 61:
		case 62:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 125:
		case 126: return !1;
	}
	return !0;
}
var Ho = [
	"",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6"
], Uo = [
	"",
	"#",
	"##",
	"###",
	"####",
	"#####",
	"######"
], Wo = 0, Go = 1, Ko = 2;
function qo(e, t, n, r) {
	let i = new Jt(e, t, n);
	return i.level = r, i.block = !0, i;
}
function Jo(e, t, n) {
	let r = qo("inline", "", 0, n);
	r.map = [t, t + 1], r.content = e;
	let i = new Jt("text", "", 0);
	return i.content = e, r.children = [i], r;
}
function Yo(e, t, n, r, i) {
	let a = 0, o = n;
	for (; o < r && t.charCodeAt(o) === 35 && a < 6;) o++, a++;
	if (a === 0 || o >= r || t.charCodeAt(o) !== 32) return !1;
	let s = o + 1;
	for (; s < r && t.charCodeAt(s) === 32;) s++;
	let c = r;
	for (; c > s && t.charCodeAt(c - 1) === 32;) c--;
	let l = c;
	for (; l > s && t.charCodeAt(l - 1) === 35;) l--;
	if (l > s && t.charCodeAt(l - 1) === 32) for (c = l - 1; c > s && t.charCodeAt(c - 1) === 32;) c--;
	let u = t.slice(s, c);
	if (!Io(u)) return !1;
	let d = Ho[a], f = Uo[a], p = qo("heading_open", d, 1, 0);
	p.map = [i, i + 1], p.markup = f, e.push(p), e.push(Jo(u, i, 1));
	let m = qo("heading_close", d, -1, 0);
	return m.markup = f, e.push(m), !0;
}
function Xo(e, t, n) {
	let r = qo("paragraph_open", "p", 1, 0);
	r.map = [n, n + 1], e.push(r), e.push(Jo(t, n, 1)), e.push(qo("paragraph_close", "p", -1, 0));
}
function Zo(e, t, n) {
	let r = e.charCodeAt(n - 1);
	return r === 32 || r === 9 ? e.slice(t, n).trim() : e.slice(t, n);
}
function Qo(e, t) {
	for (; t < e.length && e.charCodeAt(t) === 10;) t++;
	return t;
}
function $o(e, t) {
	let n = qo("bullet_list_open", "ul", 1, 0);
	return n.map = [t, t], n.markup = "-", e.push(n), n;
}
function es(e, t, n) {
	let r = qo("list_item_open", "li", 1, 1);
	r.map = [n, n + 1], r.markup = "-", e.push(r);
	let i = qo("paragraph_open", "p", 1, 2);
	i.map = [n, n + 1], i.hidden = !0, e.push(i), e.push(Jo(t, n, 3));
	let a = qo("paragraph_close", "p", -1, 2);
	a.hidden = !0, e.push(a);
	let o = qo("list_item_close", "li", -1, 1);
	return o.markup = "-", e.push(o), r;
}
function ts(e) {
	let t = qo("bullet_list_close", "ul", -1, 0);
	t.markup = "-", e.push(t);
}
function ns(e, t, n, r) {
	if (!zo(e, t, n)) return null;
	let i = e.slice(t + 3, n);
	if (i.includes("`")) return null;
	let a = n < e.length ? n + 1 : n, o = a, s = a, c = r + 1;
	for (; s < e.length;) {
		let t = Lo(e, s);
		if (zo(e, s, t) && Ro(e, s + 3, t)) {
			let n = qo("fence", "code", 0, 0);
			return n.map = [r, c + 1], n.markup = "```", n.info = i, n.content = e.slice(a, o), {
				token: n,
				nextPos: t < e.length ? t + 1 : t,
				nextLine: c + 1
			};
		}
		s = t < e.length ? t + 1 : t, o = s, c++;
	}
	return null;
}
function rs(e, t) {
	if (e.length === 0) return t && (t.matched = !0), [];
	if (e.includes("\r") || e.includes("\0")) return null;
	let n = [], r = e.length >= 1e5 ? Wo : Ko, i = "", a = !1, o = !1, s = 0, c = 0;
	for (; s < e.length;) {
		let l = Lo(e, s);
		if (s === l) {
			s = l < e.length ? l + 1 : l, c++;
			continue;
		}
		let u = e.charCodeAt(s);
		if (u === 32 || u === 9) {
			if (!Ro(e, s, l)) return null;
			s = l < e.length ? l + 1 : l, c++;
			continue;
		}
		if (u === 35) {
			if (!Yo(n, e, s, l, c)) return null;
			t && (t.blocks++, t.headings++);
			let r = l < e.length ? l + 1 : l;
			s = Qo(e, r), c += 1 + s - r;
			continue;
		}
		if (u === 45) {
			if (!Bo(e, s, l)) return null;
			let r = c, i = s, a = c, o = null, u = null;
			for (; i < e.length;) {
				let t = Lo(e, i);
				if (!Bo(e, i, t)) break;
				let s = i + 2, c = t === s + 1 ? e[s] : e.slice(s, t);
				if (!Vo(c)) return null;
				o === null && (o = $o(n, r)), u = es(n, c, a), i = t < e.length ? t + 1 : t, a++;
			}
			if (o === null || u === null) return null;
			let d = i, f = a;
			for (; d < e.length;) {
				if (e.charCodeAt(d) === 10) {
					d++, f++;
					continue;
				}
				let t = Lo(e, d);
				if (!Ro(e, d, t)) {
					if (Bo(e, d, t)) return null;
					break;
				}
				d = t < e.length ? t + 1 : t, f++;
			}
			o.map[1] = f, u.map[1] = f, ts(n), t && (t.blocks++, t.lists++), s = d, c = f;
			continue;
		}
		if (u === 96) {
			let r = ns(e, s, l, c);
			if (!r) return null;
			n.push(r.token), t && (t.blocks++, t.fences++), s = Qo(e, r.nextPos), c = r.nextLine + s - r.nextPos;
			continue;
		}
		let d = Zo(e, s, l), f;
		if (r === Ko ? (t && t.paragraphCacheBypasses++, f = Io(d)) : r === Go && d === i ? (t && t.paragraphCacheHits++, f = a) : (t && t.paragraphCacheMisses++, f = Io(d), r === Wo ? (o && (r = d === i ? Go : Ko), i = d, a = f, o = !0) : r === Go && (i = d, a = f)), !f) return null;
		let p = l < e.length ? l + 1 : l;
		if (p < e.length && e.charCodeAt(p) !== 10 && !Ro(e, p, Lo(e, p))) return null;
		Xo(n, d, c), t && (t.blocks++, t.paragraphs++), s = Qo(e, p), c += 1 + s - p;
	}
	return t && (t.matched = !0), n;
}
var is = /[&<>"]/, as = /[&<>"]/g, os = /&/g, ss = /[<>"]/g, cs = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
};
function ls(e) {
	return cs[e] || e;
}
function q(e) {
	if (e.length === 0) return "";
	if (e.length < 32) return is.test(e) ? e.replace(as, ls) : e;
	let t = e.includes("&"), n = e.includes("<"), r = e.includes(">"), i = e.includes("\"");
	return !t && !n && !r && !i ? e : t && !n && !r && !i ? e.replace(os, "&amp;") : t ? e.replace(as, ls) : e.replace(ss, ls);
}
var us = /* @__PURE__ */ RegExp("\\\\([!\"#$%&'()*+,\\-./:;<=>?@[\\\\\\]^_`{|}~])|&([a-z#][a-z0-9]{1,31});", "gi"), ds = /^#(?:x[a-f0-9]{1,8}|\d{1,8})$/i;
function fs(e) {
	return !e.includes("\\") && !e.includes("&") ? e : e.replace(us, (e, t, n) => {
		if (t) return t;
		if (ds.test(n)) {
			let e = n[1].toLowerCase() === "x" ? Number.parseInt(n.slice(2), 16) : Number.parseInt(n.slice(1), 10);
			return un(e) ? dn(e) : "�";
		}
		let r = wt(e);
		return r === e ? e : r;
	});
}
var ps = /[\n!#$%&*+\-:<=>@[\]\\^_`{}~]/, ms = /[\n!"#$%&*+\-:<=>@[\]\\^_`{}~]/, hs = /"/g;
function gs(e, t) {
	let n = e.indexOf("\n", t);
	return n === -1 ? e.length : n;
}
function _s(e, t, n) {
	for (let r = t; r < n; r++) {
		let t = e.charCodeAt(r);
		if (t !== 32 && t !== 9) return !1;
	}
	return !0;
}
function vs(e, t) {
	for (; t < e.length && e.charCodeAt(t) === 10;) t++;
	return t;
}
function ys(e, t) {
	return t >= e.length || e.charCodeAt(t) === 10 ? !1 : !_s(e, t, gs(e, t));
}
function bs(e, t, n) {
	return t + 2 < n && e.charCodeAt(t) === 96 && e.charCodeAt(t + 1) === 96 && e.charCodeAt(t + 2) === 96;
}
function xs(e, t, n) {
	let r = e.charCodeAt(n - 1);
	return r === 32 || r === 9 ? e.slice(t, n).trim() : e.slice(t, n);
}
function Ss(e) {
	return ms.test(e) ? ps.test(e) ? null : e.replace(hs, "&quot;") : e;
}
function Cs(e, t, n) {
	let r = 0, i = t;
	for (; i < n && e.charCodeAt(i) === 35 && r < 6;) i++, r++;
	if (r === 0 || i >= n || e.charCodeAt(i) !== 32) return null;
	let a = i + 1;
	for (; a < n && e.charCodeAt(a) === 32;) a++;
	let o = n;
	for (; o > a && e.charCodeAt(o - 1) === 32;) o--;
	let s = o;
	for (; s > a && e.charCodeAt(s - 1) === 35;) s--;
	if (s > a && e.charCodeAt(s - 1) === 32) for (o = s - 1; o > a && e.charCodeAt(o - 1) === 32;) o--;
	let c = Ss(e.slice(a, o));
	return c === null ? null : `<h${r}>${c}</h${r}>\n`;
}
function ws(e, t, n) {
	return t + 1 < n && e.charCodeAt(t) === 45 && e.charCodeAt(t + 1) === 32;
}
var Ts = (/* @__PURE__ */ new Uint8Array(256)).fill(1);
for (let e of [
	10,
	33,
	35,
	36,
	37,
	38,
	42,
	43,
	45,
	58,
	60,
	61,
	62,
	64,
	91,
	92,
	93,
	94,
	95,
	96,
	123,
	125,
	126
]) Ts[e] = 0;
Ts[34] = 0;
function Es(e, t) {
	let n = e.charCodeAt(t);
	return n === 34 ? "<li>&quot;</li>\n" : n < 256 && Ts[n] === 0 ? null : `<li>${e[t]}</li>\n`;
}
function Ds(e, t, n) {
	let r = t + 2;
	if (n === r + 1) return Es(e, r);
	let i = Ss(e.slice(t + 2, n));
	return i === null ? null : `<li>${i}</li>\n`;
}
function Os(e, t, n) {
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n !== 32 && n !== 9) break;
		t++;
	}
	for (; n > t;) {
		let t = e.charCodeAt(n - 1);
		if (t !== 32 && t !== 9) break;
		n--;
	}
	let r = n;
	for (let i = t; i < n; i++) {
		let t = e.charCodeAt(i);
		if (t === 96) return null;
		if (t === 32 || t === 9) {
			r = i;
			break;
		}
	}
	return e.slice(t, r);
}
function ks(e, t, n, r, i) {
	if (!bs(e, t, n)) return null;
	let a = Os(e, t + 3, n);
	if (a === null) return null;
	let o = n < e.length ? n + 1 : n, s = o, c = o;
	for (; c < e.length;) {
		let t = gs(e, c);
		if (bs(e, c, t) && _s(e, c + 3, t)) {
			let n = e.slice(o, s), c;
			return a === r.lang ? (i && i.fenceCacheHits++, c = r.open) : (i && i.fenceCacheMisses++, c = a ? `<pre><code class="language-${q(a)}">` : "<pre><code>", r.lang = a, r.open = c), {
				html: `${c}${q(n)}</code></pre>\n`,
				nextPos: t < e.length ? t + 1 : t
			};
		}
		c = t < e.length ? t + 1 : t, s = c;
	}
	return null;
}
function As(e, t) {
	if (e.length === 0) return t && (t.matched = !0), "";
	if (e.includes("\r") || e.includes("\0")) return null;
	let n = 0, r = "", i = e.length >= 25e4, a = [], o = {
		lang: null,
		open: ""
	}, s = "", c = "", l = "", u = "";
	for (; n < e.length;) {
		let d = gs(e, n);
		if (n === d) {
			n = d < e.length ? d + 1 : d;
			continue;
		}
		let f = e.charCodeAt(n);
		if (f === 32 || f === 9) {
			if (!_s(e, n, d)) return null;
			n = d < e.length ? d + 1 : d;
			continue;
		}
		if (f === 35) {
			let o = Cs(e, n, d);
			if (o === null) return null;
			t && (t.blocks++, t.headings++), i ? a.push(o) : r += o, n = vs(e, d < e.length ? d + 1 : d);
			continue;
		}
		if (f === 45) {
			let o = n;
			for (; o < e.length;) {
				let t = gs(e, o);
				if (!ws(e, o, t)) break;
				o = t < e.length ? t + 1 : t;
			}
			if (o === n) return null;
			let l = e.slice(n, o), u;
			if (l === s) t && t.listCacheHits++, u = c;
			else {
				t && t.listCacheMisses++;
				let r = n;
				for (u = "<ul>\n"; r < o;) {
					let t = gs(e, r), n = Ds(e, r, t);
					if (n === null) return null;
					u += n, r = t < e.length ? t + 1 : t;
				}
				u += "</ul>\n", s = l, c = u;
			}
			let d = vs(e, o);
			for (; d < e.length;) {
				if (e.charCodeAt(d) === 10) {
					d++;
					continue;
				}
				let t = gs(e, d);
				if (!_s(e, d, t)) {
					if (ws(e, d, t)) return null;
					break;
				}
				d = t < e.length ? t + 1 : t;
			}
			t && (t.blocks++, t.lists++), i ? a.push(u) : r += u, n = d;
			continue;
		}
		if (f === 96) {
			let s = ks(e, n, d, o, t);
			if (!s) return null;
			t && (t.blocks++, t.fences++), i ? a.push(s.html) : r += s.html, n = vs(e, s.nextPos);
			continue;
		}
		let p = xs(e, n, d), m;
		if (p === l) t && t.paragraphCacheHits++, m = u;
		else {
			t && t.paragraphCacheMisses++;
			let e = Ss(p);
			if (e === null) return null;
			m = `<p>${e}</p>\n`, l = p, u = m;
		}
		let h = d < e.length ? d + 1 : d;
		if (h < e.length && e.charCodeAt(h) !== 10 && ys(e, h)) return null;
		t && (t.blocks++, t.paragraphs++), i ? a.push(m) : r += m, n = vs(e, h);
	}
	return t && (t.matched = !0), i ? a.join("") : r;
}
function js(e) {
	return As(e);
}
function Ms(e, t) {
	return As(e, t);
}
var Ns = {
	maxChunkChars: 1e4,
	maxChunkLines: 200,
	fenceAware: !0,
	maxChunks: void 0,
	fallbackOnGlobalState: !0
};
function Ps(e, t, n = {}, r) {
	$n(n);
	let i = {
		...Ns,
		...r || {}
	}, a = Hn(t);
	if (i.fallbackOnGlobalState !== !1 && a) return nr(n, {
		count: 1,
		fallback: !0,
		fallbackReason: a,
		globalStateDetected: a,
		maxChunkChars: i.maxChunkChars,
		maxChunkLines: i.maxChunkLines
	}), Wn(n, a, () => e.core.parse(t, n, e).tokens);
	let o = Fs(t, i);
	if (i.maxChunks && o.length > i.maxChunks && (o = Bs(o, i.maxChunks)), Is(t, o)) return nr(n, {
		count: 1,
		fallback: !0,
		fallbackReason: "unsafe-chunk-boundary",
		maxChunkChars: i.maxChunkChars,
		maxChunkLines: i.maxChunkLines
	}), Wn(n, a, () => e.core.parse(t, n, e).tokens);
	let s = 0, c = [];
	return nr(n, {
		count: o.length,
		maxChunkChars: i.maxChunkChars,
		maxChunkLines: i.maxChunkLines,
		globalStateDetected: a || void 0,
		globalStateFallbackDisabled: i.fallbackOnGlobalState === !1 && !!a
	}), Wn(n, a, () => {
		for (let r = 0; r < o.length; r++) {
			let i = o[r], a = t.slice(i.start, i.end), l = e.core.parse(a, n, e).tokens;
			s !== 0 && l.length && Rs(l, s), zs(c, l), s += i.lineCount;
		}
		return c;
	});
}
function Fs(e, t, n = !0) {
	let r = [], i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = null;
	function d(e) {
		e <= o || (r.push({
			start: o,
			end: e,
			lineCount: s
		}), o = e, i = 0, a = 0, s = 0);
	}
	for (let n = 0; n < e.length;) {
		let r = e.indexOf("\n", n), o = r;
		r === -1 ? (r = e.length, o = e.length) : o = r + 1;
		let f = Vs(e, n, r);
		if (t.fenceAware) {
			let t = n;
			for (; t < r;) {
				let n = e.charCodeAt(t);
				if (n === 32 || n === 9) t++;
				else break;
			}
			let i = e[t];
			if (i === "`" || i === "~") {
				let n = t;
				for (; n < r && e[n] === i;) n++;
				let a = n - t;
				a >= 3 && (u ? u.marker === i && a >= u.length && (u = null) : u = {
					marker: i,
					length: a
				});
			}
		}
		let p = o - n;
		i += p, a += 1, s += 1, f ? (c = 0, l = 0) : (c += 1, l += p);
		let m = f;
		if ((i >= t.maxChunkChars || a >= t.maxChunkLines) && !u) {
			if (m) d(o);
			else {
				let e = Math.max(10, Math.floor(t.maxChunkLines * .5)), n = Math.max(t.maxChunkChars, 8e3);
				(c >= e || l >= n) && d(o);
			}
		}
		n = o;
	}
	return n && d(e.length), r;
}
function Is(e, t, n = { rangesCoverWholeSource: !0 }) {
	let r = n.rangesCoverWholeSource ? t.length - 1 : t.length;
	for (let n = 0; n < r; n++) if (!Ls(e, t[n].end)) return !0;
	return !1;
}
function Ls(e, t) {
	if (t <= 0 || t > e.length || e.charCodeAt(t - 1) !== 10) return !1;
	let n = t - 2;
	for (; n >= 0 && e.charCodeAt(n) !== 10;) n--;
	for (let r = n + 1; r < t - 1; r++) {
		let t = e.charCodeAt(r);
		if (t !== 32 && t !== 9 && t !== 13) return !1;
	}
	return !0;
}
function Rs(e, t) {
	if (t === 0) return;
	let n = [];
	for (let t = e.length - 1; t >= 0; t--) n.push(e[t]);
	for (; n.length;) {
		let e = n.pop();
		if (e.map && (e.map[0] += t, e.map[1] += t), e.children) for (let t = e.children.length - 1; t >= 0; t--) n.push(e.children[t]);
	}
}
function zs(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
function Bs(e, t) {
	if (e.length <= t) return e;
	let n = [], r = 0;
	for (let i = 0; i < t; i++) {
		let a = t - i, o = e.length - r, s = Math.ceil(o / a), c = e.slice(r, r + s), l = 0;
		for (let e = 0; e < c.length; e++) l += c[e].lineCount;
		n.push({
			start: c[0].start,
			end: c[c.length - 1].end,
			lineCount: l
		}), r += s;
	}
	return n;
}
function Vs(e, t, n) {
	for (let r = t; r < n; r++) {
		let t = e.charCodeAt(r);
		if (t !== 32 && t !== 9 && t !== 13) return !1;
	}
	return !0;
}
var Hs = 4e6, Us = 8e4, Ws = 1e4, Gs = 200, Ks = 1e4, qs = 200;
function Js(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}
function Ys(e, t) {
	if (t === 0) return;
	let n = [];
	for (let t = e.length - 1; t >= 0; t--) n.push(e[t]);
	for (; n.length;) {
		let e = n.pop();
		if (e.map && (e.map[0] += t, e.map[1] += t), e.children) for (let t = e.children.length - 1; t >= 0; t--) n.push(e.children[t]);
	}
}
function Xs(e) {
	return e.length === 0 ? 0 : G(e) + (e.charCodeAt(e.length - 1) === 10 ? 0 : 1);
}
function Zs(e, t, n) {
	for (let r = t; r < n; r++) {
		let t = e.charCodeAt(r);
		if (t !== 32 && t !== 9 && t !== 13) return !1;
	}
	return !0;
}
function Qs(e, t) {
	if (!t || e.length === 0) return !1;
	let n = null;
	for (let t = 0; t < e.length;) {
		let r = e.indexOf("\n", t);
		r === -1 && (r = e.length);
		let i = t;
		for (; i < r;) {
			let t = e.charCodeAt(i);
			if (t === 32 || t === 9) i++;
			else break;
		}
		let a = e[i];
		if (a === "`" || a === "~") {
			let t = i;
			for (; t < r && e[t] === a;) t++;
			let o = t - i;
			o >= 3 && (n ? n.marker === a && o >= n.length && (n = null) : n = {
				marker: a,
				length: o
			});
		}
		t = r === e.length ? e.length : r + 1;
	}
	return n !== null;
}
function $s(e, t) {
	if (e.length === 0 || e.charCodeAt(e.length - 1) !== 10) return !1;
	let n = e.length - 2;
	for (; n >= 0 && e.charCodeAt(n) !== 10;) n--;
	return Zs(e, n + 1, e.length - 1) ? !Qs(e, t) : !1;
}
function ec(e, t, n, r = {}) {
	let i = r.mode ?? "full", a = r.fenceAware ?? (i === "stream" ? e.options.streamChunkFenceAware ?? !0 : e.options.fullChunkFenceAware ?? !0);
	if (r.maxChunkChars !== void 0 || r.maxChunkLines !== void 0 || r.autoTune === !1) {
		let t = r.maxChunkChars ?? (i === "stream" ? e.options.streamChunkSizeChars ?? Ks : e.options.fullChunkSizeChars ?? Ws), n = r.maxChunkLines ?? (i === "stream" ? e.options.streamChunkSizeLines ?? qs : e.options.fullChunkSizeLines ?? Gs);
		return {
			maxChunkChars: t,
			maxChunkLines: n,
			holdBelowChars: t,
			holdBelowLines: n,
			fenceAware: a
		};
	}
	return i === "stream" ? t <= 5e3 ? {
		maxChunkChars: 16e3,
		maxChunkLines: 250,
		holdBelowChars: 16e3,
		holdBelowLines: 250,
		fenceAware: a
	} : t <= 2e4 ? {
		maxChunkChars: 16e3,
		maxChunkLines: 200,
		holdBelowChars: 16e3,
		holdBelowLines: 200,
		fenceAware: a
	} : t <= 5e4 ? {
		maxChunkChars: 16e3,
		maxChunkLines: 250,
		holdBelowChars: 16e3,
		holdBelowLines: 250,
		fenceAware: a
	} : t <= 5e5 ? {
		maxChunkChars: 32e3,
		maxChunkLines: 350,
		holdBelowChars: 32e3,
		holdBelowLines: 350,
		fenceAware: a
	} : {
		maxChunkChars: 64e3,
		maxChunkLines: 700,
		holdBelowChars: 64e3,
		holdBelowLines: 700,
		fenceAware: a
	} : t <= 1e5 && n <= 2500 ? {
		maxChunkChars: 32e3,
		maxChunkLines: 350,
		holdBelowChars: 1e5,
		holdBelowLines: 2500,
		fenceAware: a
	} : t <= 2e5 ? {
		maxChunkChars: 2e4,
		maxChunkLines: 150,
		holdBelowChars: 2e4,
		holdBelowLines: 150,
		fenceAware: a
	} : t <= 5e5 ? {
		maxChunkChars: 32e3,
		maxChunkLines: 350,
		holdBelowChars: 32e3,
		holdBelowLines: 350,
		fenceAware: a
	} : {
		maxChunkChars: 64e3,
		maxChunkLines: 700,
		holdBelowChars: 64e3,
		holdBelowLines: 700,
		fenceAware: a
	};
}
var tc = class {
	md;
	options;
	pending = "";
	tokens = [];
	committedChars = 0;
	committedLines = 0;
	fedChunks = 0;
	parsedChunks = 0;
	globalStateEnv = null;
	markedGlobalStateReason = null;
	constructor(e, t = {}) {
		if (this.md = e, this.options = {
			mode: "full",
			autoTune: !0,
			retainTokens: !0,
			...t
		}, this.options.retainTokens === !1 && !this.options.onChunkTokens) throw Error("UnboundedBuffer with retainTokens=false requires onChunkTokens");
	}
	feed(e) {
		e && (this.pending += e, this.fedChunks += 1);
	}
	flushAvailable(e = {}) {
		if (!this.pending) return null;
		let t = this.resolveWindow(), n = Xs(this.pending);
		if (this.pending.length < t.holdBelowChars && n < t.holdBelowLines) return this.updateEnvDiagnostics(e, t, n), null;
		let r = Fs(this.pending, {
			maxChunkChars: t.maxChunkChars,
			maxChunkLines: t.maxChunkLines,
			fenceAware: t.fenceAware,
			maxChunks: void 0
		}, !1);
		if (!r.length || Is(this.pending, r, { rangesCoverWholeSource: !1 })) return this.updateEnvDiagnostics(e, t, n), null;
		let i = this.commitRanges(r, e);
		return this.pending = this.pending.slice(i), this.updateEnvDiagnostics(e, t, Xs(this.pending)), this.tokens;
	}
	flushIfBoundary(e = {}) {
		if (!this.pending) return null;
		let t = this.resolveWindow();
		if (!$s(this.pending, t.fenceAware)) return this.updateEnvDiagnostics(e, t, Xs(this.pending)), null;
		let n = Fs(this.pending, {
			maxChunkChars: t.maxChunkChars,
			maxChunkLines: t.maxChunkLines,
			fenceAware: t.fenceAware,
			maxChunks: void 0
		}, !0);
		if (!n.length) return this.updateEnvDiagnostics(e, t, Xs(this.pending)), null;
		let r = Is(this.pending, n, { rangesCoverWholeSource: !0 }) ? [{
			start: 0,
			end: this.pending.length,
			lineCount: Xs(this.pending)
		}] : n;
		return this.commitRanges(r, e), this.pending = "", this.updateEnvDiagnostics(e, t, 0), this.tokens;
	}
	flushForce(e = {}) {
		if (!this.pending) {
			this.prepareGlobalStateEnv(e, "");
			let t = this.resolveWindow();
			return this.updateEnvDiagnostics(e, t, 0), this.tokens;
		}
		let t = this.resolveWindow(), n = Fs(this.pending, {
			maxChunkChars: t.maxChunkChars,
			maxChunkLines: t.maxChunkLines,
			fenceAware: t.fenceAware,
			maxChunks: void 0
		}, !0);
		if (n.length) {
			let t = Is(this.pending, n, { rangesCoverWholeSource: !0 }) ? [{
				start: 0,
				end: this.pending.length,
				lineCount: Xs(this.pending)
			}] : n;
			this.commitRanges(t, e), this.pending = "";
		}
		return this.updateEnvDiagnostics(e, t, 0), this.tokens;
	}
	reset() {
		this.pending = "", this.tokens = [], this.committedChars = 0, this.committedLines = 0, this.fedChunks = 0, this.parsedChunks = 0, this.globalStateEnv = null, this.markedGlobalStateReason = null;
	}
	peek() {
		return this.tokens;
	}
	pendingText() {
		return this.pending;
	}
	stats() {
		return {
			mode: this.options.mode ?? "full",
			fedChunks: this.fedChunks,
			parsedChunks: this.parsedChunks,
			committedChars: this.committedChars,
			committedLines: this.committedLines,
			pendingChars: this.pending.length,
			pendingLines: Xs(this.pending),
			retainedTokens: this.options.retainTokens !== !1
		};
	}
	resolveWindow() {
		let e = this.committedChars + this.pending.length, t = this.committedLines + Xs(this.pending);
		return ec(this.md, e, t, this.options);
	}
	prepareGlobalStateEnv(e, t) {
		if (this.globalStateEnv !== e && (Un(e) && qn(e), this.globalStateEnv = e, this.markedGlobalStateReason = null), this.markedGlobalStateReason) return;
		let n = Hn(t);
		n && (Gn(e, n), this.markedGlobalStateReason = n);
	}
	commitRanges(e, t) {
		if (!e.length) return 0;
		this.prepareGlobalStateEnv(t, this.pending);
		let n = 0;
		try {
			for (let r = 0; r < e.length; r++) {
				let i = e[r], a = this.pending.slice(i.start, i.end), o = this.md.core.parse(a, t, this.md).tokens, s = this.committedChars, c = this.committedLines;
				c !== 0 && o.length && Ys(o, c), this.options.retainTokens !== !1 && Js(this.tokens, o), this.committedChars += a.length, this.committedLines += i.lineCount, this.parsedChunks += 1, this.options.onChunkTokens && this.options.onChunkTokens(o, {
					chunkIndex: this.parsedChunks,
					chunkChars: a.length,
					chunkLines: i.lineCount,
					tokenCount: o.length,
					startOffset: s,
					endOffset: this.committedChars,
					startLine: c,
					endLine: this.committedLines
				}), n = i.end;
			}
			return this.markedGlobalStateReason && Kn(t), n;
		} catch (e) {
			throw this.markedGlobalStateReason &&= (qn(t), this.globalStateEnv = null, null), e;
		}
	}
	updateEnvDiagnostics(e, t, n) {
		rr(e, {
			mode: this.options.mode ?? "full",
			maxChunkChars: t.maxChunkChars,
			maxChunkLines: t.maxChunkLines,
			committedChars: this.committedChars,
			committedLines: this.committedLines,
			pendingChars: this.pending.length,
			pendingLines: n,
			fedChunks: this.fedChunks,
			parsedChunks: this.parsedChunks,
			globalStateDetected: this.markedGlobalStateReason || void 0
		});
	}
};
function nc(e, t, n = {}, r = {}) {
	$n(n);
	let i = new tc(e, {
		mode: "full",
		...r
	});
	for (let e of t) i.feed(e), i.flushAvailable(n);
	return i.flushForce(n);
}
async function rc(e, t, n = {}, r = {}) {
	$n(n);
	let i = new tc(e, {
		mode: "full",
		...r
	});
	for await (let e of t) i.feed(e), i.flushAvailable(n);
	return i.flushForce(n);
}
function ic(e, t, n, r = {}, i = {}) {
	$n(r);
	let a = new tc(e, {
		mode: "full",
		...i,
		retainTokens: !1,
		onChunkTokens: n
	});
	for (let e of t) a.feed(e), a.flushAvailable(r);
	return a.flushForce(r), a.stats();
}
async function ac(e, t, n, r = {}, i = {}) {
	$n(r);
	let a = new tc(e, {
		mode: "full",
		...i,
		retainTokens: !1,
		onChunkTokens: n
	});
	for await (let e of t) a.feed(e), a.flushAvailable(r);
	return a.flushForce(r), a.stats();
}
function oc(e, t, n) {
	if (e.options.autoUnbounded === !1) return !1;
	let r = e.options.autoUnboundedThresholdChars ?? Hs, i = e.options.autoUnboundedThresholdLines ?? Us;
	return t >= r || n >= i;
}
function sc(e, t, n) {
	if (e.options.autoUnbounded === !1) return "no";
	if (t >= (e.options.autoUnboundedThresholdChars ?? Hs)) return "yes";
	let r = e.options.autoUnboundedThresholdLines ?? Us;
	return n === void 0 ? t < 2 * r - 1 ? "no" : "need-lines" : n >= r ? "yes" : "no";
}
function cc(e, t, n = {}, r = {}) {
	$n(n);
	let i = Hn(t);
	if (Un(n) && qn(n), r.fallbackOnGlobalState !== !1 && i) return rr(n, {
		mode: "full",
		fallback: !0,
		fallbackReason: i,
		committedChars: t.length,
		committedLines: G(t),
		pendingChars: 0,
		pendingLines: 0,
		fedChunks: 1,
		parsedChunks: 1,
		globalStateDetected: i
	}), Wn(n, i, () => e.core.parse(t, n, e).tokens);
	let a = [], o = new tc(e, {
		mode: "full",
		...r,
		retainTokens: !1,
		onChunkTokens(e) {
			Js(a, e);
		}
	});
	if (i && Gn(n, i), o.feed(t), o.flushForce(n), i && (Kn(n), r.fallbackOnGlobalState === !1)) {
		let e = Zn(n)?.unbounded;
		e && (e.globalStateDetected = i, e.globalStateFallbackDisabled = !0);
	}
	return a;
}
var lc = (e, t, n) => e < t ? t : e > n ? n : e;
function uc(e) {
	return e.experimental ? {
		...e,
		...e.experimental
	} : e;
}
var dc = [
	{
		max: 5e3,
		strategy: "discrete",
		maxChunkChars: 32e3,
		maxChunkLines: 150,
		maxChunks: 8,
		notes: "<=5k"
	},
	{
		max: 2e4,
		strategy: "discrete",
		maxChunkChars: 24e3,
		maxChunkLines: 200,
		maxChunks: 12,
		notes: "<=20k"
	},
	{
		max: 1e5,
		strategy: "plain",
		notes: "<=100k plain"
	},
	{
		max: 2e5,
		strategy: "discrete",
		maxChunkChars: 2e4,
		maxChunkLines: 150,
		maxChunks: 12,
		notes: "<=200k"
	},
	{
		max: 5e5,
		strategy: "discrete",
		maxChunkChars: 64e3,
		maxChunkLines: 700,
		maxChunks: 16,
		notes: "<=500k"
	},
	{
		max: 5e6,
		strategy: "discrete",
		maxChunkChars: 64e3,
		maxChunkLines: 700,
		maxChunks: 16,
		notes: "<=5M"
	}
], fc = [
	{
		max: 5e3,
		strategy: "discrete",
		maxChunkChars: 16e3,
		maxChunkLines: 250,
		maxChunks: 8,
		notes: "<=5k"
	},
	{
		max: 2e4,
		strategy: "discrete",
		maxChunkChars: 2e4,
		maxChunkLines: 200,
		maxChunks: 24,
		notes: "<=20k"
	},
	{
		max: 1e5,
		strategy: "discrete",
		maxChunkChars: 2e4,
		maxChunkLines: 200,
		maxChunks: 24,
		notes: "<=100k"
	},
	{
		max: 5e5,
		strategy: "discrete",
		maxChunkChars: 64e3,
		maxChunkLines: 700,
		maxChunks: 32,
		notes: "<=500k"
	},
	{
		max: 5e6,
		strategy: "discrete",
		maxChunkChars: 64e3,
		maxChunkLines: 700,
		maxChunks: 32,
		notes: "<=5M"
	}
];
function pc(e, t) {
	return {
		strategy: t.strategy,
		maxChunkChars: t.maxChunkChars,
		maxChunkLines: t.maxChunkLines,
		maxChunks: t.maxChunks,
		fenceAware: e,
		notes: t.notes
	};
}
function mc(e, t = Math.max(0, e / 40 | 0), n = {}) {
	let r = uc(n), i = r.fullChunkFenceAware ?? !0, a = r.fullChunkTargetChunks ?? 8, o = r.fullChunkAdaptive !== !1;
	for (let t = 0; t < dc.length; t++) {
		let n = dc[t];
		if (e <= n.max) {
			if (n.strategy !== "adaptive") return pc(i, n);
			break;
		}
	}
	return e > 5e6 ? {
		strategy: "plain",
		fenceAware: i,
		notes: ">5M plain"
	} : o ? {
		strategy: "adaptive",
		maxChunkChars: lc(Math.ceil(e / a), 8e3, 64e3),
		maxChunkLines: lc(Math.ceil(t / a), 150, 700),
		maxChunks: lc(Math.ceil(e / 64e3), a, 16),
		fenceAware: i,
		notes: "adaptive fallback"
	} : {
		strategy: "discrete",
		maxChunkChars: r.fullChunkSizeChars ?? 1e4,
		maxChunkLines: r.fullChunkSizeLines ?? 200,
		fenceAware: i,
		maxChunks: r.fullChunkMaxChunks
	};
}
function hc(e, t = Math.max(0, e / 40 | 0), n = {}) {
	let r = uc(n), i = r.streamChunkFenceAware ?? !0, a = r.streamChunkTargetChunks ?? 8, o = r.streamChunkAdaptive !== !1;
	for (let t = 0; t < fc.length; t++) {
		let n = fc[t];
		if (e <= n.max) {
			if (n.strategy !== "adaptive") return pc(i, n);
			break;
		}
	}
	return e > 5e6 ? {
		strategy: "plain",
		fenceAware: i,
		notes: ">5M plain"
	} : o ? {
		strategy: "adaptive",
		maxChunkChars: lc(Math.ceil(e / a), 8e3, 64e3),
		maxChunkLines: lc(Math.ceil(t / a), 150, 700),
		maxChunks: lc(Math.ceil(e / 64e3), a, 32),
		fenceAware: i,
		notes: "adaptive fallback"
	} : {
		strategy: "discrete",
		maxChunkChars: r.streamChunkSizeChars ?? 1e4,
		maxChunkLines: r.streamChunkSizeLines ?? 200,
		maxChunks: r.streamChunkMaxChunks,
		fenceAware: i
	};
}
var gc = {
	options: {
		html: !0,
		xhtmlOut: !0,
		breaks: !1,
		langPrefix: "language-",
		linkify: !1,
		typographer: !1,
		quotes: "“”‘’",
		highlight: null,
		maxNesting: 20
	},
	components: {
		core: { rules: [
			"normalize",
			"block",
			"inline",
			"text_join"
		] },
		block: { rules: [
			"blockquote",
			"code",
			"fence",
			"heading",
			"hr",
			"html_block",
			"lheading",
			"list",
			"reference",
			"paragraph"
		] },
		inline: { rules: [
			"autolink",
			"backticks",
			"emphasis",
			"entity",
			"escape",
			"html_inline",
			"image",
			"link",
			"newline",
			"text"
		] },
		inline2: { rules: [
			"balance_pairs",
			"emphasis",
			"fragments_join"
		] }
	}
}, _c = {
	options: {
		html: !1,
		xhtmlOut: !1,
		breaks: !1,
		langPrefix: "language-",
		linkify: !1,
		typographer: !1,
		quotes: "“”‘’",
		highlight: null,
		maxNesting: 100
	},
	components: {
		core: {},
		block: {},
		inline: {}
	}
}, vc = {
	options: {
		html: !1,
		xhtmlOut: !1,
		breaks: !1,
		langPrefix: "language-",
		linkify: !1,
		typographer: !1,
		quotes: "“”‘’",
		maxNesting: 20
	},
	components: {
		core: { rules: [
			"normalize",
			"block",
			"inline",
			"text_join"
		] },
		block: { rules: ["paragraph"] },
		inline: { rules: ["text"] },
		inline2: { rules: ["balance_pairs", "fragments_join"] }
	}
};
function yc(e) {
	return !!e && (typeof e == "object" || typeof e == "function") && typeof e.then == "function";
}
function bc(e, t) {
	if (yc(e)) throw TypeError(`Renderer rule "${t}" returned a Promise. Use renderAsync() instead.`);
	return e;
}
var xc = (e) => yc(e) ? e : Promise.resolve(e);
function Sc(e) {
	switch (e) {
		case "alt":
		case "class":
		case "href":
		case "id":
		case "lang":
		case "rel":
		case "src":
		case "start":
		case "style":
		case "target":
		case "title": return e;
		default: return q(e);
	}
}
function Cc(e) {
	if (!e || e.length === 0) return "";
	let t = e[0], n = ` ${Sc(t[0])}="${q(t[1])}"`;
	for (let t = 1; t < e.length; t++) {
		let r = e[t];
		n += ` ${Sc(r[0])}="${q(r[1])}"`;
	}
	return n;
}
function wc(e) {
	if (!e) return {
		langName: "",
		langAttrs: ""
	};
	let t = 0;
	for (; t < e.length;) {
		let n = e.charCodeAt(t);
		if (n === 32 || n === 9 || n === 10) break;
		t++;
	}
	if (t >= e.length) return {
		langName: e,
		langAttrs: ""
	};
	let n = t;
	for (; n < e.length;) {
		let t = e.charCodeAt(n);
		if (t !== 32 && t !== 9 && t !== 10) break;
		n++;
	}
	return {
		langName: e.slice(0, t),
		langAttrs: n < e.length ? e.slice(n) : ""
	};
}
function Tc(e, t, n, r, i) {
	if (t.indexOf("<pre") === 0) return `${t}\n`;
	if (n) {
		if (!e.attrs || e.attrs.length === 0) return `<pre><code class="${q(`${i.langPrefix ?? "language-"}${r}`)}">${t}</code></pre>\n`;
		let n = e.attrIndex("class"), a = e.attrs ? e.attrs.slice() : [], o = `${i.langPrefix ?? "language-"}${r}`;
		return n < 0 ? a.push(["class", o]) : (a[n] = a[n].slice(), a[n][1] += ` ${o}`), `<pre><code${Cc(a)}>${t}</code></pre>\n`;
	}
	return `<pre><code${Cc(e.attrs)}>${t}</code></pre>\n`;
}
function Ec(e) {
	return !e.attrs || e.attrs.length === 0 ? `<code>${q(e.content)}</code>` : `<code${Cc(e.attrs)}>${q(e.content)}</code>`;
}
function Dc(e) {
	let t = q(e.content);
	return e.attrs ? `<pre${Cc(e.attrs)}><code>${t}</code></pre>\n` : `<pre><code>${t}</code></pre>\n`;
}
function Oc(e, t) {
	let n = e.attrs;
	if (!n || n.length === 0) switch (e.type) {
		case "paragraph_open": return `${t}<p>`;
		case "heading_open": return `<${e.tag}>`;
		case "td_open": return `${t}<td>`;
		case "th_open": return `${t}<th>`;
		default: return null;
	}
	if (n.length === 1 && n[0][0] === "style") {
		if (e.type === "td_open") return `${t}<td style="${q(n[0][1])}">`;
		if (e.type === "th_open") return `${t}<th style="${q(n[0][1])}">`;
	}
	return null;
}
function kc(e) {
	let t = e.attrs;
	return !t || t.length === 0 ? "<a>" : t.length === 1 ? `<a ${Sc(t[0][0])}="${q(t[0][1])}">` : t.length === 2 ? `<a ${Sc(t[0][0])}="${q(t[0][1])}" ${Sc(t[1][0])}="${q(t[1][1])}">` : `<a${Cc(t)}>`;
}
function Ac(e) {
	switch (e.type) {
		case "text":
		case "text_special":
		case "softbreak":
		case "hardbreak":
		case "html_inline":
		case "code_inline":
		case "image": return !0;
		default: return !1;
	}
}
function jc(e) {
	switch (e.type) {
		case "text":
		case "text_special":
		case "softbreak":
		case "hardbreak":
		case "html_inline":
		case "code_inline": return !0;
		default: return !1;
	}
}
function Mc(e, t) {
	if (e.hidden) return "";
	let n = e.attrs, r = e.nesting, i = e.tag;
	if (!n || n.length === 0) return r === 0 ? t ? `<${i} />` : `<${i}>` : r === -1 ? `</${i}>` : `<${i}>`;
	let a = (r === -1 ? "</" : "<") + i + Cc(n);
	return r === 0 && t && (a += " /"), `${a}>`;
}
var Nc = {
	langPrefix: "language-",
	xhtmlOut: !1,
	breaks: !1
}, Pc = Object.prototype.hasOwnProperty, J = {
	code_inline(e, t) {
		return Ec(e[t]);
	},
	code_block(e, t) {
		return Dc(e[t]);
	},
	fence(e, t, n, r, i) {
		let a = e[t], o = a.info ? fs(a.info).trim() : "", { langName: s, langAttrs: c } = wc(o), l = n.highlight, u = q(a.content);
		if (!l) return Tc(a, u, o, s, n);
		let d = l(a.content, s, c);
		return yc(d) ? d.then((e) => Tc(a, e || u, o, s, n)) : Tc(a, d || u, o, s, n);
	},
	image(e, t, n, r, i) {
		let a = e[t], o = i.renderInlineAsText(a.children || [], n, r), s = a.attrIndex("alt");
		return s >= 0 && a.attrs ? a.attrs[s][1] = o : a.attrs ? a.attrs.push(["alt", o]) : a.attrs = [["alt", o]], Mc(a, n.xhtmlOut === !0);
	},
	hardbreak(e, t, n) {
		return n.xhtmlOut ? "<br />\n" : "<br>\n";
	},
	softbreak(e, t, n) {
		return n.breaks ? n.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
	},
	text(e, t) {
		return q(e[t].content);
	},
	text_special(e, t) {
		return q(e[t].content);
	},
	html_block(e, t) {
		return e[t].content;
	},
	html_inline(e, t) {
		return e[t].content;
	}
};
function Fc(e, t, n) {
	let r = e.info ? fs(e.info).trim() : "", { langName: i, langAttrs: a } = wc(r), o = t.highlight, s = q(e.content);
	if (!o) return Tc(e, s, r, i, t);
	let c = o(e.content, i, a);
	if (yc(c)) throw TypeError("Renderer rule \"fence\" returned a Promise. Use renderAsync() instead.");
	return Tc(e, c || s, r, i, t);
}
function Ic(e, t, n, r) {
	switch (e.type) {
		case "text": return t.text === J.text ? e.content.length === 0 ? "" : q(e.content) : null;
		case "text_special": return t.text_special === J.text_special ? e.content.length === 0 ? "" : q(e.content) : null;
		case "softbreak": return t.softbreak === J.softbreak ? r : null;
		case "hardbreak": return t.hardbreak === J.hardbreak ? n : null;
		case "html_inline": return t.html_inline === J.html_inline ? e.content : null;
		case "code_inline": return t.code_inline === J.code_inline ? Ec(e) : null;
		default: return null;
	}
}
function Lc(e, t, n, r, i) {
	let a = e[0];
	switch (a.type) {
		case "text":
			if (i.text === J.text) return a.content.length === 0 ? "" : q(a.content);
			break;
		case "text_special":
			if (i.text_special === J.text_special) return a.content.length === 0 ? "" : q(a.content);
			break;
		case "softbreak":
			if (i.softbreak === J.softbreak) return t.breaks ? t.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
			break;
		case "hardbreak":
			if (i.hardbreak === J.hardbreak) return t.xhtmlOut ? "<br />\n" : "<br>\n";
			break;
		case "html_inline":
			if (i.html_inline === J.html_inline) return a.content;
			break;
		case "code_inline": if (i.code_inline === J.code_inline) return Ec(a);
	}
	let o = i[a.type];
	if (!o) return Mc(a, t.xhtmlOut === !0);
	let s = o(e, 0, t, n, r);
	return typeof s == "string" ? s : bc(s, a.type);
}
var Rc = class {
	rules;
	baseOptions;
	normalizedBase;
	constructor(e = {}) {
		this.baseOptions = { ...e }, this.normalizedBase = this.buildNormalizedBase(), this.rules = { ...J };
	}
	set(e) {
		return this.baseOptions = {
			...this.baseOptions,
			...e
		}, this.normalizedBase = this.buildNormalizedBase(), this;
	}
	render(e, t, n) {
		if (!Array.isArray(e)) throw TypeError("render expects token array as first argument");
		if (e.length === 1) return this.renderSingleToken(e, e[0], t, n);
		let r = this.mergeOptions(t), i = n ?? {}, a = this.rules, o = r.xhtmlOut === !0, s, c, l, u, d, f, p = "", m = "", h = !1, g = "";
		for (let t = 0; t < e.length; t++) {
			let n = e[t], _ = n.type, v = t > 0 && e[t - 1].hidden ? "\n" : "";
			if (_ === "list_item_open" && (!n.attrs || n.attrs.length === 0) && t + 3 < e.length) {
				let n = e[t + 1], a = e[t + 2], o = e[t + 3];
				if (n.type === "paragraph_open" && n.hidden && a.type === "inline" && o.type === "paragraph_close" && o.hidden) {
					g += `${v}<li>${this.renderInlineTokens(a.children || [], r, i)}`, t += 3;
					continue;
				}
			}
			if (t + 2 < e.length) {
				let a = e[t + 1], o = e[t + 2];
				if (a.type === "inline" && o.nesting === -1 && o.tag === n.tag && !o.hidden) {
					let e = Oc(n, v);
					if (e !== null) {
						g += `${e + this.renderInlineTokens(a.children || [], r, i)}</${n.tag}>\n`, t += 2;
						continue;
					}
				}
			}
			if (_ === "inline") {
				let e = n.children || [];
				if (e.length === 1) {
					h ||= (s = a.text, c = a.text_special, l = a.softbreak, u = a.hardbreak, d = a.html_inline, f = a.code_inline, p = r.xhtmlOut ? "<br />\n" : "<br>\n", m = r.breaks ? p : "\n", !0);
					let t = e[0];
					switch (t.type) {
						case "text":
							if (s === J.text) {
								g += q(t.content);
								continue;
							}
							break;
						case "text_special":
							if (c === J.text_special) {
								g += q(t.content);
								continue;
							}
							break;
						case "softbreak":
							if (l === J.softbreak) {
								g += m;
								continue;
							}
							break;
						case "hardbreak":
							if (u === J.hardbreak) {
								g += p;
								continue;
							}
							break;
						case "html_inline":
							if (d === J.html_inline) {
								g += t.content;
								continue;
							}
							break;
						case "code_inline": if (f === J.code_inline) {
							g += Ec(t);
							continue;
						}
					}
				}
				g += this.renderInlineTokens(e, r, i);
				continue;
			}
			let y = a[_];
			if (!y) {
				let i = n.attrs;
				if (!n.hidden) {
					if (!i || i.length === 0) switch (_) {
						case "hr":
							g += o ? "<hr />\n" : "<hr>\n";
							continue;
						case "heading_open":
							g += `<${n.tag}>`;
							continue;
						case "heading_close":
							g += `</${n.tag}>\n`;
							continue;
						case "paragraph_open":
							g += `${v}<p>`;
							continue;
						case "paragraph_close":
							g += "</p>\n";
							continue;
						case "list_item_open": {
							let n = e[t + 1];
							g += v + (n && (n.type === "inline" || n.hidden || n.nesting === -1 && n.tag === "li") ? "<li>" : "<li>\n");
							continue;
						}
						case "list_item_close":
							g += "</li>\n";
							continue;
						case "bullet_list_open":
							g += `${v}<ul>\n`;
							continue;
						case "bullet_list_close":
							g += "</ul>\n";
							continue;
						case "blockquote_open":
							g += v + (e[t + 1] && e[t + 1].nesting === -1 && e[t + 1].tag === "blockquote" ? "<blockquote>" : "<blockquote>\n");
							continue;
						case "blockquote_close":
							g += "</blockquote>\n";
							continue;
						case "ordered_list_open":
							g += `${v}<ol>\n`;
							continue;
						case "ordered_list_close":
							g += "</ol>\n";
							continue;
						case "table_open":
							g += `${v}<table>\n`;
							continue;
						case "table_close":
							g += "</table>\n";
							continue;
						case "thead_open":
							g += `${v}<thead>\n`;
							continue;
						case "thead_close":
							g += "</thead>\n";
							continue;
						case "tbody_open":
							g += `${v}<tbody>\n`;
							continue;
						case "tbody_close":
							g += "</tbody>\n";
							continue;
						case "tr_open":
							g += `${v}<tr>\n`;
							continue;
						case "tr_close":
							g += "</tr>\n";
							continue;
						case "td_open":
							g += `${v}<td>`;
							continue;
						case "td_close":
							g += "</td>\n";
							continue;
						case "th_open":
							g += `${v}<th>`;
							continue;
						case "th_close":
							g += "</th>\n";
							continue;
					}
					else if (i.length === 1) {
						let e = i[0];
						if (_ === "ordered_list_open" && e[0] === "start") {
							g += `${v}<ol start="${q(e[1])}">\n`;
							continue;
						}
						if (_ === "td_open" && e[0] === "style") {
							g += `${v}<td style="${q(e[1])}">`;
							continue;
						}
						if (_ === "th_open" && e[0] === "style") {
							g += `${v}<th style="${q(e[1])}">`;
							continue;
						}
					}
				}
				g += this.renderToken(e, t, r);
				continue;
			}
			if (_ === "code_block" && y === J.code_block) {
				g += Dc(n);
				continue;
			}
			if (_ === "fence" && y === J.fence) {
				g += Fc(n, r, this);
				continue;
			}
			if (_ === "html_block" && y === J.html_block) {
				g += n.content;
				continue;
			}
			let b = y(e, t, r, i, this);
			g += typeof b == "string" ? b : bc(b, n.type);
		}
		return g;
	}
	async renderAsync(e, t, n) {
		if (!Array.isArray(e)) throw TypeError("render expects token array as first argument");
		let r = this.mergeOptions(t), i = n ?? {}, a = this.rules, o = "";
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			if (n.type === "inline") {
				o += await this.renderInlineTokensAsync(n.children || [], r, i);
				continue;
			}
			let s = a[n.type];
			o += s ? await xc(s(e, t, r, i, this)) : this.renderToken(e, t, r);
		}
		return o;
	}
	renderInline(e, t, n) {
		let r = this.mergeOptions(t), i = n ?? {};
		return this.renderInlineTokens(e, r, i);
	}
	async renderInlineAsync(e, t, n) {
		let r = this.mergeOptions(t), i = n ?? {};
		return this.renderInlineTokensAsync(e, r, i);
	}
	renderInlineAsText(e, t, n) {
		let r = this.mergeOptions(t), i = n ?? {};
		return this.renderInlineAsTextInternal(e, r, i);
	}
	renderAttrs(e) {
		return Cc(e.attrs);
	}
	renderToken(e, t, n) {
		let r = e[t];
		if (r.hidden) return "";
		let i = r.block, a = r.nesting, o = r.tag, s = r.attrs, c = !1;
		if (i && (c = !0, a === 1 && t + 1 < e.length)) {
			let n = e[t + 1];
			(n.type === "inline" || n.hidden || n.nesting === -1 && n.tag === o) && (c = !1);
		}
		let l = i && a !== -1 && t > 0 && e[t - 1].hidden ? "\n" : "", u = c ? ">\n" : ">";
		if (!s || s.length === 0) return a === 0 ? n.xhtmlOut ? `${l}<${o} /${u}` : `${l}<${o}${u}` : a === -1 ? `${l}</${o}${u}` : `${l}<${o}${u}`;
		let d = l + (a === -1 ? "</" : "<") + o + Cc(s);
		return a === 0 && n.xhtmlOut && (d += " /"), d + u;
	}
	mergeOptions(e) {
		let t = this.normalizedBase;
		if (!e || e.highlight === t.highlight && e.langPrefix === t.langPrefix && e.xhtmlOut === t.xhtmlOut && e.breaks === t.breaks) return t;
		let n = null, r = () => (n ||= { ...t }, n);
		if (Pc.call(e, "highlight") && e.highlight !== t.highlight && (r().highlight = e.highlight), Pc.call(e, "langPrefix")) {
			let n = e.langPrefix;
			n !== t.langPrefix && (r().langPrefix = n);
		}
		if (Pc.call(e, "xhtmlOut")) {
			let n = e.xhtmlOut;
			n !== t.xhtmlOut && (r().xhtmlOut = n);
		}
		if (Pc.call(e, "breaks")) {
			let n = e.breaks;
			n !== t.breaks && (r().breaks = n);
		}
		return n || t;
	}
	buildNormalizedBase() {
		return Object.freeze({
			...Nc,
			...this.baseOptions
		});
	}
	renderSingleToken(e, t, n, r) {
		let i = this.rules, a = t.type;
		if (a === "code_block" && i.code_block === J.code_block) return Dc(t);
		if (a === "html_block" && i.html_block === J.html_block) return t.content;
		let o = this.mergeOptions(n), s = r ?? {};
		if (a === "inline") return this.renderInlineTokens(t.children || [], o, s);
		let c = i[a];
		if (!c) return t.block ? this.renderToken(e, 0, o) : Mc(t, o.xhtmlOut === !0);
		if (a === "fence" && c === J.fence) return Fc(t, o, this);
		let l = c(e, 0, o, s, this);
		return typeof l == "string" ? l : bc(l, a);
	}
	renderInlineTokens(e, t, n) {
		if (!e || e.length === 0) return "";
		let r = this.rules;
		if (e.length === 1) return Lc(e, t, n, this, r);
		let i = t.xhtmlOut === !0, a = i ? "<br />\n" : "<br>\n", o = t.breaks ? a : "\n", s = r.text, c = r.text_special, l = r.softbreak, u = r.hardbreak, d = r.html_inline, f = r.code_inline, p = r.link_open, m = r.link_close, h = r.em_open, g = r.em_close, _ = r.strong_open, v = r.strong_close, y = "";
		for (let b = 0; b < e.length; b++) {
			let x = e[b];
			if (x.type === "link_open" && !p && !m && b + 2 < e.length) {
				let t = e[b + 1];
				if (e[b + 2].type === "link_close" && Ac(t)) {
					let n = Ic(t, r, a, o);
					if (n !== null) {
						let t = `${kc(x) + n}</a>`;
						if (l === J.softbreak && b + 3 < e.length && e[b + 3].type === "softbreak") {
							y += t + o, b += 3;
							continue;
						}
						y += t, b += 2;
						continue;
					}
				}
			}
			if (x.type === "link_open" && !p && !m && b + 1 < e.length && e[b + 1].type === "link_close") {
				y += `${kc(x)}</a>`, b += 1;
				continue;
			}
			if (x.type === "em_open" && !h && !g && b + 2 < e.length) {
				let t = e[b + 1];
				if (e[b + 2].type === "em_close" && jc(t)) {
					let e = Ic(t, r, a, o);
					if (e !== null) {
						y += `<em>${e}</em>`, b += 2;
						continue;
					}
				}
			}
			if (x.type === "strong_open" && !_ && !v && b + 2 < e.length) {
				let t = e[b + 1];
				if (e[b + 2].type === "strong_close" && jc(t)) {
					let e = Ic(t, r, a, o);
					if (e !== null) {
						y += `<strong>${e}</strong>`, b += 2;
						continue;
					}
				}
			}
			switch (x.type) {
				case "text":
					if (s === J.text) {
						let t = x.content.length === 0 ? "" : q(x.content);
						if (d === J.html_inline && b + 1 < e.length && e[b + 1].type === "html_inline") {
							for (y += t + e[++b].content; b + 1 < e.length && e[b + 1].type === "html_inline";) y += e[++b].content;
							continue;
						}
						y += t;
						continue;
					}
					break;
				case "text_special":
					if (c === J.text_special) {
						x.content.length !== 0 && (y += q(x.content));
						continue;
					}
					break;
				case "softbreak":
					if (l === J.softbreak) {
						y += o;
						continue;
					}
					break;
				case "hardbreak":
					if (u === J.hardbreak) {
						y += a;
						continue;
					}
					break;
				case "html_inline":
					if (d === J.html_inline) {
						for (y += x.content; b + 1 < e.length && e[b + 1].type === "html_inline";) y += e[++b].content;
						continue;
					}
					break;
				case "code_inline": if (f === J.code_inline) {
					y += Ec(x);
					continue;
				}
			}
			let S = r[x.type];
			if (!S) {
				y += x.block ? this.renderToken(e, b, t) : Mc(x, i);
				continue;
			}
			let C = S(e, b, t, n, this);
			y += typeof C == "string" ? C : bc(C, x.type);
		}
		return y;
	}
	async renderInlineTokensAsync(e, t, n) {
		if (!e || e.length === 0) return "";
		let r = this.rules, i = "";
		for (let a = 0; a < e.length; a++) {
			let o = r[e[a].type];
			i += o ? await xc(o(e, a, t, n, this)) : this.renderToken(e, a, t);
		}
		return i;
	}
	renderInlineAsTextInternal(e, t, n) {
		if (!e || e.length === 0) return "";
		let r = "";
		for (let i = 0; i < e.length; i++) {
			let a = e[i];
			switch (a.type) {
				case "text":
				case "text_special":
					r += a.content;
					break;
				case "image":
					r += this.renderInlineAsTextInternal(a.children || [], t, n);
					break;
				case "html_inline":
				case "html_block":
					r += a.content;
					break;
				case "softbreak":
				case "hardbreak": r += "\n";
			}
		}
		return r;
	}
}, zc = [], Bc = 4096;
function Vc(e) {
	let t = { ...e };
	return Array.isArray(e.quotes) && (t.quotes = [...e.quotes]), e.experimental && (t.experimental = { ...e.experimental }), t;
}
function Hc(e, t) {
	let n = Object.keys(t);
	return Object.keys(e).length === n.length && n.every((n) => {
		if (!Object.hasOwn(e, n)) return !1;
		let r = e[n], i = t[n];
		if (Array.isArray(r) && Array.isArray(i)) return r.length === i.length && r.every((e, t) => Object.is(e, i[t]));
		if (n === "experimental" && r && i) {
			let e = r, t = i, n = Object.keys(t);
			return Object.keys(e).length === n.length && n.every((n) => Object.hasOwn(e, n) && Object.is(e[n], t[n]));
		}
		return Object.is(r, i);
	});
}
function Uc(e) {
	return {
		options: Vc(e.options),
		coreVersion: e.core.ruler.version,
		blockVersion: e.block.ruler.version,
		inlineVersion: e.inline.ruler.version,
		inline2Version: e.inline.ruler2.version
	};
}
function Wc(e, t) {
	return Hc(e.options, t.options) && e.coreVersion === t.core.ruler.version && e.blockVersion === t.block.ruler.version && e.inlineVersion === t.inline.ruler.version && e.inline2Version === t.inline.ruler2.version;
}
function Gc(e) {
	let t = e.length, n = 0;
	for (; n <= t;) {
		let r = e.indexOf("\n", n);
		r === -1 && (r = t);
		let i = r < t, a = n, o = 0;
		for (; a < r;) {
			let t = e.charCodeAt(a);
			if (t === 32) {
				if (o++, a++, o >= 4) return !0;
			} else if (t === 9) {
				if (o += 4 - o % 4, a++, o >= 4) return !0;
			} else break;
		}
		if (a < r) {
			let t = e.charCodeAt(a);
			switch (t) {
				case 35: {
					let t = a;
					for (; t < r && e.charCodeAt(t) === 35;) t++;
					let n = t - a;
					if (n > 0 && n <= 6) {
						if (t < r) {
							let n = e.charCodeAt(t);
							if (n === 32 || n === 9 || n === 13) return !0;
						} else if (t === r && i) return !0;
					}
					break;
				}
				case 62: {
					let t = a + 1;
					if (t < r) {
						let n = e.charCodeAt(t);
						if (n === 32 || n === 9 || n === 13) return !0;
					} else if (t === r && i) return !0;
					break;
				}
				case 45:
				case 42:
				case 43: {
					let t = a + 1;
					if (t < r) {
						let n = e.charCodeAt(t);
						if (n === 32 || n === 9 || n === 13) return !0;
					} else if (t === r && i) return !0;
					break;
				}
				case 96:
				case 126: {
					let n = a;
					for (; n < r && e.charCodeAt(n) === t;) n++;
					if (n - a >= 3) return !0;
					break;
				}
				default: if (t >= 48 && t <= 57) {
					let t = a + 1;
					for (; t < r;) {
						let n = e.charCodeAt(t);
						if (n < 48 || n > 57) break;
						t++;
					}
					if (t < r && e.charCodeAt(t) === 46) {
						let n = t + 1;
						if (n < r) {
							let t = e.charCodeAt(n);
							if (t === 32 || t === 9 || t === 13) return !0;
						} else if (n === r && i) return !0;
					}
				}
			}
		}
		if (r === t) break;
		n = r + 1;
	}
	return !1;
}
function Kc(e, t) {
	if (!e && !t) return !0;
	if (!e || !t || e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n][0] !== t[n][0] || e[n][1] !== t[n][1]) return !1;
	return !0;
}
function qc(e, t) {
	if (!e && !t) return !0;
	if (!e || !t || e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (!Jc(e[n], t[n])) return !1;
	return !0;
}
function Jc(e, t) {
	if (!e || !t || e.type !== t.type) return !1;
	let n = e.map, r = t.map;
	return !!n != !!r || n && r && (n[0] !== r[0] || n[1] !== r[1]) || e.tag !== t.tag || e.nesting !== t.nesting || e.markup !== t.markup || e.info !== t.info || e.block !== t.block || e.hidden !== t.hidden || !Kc(e.attrs, t.attrs) || !qc(e.children, t.children) ? !1 : (e.content || "") === (t.content || "");
}
function Yc() {
	return {
		total: 0,
		cacheHits: 0,
		appendHits: 0,
		unboundedAppendHits: 0,
		tailHits: 0,
		fullParses: 0,
		resets: 0,
		chunkedParses: 0,
		lastMode: "idle"
	};
}
var Xc = class {
	core;
	anchorBlock = new Do();
	cache = null;
	snapshots = /* @__PURE__ */ new WeakSet();
	stats = Yc();
	normalizeLineEndings = !0;
	tokenMapsTrusted = !0;
	allowUntrustedTailReuse = !1;
	MIN_SIZE_FOR_OPTIMIZATION = 1e3;
	DEFAULT_SKIP_CACHE_CHARS = 1e6;
	DEFAULT_SKIP_CACHE_LINES = 1e5;
	IMPLICIT_STREAM_CHUNK_MIN_CHARS = 16e4;
	MIN_LIST_LINES_FOR_MERGE = 80;
	MIN_LIST_CHARS_FOR_MERGE = 800;
	MIN_TABLE_LINES_FOR_MERGE = 48;
	MIN_TABLE_CHARS_FOR_MERGE = 1200;
	MIN_UNBOUNDED_APPEND_TOTAL_CHARS = 5e5;
	MIN_UNBOUNDED_APPEND_CHARS = 64e3;
	MIN_UNBOUNDED_APPEND_LINES = 700;
	constructor(e) {
		this.core = e;
	}
	reset() {
		this.cache = null, this.stats.resets += 1, this.stats.lastMode = "reset";
	}
	resetStats() {
		let { resets: e } = this.stats;
		this.stats = Yc(), this.stats.resets = e;
	}
	snapshot() {
		let e = this.cache;
		if (!e) return null;
		let t = e.snapshotState ?? { cache: e };
		e.snapshotState = t;
		let n = {
			state: t,
			get sourceLength() {
				return this.state.cache.src.length;
			},
			get tokenCount() {
				return this.state.cache.tokens.length;
			}
		};
		return this.snapshots.add(n), n;
	}
	restore(e, t) {
		if (!this.snapshots.has(e)) throw TypeError("Invalid stream snapshot");
		let n = e.state.cache;
		return this.cache = n, Wc(n.config, t) ? n.tokens : this.parse(n.src, n.env, t);
	}
	append(e, t, n) {
		let r = this.cache;
		if (!r) throw Error("Stream append requires cached history; call stream.parse(fullSource) first");
		return this.ensureBoundaryState(r), this.parse(r.src + e, t, n, e);
	}
	parse(e, t, n, r) {
		let i = this.cache, a = i?.env, o = n.core.ruler.getNamedRules(""), s = o.findIndex((e) => e.fn === pa), c = o.findIndex((e) => e.fn === Pr), l = o.find((e) => e.name === "normalize");
		this.normalizeLineEndings = s >= 0 && c >= 0 && s < c;
		let u = t, d = !!i && !Wc(i.config, n), f = l && l.fn !== pa, p = l && !this.normalizeLineEndings && e.includes("\r"), m = c < 0 || o.slice(0, c).some((e) => e.fn !== pa);
		this.tokenMapsTrusted = !(c < 0 || o.slice(c + 1).some((e) => e.fn !== ta && e.fn !== ua && e.fn !== xa && e.fn !== Oa && e.fn !== ka)), this.allowUntrustedTailReuse = this.tokenMapsTrusted || n.options?.streamTailLocalPostBlockRules === !0;
		let h = d || f || p || m ? null : i;
		if ($n(u ?? i?.env ?? a), !h || u && u !== h.env) {
			let t = u ?? i?.env ?? a ?? {}, o = !!n.__explicitStreamChunkFallbackSetting, s = typeof n.__canUseImplicitLargeInputStrategy != "function" || n.__canUseImplicitLargeInputStrategy(), c = !!n.options?.streamChunkedFallback, l = !o && s, d = c || l, f = n.options?.streamChunkAdaptive !== !1, p = n.options?.streamChunkTargetChunks ?? 8, m = n.options?.streamChunkSizeChars, h = n.options?.streamChunkSizeLines, g = n.options?.streamChunkMaxChunks, _ = !!n.__explicitStreamChunkConfig, v = n.options?.autoTuneChunks !== !1, y = n.options?.streamChunkFenceAware ?? !0, b = n.options?.streamLargeCachePolicy ?? "retain", x = n.options?.streamSkipCacheAboveChars ?? this.DEFAULT_SKIP_CACHE_CHARS, S = n.options?.streamSkipCacheAboveLines ?? this.DEFAULT_SKIP_CACHE_LINES, C, w = !1;
			if (b === "skip" && (w = e.length >= x, !w && S !== void 0 && (C = G(e), w = C >= S)), w && r === void 0 && !i?.snapshotState) {
				let r = this.parseFullDocument(e, t, n, C, !1);
				return this.cache = null, this.stats.total += 1, this.stats.fullParses += 1, this.stats.lastMode = "full", tr(t, {
					area: "stream",
					path: "stream-full",
					reason: "skip-cache-large-one-shot",
					unbounded: !!Zn(t)?.unbounded
				}), r.tokens;
			}
			if (d) {
				let r = (e, t, n) => e < t ? t : e > n ? n : e;
				C === void 0 && (C = G(e));
				let i = v && !_ ? hc(e.length, C, n.options) : null, a = i?.maxChunkChars ?? (f ? r(Math.ceil(e.length / p), 8e3, 64e3) : m ?? 1e4), o = i?.maxChunkLines ?? (f ? r(Math.ceil(C / p), 150, 700) : h ?? 200), s = i?.maxChunks ?? (f ? r(Math.ceil(e.length / 64e3), p, 32) : g), u = e.length > 0 && e.charCodeAt(e.length - 1) === 10, d = l && e.length >= this.IMPLICIT_STREAM_CHUNK_MIN_CHARS && i?.strategy !== "plain";
				if ((c || d) && (e.length >= a * 2 || C >= o * 2) && u) {
					let r = Ps(n, e, t, {
						maxChunkChars: a,
						maxChunkLines: o,
						fenceAware: i?.fenceAware ?? y,
						maxChunks: s
					}), l = Zn(t)?.chunk?.globalStateDetected ?? null, u = this.setCache({
						src: e,
						tokens: r,
						env: t,
						lineCount: C,
						lastSegment: void 0,
						globalStateReason: l
					}, n);
					return this.updateCacheLineCount(u, C), this.recordChunkedParseResult(t, c ? "explicit-initial-large-doc" : "default-initial-large-doc"), r;
				}
			}
			let T = this.parseFullDocument(e, t, n, C);
			C = T.lineCount;
			let E = this.setCache({
				src: e,
				tokens: T.tokens,
				env: t,
				lineCount: C,
				lastSegment: void 0,
				globalStateReason: T.globalStateReason
			}, n);
			return this.updateCacheLineCount(E, C), this.stats.total += 1, this.stats.fullParses += 1, this.stats.lastMode = "full", tr(t, {
				area: "stream",
				path: "stream-full",
				reason: "initial-parse",
				unbounded: !!Zn(t)?.unbounded
			}), T.tokens;
		}
		if (e === h.src) return this.stats.total += 1, this.stats.cacheHits += 1, this.stats.lastMode = "cache", tr(h.env, {
			area: "stream",
			path: "stream-cache",
			reason: "same-source"
		}), h.tokens;
		let g = r === void 0 ? e.startsWith(h.src) ? e.slice(h.src.length) : null : r, _ = h.globalStateReason;
		_ === void 0 && (_ = Hn(h.src), h.globalStateReason = _);
		let v = _ ? null : g === null ? Hn(e) : this.detectGlobalStateForAppend(h, g), y = _ || v;
		if (y) {
			let t = u ?? h.env;
			qn(t);
			let r = this.parseFullDocument(e, t, n), i = r.tokens, a = r.lineCount, o = this.setCache({
				src: e,
				tokens: i,
				env: t,
				lineCount: a,
				lastSegment: void 0,
				globalStateReason: r.globalStateReason
			}, n);
			return this.updateCacheLineCount(o, a), this.stats.total += 1, this.stats.fullParses += 1, this.stats.lastMode = "full", tr(t, {
				area: "stream",
				path: "stream-full",
				reason: `global-state:${y}`,
				unbounded: !!Zn(t)?.unbounded
			}), i;
		}
		let b = n.options?.streamOptimizationMinSize ?? this.MIN_SIZE_FOR_OPTIMIZATION;
		if (h.src.length < b && e.length < b * 1.5 && g === null) {
			let t = u ?? h.env, r = this.parseFullDocument(e, t, n), i = r.tokens, a = r.lineCount, o = this.setCache({
				src: e,
				tokens: i,
				env: t,
				lineCount: a,
				lastSegment: void 0,
				globalStateReason: r.globalStateReason
			}, n);
			return this.updateCacheLineCount(o, a), this.stats.total += 1, this.stats.fullParses += 1, this.stats.lastMode = "full", tr(t, {
				area: "stream",
				path: "stream-full",
				reason: "small-non-append",
				unbounded: !!Zn(t)?.unbounded
			}), i;
		}
		let x = this.ensureLastSegment(h, r !== void 0), S = this.tokenMapsTrusted || this.allowUntrustedTailReuse && (h.lastSegmentVerified === !0 || !!(x && this.hasVerifiedSegmentAnchor(h, x, n))), C = g !== null && this.shouldPreferTailReparseForAppend(h, S) || !this.tokenMapsTrusted ? null : this.getAppendedSegment(h, e, g);
		if (C) {
			let t = h.lineCount ?? G(h.src), r = 3;
			C.length > 5e3 ? r = 8 : C.length > 1e3 ? r = 6 : C.length > 200 && (r = 4), r = Math.min(r, t);
			let i = null, a = n.options?.streamContextParseStrategy ?? "chars", o = n.options?.streamContextParseMinChars ?? 200, s = n.options?.streamContextParseMinLines ?? 2, c, l = () => (c === void 0 && (c = G(C)), c), u = this.canDirectlyParseAppend(h), d = u && this.shouldUseUnboundedAppend(e, h, C), f = !1;
			if (!u) switch (a) {
				case "lines":
					f = l() >= s;
					break;
				case "constructs":
					if (C.length >= o || Gc(C)) {
						f = !0;
						break;
					}
					f = l() >= s;
					break;
				default: f = C.length >= o;
			}
			if (r > 0 && f) {
				let e = this.getTailLines(h.src, r) + C;
				try {
					let a = this.core.parse(e, h.env, n).tokens, o = a.findIndex((e) => e.map && typeof e.map[1] == "number" && e.map[1] > r);
					if (o !== -1) {
						let e = a.slice(o), n = t - r;
						n !== 0 && this.shiftTokenLines(e, n), i = { tokens: e };
					}
				} catch {
					i = null;
				}
			} else i = null;
			if (!i) {
				let e = t;
				if (d) i = { tokens: cc(n, C, h.env, { mode: "stream" }) }, e > 0 && this.shiftTokenLines(i.tokens, e);
				else {
					let t = this.core.parse(C, h.env, n);
					e > 0 && this.shiftTokenLines(t.tokens, e), i = t;
				}
			}
			let p = 0;
			if (h.tokens.length > 0 && i.tokens.length > 0) {
				let e = h.tokens[h.tokens.length - 1], t = i.tokens[0];
				try {
					e.type === "inline" && t.type === "inline" && (t.children && t.children.length > 0 && (e.children ||= [], this.appendTokens(e.children, t.children)), e.content = (e.content || "") + (t.content || ""), p = 1);
				} catch {
					p = 0;
				}
			}
			let m = h.tokens.length;
			if (i.tokens.length > p) {
				let e = h.tokens, t = i.tokens, n = Math.min(e.length, t.length - p), r = 0;
				for (let i = n; i > 0; i--) {
					let n = !0;
					for (let r = 0; r < i; r++) {
						let a = e[e.length - i + r], o = t[p + r];
						if (!Jc(a, o)) {
							n = !1;
							break;
						}
					}
					if (n) {
						r = i;
						break;
					}
				}
				r > 0 && (p += r), t.length > p && this.appendTokens(h.tokens, t, p);
			}
			if (h.boundary ? this.updateBoundaryStateForAppend(h, C) : this.updateFenceMarkerCacheForAppend(h, C), h.src = e, h.globalStateReason = null, h.lineCount = t + (c ?? l()), h.tokens.length > m) {
				let n = this.getLastSegment(h.tokens, e, m, h.tokens.length, e.length - C.length, t);
				if (n) {
					h.lastSegment = n;
					let t = e.length - C.length;
					h.lastSegmentSource = C.slice(Math.max(0, n.srcOffset - t));
				} else h.lastSegment = void 0, h.lastSegmentSource = void 0;
			} else h.lastSegment = void 0, h.lastSegmentSource = void 0;
			return h.lastSegmentVerified = void 0, this.stats.total += 1, this.stats.appendHits += 1, d && (this.stats.unboundedAppendHits = (this.stats.unboundedAppendHits || 0) + 1), this.stats.lastMode = "append", tr(h.env, {
				area: "stream",
				path: d ? "stream-unbounded-append" : "stream-append",
				reason: d ? "large-delta" : "safe-append",
				unbounded: d
			}), h.tokens;
		}
		let w = u ?? h.env, T = S ? this.tryTailSegmentReparse(e, h, w, n, x ?? void 0, g ?? void 0) : this.allowUntrustedTailReuse ? this.tryUntrustedParagraphTailReparse(e, h, w, n) : null;
		if (T) return this.stats.total += 1, this.stats.tailHits += 1, this.stats.lastMode = "tail", tr(w, {
			area: "stream",
			path: "stream-tail",
			reason: "tail-reparse"
		}), T;
		let E = !!n.__explicitStreamChunkFallbackSetting, D = typeof n.__canUseImplicitLargeInputStrategy != "function" || n.__canUseImplicitLargeInputStrategy(), O = !!n.options?.streamChunkedFallback, k = !E && !C && D, A = O || k, j = n.options?.streamChunkAdaptive !== !1, M = n.options?.streamChunkTargetChunks ?? 8, ee = n.options?.streamChunkSizeChars, N = n.options?.streamChunkSizeLines, te = n.options?.streamChunkMaxChunks, P = !!n.__explicitStreamChunkConfig, ne = n.options?.autoTuneChunks !== !1, F = n.options?.streamChunkFenceAware ?? !0, I = C && h.lineCount !== void 0 ? h.lineCount + G(C) : void 0;
		if (A) {
			I === void 0 && (I = G(e));
			let t = (e, t, n) => e < t ? t : e > n ? n : e, r = ne && !P ? hc(e.length, I, n.options) : null, i = r?.maxChunkChars ?? (j ? t(Math.ceil(e.length / M), 8e3, 64e3) : ee ?? 1e4), a = r?.maxChunkLines ?? (j ? t(Math.ceil(I / M), 150, 700) : N ?? 200), o = r?.maxChunks ?? (j ? t(Math.ceil(e.length / 64e3), M, 32) : te), s = e.length > 0 && e.charCodeAt(e.length - 1) === 10, c = k && e.length >= this.IMPLICIT_STREAM_CHUNK_MIN_CHARS && r?.strategy !== "plain";
			if ((O || c) && (e.length >= i * 2 || I >= a * 2) && s) {
				let t = Ps(n, e, w, {
					maxChunkChars: i,
					maxChunkLines: a,
					fenceAware: r?.fenceAware ?? F,
					maxChunks: o
				}), s = Zn(w)?.chunk?.globalStateDetected ?? null, c = this.setCache({
					src: e,
					tokens: t,
					env: w,
					lineCount: I,
					lastSegment: void 0,
					globalStateReason: s
				}, n);
				return this.updateCacheLineCount(c, I), this.recordChunkedParseResult(w, O ? "explicit-fallback-large-doc" : "default-fallback-large-doc"), t;
			}
		}
		let re = this.parseFullDocument(e, w, n, I), ie = re.tokens;
		I = re.lineCount;
		let ae = this.setCache({
			src: e,
			tokens: ie,
			env: w,
			lineCount: I,
			lastSegment: void 0,
			globalStateReason: re.globalStateReason
		}, n);
		return this.updateCacheLineCount(ae, I), this.stats.total += 1, this.stats.fullParses += 1, this.stats.lastMode = "full", tr(w, {
			area: "stream",
			path: "stream-full",
			reason: "fallback-full",
			unbounded: !!Zn(w)?.unbounded
		}), ie;
	}
	recordChunkedParseResult(e, t) {
		let n = Zn(e)?.chunk, r = n?.fallback ? String(n.fallbackReason || "global-state") : null;
		this.stats.total += 1, r ? (this.stats.fullParses += 1, this.stats.lastMode = "full", tr(e, {
			area: "stream",
			path: "stream-full",
			reason: `global-state:${r}`,
			unbounded: !!Zn(e)?.unbounded
		})) : (this.stats.chunkedParses = (this.stats.chunkedParses || 0) + 1, this.stats.lastMode = "chunked", tr(e, {
			area: "stream",
			path: "stream-chunked",
			chunked: !0,
			reason: t
		}));
	}
	parseFullDocument(e, t, n, r, i = !0) {
		Un(t) && qn(t);
		let a = typeof n.__canUseImplicitLargeInputStrategy != "function" || n.__canUseImplicitLargeInputStrategy() ? sc(n, e.length, r) : "no";
		if (a === "yes") {
			let a = cc(n, e, t), o = Zn(t)?.unbounded?.globalStateDetected ?? null;
			return tr(t, {
				area: "stream",
				path: "stream-full",
				reason: "auto-unbounded-char-threshold",
				unbounded: !0
			}), {
				tokens: a,
				lineCount: r ?? (i ? G(e) : 0),
				globalStateReason: o
			};
		}
		let o = r;
		if (a === "need-lines" && (o = G(e), oc(n, e.length, o))) {
			let r = cc(n, e, t), i = Zn(t)?.unbounded?.globalStateDetected ?? null;
			return tr(t, {
				area: "stream",
				path: "stream-full",
				reason: "auto-unbounded-line-threshold",
				unbounded: !0
			}), {
				tokens: r,
				lineCount: o,
				globalStateReason: i
			};
		}
		o === void 0 && (o = i ? G(e) : 0);
		let s = Hn(e);
		return {
			tokens: Wn(t, s, () => this.core.parse(e, t, n).tokens),
			lineCount: o,
			globalStateReason: s
		};
	}
	shouldUseUnboundedAppend(e, t, n) {
		return !n || e.length < this.MIN_UNBOUNDED_APPEND_TOTAL_CHARS && n.length < this.MIN_UNBOUNDED_APPEND_CHARS ? !1 : n.length >= this.MIN_UNBOUNDED_APPEND_CHARS || G(n) >= this.MIN_UNBOUNDED_APPEND_LINES;
	}
	getAppendedSegment(e, t, n) {
		let r = e.src;
		if (n === null || n === void 0 && !t.startsWith(r) || (n === void 0 ? !r.endsWith("\n") : !this.ensureBoundaryState(e).endsWithNewline)) return null;
		let i = n ?? t.slice(r.length);
		if (!i) return null;
		let a = i.length;
		if (i.charCodeAt(a - 1) !== 10) return null;
		let o = 0, s = -1;
		for (let e = 0; e < a && !(i.charCodeAt(e) === 10 && (s === -1 && (s = e), o++, o >= 2)); e++);
		if (o < 2) return null;
		let c = (s === -1 ? i : i.slice(0, s)).trim();
		if (c.length === 0) return null;
		if (/^[-=]+$/.test(c)) {
			let t;
			if (n !== void 0) t = this.ensureBoundaryState(e).previousLineNonBlank;
			else {
				let e = r.slice(0, -1), n = e.lastIndexOf("\n");
				t = e.slice(n + 1).trim().length > 0;
			}
			if (t) return null;
		}
		if (n !== void 0) {
			let t = this.ensureLastSegment(e);
			if (t && this.segmentHasFence(e, t)) {
				let n = this.tokenMapsTrusted ? this.ensureSegmentSourceOffset(e, t) : 0;
				if (this.endsInsideOpenFence(r, n)) return null;
			}
		} else {
			let t = this.tokenMapsTrusted ? this.ensureLastSegment(e)?.srcOffset ?? 0 : 0;
			if ((this.tokenMapsTrusted || this.cacheHasFenceMarker(e)) && this.endsInsideOpenFence(r, t)) return null;
		}
		return this.mayContainReferenceDefinition(i) ? null : i;
	}
	tryTailSegmentReparse(e, t, n, r, i, a) {
		let o = i ?? this.ensureLastSegment(t);
		if (!o) return null;
		let s = a !== void 0;
		if (s && this.ensureSegmentSourceOffset(t, o), o.srcOffset <= 0 && o.tokenStart <= 0) return null;
		if (!s) {
			let n = t.src.slice(0, o.srcOffset);
			if (!e.startsWith(n)) return null;
		}
		let c = s ? t.lastSegmentSource ?? t.src.slice(o.srcOffset) : t.src.slice(o.srcOffset), l = s ? c + a : e.slice(o.srcOffset);
		if (l === c) return null;
		let u = s ? a : e.startsWith(t.src) ? e.slice(t.src.length) : null, d = s && this.tokenMapsTrusted ? e : this.getNormalizedUpdatedSource(t, e, a);
		if (u) {
			let i = this.tryContainerTailAppendMerge(e, t, n, r, o, u, d);
			if (i) return t.lastSegmentSource = s ? l : void 0, i;
		}
		if (this.mayContainReferenceDefinition(c) || this.mayContainReferenceDefinition(l)) return null;
		try {
			let i = this.parseAtLineOffset(l, n, r, o.lineStart, d), a = i.state, c = this.getLastSegment(a.tokens, l, 0, a.tokens.length, i.mapsShifted ? 0 : void 0, i.mapsShifted ? o.lineStart : void 0);
			return o.lineStart > 0 && !i.mapsShifted && this.shiftTokenLines(a.tokens, o.lineStart), u ? s ? this.updateBoundaryStateForAppend(t, u) : this.updateFenceMarkerCacheForAppend(t, u) : (t.boundary = void 0, t.hasFenceMarker = void 0), t.src = e, t.normalizedSrc = d, t.env = n, t.globalStateReason = null, s && u || (t.globalStateCarry = void 0), t.tokens.length = o.tokenStart, this.appendTokens(t.tokens, a.tokens), t.lineCount = o.lineStart + G(l), c ? (t.lastSegment = {
				tokenStart: o.tokenStart + c.tokenStart,
				tokenEnd: o.tokenStart + c.tokenEnd,
				lineStart: i.mapsShifted ? c.lineStart : o.lineStart + c.lineStart,
				lineEnd: i.mapsShifted ? c.lineEnd : o.lineStart + c.lineEnd,
				srcOffset: o.srcOffset + c.srcOffset
			}, t.lastSegmentSource = s ? l.slice(c.srcOffset) : void 0) : (t.lastSegment = null, t.lastSegmentSource = void 0), t.lastSegmentVerified = void 0, t.tokens;
		} catch {
			return null;
		}
	}
	tryUntrustedParagraphTailReparse(e, t, n, r) {
		if (t.boundary ? t.boundary.endsWithBlankLine : this.endsWithBlankLine(t.src)) return null;
		let i = this.ensureLastSegment(t);
		if (!i || t.tokens[i.tokenStart]?.type !== "paragraph_open") return null;
		let a = t.tokens.slice(i.tokenStart, i.tokenEnd).find((e) => e.type === "inline");
		if (!a?.content) return null;
		let o = t.src.length;
		for (; o > 0;) {
			let e = t.src.charCodeAt(o - 1);
			if (e !== 10 && e !== 13) break;
			o--;
		}
		let s = t.src.lastIndexOf(a.content, o - a.content.length);
		return s < 0 || s + a.content.length !== o ? null : this.tryTailSegmentReparse(e, t, n, r, {
			...i,
			lineStart: this.countSourceLineBreaks(t.src, s),
			srcOffset: s
		});
	}
	countSourceLineBreaks(e, t) {
		let n = 0;
		for (let r = 0; r < t; r++) {
			let t = e.charCodeAt(r);
			t === 10 ? n++ : this.normalizeLineEndings && t === 13 && (n++, e.charCodeAt(r + 1) === 10 && r++);
		}
		return n;
	}
	hasVerifiedSegmentAnchor(e, t, n) {
		t.srcOffset < 0 && this.ensureSegmentSourceOffset(e, t);
		let r = e.lineCount ?? G(e.src), i = this.getDocLineCount(e.src, r);
		if (!(t.lineStart >= 0 && t.lineStart <= t.lineEnd && t.lineEnd <= i && t.srcOffset < e.src.length)) return !1;
		let a = e.src.slice(t.srcOffset);
		try {
			let r = Object.create(n);
			Object.defineProperty(r, "block", { value: this.anchorBlock });
			let i = this.core.createState(a, {}, r);
			this.normalizeLineEndings && pa(i), this.anchorBlock.parse(i.src, r, i.env, i.tokens);
			let o = this.getLastSegment(i.tokens, a);
			if (!o || o.tokenStart !== 0) return !1;
			let s = typeof i.src == "string" ? i.src : a, c = i.tokens[0]?.type, l = e.tokens[t.tokenStart]?.type, u = l === "table_open" && c === "paragraph_open" && /^\s*\|/.test(s) || l === "inline" && c === "html_block" || l === "math_block" && c === "paragraph_open" && /^\s*\$\$\s*(?:\n|$)/.test(s);
			if (c !== l && !u) return !1;
			let d = e.tokens.slice(t.tokenStart, t.tokenEnd).map((e) => e.content).filter(Boolean), f = 0;
			for (let e of d) {
				if (f = s.indexOf(e, f), f < 0) return !1;
				f += e.length;
			}
			return !0;
		} catch {
			return !1;
		}
	}
	normalizeSource(e) {
		return e.replace(/\r\n?/g, "\n").replace(/\0/g, "�");
	}
	cacheHasFenceMarker(e) {
		return e.hasFenceMarker === void 0 && (e.hasFenceMarker = e.src.includes("```") || e.src.includes("~~~")), e.hasFenceMarker;
	}
	updateFenceMarkerCacheForAppend(e, t) {
		if (this.cacheHasFenceMarker(e)) return;
		let n = e.src.slice(-2) + t;
		e.hasFenceMarker = n.includes("```") || n.includes("~~~");
	}
	getNormalizedUpdatedSource(e, t, n) {
		if (!this.normalizeLineEndings) return t;
		if (n === void 0 && !t.startsWith(e.src)) return this.normalizeSource(t);
		let r = e.normalizedSrc ?? this.normalizeSource(e.src), i = n ?? t.slice(e.src.length), a = this.normalizeSource(i);
		return e.src.endsWith("\r") && i.startsWith("\n") && (a = a.slice(1)), r + a;
	}
	parseAtLineOffset(e, t, n, r, i) {
		if (this.tokenMapsTrusted || r <= 0) return {
			state: this.core.parse(e, t, n),
			mapsShifted: !1
		};
		let a = this.core.createState(e, t, n), o = !1;
		return this.core.process(a, (e, t) => {
			!o && e.fn === Pr && (this.shiftTokenLines(t.tokens, r), i !== void 0 && (t.src = i), o = !0);
		}), {
			state: a,
			mapsShifted: o
		};
	}
	getTailLines(e, t) {
		if (t <= 0) return "";
		let n = t;
		for (let t = e.length - 1; t >= 0; t--) if (e.charCodeAt(t) === 10 && (n--, n === 0)) return e.slice(t + 1);
		return e;
	}
	endsInsideOpenFence(e, t) {
		let n = e.slice(t), r = n.length, i = null, a = 0;
		for (; a < r;) {
			let e = n.indexOf("\n", a);
			if (this.normalizeLineEndings) {
				let t = n.indexOf("\r", a);
				t >= 0 && (e === -1 || t < e) && (e = t);
			}
			e === -1 && (e = r);
			let t = a, o = 0;
			for (; t < e;) {
				let e = n.charCodeAt(t);
				if (e === 32) {
					if (t++, o++, o >= 4) break;
				} else if (e === 9) {
					o = 4;
					break;
				} else break;
			}
			if (o < 4 && t < e) {
				let r = n.charCodeAt(t);
				if (r === 96 || r === 126) {
					let a = t;
					for (; a < e && n.charCodeAt(a) === r;) a++;
					let o = a - t;
					if (o >= 3) {
						if (!i) {
							let t = r === 96 ? n.indexOf("`", a) : -1;
							t >= 0 && t < e || (i = {
								marker: r,
								length: o
							});
						} else if (i.marker === r && o >= i.length) {
							let t = a;
							for (; t < e;) {
								let e = n.charCodeAt(t);
								if (e === 32 || e === 9) t++;
								else break;
							}
							t === e && (i = null);
						}
					}
				}
			}
			if (e === r) break;
			a = e + (this.normalizeLineEndings && n.charCodeAt(e) === 13 && n.charCodeAt(e + 1) === 10 ? 2 : 1);
		}
		return i !== null;
	}
	peek() {
		return this.cache?.tokens ?? zc;
	}
	hasCache() {
		return this.cache !== null;
	}
	getStats() {
		return { ...this.stats };
	}
	setCache(e, t) {
		let n = this.cache?.snapshotState, r = {
			...e,
			config: Uc(t),
			snapshotState: n
		};
		return n && (n.cache = r), this.cache = r, r;
	}
	appendTokens(e, t, n = 0, r = t.length) {
		for (let i = n; i < r; i++) e.push(t[i]);
	}
	updateCacheLineCount(e, t) {
		e.lineCount = t ?? G(e.src), e.lastSegment = void 0, e.lastSegmentVerified = void 0, e.normalizedSrc = void 0, e.globalStateCarry = e.src.slice(-4096), e.boundary = void 0, e.lastSegmentSource = void 0;
	}
	detectGlobalStateForAppend(e, t) {
		if (e.globalStateReason) return e.globalStateReason;
		let n = (e.globalStateCarry ?? e.src.slice(-4096)) + t, r = Hn(n);
		return e.globalStateCarry = n.length > Bc ? n.slice(n.length - Bc) : n, r && (e.globalStateReason = r), r;
	}
	ensureLastSegment(e, t = !1) {
		return e.lastSegment === void 0 && (e.lastSegment = this.getLastSegment(e.tokens, e.src, 0, e.tokens.length, void 0, void 0, t)), e.lastSegment;
	}
	getLastSegment(e, t, n = 0, r = e.length, i, a, o = !1) {
		if (r <= n) return null;
		let s = Infinity, c = -1, l = 0;
		for (let u = r - 1; u >= n; u--) {
			let n = e[u];
			if (n.map && (n.map[0] < s && (s = n.map[0]), n.map[1] > c && (c = n.map[1])), n.nesting < 0) l += -n.nesting;
			else if (n.nesting > 0) {
				if (l -= n.nesting, n.level === 0 && l <= 0) {
					let e = Number.isFinite(s) ? s : n.map?.[0] ?? 0, l = c >= e ? c : n.map?.[1] ?? e;
					return {
						tokenStart: u,
						tokenEnd: r,
						lineStart: e,
						lineEnd: l,
						srcOffset: o ? -1 : this.getLineStartOffset(t, e, i, a)
					};
				}
			} else if (n.level === 0 && l === 0) {
				let e = Number.isFinite(s) ? s : n.map?.[0] ?? 0, l = c >= e ? c : n.map?.[1] ?? e;
				return {
					tokenStart: u,
					tokenEnd: r,
					lineStart: e,
					lineEnd: l,
					srcOffset: o ? -1 : this.getLineStartOffset(t, e, i, a)
				};
			}
		}
		return null;
	}
	segmentHasFence(e, t) {
		let n = Math.min(t.tokenEnd, e.tokens.length);
		for (let r = t.tokenStart; r < n; r++) if (e.tokens[r].type === "fence") return !0;
		return !1;
	}
	ensureSegmentSourceOffset(e, t) {
		if (t.srcOffset < 0) {
			let n = e.lineCount;
			t.srcOffset = n !== void 0 && t.lineStart <= n && t.lineEnd <= n + 1 ? this.getLineStartOffsetFromEnd(e.src, t.lineStart, n) : this.getLineStartOffset(e.src, t.lineStart);
		}
		return t.srcOffset;
	}
	getLineStartOffsetFromEnd(e, t, n) {
		if (t <= 0) return 0;
		let r = n - t + 1, i = e.length;
		for (; r > 0;) {
			if (i = e.lastIndexOf("\n", i - 1), i < 0) return 0;
			r--;
		}
		return i + 1;
	}
	getLineStartOffset(e, t, n, r) {
		return n !== void 0 && r !== void 0 && t >= r ? this.getLineStartOffsetFrom(e, n, t - r) : this.getLineStartOffsetFrom(e, 0, t);
	}
	getLineStartOffsetFrom(e, t, n) {
		if (n <= 0) return t;
		let r = n, i = t;
		for (; i < e.length;) {
			let t = e.charCodeAt(i);
			if (t === 10) i++, r--;
			else if (this.normalizeLineEndings && t === 13) i++, i < e.length && e.charCodeAt(i) === 10 && i++, r--;
			else {
				i++;
				continue;
			}
			if (r === 0) return i;
		}
		return e.length;
	}
	mayContainReferenceDefinition(e) {
		return e.includes("]:") ? /(?:^|\n)[ \t]{0,3}\[[^\]\n]+\]:/.test(e) : !1;
	}
	canDirectlyParseAppend(e) {
		if (!this.tokenMapsTrusted || !(e.boundary ? e.boundary.endsWithBlankLine : this.endsWithBlankLine(e.src))) return !1;
		let t = this.ensureLastSegment(e);
		if (!t) return !1;
		switch (e.tokens[t.tokenStart]?.type) {
			case "paragraph_open":
			case "heading_open":
			case "fence":
			case "code_block":
			case "html_block":
			case "hr":
			case "table_open": return !0;
			default: return !1;
		}
	}
	tryContainerTailAppendMerge(e, t, n, r, i, a, o) {
		if (!a || this.mayContainReferenceDefinition(a)) return null;
		let s = t.tokens[i.tokenStart];
		switch (s?.type) {
			case "bullet_list_open":
			case "ordered_list_open": return this.tryListTailAppendMerge(e, t, n, r, i, a, s, o);
			case "table_open": return this.tryTableTailAppendMerge(e, t, n, r, i, a, s, o);
			default: return null;
		}
	}
	tryListTailAppendMerge(e, t, n, r, i, a, o, s) {
		if (t.src.length === 0 || !(t.boundary ? t.boundary.endsWithNewline : t.src.charCodeAt(t.src.length - 1) === 10)) return null;
		this.ensureSegmentSourceOffset(t, i);
		let c = i.lineEnd - i.lineStart, l = t.src.length - i.srcOffset;
		if (c < this.MIN_LIST_LINES_FOR_MERGE && l < this.MIN_LIST_CHARS_FOR_MERGE) return null;
		let u = o.type === "bullet_list_open" ? "bullet_list_close" : "ordered_list_close", d = t.lineCount ?? G(t.src), f, p = !1;
		try {
			let e = this.parseAtLineOffset(a, n, r, d, s);
			f = e.state.tokens, p = e.mapsShifted;
		} catch {
			return null;
		}
		if (!this.isSingleTopLevelContainer(f, o.type, u, o.markup)) return null;
		let m = f.slice(1, -1);
		if (m.length === 0) return null;
		d > 0 && !p && this.shiftTokenLines(m, d);
		let h = this.getListParagraphMode(t.tokens, i.tokenStart, t.tokens.length, o.level), g = this.getListParagraphMode(f, 0, f.length, 0);
		(h === "loose" || g === "loose" || (t.boundary ? t.boundary.endsWithBlankLine : this.endsWithBlankLine(t.src)) || (f[0]?.map?.[0] ?? 0) - (p ? d : 0) > 0) && (this.setListParagraphVisibility(t.tokens, i.tokenStart, t.tokens.length, o.level, !1), this.setListParagraphVisibility(m, 0, m.length, o.level, !1)), t.tokens.splice(t.tokens.length - 1, 0, ...m), t.boundary ? this.updateBoundaryStateForAppend(t, a) : this.updateFenceMarkerCacheForAppend(t, a), t.src = e, t.normalizedSrc = s, t.env = n, t.globalStateReason = null;
		let _ = d + G(a);
		t.lineCount = _;
		let v = this.getCachedDocLineCount(t, _);
		return o.map && (o.map[1] = v), t.lastSegment = {
			tokenStart: i.tokenStart,
			tokenEnd: t.tokens.length,
			lineStart: i.lineStart,
			lineEnd: v,
			srcOffset: i.srcOffset
		}, t.lastSegmentVerified = !0, t.tokens;
	}
	tryTableTailAppendMerge(e, t, n, r, i, a, o, s) {
		if (t.src.length === 0 || !(t.boundary ? t.boundary.endsWithNewline : t.src.charCodeAt(t.src.length - 1) === 10) || /(?:^|\n)[ \t]*\n/.test(a)) return null;
		this.ensureSegmentSourceOffset(t, i);
		let c = i.lineEnd - i.lineStart, l = t.src.length - i.srcOffset;
		if (c < this.MIN_TABLE_LINES_FOR_MERGE && l < this.MIN_TABLE_CHARS_FOR_MERGE) return null;
		let u = this.getTableHeaderContext(t.src.slice(i.srcOffset));
		if (!u) return null;
		let d = `${u}${a}`, f = i.lineEnd - 2, p, m = !1;
		try {
			let e = this.parseAtLineOffset(d, n, r, f, s);
			p = e.state.tokens, m = e.mapsShifted;
		} catch {
			return null;
		}
		if (!this.isSingleTopLevelContainer(p, "table_open", "table_close") || (p[0]?.map?.[1] ?? -1) !== this.getDocLineCount(d)) return null;
		let h = this.getTableBodySection(p, 0, p.length, 0), g = this.getTableBodySection(t.tokens, i.tokenStart, t.tokens.length, o.level);
		if (!h || !g || h.tbodyOpenIndex < 0 || h.tbodyCloseIndex < 0) return null;
		let _ = g.tbodyOpenIndex >= 0 ? p.slice(h.tbodyOpenIndex + 1, h.tbodyCloseIndex) : p.slice(h.tbodyOpenIndex, h.tbodyCloseIndex + 1);
		if (_.length === 0) return null;
		f !== 0 && !m && this.shiftTokenLines(_, f);
		let v = g.tbodyCloseIndex >= 0 ? g.tbodyCloseIndex : g.tableCloseIndex, y = t.lineCount ?? G(t.src);
		t.tokens.splice(v, 0, ..._), t.boundary ? this.updateBoundaryStateForAppend(t, a) : this.updateFenceMarkerCacheForAppend(t, a), t.src = e, t.normalizedSrc = s, t.env = n, t.globalStateReason = null;
		let b = y + G(a);
		t.lineCount = b;
		let x = this.getCachedDocLineCount(t, b);
		if (o.map && (o.map[1] = x), g.tbodyOpenIndex >= 0) {
			let e = t.tokens[g.tbodyOpenIndex];
			e?.map && (e.map[1] = x);
		}
		return t.lastSegment = {
			tokenStart: i.tokenStart,
			tokenEnd: t.tokens.length,
			lineStart: i.lineStart,
			lineEnd: x,
			srcOffset: i.srcOffset
		}, t.lastSegmentVerified = !0, t.tokens;
	}
	getTableHeaderContext(e) {
		let t = e.indexOf("\n");
		if (t < 0) return null;
		let n = e.indexOf("\n", t + 1);
		return n < 0 ? null : e.slice(0, n + 1);
	}
	getTableBodySection(e, t, n, r) {
		if (t < 0 || t >= n || e[t]?.type !== "table_open") return null;
		let i = -1;
		for (let a = n - 1; a > t; a--) {
			let t = e[a];
			if (t.type === "table_close" && t.level === r) {
				i = a;
				break;
			}
		}
		if (i < 0) return null;
		let a = -1, o = -1;
		for (let n = t + 1; n < i; n++) {
			let t = e[n];
			if (t.type === "tbody_open" && t.level === r + 1) {
				a = n;
				break;
			}
		}
		if (a >= 0) {
			for (let t = i - 1; t > a; t--) {
				let n = e[t];
				if (n.type === "tbody_close" && n.level === r + 1) {
					o = t;
					break;
				}
			}
			if (o < 0) return null;
		}
		return {
			tableCloseIndex: i,
			tbodyOpenIndex: a,
			tbodyCloseIndex: o
		};
	}
	isSingleTopLevelContainer(e, t, n, r) {
		if (e.length < 2) return !1;
		let i = e[0], a = e[e.length - 1];
		if (i.type !== t || a.type !== n || i.level !== 0 || a.level !== 0 || r !== void 0 && i.markup !== r) return !1;
		let o = 0;
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			if (n.level === 0 && t > 0 && t < e.length - 1 && o === 0) return !1;
			(n.nesting > 0 || n.nesting < 0) && (o += n.nesting);
		}
		return o === 0;
	}
	getListParagraphMode(e, t, n, r) {
		let i = !1, a = !1, o = r + 2;
		for (let r = t; r < n; r++) {
			let t = e[r];
			if (t.type === "paragraph_open" && t.level === o && (t.hidden ? i = !0 : a = !0, i && a)) return "loose";
		}
		return a ? "loose" : i ? "tight" : "none";
	}
	setListParagraphVisibility(e, t, n, r, i) {
		let a = r + 2;
		for (let r = t; r < n; r++) {
			let t = e[r];
			(t.type === "paragraph_open" || t.type === "paragraph_close") && t.level === a && (t.hidden = i);
		}
	}
	shouldPreferTailReparseForAppend(e, t) {
		let n = this.ensureLastSegment(e);
		if (!n) return !1;
		let r = e.tokens[n.tokenStart];
		if (!this.tokenMapsTrusted) return t;
		switch (r?.type) {
			case "bullet_list_open":
			case "ordered_list_open":
			case "blockquote_open":
			case "table_open": return !0;
			case "paragraph_open":
			case "code_block":
			case "html_block": return !(e.boundary ? e.boundary.endsWithBlankLine : this.endsWithBlankLine(e.src));
			default: return r?.nesting === 1;
		}
	}
	endsWithBlankLine(e) {
		let t = e.length;
		if (t < 2 || e.charCodeAt(t - 1) !== 10) return !1;
		let n = t - 2;
		for (; n >= 0;) {
			let t = e.charCodeAt(n);
			if (t === 32 || t === 9) n--;
			else return t === 10;
		}
		return !0;
	}
	ensureBoundaryState(e) {
		if (e.boundary) return e.boundary;
		let t = e.src, n = t.length, r = n > 0 && t.charCodeAt(n - 1) === 10, i = r ? n - 1 : n, a = i - 1;
		for (; a >= 0 && t.charCodeAt(a) !== 10;) a--;
		let o = !1;
		for (let e = a + 1; e < i; e++) {
			let n = t.charCodeAt(e);
			if (n !== 32 && n !== 9) {
				o = !0;
				break;
			}
		}
		return e.boundary = {
			currentLineNonBlank: !r && o,
			previousLineNonBlank: r ? o : !1,
			endsWithNewline: r,
			endsWithBlankLine: this.endsWithBlankLine(t)
		}, e.boundary;
	}
	updateBoundaryStateForAppend(e, t) {
		let n = this.ensureBoundaryState(e), r = n.currentLineNonBlank, i = n.previousLineNonBlank;
		for (let e = 0; e < t.length; e++) {
			let n = t.charCodeAt(e);
			n === 10 ? (i = r, r = !1) : n !== 32 && n !== 9 && (r = !0);
		}
		n.currentLineNonBlank = r, n.previousLineNonBlank = i, n.endsWithNewline = t.length > 0 ? t.charCodeAt(t.length - 1) === 10 : n.endsWithNewline, n.endsWithBlankLine = e.src.length + t.length >= 2 && n.endsWithNewline && !i;
	}
	getDocLineCount(e, t = G(e)) {
		return e.length === 0 ? 0 : e.charCodeAt(e.length - 1) === 10 ? t : t + 1;
	}
	getCachedDocLineCount(e, t) {
		return e.src.length === 0 ? 0 : e.boundary ? e.boundary.endsWithNewline ? t : t + 1 : this.getDocLineCount(e.src, t);
	}
	shiftTokenLines(e, t) {
		if (t === 0) return;
		let n = null;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (i.map && (i.map[0] += t, i.map[1] += t), i.children) {
				n ??= [];
				for (let e = i.children.length - 1; e >= 0; e--) n.push(i.children[e]);
				for (; n.length > 0;) {
					let e = n.pop();
					if (e.map && (e.map[0] += t, e.map[1] += t), e.children) for (let t = e.children.length - 1; t >= 0; t--) n.push(e.children[t]);
				}
			}
		}
	}
}, Zc = {
	default: _c,
	zero: vc,
	commonmark: gc
};
function Qc(e) {
	return {
		core: e.core.ruler.version,
		block: e.block.ruler.version,
		inline: e.inline.ruler.version,
		inline2: e.inline.ruler2.version,
		inlineState: e.inline.State
	};
}
function $c(e, t) {
	return e.core.ruler.version !== t.core || e.block.ruler.version !== t.block || e.inline.ruler.version !== t.inline || e.inline.ruler2.version !== t.inline2 || e.inline.State !== t.inlineState;
}
function el(e) {
	return e.experimental ? {
		...e,
		...e.experimental
	} : e;
}
function tl(e, t) {
	if (!e) return !1;
	if (Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0) return !0;
	let n = e.experimental;
	return !!n && Object.prototype.hasOwnProperty.call(n, t) && n[t] !== void 0;
}
function nl(e, t, n) {
	for (let r = 0; r < n.length; r++) {
		let i = n[r];
		if (tl(t, i) || tl(e, i)) return !0;
	}
	return !1;
}
function rl(e, t, n) {
	return tl(t, n) || tl(e, n);
}
function il(e, t) {
	let n = Zn(e)?.chunk;
	n?.fallback ? tr(e, {
		area: "parse",
		path: "plain",
		reason: `global-state:${n.fallbackReason || "unknown"}`
	}) : tr(e, {
		area: "parse",
		path: "full-chunk",
		chunked: !0,
		reason: t
	});
}
function al() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
function ol(e, t) {
	let n = {
		html: !1,
		xhtmlOut: !1,
		breaks: !1,
		langPrefix: "language-",
		linkify: !1,
		typographer: !1,
		quotes: "“”‘’",
		highlight: null,
		maxNesting: 100,
		stream: !1,
		streamOptimizationMinSize: 1e3,
		streamTailLocalPostBlockRules: !1,
		streamChunkedFallback: !1,
		streamChunkSizeChars: 1e4,
		streamChunkSizeLines: 200,
		streamChunkFenceAware: !0,
		streamChunkAdaptive: !0,
		streamChunkTargetChunks: 8,
		streamChunkMaxChunks: void 0,
		streamLargeCachePolicy: "retain",
		streamSkipCacheAboveChars: 1e6,
		streamSkipCacheAboveLines: 1e5,
		fullChunkedFallback: !1,
		fullChunkThresholdChars: 2e4,
		fullChunkThresholdLines: 400,
		fullChunkSizeChars: 1e4,
		fullChunkSizeLines: 200,
		fullChunkFenceAware: !0,
		fullChunkAdaptive: !0,
		fullChunkTargetChunks: 8,
		fullChunkMaxChunks: void 0,
		autoTuneChunks: !0,
		autoUnbounded: !0,
		autoUnboundedThresholdChars: 4e6,
		autoUnboundedThresholdLines: 8e4
	}, r = "default", i;
	!t && typeof e != "string" ? (i = e, r = "default") : typeof e == "string" && (r = e, i = t);
	let a = Zc[r];
	if (!a) throw Error(`Wrong \`markdown-it\` preset "${r}", check name`);
	if (a?.options && (n = {
		...n,
		...a.options
	}), i && (n = {
		...n,
		...i
	}), n = el(n), typeof n.quotes == "string") {
		let e = n.quotes;
		e.length >= 4 ? n.quotes = [
			e[0],
			e[1],
			e[2],
			e[3]
		] : n.quotes = [
			"“",
			"”",
			"‘",
			"’"
		];
	}
	let o = nl(a?.options, i, [
		"fullChunkSizeChars",
		"fullChunkSizeLines",
		"fullChunkMaxChunks"
	]), s = nl(a?.options, i, [
		"streamChunkSizeChars",
		"streamChunkSizeLines",
		"streamChunkMaxChunks"
	]), c = rl(a?.options, i, "fullChunkedFallback"), l = rl(a?.options, i, "streamChunkedFallback"), u = !1, d = null, f = null, p = new Po(), m = null, h = () => (m ||= new Rc(n), m), g = null, _ = () => (g ||= new Xc(p), g), v = null, y = () => (v ||= new gr({ fuzzyLink: !0 }), v), b = (e) => !u && !!d && !$c(e, d), x = (e, t) => r === "default" && !u && m === null && f !== null && e.parse === f && b(e) && !e.stream.enabled && t < (e.options.autoUnboundedThresholdChars ?? 4e6) && e.options.html === !1 && e.options.xhtmlOut === !1 && e.options.breaks === !1 && e.options.langPrefix === "language-" && e.options.linkify === !1 && e.options.typographer === !1 && e.options.highlight === null, S = (e, t) => r === "default" && !u && b(e) && !e.stream.enabled && !e.options.fullChunkedFallback && t < (e.options.autoUnboundedThresholdChars ?? 4e6) && e.options.html === !1 && e.options.linkify === !1 && e.options.typographer === !1, C = {
		core: p,
		block: p.block,
		inline: p.inline,
		get linkify() {
			let e = y();
			return Object.defineProperty(this, "linkify", {
				value: e,
				writable: !0,
				configurable: !0
			}), e;
		},
		get renderer() {
			let e = h();
			return Object.defineProperty(this, "renderer", {
				value: e,
				writable: !0,
				configurable: !0
			}), e;
		},
		options: n,
		__explicitFullChunkConfig: o,
		__explicitStreamChunkConfig: s,
		__explicitFullChunkFallbackSetting: c,
		__explicitStreamChunkFallbackSetting: l,
		__canUseImplicitLargeInputStrategy() {
			return b(this);
		},
		set(e) {
			let t = el(e);
			return this.options = {
				...this.options,
				...t
			}, (tl(e, "fullChunkSizeChars") || tl(e, "fullChunkSizeLines") || tl(e, "fullChunkMaxChunks")) && (o = !0, this.__explicitFullChunkConfig = !0), (tl(e, "streamChunkSizeChars") || tl(e, "streamChunkSizeLines") || tl(e, "streamChunkMaxChunks")) && (s = !0, this.__explicitStreamChunkConfig = !0), tl(e, "fullChunkedFallback") && (c = !0, this.__explicitFullChunkFallbackSetting = !0), tl(e, "streamChunkedFallback") && (l = !0, this.__explicitStreamChunkFallbackSetting = !0), m && m.set(t), typeof t.stream == "boolean" && (this.stream.enabled = t.stream, g && (g.reset(), g.resetStats())), this;
		},
		configure(e) {
			let t = typeof e == "string" ? Zc[e] : e;
			if (!t) throw Error("Wrong `markdown-it` preset, can't be empty");
			if (t.options && this.set(t.options), t.components) {
				let e = t.components;
				e.core?.rules && this.core.ruler.enableOnly(e.core.rules), e.block?.rules && this.block.ruler.enableOnly(e.block.rules), e.inline?.rules && this.inline.ruler.enableOnly(e.inline.rules), e.inline2?.rules && this.inline.ruler2.enableOnly(e.inline2.rules);
			}
			return this;
		},
		enable(e, t) {
			let n = Array.isArray(e) ? e : [e], r = [
				this.core?.ruler,
				this.block?.ruler,
				this.inline?.ruler,
				this.inline?.ruler2
			], i = /* @__PURE__ */ new Set();
			for (let e of r) {
				if (!e) continue;
				let t = e.enable(n, !0);
				for (let e = 0; e < t.length; e++) i.add(t[e]);
			}
			if (!t) {
				let e = n.filter((e) => !i.has(e));
				if (e.length) throw Error(`Rules manager: invalid rule name ${e.join(", ")}`);
			}
			return this;
		},
		disable(e, t) {
			let n = Array.isArray(e) ? e : [e], r = [
				this.core?.ruler,
				this.block?.ruler,
				this.inline?.ruler,
				this.inline?.ruler2
			], i = /* @__PURE__ */ new Set();
			for (let e of r) {
				if (!e) continue;
				let t = e.disable(n, !0);
				for (let e = 0; e < t.length; e++) i.add(t[e]);
			}
			if (!t) {
				let e = n.filter((e) => !i.has(e));
				if (e.length) throw Error(`Rules manager: invalid rule name ${e.join(", ")}`);
			}
			return this;
		},
		use(e, ...t) {
			let n = typeof e == "function" ? e : e && typeof e.default == "function" ? e.default : void 0;
			if (!n) throw TypeError("MarkdownIt.use: plugin must be a function");
			let r = [this, ...t], i = e;
			return u = !0, n.apply(i, r), this;
		},
		render(e, t) {
			let n;
			if (x(this, e.length)) {
				t !== void 0 && ($n(t), n = Jn("render"));
				let r = n ? al() : 0, i = n ? Ms(e, n) : js(e);
				if (n && (n.attemptMs = al() - r, i === null && (n.fallbackReason = "unsupported-stock-subset"), er(t, n)), i !== null) return t !== void 0 && tr(t, {
					area: "render",
					path: "stock-fast",
					reason: "stock-subset"
				}), i;
			}
			let r = t ?? {}, i = this.parse(e, r);
			return n && er(r, n), h().render(i, this.options, r);
		},
		async renderAsync(e, t) {
			let n;
			if (x(this, e.length)) {
				t !== void 0 && ($n(t), n = Jn("render"));
				let r = n ? al() : 0, i = n ? Ms(e, n) : js(e);
				if (n && (n.attemptMs = al() - r, i === null && (n.fallbackReason = "unsupported-stock-subset"), er(t, n)), i !== null) return t !== void 0 && tr(t, {
					area: "render",
					path: "stock-fast",
					reason: "stock-subset"
				}), i;
			}
			let r = t ?? {}, i = this.parse(e, r);
			return n && er(r, n), h().renderAsync(i, this.options, r);
		},
		renderIterable(e, t = {}) {
			let n = this.parseIterable(e, t);
			return h().render(n, this.options, t);
		},
		async renderAsyncIterable(e, t = {}) {
			let n = await this.parseAsyncIterable(e, t);
			return h().renderAsync(n, this.options, t);
		},
		renderInline(e, t = {}) {
			let n = this.parseInline(e, t);
			return h().render(n, this.options, t);
		},
		validateLink: La,
		normalizeLink: Ra,
		normalizeLinkText: za,
		utils: Yt,
		helpers: { ...jr },
		parse(e, t) {
			if (typeof e != "string") throw TypeError("Input data should be a String");
			if (t !== void 0 && $n(t), S(this, e.length)) {
				let n = t === void 0 ? void 0 : Jn("parse"), r = n ? al() : 0, i = rs(e, n);
				if (n && (n.attemptMs = al() - r, i === null && (n.fallbackReason = "unsupported-stock-subset"), er(t, n)), i !== null) return t !== void 0 && tr(t, {
					area: "parse",
					path: "stock-fast",
					reason: "stock-subset"
				}), i;
			}
			let n = t ?? {}, r;
			if (!this.stream.enabled && !this.options.fullChunkedFallback && b(this)) {
				let i = sc(this, e.length);
				if (i === "yes") {
					let r = cc(this, e, n);
					return tr(t, {
						area: "parse",
						path: "auto-unbounded",
						unbounded: !0,
						reason: "char-threshold"
					}), r;
				}
				i === "need-lines" && (r = G(e));
			}
			if (!this.stream.enabled) {
				let i = e.length, a = this.options.autoTuneChunks !== !1, s = o, l = !c && b(this), u = !!this.options.fullChunkedFallback, d = l && i >= 2e5, f;
				(u || d || r !== void 0) && (f = r ?? G(e));
				let p = (u || d) && a && !s ? mc(i, f, this.options) : null;
				if (u || d) {
					let r = f ?? 0;
					if (u ? i >= (this.options.fullChunkThresholdChars ?? 2e4) || r >= (this.options.fullChunkThresholdLines ?? 400) : d) {
						if (p && p.strategy !== "plain") {
							let r = Ps(this, e, n, {
								maxChunkChars: p.maxChunkChars,
								maxChunkLines: p.maxChunkLines,
								fenceAware: p.fenceAware,
								maxChunks: p.maxChunks
							});
							return t && il(t, u ? "explicit-full-chunk" : "default-large-string"), r;
						}
						if (u) {
							let a = (e, t, n) => e < t ? t : e > n ? n : e, o = this.options.fullChunkAdaptive !== !1, s = this.options.fullChunkTargetChunks ?? 8, c = a(Math.ceil(i / s), 8e3, 64e3), l = a(Math.ceil(r / s), 150, 700), u = o ? c : this.options.fullChunkSizeChars ?? 1e4, d = o ? l : this.options.fullChunkSizeLines ?? 200, f = o ? a(Math.ceil(i / 64e3), s, 32) : this.options.fullChunkMaxChunks, p = Ps(this, e, n, {
								maxChunkChars: u,
								maxChunkLines: d,
								fenceAware: this.options.fullChunkFenceAware ?? !0,
								maxChunks: f
							});
							return t && il(t, "explicit-full-chunk"), p;
						}
					}
				}
				if (r !== void 0 && b(this) && oc(this, i, f ?? r)) {
					let r = cc(this, e, n);
					return tr(t, {
						area: "parse",
						path: "auto-unbounded",
						unbounded: !0,
						reason: "line-threshold"
					}), r;
				}
			}
			let i = Hn(e);
			return tr(t, {
				area: "parse",
				path: "plain",
				reason: "default-plain"
			}), Wn(n, i, () => p.parse(e, n, this).tokens);
		},
		parseIterable(e, t = {}) {
			return $n(t), nc(this, e, t);
		},
		parseAsyncIterable(e, t = {}) {
			return $n(t), rc(this, e, t);
		},
		parseIterableToSink(e, t, n = {}) {
			return $n(n), ic(this, e, t, n);
		},
		parseAsyncIterableToSink(e, t, n = {}) {
			return $n(n), ac(this, e, t, n);
		},
		parseInline(e, t = {}) {
			if (typeof e != "string") throw TypeError("Input data should be a String");
			$n(t), Un(t) && qn(t);
			let n = p.createState(e, t, this);
			return n.inlineMode = !0, p.process(n), n.tokens;
		}
	};
	if (C.stream = {
		enabled: !!n.stream,
		parse(e, t) {
			return C.stream.enabled ? _().parse(e, t, C) : C.parse(e, t ?? {});
		},
		append(e, t) {
			if (!C.stream.enabled) throw Error("Stream append requires stream mode");
			return _().append(e, t, C);
		},
		snapshot() {
			return g ? g.snapshot() : null;
		},
		restore(e) {
			if (!C.stream.enabled) throw Error("Stream restore requires stream mode");
			return _().restore(e, C);
		},
		reset() {
			_().reset();
		},
		hasCache() {
			return g?.hasCache() ?? !1;
		},
		peek() {
			return g ? g.peek() : [];
		},
		stats() {
			return g ? g.getStats() : {
				total: 0,
				cacheHits: 0,
				appendHits: 0,
				unboundedAppendHits: 0,
				tailHits: 0,
				fullParses: 0,
				resets: 0,
				chunkedParses: 0,
				lastMode: "idle"
			};
		},
		resetStats() {
			g && g.resetStats();
		}
	}, a?.components) {
		let e = a.components;
		e.core?.rules && C.core.ruler.enableOnly(e.core.rules), e.block?.rules && C.block.ruler.enableOnly(e.block.rules), e.inline?.rules && C.inline.ruler.enableOnly(e.inline.rules), e.inline2?.rules && C.inline.ruler2.enableOnly(e.inline2.rules);
	}
	return d = Qc(C), f = C.parse, C;
}
var sl = ol, cl = [
	"area",
	"base",
	"br",
	"col",
	"embed",
	"hr",
	"img",
	"input",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
], ll = /* @__PURE__ */ "a.abbr.b.bdi.bdo.button.cite.code.data.del.dfn.em.font.i.ins.kbd.label.mark.q.s.samp.small.span.strong.sub.sup.time.u.var".split("."), ul = /* @__PURE__ */ "article.aside.blockquote.details.div.figcaption.figure.footer.header.h1.h2.h3.h4.h5.h6.li.main.nav.ol.p.pre.section.summary.table.tbody.td.th.thead.tr.ul".split("."), dl = [
	"svg",
	"g",
	"path"
], fl = /* @__PURE__ */ "address.audio.body.canvas.caption.colgroup.datalist.dd.dialog.dl.dt.fieldset.form.head.hgroup.html.iframe.legend.map.menu.meter.noscript.object.optgroup.option.output.picture.progress.rp.rt.ruby.script.select.style.template.textarea.tfoot.title.video".split("."), pl = /* @__PURE__ */ "onclick.onerror.onload.onmouseover.onmouseout.onmousedown.onmouseup.onkeydown.onkeyup.onfocus.onblur.onsubmit.onreset.onchange.onselect.ondblclick.ontouchstart.ontouchend.ontouchmove.ontouchcancel.onwheel.onscroll.oncopy.oncut.onpaste.oninput.oninvalid.onsearch.innerhtml.outerhtml.textcontent.innertext.srcdoc.ping".split("."), ml = [
	"action",
	"data",
	"href",
	"src",
	"srcset",
	"poster",
	"xlink:href",
	"formaction"
], hl = ["script"], gl = [
	"pre",
	"iframe",
	"picture",
	"script",
	"style",
	"table",
	"tbody",
	"td",
	"tfoot",
	"th",
	"thead",
	"textarea",
	"tr",
	"title",
	"video"
], _l = new Set(cl), vl = new Set(ul), yl = /* @__PURE__ */ new Set([
	...cl,
	...ll,
	...ul,
	...dl
]), bl = /* @__PURE__ */ new Set([...yl, ...fl]), xl = new Set(pl), Sl = new Set(ml), Cl = new Set(hl), wl = new Set(gl);
function Tl(e) {
	let t = "";
	for (let n of e) {
		let e = n.charCodeAt(0);
		e <= 31 || e >= 127 && e <= 159 || /\s/u.test(n) || (t += n);
	}
	return t;
}
var El = {
	amp: "&",
	bsol: "\\",
	colon: ":",
	newline: "\n",
	sol: "/",
	tab: "	"
};
function Dl(e) {
	return e.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z][a-z0-9]+));?/gi, (e, t, n, r) => {
		let i = t ?? n;
		if (i) {
			let e = Number.parseInt(i, t ? 10 : 16);
			try {
				return Number.isFinite(e) ? String.fromCodePoint(e) : "";
			} catch {
				return "";
			}
		}
		return El[String(r ?? "").toLowerCase()] ?? e;
	});
}
var Ol = /* @__PURE__ */ new Set([
	"http",
	"https",
	"mailto",
	"tel"
]), kl = /* @__PURE__ */ new Set([
	"javascript",
	"vbscript",
	"data",
	"file",
	"ftp",
	"blob",
	"filesystem",
	"intent",
	"chrome",
	"chrome-extension",
	"moz-extension",
	"ms-browser-extension",
	"view-source"
]), Al = /* @__PURE__ */ new Set(["http", "https"]);
function jl(e) {
	return e.match(/^([a-z][a-z0-9+.-]*):/i)?.[1]?.toLowerCase() ?? "";
}
var Ml = /^https?:\/\//i;
function Nl(e) {
	if (!Ml.test(e)) return !1;
	for (let t of e) {
		let e = t.charCodeAt(0);
		if (t === "&" || e <= 32 || e >= 127 && e <= 159 || e > 127 && /\s/u.test(t)) return !1;
	}
	return !0;
}
function Pl(e, t, n) {
	if (!Fl(t, n) || !e.startsWith("file:///")) return !1;
	let r = e.charAt(8);
	return r !== "/" && r !== "\\";
}
function Fl(e, t) {
	return e ? (e === "a" || e === "area") && (!t || t === "href" || t === "xlink:href") : !t || t === "href";
}
function Il(e, t) {
	return t === "href" || t === "xlink:href" ? Fl(e, t) ? Ol : Al : t === "src" || t === "srcset" || t === "poster" || t === "action" || t === "formaction" || t === "data" ? Al : Ol;
}
function Ll(e, t = {}) {
	if (Nl(e)) return !1;
	let n = Tl(Dl(e)).toLowerCase(), r = String(t.tagName ?? "").toLowerCase(), i = String(t.attrName ?? "").toLowerCase();
	if (!n) return !1;
	if (n.startsWith("data:")) {
		let e = /^data:image\/(?:png|gif|jpe?g|webp|avif|bmp);/i.test(n);
		return r === "img" && i === "src" ? !e : !0;
	}
	if (/^[\\/]{2}/.test(n)) return !0;
	if (n.startsWith("/") || n.startsWith("./") || n.startsWith("../") || n.startsWith("#") || n.startsWith("?")) return !1;
	let a = jl(n);
	return a ? a === "file" ? !Pl(n, r, i) : Fl(r, i) ? kl.has(a) : !Il(r, i).has(a) : !1;
}
function Rl(e) {
	let t = Dl(String(e ?? "")).trim();
	if (!t || t.startsWith("#") || t.startsWith("/") || t.startsWith("./") || t.startsWith("../") || t.startsWith("?")) return !1;
	let n = jl(Tl(t).toLowerCase());
	return n === "http" || n === "https";
}
function zl(e, t = {}) {
	let n = String(e ?? "").trim();
	return n ? Ll(n, t) ? "" : n : "";
}
function Bl(e) {
	return zl(e, {
		tagName: "img",
		attrName: "src"
	});
}
function Vl(e, t, n) {
	function r(e) {
		return e.trim().split(" ", 2)[0] === t;
	}
	function i(e, n, r, i, a) {
		return e[n].nesting === 1 && e[n].attrJoin("class", t), a.renderToken(e, n, r, i, a);
	}
	n ||= {};
	let a = n.marker || ":", o = a.charCodeAt(0), s = a.length, c = n.validate || r, l = n.render || i;
	function u(e, n, r, i) {
		let l, u = !1, d = e.bMarks[n] + e.tShift[n], f = e.eMarks[n];
		if (o !== e.src.charCodeAt(d)) return !1;
		for (l = d + 1; l <= f && a[(l - d) % s] === e.src[l]; l++);
		let p = Math.floor((l - d) / s);
		if (p < 3) return !1;
		l -= (l - d) % s;
		let m = e.src.slice(d, l), h = e.src.slice(l, f);
		if (!c(h, m)) return !1;
		if (i) return !0;
		let g = n;
		for (; g++, !(g >= r || (d = e.bMarks[g] + e.tShift[g], f = e.eMarks[g], d < f && e.sCount[g] < e.blkIndent));) if (o === e.src.charCodeAt(d) && !(e.sCount[g] - e.blkIndent >= 4)) {
			for (l = d + 1; l <= f && a[(l - d) % s] === e.src[l]; l++);
			if (!(Math.floor((l - d) / s) < p) && (l -= (l - d) % s, l = e.skipSpaces(l), !(l < f))) {
				u = !0;
				break;
			}
		}
		let _ = e.parentType, v = e.lineMax;
		e.parentType = "container", e.lineMax = g;
		let y = e.push("container_" + t + "_open", "div", 1);
		y.markup = m, y.block = !0, y.info = h, y.map = [n, g], e.md.block.tokenize(e, n + 1, g);
		let b = e.push("container_" + t + "_close", "div", -1);
		return b.markup = e.src.slice(d, l), b.block = !0, e.parentType = _, e.lineMax = v, e.line = g + +!!u, !0;
	}
	e.block.ruler.before("fence", "container_" + t, u, { alt: [
		"paragraph",
		"reference",
		"blockquote",
		"list"
	] }), e.renderer.rules["container_" + t + "_open"] = l, e.renderer.rules["container_" + t + "_close"] = l;
}
function Hl(e) {
	let t = String(e ?? "").trim();
	if (!t.startsWith("{") || !t.endsWith("}")) return null;
	let n = t.slice(1, -1).trim();
	if (!n) return {};
	if (n.includes("{") || n.includes("[") || n.includes("]")) return null;
	let r = [], i = "", a = !1, o = !1;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		t === "\\" ? (i += t, e + 1 < n.length && (i += n[e + 1], e++)) : !o && t === "'" ? (a = !a, i += t) : !a && t === "\"" ? (o = !o, i += t) : !a && !o && t === "," ? (r.push(i.trim()), i = "") : i += t;
	}
	i.trim() && r.push(i.trim());
	let s = {};
	for (let e of r) {
		if (!e) continue;
		let t = !1, n = !1, r = -1;
		for (let i = 0; i < e.length; i++) {
			let a = e[i];
			if (a === "\\") i++;
			else if (!n && a === "'") t = !t;
			else if (!t && a === "\"") n = !n;
			else if (!t && !n && a === ":") {
				r = i;
				break;
			}
		}
		if (r === -1) return null;
		let i = e.slice(0, r).trim(), a = e.slice(r + 1).trim();
		if (!i) return null;
		let o = i;
		if (o.startsWith("\"") && o.endsWith("\"") || o.startsWith("'") && o.endsWith("'")) try {
			o = JSON.parse(o.replace(/^'/, "\"").replace(/'$/, "\""));
		} catch {
			return null;
		}
		if (!/^[_$A-Z][\w$-]*$/i.test(o)) return null;
		let c;
		if (!a) c = "";
		else if (a.startsWith("\"") && a.endsWith("\"") || a.startsWith("'") && a.endsWith("'")) try {
			c = JSON.parse(a.replace(/^'/, "\"").replace(/'$/, "\""));
		} catch {
			c = a;
		}
		else c = /^-?\d+(?:\.\d+)?$/.test(a) ? Number(a) : a === "true" || a === "false" ? a === "true" : a === "null" ? null : a;
		s[o] = c;
	}
	return s;
}
function Ul(e, t, n) {
	for (let r of e) {
		let e = r, i = e.map;
		if (Array.isArray(i) && i.length >= 2) {
			let r = Number(i[0]), a = Number(i[1]);
			Number.isFinite(r) && Number.isFinite(a) && (e.map = [r + t, Math.min(a + t, n)]);
		}
		Array.isArray(e.children) && Ul(e.children, t, n);
	}
}
function Wl(e) {
	[
		"admonition",
		"info",
		"warning",
		"error",
		"tip",
		"danger",
		"note",
		"caution"
	].forEach((t) => {
		e.use(Vl, t, { render(e, n) {
			return e[n].nesting === 1 ? `<div class="vmr-container vmr-container-${t}">` : "</div>\n";
		} });
	}), e.block.ruler.before("fence", "vmr_container_fallback", (e, t, n, r) => {
		let i = e, a = i.bMarks[t] + i.tShift[t], o = i.eMarks[t], s = i.src.slice(a, o), c = s.match(/^:::\s*([^\s{]+)/);
		if (!c) return !1;
		let l = c[1];
		if (!l.trim()) return !1;
		let u = s.slice(c[0].length).trim(), d, f, p = u.indexOf("{"), m = p >= 0 ? u.slice(p).trimStart() : void 0;
		if (p === -1) d = u || void 0;
		else {
			if (d = u.slice(0, p).trim() || void 0, m?.startsWith("{")) {
				let e = 0, t = -1;
				for (let n = 0; n < m.length; n++) if (m[n] === "{" ? e++ : m[n] === "}" && e--, e === 0) {
					t = n + 1;
					break;
				}
				t > 0 && (f = m.slice(0, t));
			}
			f || (d = u || void 0);
		}
		if (r) return !0;
		let h = !!i.env.__markstreamFinal, g = t + 1, _ = !1;
		for (; g <= n;) {
			let e = i.bMarks[g] + i.tShift[g], t = i.eMarks[g];
			if (i.src.slice(e, t).trim() === ":::") {
				_ = !0;
				break;
			}
			g++;
		}
		_ || (g = n);
		let v = i.push("vmr_container_open", "div", 1);
		if (v.attrSet("class", `vmr-container vmr-container-${l}`), v.map = [t, _ ? g : n], v.meta = {
			...v.meta ?? {},
			unclosed: !_ && !h
		}, d && v.attrSet("data-args", d), f) try {
			let e = JSON.parse(f);
			for (let [t, n] of Object.entries(e)) {
				let e = typeof n == "object" && !!n;
				v.attrSet(`data-${t}`, e ? JSON.stringify(n) : String(n));
			}
		} catch {
			let e = Hl(f);
			if (e) for (let [t, n] of Object.entries(e)) {
				let e = typeof n == "object" && !!n;
				v.attrSet(`data-${t}`, e ? JSON.stringify(n) : String(n));
			}
			else v.attrSet("data-attrs", f);
		}
		let y = [];
		for (let e = t + 1; e < g; e++) {
			let t = i.bMarks[e] + i.tShift[e], n = i.eMarks[e];
			y.push(i.src.slice(t, n));
		}
		if (y.some((e) => e.trim().length > 0)) {
			let e = y.join("\n");
			e.endsWith("\n") || (e += "\n"), e.endsWith("\n\n") || (e += "\n");
			let n = i.tokens[i.tokens.length - 1];
			n && (n.raw = e);
			let r = [];
			i.md.block.parse(e, i.md, i.env, r), Ul(r, t + 1, t + 1 + y.length), i.tokens.push(...r);
		}
		let b = i.push("vmr_container_close", "div", -1);
		return _ || (b.hidden = !0, b.map = [n, n]), i.line = _ ? g + 1 : g, !0;
	}, { alt: [
		"paragraph",
		"reference",
		"blockquote",
		"list"
	] });
}
function Gl(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Kl(e, t = 0) {
	let n = !1, r = !1;
	for (let i = t; i < e.length; i++) {
		let t = e[i];
		if (t === "\\") i++;
		else if (!r && t === "'") n = !n;
		else if (!n && t === "\"") r = !r;
		else if (!n && !r && t === ">") return i;
	}
	return -1;
}
function ql(e) {
	let t = [], n = /\s([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, r;
	for (; (r = n.exec(e)) !== null;) {
		let e = r[1];
		if (!e) continue;
		let n = r[2] || r[3] || r[4] || "";
		t.push([e, n]);
	}
	return t;
}
var Jl = /^[a-z][a-z0-9_-]*$/;
function Yl(e) {
	return Jl.test(String(e ?? "").trim().toLowerCase());
}
function Xl(e) {
	let t = String(e ?? "").trim();
	if (!t) return "";
	if (!t.startsWith("<")) return Yl(t) ? t.toLowerCase() : "";
	let n = 1;
	for (; n < t.length && /\s/.test(t[n]);) n++;
	if (t[n] === "/") for (n++; n < t.length && /\s/.test(t[n]);) n++;
	let r = n;
	for (; n < t.length && /[\w-]/.test(t[n]);) n++;
	let i = t.slice(r, n).toLowerCase(), a = t[n] ?? "";
	return a && !/[\s/>]/.test(a) ? "" : Yl(i) ? i : "";
}
function Zl(e) {
	if (!e || e.length === 0) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = Xl(r);
		e && !t.has(e) && (t.add(e), n.push(e));
	}
	return n;
}
function Ql(...e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) for (let e of Zl(r)) t.has(e) || (t.add(e), n.push(e));
	return n;
}
function $l(e) {
	let t = Zl(e);
	return {
		key: t.join(","),
		tags: t
	};
}
function eu(e) {
	return Xl(e);
}
function tu(e, t) {
	let n = String(e ?? ""), r = Xl(t);
	if (!r) return !1;
	let i = Gl(r), a = n.match(new RegExp(String.raw`^\s*<\s*${i}(?:\s[^>]*)?(\s*\/)?>`, "i"));
	return a ? a[1] ? !0 : new RegExp(String.raw`<\s*\/\s*${i}\s*>`, "i").test(n) : !1;
}
function nu(e, t) {
	let n = Xl(t);
	return !!n && !yl.has(n) && !tu(e, n);
}
function ru(e, t) {
	let n = String(e ?? ""), r = Xl(t);
	if (!r) return n;
	let i = Gl(r), a = new RegExp(String.raw`^\s*<\s*${i}(?:\s[^>]*)?>\s*`, "i"), o = new RegExp(String.raw`\s*<\s*\/\s*${i}\s*>\s*$`, "i");
	return n.replace(a, "").replace(o, "");
}
var iu = _l, au = yl, ou = new Set(vl);
ou.delete("details");
var su = /<([A-Z][\w-]*)(?=[\s/>]|$)/gi, cu = /<\/\s*([A-Z][\w-]*)(?=[\s/>]|$)/gi, lu = /^<\s*(?:\/\s*)?([A-Z][\w-]*)/i, uu = /^<\s*([A-Z][\w:-]*)(?=[\s/>]|$)/i;
function du(e) {
	return (e.match(lu)?.[1] ?? "").toLowerCase();
}
function fu(e) {
	return /^\s*<\s*\//.test(e);
}
function pu(e, t) {
	return iu.has(t) || /\/\s*>\s*$/.test(e);
}
function mu(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (!i || i.type !== "html_inline") continue;
		let a = String(i.content ?? ""), o = du(a);
		if (o === t) {
			if (fu(a)) {
				if (n === 0) return r;
				n--;
			} else pu(a, o) || n++;
		}
	}
	return -1;
}
function hu(e, t) {
	let n = 0;
	for (let r of e) {
		if (!r || r.type !== "html_inline") continue;
		let e = String(r.content ?? ""), i = du(e);
		i === t && (fu(e) ? n > 0 && n-- : pu(e, i) || n++);
	}
	return n;
}
function gu(e, t, n = 0) {
	let r = new RegExp(String.raw`<\s*(\/?)\s*${Gl(t)}(?=[\s>/])[^>]*>`, "gi");
	r.lastIndex = Math.max(0, n);
	let i = 0, a;
	for (; (a = r.exec(e)) !== null;) {
		let e = a[0] ?? "", t = !!a[1], n = !t && /\/\s*>$/.test(e);
		if (t) {
			if (i === 0) return {
				start: a.index,
				end: a.index + e.length
			};
			i--;
		} else n || i++;
	}
	return null;
}
function _u(e, t) {
	let n = new RegExp(String.raw`<\s*(\/?)\s*${Gl(t)}(?=[\s>/])[^>]*>`, "gi"), r = 0, i;
	for (; (i = n.exec(e)) !== null;) {
		let e = i[0] ?? "", t = !!i[1], n = !t && /\/\s*>$/.test(e);
		t ? r > 0 && r-- : n || r++;
	}
	return r;
}
function vu(e) {
	let t = e;
	return String(t.raw ?? t.content ?? t.markup ?? "");
}
function yu(e) {
	let t = e;
	return t.meta ||= {}, t.meta;
}
function bu(e, t, n) {
	let r = yu(e);
	r.markstreamCustomHtmlRaw = t, r.markstreamCustomHtmlInner = n;
}
function xu(e, t) {
	if (!t.size) return;
	let n = Array.from(t, (e) => new RegExp(String.raw`<\s*${Gl(e)}(?=[\s>/])`, "i")), r = [], i = !1, a = (e) => e ? n.some((t) => t.test(e)) : !1, o = (e) => {
		if (e && r.length) for (let t of r) t.raw += e, t.inner += e;
	}, s = () => {
		r.length && i && (o("\n"), i = !1);
	}, c = (e) => {
		o(e);
	}, l = (e) => {
		for (let t = 0; t < r.length; t++) r[t].raw += e, t < r.length - 1 && (r[t].inner += e);
		let t = r.pop();
		bu(t.token, t.raw, t.inner);
	}, u = (e) => {
		let t = r[r.length - 1]?.tag;
		if (!t) return null;
		let n = new RegExp(String.raw`^\s*<\s*\/\s*${Gl(t)}\s*>`, "i");
		return e.match(n)?.[0] ?? null;
	}, d = (e) => !!u(e), f = (e, n, i) => {
		let a = i ?? (e.type === "html_inline" ? du(n) : "");
		if (!(a && t.has(a))) {
			o(n);
			return;
		}
		let s = fu(n), c = !s && pu(n, a);
		if (s) {
			if (!r.length || r[r.length - 1].tag !== a) {
				o(n);
				return;
			}
			l(n);
		} else o(n), c ? bu(e, n, "") : r.push({
			tag: a,
			token: e,
			raw: n,
			inner: ""
		});
	};
	for (let n of e) if (n.type === "inline" && Array.isArray(n.children)) {
		let e = String(n.content ?? "");
		if (d(e) ? i = !1 : s(), !r.length && !a(e)) {
			i = !1;
			continue;
		}
		let o = 0, l = !0;
		for (let i of n.children) {
			let n = vu(i), a = i.type === "html_inline" ? du(n) : "", s = a && t.has(a), u = n;
			if (l && e && n && (r.length || s)) {
				let t = e.indexOf(n, o);
				if (t !== -1) c(e.slice(o, t)), u = e.slice(t, t + n.length), o = t + n.length;
				else {
					if (r.length && !s) continue;
					l = !1;
				}
			}
			f(i, u, a);
		}
		l && e && o < e.length && r.length && c(e.slice(o)), i = r.length > 0;
	} else if (r.length && typeof n.content == "string") {
		let e = vu(n), t = n.type === "html_block" ? u(e) : null;
		if (t) {
			l(`${i ? "\n" : ""}${t}`), i = r.length > 0;
			continue;
		}
		if (!n.content) continue;
		s(), o(n.content), i = !0;
	}
	for (let e of r) bu(e.token, e.raw, e.inner);
}
function Su(e) {
	return /^\s*<\s*[!?]/.test(e);
}
function Cu(e) {
	let t = new Set(au);
	if (e && Array.isArray(e)) for (let n of e) {
		let e = String(n ?? "").trim();
		if (!e) continue;
		let r = e.match(/^[<\s/]*([A-Z][\w-]*)/i);
		r && t.add(r[1].toLowerCase());
	}
	return t;
}
function wu(e, t) {
	if (t.has(e)) return !0;
	for (let n of t) if (n.startsWith(e)) return !0;
	return !1;
}
function Tu(e, t) {
	let n = null;
	for (let r of e.matchAll(su)) {
		let i = r.index ?? -1;
		if (i < 0) continue;
		let a = (r[1] ?? "").toLowerCase();
		wu(a, t) && Kl(e.slice(i)) === -1 && (!n || i < n.index) && (n = {
			index: i,
			tag: a,
			closing: !1
		});
	}
	for (let r of e.matchAll(cu)) {
		let i = r.index ?? -1;
		if (i < 0) continue;
		let a = (r[1] ?? "").toLowerCase();
		wu(a, t) && Kl(e.slice(i)) === -1 && (!n || i < n.index) && (n = {
			index: i,
			tag: a,
			closing: !0
		});
	}
	let r = /<\/\s*$/.exec(e);
	if (r && typeof r.index == "number") {
		let t = r.index;
		!e.slice(t).includes(">") && (!n || t < n.index) && (n = {
			index: t,
			tag: "",
			closing: !0
		});
	}
	let i = /<\s*$/.exec(e);
	if (i && typeof i.index == "number") {
		let t = i.index, r = e.slice(t);
		!r.startsWith("</") && !r.includes(">") && (!n || t < n.index) && (n = {
			index: t,
			tag: "",
			closing: !1
		});
	}
	return n;
}
function Eu(e, t) {
	let n = e;
	return Object.assign(Object.create(Object.getPrototypeOf(n)), n, {
		type: "text",
		content: t,
		raw: t
	});
}
function Du(e, t) {
	if (!e.length) return { children: e };
	let n = [], r = null, i = null;
	function a(e, t) {
		e && (t ? n.push(Eu(t, e)) : n.push({
			type: "text",
			content: e,
			raw: e
		}));
	}
	function o(e, r) {
		let i = 0;
		for (; i < e.length;) {
			let o = e.indexOf("<", i);
			if (o === -1) {
				a(e.slice(i), r);
				break;
			}
			a(e.slice(i, o), r);
			let s = e.slice(o), c = s.match(lu);
			if (!c) {
				a("<", r), i = o + 1;
				continue;
			}
			let l = Kl(s);
			if (l === -1) {
				a("<", r), i = o + 1;
				continue;
			}
			let u = s.slice(0, l + 1), d = (c[1] ?? "").toLowerCase();
			t.has(d) ? n.push({
				type: "html_inline",
				tag: "",
				content: u,
				raw: u
			}) : a(u, r), i = o + u.length;
		}
	}
	function s(e, n) {
		if (!e) return;
		let a = Tu(e, t);
		if (!a) {
			o(e, n);
			return;
		}
		let s = e.slice(0, a.index);
		s && o(s, n), r = {
			tag: a.tag,
			buffer: e.slice(a.index),
			closing: a.closing
		}, i = r.buffer;
	}
	for (let a of e) if (r) {
		r.buffer += vu(a), i = r.buffer;
		let e = Kl(r.buffer);
		if (e === -1) continue;
		let t = r.buffer.slice(0, e + 1), o = r.buffer.slice(e + 1);
		n.push({
			type: "html_inline",
			tag: "",
			content: t,
			raw: t
		}), r = null, i = null, o && s(o);
	} else {
		if (a.type === "html_inline") {
			let e = vu(a), n = (e.match(lu)?.[1] ?? "").toLowerCase();
			if (n && t.has(n) && Kl(e) === -1) {
				r = {
					tag: n,
					buffer: e,
					closing: /^<\s*\//.test(e)
				}, i = r.buffer;
				continue;
			}
		}
		if (a.type === "text") {
			let e = String(a.content ?? "");
			if (!e.includes("<")) {
				n.push(a);
				continue;
			}
			s(e, a);
		} else n.push(a);
	}
	return {
		children: n,
		pendingBuffer: i ?? void 0
	};
}
var Ou = [
	"a",
	"span",
	"strong",
	"em",
	"b",
	"i",
	"u"
];
function ku(e, t = {}) {
	let n = /* @__PURE__ */ new Set();
	if (t.customHtmlTags?.length) for (let e of t.customHtmlTags) {
		let t = Xl(e);
		t && n.add(t);
	}
	let r = (e) => {
		let t = e, r = new Set(n), i = Array.isArray(t.env?.__markstreamCustomHtmlTags) ? t.env.__markstreamCustomHtmlTags : [];
		for (let e of i) {
			let t = Xl(String(e ?? ""));
			t && r.add(t);
		}
		let a = Cu(Array.from(r)), o = new Set(Ou);
		for (let e of r) o.add(e);
		return {
			autoCloseInlineTagSet: o,
			commonHtmlTags: a,
			customTagSet: r,
			shouldMergeHtmlBlockTag: (e) => r.has(e) || !a.has(e) || ou.has(e)
		};
	}, i = (e) => {
		if (e.type === "html_block") return String(e.content ?? "");
		if (e.type !== "inline" || !Array.isArray(e.children) || e.children.length !== 1) return "";
		let t = e.children[0];
		return t?.type === "html_block" ? String(e.content ?? t.content ?? "") : "";
	}, a = (e, t) => {
		e.type = "html_block", e.content = t, e.raw = t, e.children = [];
	}, o = (e) => e.replace(/^(?:\r?\n)+/, ""), s = (e) => /^(?: {4}|\t)/.test(e), c = (e) => e.replace(/^(?: {4}|\t)/gm, ""), l = (e, t) => {
		let n = o(e);
		if (!/\S/.test(n)) return [];
		if (s(n)) return [{
			type: "code_block",
			content: c(n),
			raw: n
		}];
		let r = n.replace(/^[\t ]+/, "");
		if (!r) return [];
		if (r.startsWith("<")) return [{
			type: "html_block",
			content: r
		}];
		let i = {
			type: "inline",
			tag: "",
			nesting: 0,
			content: r,
			children: [{
				type: "text",
				content: r,
				raw: r
			}]
		};
		return t === "paragraph" ? [
			{
				type: "paragraph_open",
				tag: "p",
				nesting: 1
			},
			i,
			{
				type: "paragraph_close",
				tag: "p",
				nesting: -1
			}
		] : t === "text" ? [{
			type: "text",
			content: r,
			raw: r
		}] : [i];
	}, u = (e, t, n) => e[t - 1]?.type === "paragraph_open" && e[t + 1]?.type === "paragraph_close" ? "inline" : n, d = (e, t) => {
		let n = o(t);
		return !/\S/.test(n) || e.type !== "inline" || !Array.isArray(e.children) ? !1 : (e.content = `${String(e.content ?? "")}${n}`, e.children.push({
			type: "text",
			content: n,
			raw: n
		}), !0);
	};
	e.core.ruler.after("inline", "fix_html_inline_streaming", (e) => {
		let t = e.tokens ?? [], { commonHtmlTags: n, customTagSet: i } = r(e);
		for (let e of t) {
			let t = e;
			if (t.type !== "inline" || !Array.isArray(t.children)) continue;
			let r = String(t.content ?? ""), i = t.children.length ? t.children : r.includes("<") ? [{
				type: "text",
				content: r,
				raw: r
			}] : null;
			if (i) try {
				let e = Du(i, n);
				if (t.children = e.children, e.pendingBuffer) {
					let n = r.lastIndexOf(e.pendingBuffer);
					if (n !== -1) {
						let e = r.slice(0, n);
						t.content = e, typeof t.raw == "string" && (t.raw = e);
					}
				}
			} catch (e) {
				console.error("[applyFixHtmlInlineTokens] failed to fix streaming html inline", e);
			}
		}
		xu(t, i);
	}), e.core.ruler.push("fix_html_inline_tokens", (e) => {
		let t = e.tokens ?? [], { autoCloseInlineTagSet: n, customTagSet: o, shouldMergeHtmlBlockTag: s } = r(e), c = [];
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (c.length > 0) {
				let [r, i] = c[c.length - 1];
				if (e !== i) {
					if (n.type === "paragraph_open" || n.type === "paragraph_close") {
						t.splice(e, 1), e--;
						continue;
					}
					let a = String(n.content ?? n.raw ?? "");
					if (a) {
						let n = t[i], o = `${String(n.content || "")}\n${a}`, s = Kl(o), f = s === -1 ? null : gu(o, r, s + 1);
						if (f) {
							let r = o.slice(0, f.end), i = o.slice(f.end);
							n.content = r, n.loading = !1, t.splice(e, 1), c.pop();
							let a = d(n, i) ? [] : l(i, u(t, e, "paragraph"));
							a.length && t.splice(e, 0, ...a), e--;
							continue;
						}
						n.content = o, n.loading !== !1 && (n.loading = !0);
					}
					t.splice(e, 1), e--;
					continue;
				}
			}
			let r = i(n);
			if (r) {
				if (Su(r)) continue;
				let i = (r.match(/<\s*(?:\/\s*)?([^\s>/]+)/)?.[1] ?? "").toLowerCase(), o = /^\s*<\s*\//.test(r);
				if (!i || !s(i)) continue;
				if (a(n, r), !o) i && !RegExp(`^\\s*<\\s*${i}\\b[^>]*\\/\\s*>`, "i").test(r) && _u(r, i) > 0 && c.push([i, e]);
				else if (c.length > 0 && i && c[c.length - 1][0] === i) {
					let [, n] = c[c.length - 1], i = t[n];
					i.content = `${String(i.content || "")}\n${r}`, i.loading = !1, c.pop(), t.splice(e, 1), e--;
				}
			} else if (c.length > 0) {
				if (n.type === "paragraph_open" || n.type === "paragraph_close") {
					t.splice(e, 1), e--;
					continue;
				}
				let r = n.content || "", i = RegExp(`<\\s*\\/\\s*${c[c.length - 1][0]}\\s*>`, "i").test(r);
				if (r) {
					let [, e] = c[c.length - 1], n = t[e];
					n.content = `${n.content || ""}\n${r}`, n.loading !== !1 && (n.loading = !i);
				}
				i && c.pop(), t.splice(e, 1), e--;
			} else continue;
		}
		if (o.size > 0) {
			let e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (t) => {
				let n = e.get(t);
				return n || (n = RegExp(`<\\s*${t}\\b`, "i"), e.set(t, n)), n;
			}, i = (e) => {
				let t = n.get(e);
				return t || (t = RegExp(`<\\s*\\/\\s*${e}\\s*>`, "i"), n.set(e, t)), t;
			}, a = [];
			for (let e = 0; e < t.length; e++) {
				let n = t[e], s = String(n.content ?? "");
				if (a.length > 0) {
					let r = a[a.length - 1], o = t[r.index], c = n.type === "html_block" ? i(r.tag).exec(s) : null;
					if (c) {
						let n = c.index + c[0].length, i = s.slice(0, n), f = s.slice(n);
						o.content = `${String(o.content ?? "")}\n${i}`, Array.isArray(o.children) && o.children.push({
							type: "html_inline",
							content: `</${r.tag}>`,
							raw: `</${r.tag}>`
						}), a.pop();
						let p = d(o, f) ? [] : l(f, u(t, e, "paragraph"));
						p.length ? t.splice(e, 1, ...p) : (t.splice(e, 1), e--);
						continue;
					}
					if (n.type !== "inline") continue;
					let f = Array.isArray(n.children) ? n.children : [], p = mu(f, r.tag);
					if (p !== -1) {
						let n = f.slice(0, p + 1), r = f.slice(p + 1), i = n.map((e) => String(e?.content ?? e?.raw ?? "")).join("");
						if (o.content = `${String(o.content ?? "")}\n${i}`, Array.isArray(o.children) && o.children.push(...n), r.length) {
							let n = r.map((e) => String(e.content ?? e.raw ?? "")).join("");
							if (n.trim()) {
								let r = n.replace(/^\s+/, "");
								if (d(o, n)) t.splice(e, 1), e--;
								else if (r.startsWith("<")) t.splice(e, 1, {
									type: "html_block",
									content: r
								});
								else {
									let r = l(n, u(t, e, "paragraph"));
									t.splice(e, 1, ...r);
								}
							} else t.splice(e, 1), e--;
						} else t.splice(e, 1), e--;
						a.pop();
						continue;
					}
					o.content = `${String(o.content ?? "")}\n${s}`, Array.isArray(o.children) && o.children.push(...f), t.splice(e, 1), e--;
					continue;
				}
				if (n.type !== "inline") continue;
				let c = Array.isArray(n.children) ? n.children : [];
				for (let t of o) if ((c.length ? hu(c, t) : r(t).test(s) && !i(t).test(s) ? 1 : 0) > 0) {
					a.push({
						tag: t,
						index: e
					});
					break;
				}
			}
		}
		{
			let e = 0;
			for (let n = 0; n < t.length; n++) {
				let r = t[n];
				r.type === "paragraph_open" ? e++ : r.type === "paragraph_close" && (e > 0 ? e-- : (t.splice(n, 1), n--));
			}
		}
		for (let e = 0; e < t.length; e++) {
			let r = t[e];
			if (r.type === "html_block") {
				let n = (r.content?.match(/<([^\s>/]+)/)?.[1] ?? "").toLowerCase();
				if (n.startsWith("!") || n.startsWith("?")) {
					r.loading = !1;
					continue;
				}
				if (o.has(n)) {
					let i = String(r.content ?? ""), a = Kl(i), o = a === -1 ? null : gu(i, n, a + 1);
					r.loading = o ? !1 : r.loading === void 0 || r.loading;
					let s = o?.start ?? -1, c = o ? o.end - o.start : 0;
					if (s !== -1) {
						let o = i.slice(0, s + c), u = "";
						a !== -1 && a < s && (u = i.slice(a + 1, s)), r.children = [{
							type: n,
							content: u,
							raw: o,
							attrs: [],
							tag: n,
							loading: !1
						}], r.content = o, r.raw = o;
						let d = l(i.slice(s + c) || "", "text");
						d.length && t.splice(e + 1, 0, ...d);
					} else r.children = [{
						type: n,
						content: "",
						raw: i,
						attrs: [],
						tag: n,
						loading: !0
					}];
					continue;
				}
				if ([
					"br",
					"hr",
					"img",
					"input",
					"link",
					"meta",
					"div",
					"p",
					"ul",
					"li"
				].includes(n)) continue;
				r.type = "inline";
				let i = [], a = /\s([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, s;
				for (; (s = a.exec(r.content || "")) !== null;) {
					let e = s[1], t = s[2] || s[3] || s[4] || "";
					i.push([e, t]);
				}
				let c = String(r.content ?? ""), u = RegExp(`<\\/\\s*${n}\\s*>`, "i").exec(c), d = u ? u.index : -1, f = u ? u[0].length : 0;
				if (d !== -1) {
					let i = c.slice(0, d + f), a = (c.slice(d + f) || "").replace(/^\s+/, "");
					r.children = [{
						type: "html_block",
						content: i,
						tag: n,
						loading: !1
					}], r.content = i, r.raw = i, a && t.splice(e + 1, 0, a.startsWith("<") ? {
						type: "html_block",
						content: a
					} : {
						type: "text",
						content: a,
						raw: a
					});
				} else r.children = [{
					type: "html_block",
					content: r.content,
					tag: n,
					loading: !0
				}];
				continue;
			}
			if (!r || r.type !== "inline") continue;
			if (r.children.length === 2 && r.children[0].type === "html_inline") {
				let e = (r.children[0].content?.match(/<([^\s>/]+)/)?.[1] ?? "").toLowerCase(), t = r.children[1], i = String(t?.content ?? "").match(/^<\s*\/\s*([^\s>]+)/)?.[1]?.toLowerCase() ?? "";
				if (t?.type === "html_inline" && i === e) continue;
				n.has(e) ? (r.children[0].loading = !0, r.children[0].tag = e, r.children.push({
					type: "html_inline",
					tag: e,
					loading: !0,
					content: `</${e}>`
				})) : r.children = [{
					type: "html_block",
					loading: !0,
					tag: e,
					content: String(r.children[0]?.content ?? "") + String(r.children[1]?.content ?? "")
				}];
				continue;
			}
			if (r.children.length === 3 && r.children[0].type === "html_inline" && r.children[2].type === "html_inline") {
				let e = (r.children[0].content?.match(/<([^\s>/]+)/)?.[1] ?? "").toLowerCase();
				if (n.has(e)) continue;
				r.children = [{
					type: "html_block",
					loading: !1,
					tag: e,
					content: r.children.map((e) => e.content).join("")
				}];
				continue;
			}
			if (!r.content?.startsWith("<") || r.children?.length !== 1) continue;
			let i = String(r.content), a = r, s = a.children[0];
			if (s?.type !== "html_inline") {
				/^<\s*(?:\/\s*)?[A-Z][\w:-]*\s*$/i.test(i) && (a.children.length = 0);
				continue;
			}
			let c = String(s.content ?? i).match(uu)?.[1]?.toLowerCase() ?? "";
			c && (/\/\s*>\s*$/.test(i) || iu.has(c) ? a.children = [{
				type: "html_inline",
				content: i
			}] : a.children.length = 0);
		}
	});
}
function Au(e) {
	let t = e.trim();
	return !t || /^&[a-z0-9#]+;/i.test(t) ? !1 : !!(/^(?:const|let|var|function|class|import|export|if|for|while|return|await|async|yield|try|catch|throw|new|typeof|instanceof|switch|case|break|continue|def|ruby|perl|print|echo|true|false|null|undefined|NaN|Infinity|this)\b/.test(t) || /[a-z_$][\w$]*(?:\.[a-z_$][\w$]*|\['[^']*'\]|\["[^"]*"\]|\[\d+\])*\s*\(/i.test(t) || /[a-z_$][\w$]*(?:\.[a-z_$][\w$]*|\['[^']*'\]|\["[^"]*"\]|\[[\d+\]])+/i.test(t) || /\w+\s*(?:===?|!==?|<=?|>=?|\+\+|--|&&|\|\||\?\.)/.test(t) || /^(?:!!|\+\+|--)\s*\w/.test(t) || /[\w$]+\s*(?:\+=|-=|\*=|\/=|%=|\*\*=|=)/.test(t) || /^(?:https?:\/\/|ftp:\/\/|file:\/\/|\/\/|www\.)/i.test(t) || /`[^`]*\$\{[^}]*\}[^`]*`/.test(t) || /<\/?[A-Z][a-zA-Z0-9]*/.test(t) || /<[a-z][a-z0-9]*\s[^>]+>/.test(t) || /^(["'`]).*\1\s*[;,]?$/.test(t) || /^\[[\s\S]*\]$/.test(t) || /^\{[\s\S]*\}$/.test(t) || /^\(\s*\)$/.test(t) || /[\w$]+(?:\s*[+\-*/%<>=!&|^~:]+\s*[\w$]+|\s*\.\s*[\w$]+)/.test(t) || /=>|->|::/.test(t) || /^@[\w.$]+$/.test(t) || /^(?:0x[0-9a-fA-F]+|0b[01]+|0o[0-7]+|\d+(?:\.\d*)?(?:px|em|rem|%|vh|vw|deg|s|ms)?)$/.test(t) || /^\$[\w$]+\s*[=:]/.test(t) || /\|\s*\w+|\w+\s*\|/.test(t) || /^(?:git|npm|yarn|pnpm|bun|pip|cargo|go|rust|python|node|java|mvn|gradle|docker|kubectl)\s+/.test(t) || /(?:console|window|document|Math|JSON|Date|Array|Object|String|Number|Boolean)\.[a-zA-Z]/.test(t) || /^(?:\/\/|#|\/\*|\*\/|<!--|-->)/.test(t) || /^(?:<<<|<<\s*['"]?\w+['"]?)/.test(t));
}
function ju(e, t = {}) {
	t.enabled !== !1 && e.core.ruler.after("inline", "fix_indented_code_block", (e) => {
		let t = e.tokens ?? [];
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (n.type !== "code_block") continue;
			let r = String(n.content ?? "").trim();
			if (!r) continue;
			let i = r.split(/\r?\n/).filter((e) => e.trim().length > 0);
			if (i.length === 1 && !Au(i[0] ?? "")) {
				let r = i[0] ?? "", a = n.level ?? 0;
				t.splice(e, 1, {
					type: "paragraph_open",
					tag: "p",
					nesting: 1,
					level: a
				}, {
					type: "inline",
					tag: "",
					nesting: 0,
					level: a,
					content: r,
					children: [{
						type: "text",
						content: r,
						level: a + 1,
						raw: r
					}],
					block: !0
				}, {
					type: "paragraph_close",
					tag: "p",
					nesting: -1,
					level: a
				}), e += 2;
			}
		}
	});
}
var Mu = Symbol("markstream.parse-context");
function Nu(e) {
	return !!(e && e[Mu] === !0);
}
function Pu(e = {}, t = {}) {
	return {
		...e,
		[Mu]: !0,
		customHtmlBlockCursor: 0,
		disableStreamParse: !1,
		disableStructuredReuse: !1,
		insideStrong: !1,
		isFragment: !1,
		...t
	};
}
function Fu(e) {
	return Nu(e) ? e : Pu(e);
}
function Iu(e, t = e, n = {}) {
	return Pu(t, {
		runtime: e.runtime,
		markdownIt: e.markdownIt,
		...n
	});
}
var Lu = /\.([a-z0-9]{1,15})$/i, Ru = /[_()[\]{}<>]/u, zu = /^(?:https?:\/\/|ftp:\/\/|mailto:|www\.)/i, Bu = /[?#@]/u, Vu = /[\\/]/u, Hu = /^[\p{L}\p{N}./\\-]+$/u, Uu = /^[A-Za-z0-9-]{1,63}$/u, Wu = /^xn--[a-z0-9-]{2,59}$/i, Gu = /^(?:[A-Z]{1,6}|\d{1,8})$/u, Ku = /^(?=.{1,12}$)[A-Z0-9]+(?:[-.][A-Z0-9]+)*$/iu, qu = /文件名\s*[:：]?|附件\s*[:：]?|路径\s*[:：]?|路徑\s*[:：]?|文件列表\s*[:：]?|文档列表\s*[:：]?|文檔列表\s*[:：]?|\bfile\s*names?\b\s*[:：]?|\battachments?\b\s*[:：]?|\bpaths?\b\s*[:：]?|\bfile\s+lists?\b\s*[:：]?|\bdocument\s+lists?\b\s*[:：]?/iu, Ju = /文件名\s*[:：]?|文件\s*[:：]?|附件\s*[:：]?|档案\s*[:：]?|檔案\s*[:：]?|文档\s*[:：]?|文檔\s*[:：]?|资料\s*[:：]?|資料\s*[:：]?|路径\s*[:：]?|路徑\s*[:：]?|\bfile\s*name\b\s*[:：]?|\battachments?\b\s*[:：]?|\bfiles?\b\s*[:：]?|\bdocuments?\b\s*[:：]?|\bdocs?\b\s*[:：]?|\bpaths?\b\s*[:：]?/iu, Yu = /股票代码|股票代碼|证券代码|證券代碼|(?:代码|代碼|交易所|后缀|後綴|市场|市場)(?=$|[\s:：/|,，、()（）])|\btickers?\b|\bsymbols?\b|\bexchanges?\b/iu, Xu = 2e3, Zu = 16384, Qu = 512 * Xu, $u = {}, ed = /* @__PURE__ */ new Set([
	"ai",
	"md",
	"py",
	"rs",
	"sh",
	"zip"
]), td = /* @__PURE__ */ new Set([
	"as",
	"bj",
	"de",
	"hk",
	"l",
	"ln",
	"ny",
	"pa",
	"sh",
	"ss",
	"sz",
	"t",
	"us"
]), nd = /* @__PURE__ */ new Set([
	...td,
	"at",
	"ax",
	"cn",
	"co",
	"it",
	"jp",
	"ks",
	"mc",
	"mx",
	"nz",
	"pl",
	"sa",
	"si",
	"to",
	"tw"
]), rd = /* @__PURE__ */ new Set([
	"com",
	"dev",
	"io",
	"page",
	"site"
]), id = /* @__PURE__ */ new Set([
	"app",
	"apk",
	"dmg",
	"exe",
	"ipa",
	"lock",
	"log",
	"markdown",
	"webmanifest"
]), ad = /* @__PURE__ */ new Set(/* @__PURE__ */ "7z.ai.astro.avi.bash.bz2.c.cjs.cpp.cs.csv.doc.docx.fish.flac.gif.go.gz.h.hpp.html.java.jpeg.jpg.js.json.jsx.kt.md.mdx.mjs.mov.mp3.mp4.pdf.php.png.ppt.pptx.ps1.py.rar.rb.rs.sh.sql.svg.swift.svelte.tar.tgz.toml.ts.tsx.txt.vue.wav.webp.xls.xlsx.xml.yaml.yml.zip.zsh".split(".")), od = /* @__PURE__ */ new Map(), sd = 0;
function cd(e, t) {
	if (!e || e.length > Zu) return t;
	for (od.has(e) || (sd += e.length), od.set(e, t); od.size > Xu || sd > Qu;) {
		let e = od.keys().next().value;
		if (!e) break;
		od.delete(e), sd -= e.length;
	}
	return t;
}
function ld(e) {
	return e?.filename === !0 || e?.explicitFilename === !0 || e?.marketTicker === !0;
}
function ud(e, t) {
	let n = {
		filename: e?.filename || t?.filename,
		explicitFilename: e?.explicitFilename || t?.explicitFilename,
		marketTicker: e?.marketTicker || t?.marketTicker
	};
	return ld(n) ? n : void 0;
}
function dd(e, t) {
	if (!ld(t)) return e;
	let n = Fu(e), r = n.linkifyDemotionContext;
	return {
		...n,
		linkifyDemotionContext: {
			filename: r?.filename || t?.filename,
			explicitFilename: r?.explicitFilename || t?.explicitFilename,
			marketTicker: r?.marketTicker || t?.marketTicker
		}
	};
}
function fd(e) {
	let t = Cd(e);
	return ld(t) ? t : void 0;
}
function pd(e) {
	return e.replace(/^[\s>*_`[\]（(【《"'“‘]+/u, "").replace(/[\s<*_`\]）)】》"'.。；;，,、:：!?！？]+$/u, "");
}
function md(e, t) {
	if (!ld(t)) return;
	let n = String(e ?? "").trim().split(/\s+/u).map(pd).filter(Boolean);
	if (n.length === 0) return;
	let r = {};
	return t?.filename && n.every((e) => Od(e, {
		filename: !0,
		explicitFilename: t.explicitFilename
	})) && (r.filename = !0), t?.explicitFilename && r.filename && (r.explicitFilename = !0), t?.marketTicker && n.every((e) => Od(e, { marketTicker: !0 })) && (r.marketTicker = !0), ld(r) ? r : void 0;
}
function hd(e, t = !1) {
	let n = Fu(e).linkifyDemotionSeedContext;
	return {
		options(r) {
			return t || r == null ? dd(e, n) : dd(e, ud(fd(r), md(r, n)));
		},
		remember(e) {
			let r = fd(e);
			n = t ? ud(n, r) : ud(r, md(e, n));
		},
		reset() {
			n = void 0;
		},
		snapshot() {
			return n;
		}
	};
}
function gd(e) {
	return Uu.test(e) && !e.startsWith("-") && !e.endsWith("-");
}
function _d(e) {
	let t = e.split(".");
	if (t.length < 2) return !1;
	let n = t[t.length - 1]?.toLowerCase() ?? "";
	return gd(n) || Wu.test(n) ? t.every(gd) : !1;
}
function vd(e) {
	return Array.from(e).some((e) => e.charCodeAt(0) > 127);
}
function yd(e) {
	return e.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split(/[/?#]/, 1)[0] ?? "";
}
function bd(e) {
	return e.split(".").some((e) => e.toLowerCase().startsWith("xn--"));
}
function xd(e, t, n) {
	let r = yd(t);
	return vd(e) && bd(r) && String(n ?? "").toLowerCase().includes(r.toLowerCase());
}
function Sd(e) {
	if (!e) return !1;
	if (e.includes("文件") || e.includes("附件") || e.includes("路径") || e.includes("路徑") || e.includes("文档") || e.includes("文檔") || e.includes("档案") || e.includes("檔案") || e.includes("资料") || e.includes("資料") || e.includes("股票") || e.includes("证券") || e.includes("證券") || e.includes("代码") || e.includes("代碼") || e.includes("交易所") || e.includes("后缀") || e.includes("後綴") || e.includes("市场") || e.includes("市場")) return !0;
	let t = e.toLowerCase();
	return t.includes("file") || t.includes("attachment") || t.includes("document") || t.includes("doc") || t.includes("path") || t.includes("ticker") || t.includes("symbol") || t.includes("exchange");
}
function Cd(e) {
	let t = String(e ?? "");
	return od.get(t) || (Sd(t) ? cd(t, {
		explicitFilename: qu.test(t),
		filename: Ju.test(t),
		marketTicker: Yu.test(t)
	}) : cd(t, $u));
}
function wd(e) {
	return _d(e.split(/[\\/]/)[0] ?? "");
}
function Td(e) {
	let t = e.replace(/[^a-z]/gi, "");
	return t.length >= 2 && t === t.toUpperCase();
}
function Ed(e) {
	if (Ru.test(e) || !Hu.test(e)) return !0;
	if (Vu.test(e)) return !wd(e);
	let t = e.replace(Lu, "");
	return vd(t) ? !0 : t.split(".").filter(Boolean).some(Td);
}
function Dd(e, t, n) {
	if (!(n ? nd : td).has(t)) return !1;
	let r = e.slice(0, -(t.length + 1));
	return r === "" ? e.startsWith(".") : (n ? Ku : Gu).test(r);
}
function Od(e, t = {}) {
	if (!e || zu.test(e) || Bu.test(e)) return !1;
	let n = e.match(Lu);
	if (!n) return !1;
	let r = String(n[1] ?? "").toLowerCase();
	return Dd(e, r, t.marketTicker === !0) ? !0 : ad.has(r) ? !ed.has(r) || t.filename ? !0 : Ed(e) : !!(t.explicitFilename && rd.has(r) || t.filename && id.has(r));
}
var kd = /* @__PURE__ */ new WeakMap(), Ad = /* @__PURE__ */ new WeakSet();
function jd(e, t) {
	return kd.set(e, t), e;
}
function Md(e) {
	return kd.get(e);
}
function Nd(e) {
	if (!e) return "";
	let t = Md(e);
	if (t === "linkify" || t === "autolink") return t;
	let n = typeof e.markup == "string" ? e.markup : "";
	return n === "linkify" || n === "autolink" ? n : "";
}
function Pd(e, t) {
	if (!e || !t) return;
	let n = Md(e);
	n && kd.set(t, n);
}
function Fd(e) {
	Ad.add(e);
}
function Id(e) {
	return e === void 0 || Ad.has(e);
}
var Ld = ["！"];
function Rd(e) {
	return e === "linkify" || e === "autolink" ? e : "recovery";
}
function zd(e) {
	return {
		type: "text",
		content: e,
		raw: e
	};
}
function Bd(e, t) {
	t === 1 ? e.push({
		type: "em_open",
		tag: "em",
		nesting: 1
	}) : t === 2 ? e.push({
		type: "strong_open",
		tag: "strong",
		nesting: 1
	}) : t === 3 && (e.push({
		type: "strong_open",
		tag: "strong",
		nesting: 1
	}), e.push({
		type: "em_open",
		tag: "em",
		nesting: 1
	}));
}
function Vd(e, t) {
	t === 1 ? e.push({
		type: "em_close",
		tag: "em",
		nesting: -1
	}) : t === 2 ? e.push({
		type: "strong_close",
		tag: "strong",
		nesting: -1
	}) : t === 3 && (e.push({
		type: "em_close",
		tag: "em",
		nesting: -1
	}), e.push({
		type: "strong_close",
		tag: "strong",
		nesting: -1
	}));
}
function Hd(e, t, n, r = "recovery") {
	let i = "";
	if (t.includes("\"")) {
		let e = t.split("\"");
		t = e[0].trim(), i = e[1].trim();
	}
	return jd({
		type: "link",
		loading: n,
		href: t,
		title: i,
		text: e,
		children: [{
			type: "text",
			content: e,
			raw: e
		}],
		raw: String(`[${e}](${t})`)
	}, r);
}
function Ud(e, t) {
	if (e && t && (e.href = String(e.href ?? "") + t, e.text = String(e.text ?? "") + t, e.raw = String(`[${e.text}](${e.href})`), Array.isArray(e.children) && e.children.length)) {
		let n = e.children[e.children.length - 1];
		n?.type === "text" ? (n.content = String(n.content ?? "") + t, n.raw = String(n.raw ?? "") + t) : e.children.push(zd(t));
	}
}
function Wd(e, t) {
	let n = -1;
	for (let r of t) {
		let t = e.indexOf(r);
		t !== -1 && (n === -1 || t < n) && (n = t);
	}
	return n;
}
function Gd(e) {
	let t = e.attrs?.find((e) => e?.[0] === "href")?.[1];
	return typeof t == "string" ? t : "";
}
function Kd(e, t) {
	if (!e) return;
	e.attrs = Array.isArray(e.attrs) ? e.attrs : [];
	let n = e.attrs.findIndex((e) => e?.[0] === "href");
	n >= 0 ? e.attrs[n][1] = t : e.attrs.push(["href", t]);
}
function qd(e, t, n) {
	let r = "";
	for (let i = t + 1; i < n; i++) {
		let t = e[i];
		if (t?.type !== "text" || typeof t.content != "string") return null;
		r += t.content;
	}
	return r || null;
}
function Jd(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "（") t++;
		else if (r === "）") {
			if (t === 0) return n;
			t--;
		}
	}
	return -1;
}
function Yd(e) {
	e.core.ruler.after("inline", "fix_link_tokens", (e) => {
		let t = e.tokens ?? [];
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (n && n.type === "inline" && Array.isArray(n.children)) try {
				n.children = Xd(n.children, typeof n.content == "string" ? n.content : void 0);
			} catch (e) {
				console.error("[applyFixLinkTokens] failed to fix inline children", e);
			}
		}
	});
}
function Xd(e, t) {
	if (e.length < 3) return e;
	let n = e.some((e) => e.type === "code_inline"), r = /* @__PURE__ */ new Map(), i = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n.type === "link_open") {
			let a = -1;
			for (let n = t + 1; n < e.length; n++) if (e[n]?.type === "link_close") {
				a = n;
				break;
			}
			if (a !== -1 && n.markup === "linkify") {
				r.set(n, i);
				let o = qd(e, t, a), s = i > 0 && o ? Jd(o) : -1;
				if (s !== -1 && o) for (let e of o.slice(s)) e === "（" ? i++ : e === "）" && i > 0 && i--;
			}
			a !== -1 && (t = a);
		} else if (n.type === "text" && typeof n.content == "string") for (let e of n.content) e === "（" ? i++ : e === "）" && i > 0 && i--;
	}
	let a = Cd(t);
	for (let i = 0; i <= e.length - 1; i++) {
		i < 0 && (i = 0);
		let o = e[i];
		if (!o) break;
		if (o.type === "link_open" && (o.markup === "linkify" || o.markup === "autolink")) {
			let s = -1;
			for (let t = i + 1; t < e.length; t++) if (e[t]?.type === "link_close") {
				s = t;
				break;
			}
			if (s !== -1) {
				let c = qd(e, i, s), l = Gd(o);
				if (!n && o.markup === "linkify" && c && !xd(c, l, t) && Od(c, a)) {
					e.splice(i, s - i + 1, zd(c));
					continue;
				}
				let u = Wd(c ?? "", Ld);
				if (o.markup === "linkify" && c?.includes("）") && (r.get(o) ?? 0) > 0) {
					let e = Jd(c);
					e !== -1 && (u === -1 || e < u) && (u = e);
				}
				let d = Wd(l, Ld), f = u;
				for (let t = i + 1; t < s; t++) {
					let n = e[t];
					if (n?.type !== "text" || typeof n.content != "string") continue;
					if (f >= n.content.length) {
						f -= n.content.length;
						continue;
					}
					if (f < 0) break;
					let r = n.content[f], i = n.content.slice(0, f), a = n.content.slice(f);
					for (let n = t + 1; n < s; n++) {
						let t = e[n];
						t?.type === "text" && typeof t.content == "string" && (a += t.content);
					}
					n.content = i, n.raw = i;
					let c = s - (t + 1);
					c > 0 && (e.splice(t + 1, c), s = t + 1);
					let u = l;
					if (r === "！" && d !== -1) u = l.slice(0, d);
					else if (a) {
						let e = encodeURI(a);
						if (e && l.endsWith(e)) u = l.slice(0, l.length - e.length);
						else {
							let e = r ? encodeURI(r) : "", t = e ? l.indexOf(e) : -1;
							t !== -1 && (u = l.slice(0, t));
						}
					}
					u !== l && Kd(o, u), a && e.splice(s + 1, 0, zd(a));
					break;
				}
			}
		}
		if (!n) {
			if (o?.type === "em_open" && e[i - 1]?.type === "text" && e[i - 1].content?.endsWith("*")) {
				let t = e[i - 1].content?.replace(/(\*+)$/, "") || "";
				e[i - 1].content = t, o.type = "strong_open", o.tag = "strong", o.markup = "**";
				for (let t = i + 1; t < e.length; t++) if (e[t]?.type === "em_close") {
					e[t].type = "strong_close", e[t].tag = "strong", e[t].markup = "**";
					break;
				}
			} else if (o?.type === "text" && o.content?.endsWith("(") && e[i + 1]?.type === "link_open") {
				let t = o.content.match(/\[([^\]]+)\]/);
				if (t) {
					let n = o.content.slice(0, t.index), r = n.match(/(\*+)$/), a = e[i + 1]?.markup, s = (a === "linkify" || a === "autolink") && (t.index ?? 0) + t[0].length === o.content.length - 1 ? "explicit" : Rd(a), c = [];
					if (r) {
						n = n.slice(0, r.index), n && c.push(zd(n));
						let a = t[1], o = r[1].length;
						Bd(c, o);
						let l = e[i + 2]?.content || "";
						if (e[i + 4]?.type === "text" && !e[i + 4].content?.startsWith(")") && (l += e[i + 4]?.content || "", e[i + 4].content = ""), c.push(Hd(a, l, !e[i + 4]?.content?.startsWith(")"), s)), Vd(c, o), e[i + 4]?.type === "text") {
							let t = e[i + 4].content?.replace(/^\)\**/, "");
							t && c.push(zd(t)), e.splice(i, 5, ...c);
						} else e.splice(i, 4, ...c);
					} else {
						n && c.push(zd(n));
						let r = t[1], a = r.match(/^\*+/);
						if (a) {
							let t = a[0].length;
							r = r.replace(/^\*+/, "").replace(/\*+$/, "");
							let n = e[i + 2]?.content || "";
							if (e[i + 4]?.type === "text" && !e[i + 4].content?.startsWith(")") && (n += e[i + 4]?.content || "", e[i + 4].content = ""), Bd(c, t), c.push(Hd(r, n, !e[i + 4]?.content?.startsWith(")"), s)), Vd(c, t), e[i + 4]?.type === "text") {
								let t = e[i + 4].content?.replace(/^\)/, "");
								t && c.push(zd(t)), e.splice(i, 5, ...c);
							} else e.splice(i, 4, ...c);
							i === 0 ? i = c.length - 1 : i -= c.length + 1;
							continue;
						}
						let o = e[i + 2]?.content || "";
						if (e[i + 4]?.type === "text" && !e[i + 4].content?.startsWith(")") && (o += e[i + 4]?.content || "", e[i + 4].content = ""), c.push(Hd(r, o, !e[i + 4]?.content?.startsWith(")"), s)), e[i + 4]?.type === "text") {
							let t = e[i + 4].content?.replace(/^\)/, "");
							t && c.push(zd(t)), e.splice(i, 5, ...c);
						} else e.splice(i, 4, ...c);
					}
					i -= c.length + 1;
					continue;
				}
			} else if (o.type === "link_open" && o.markup === "linkify" && e[i - 1]?.type === "text" && e[i - 1].content?.endsWith("(")) {
				if (e[i - 2]?.type === "link_close") {
					let t = [], n = e[i - 3].content || "", r = o.attrs?.find((e) => e[0] === "href")?.[1] || "";
					if (e[i + 3]?.type === "text") {
						let a = (e[i + 3]?.content ?? "").indexOf(")"), o = a === -1;
						a === -1 && (r += e[i + 3]?.content?.slice(0, a) || "", e[i + 3].content = ""), t.push(Hd(n, r, o, "linkify"));
						let s = e[i + 3].content?.replace(/^\)\**/, "");
						s && t.push(zd(s)), e.splice(i - 4, 8, ...t);
					} else t.push(jd({
						type: "link",
						loading: !0,
						href: r,
						title: "",
						text: n,
						children: [{
							type: "text",
							content: r,
							raw: r
						}],
						raw: String(`[${n}](${r})`)
					}, "linkify")), e.splice(i - 4, 7, ...t);
					continue;
				}
				if (e[i - 1].content === "](" && e[i - 3]?.type === "text" && e[i - 3].content?.endsWith(")")) {
					if (e[i - 2]?.type === "strong_open") {
						let [t, n] = e[i - 3].content?.split("[**") || [];
						e[i + 1].content = n || "", e[i - 3].content = t || "", e[i - 1].content = "";
					} else if (e[i - 2]?.type === "em_open") {
						let [t, n] = e[i - 3].content?.split("[*") || [];
						e[i + 1].content = n || "", e[i - 3].content = t || "", e[i - 1].content = "";
					} else {
						let [t, n] = e[i - 3].content?.split("[") || [];
						e[i + 1].content = n || "", e[i - 3].content = t || "", e[i - 1].content = "";
					}
				}
			}
			if (o.type === "link_close" && o.nesting === -1 && e[i - 2]?.type === "link_open" && e[i + 1]?.type === "text" && e[i - 1]?.type === "text") {
				let t = e[i - 1].content || "", n = e[i - 2].attrs || [], r = n.find((e) => e[0] === "href")?.[1] || "", a = n.find((e) => e[0] === "title")?.[1] || "", s = 3, c = 2, l = (e[i - 3]?.content || "").match(/^(\*+)$/), u = [];
				if (l) {
					c += 1;
					let e = l[1].length;
					Bd(u, e);
				}
				if (o.markup !== "linkify" && e[i + 1].type === "text" && e[i + 1]?.content?.startsWith("](")) {
					s += 1;
					for (let t = i + 1; t < e.length; t++) {
						let n = l ? l[1].length : e[i - 3].markup.length, r = e[t];
						if (n === 1 && r.type === "em_close" || n === 2 && r.type === "strong_close" || n === 3 && (r.type === "em_close" || r.type === "strong_close")) break;
						s += 1;
					}
				}
				let d = jd({
					type: "link",
					loading: !1,
					href: r,
					title: a,
					text: t,
					children: [{
						type: "text",
						content: t,
						raw: t
					}],
					raw: String(`[${t}](${r})`)
				}, o.markup ? Rd(o.markup) : "explicit");
				if (u.push(d), l) {
					let e = l[1].length;
					Vd(u, e);
				}
				e.splice(i - c, s, ...u), i -= u.length + 1;
			} else if (o.content?.startsWith("](") && e[i - 1].markup?.includes("*") && e[i - 4]?.type === "text" && e[i - 4].content?.endsWith("[")) {
				let t = e[i - 1].markup.length, n = [], r = e[i - 4].content.slice(0, e[i - 4].content.length - t);
				r && n.push(zd(r)), Bd(n, t);
				let a = e[i - 2].content || "", s = o.content.slice(2), c = !0;
				if (e[i + 1]?.type === "text") {
					let t = (e[i + 1]?.content ?? "").indexOf(")");
					c = t === -1, t === -1 && (s += e[i + 1]?.content?.slice(0, t) || "", e[i + 1].content = "");
				}
				if (n.push(Hd(a, s, c)), Vd(n, t), e[i + 1]?.type === "text") {
					let t = e[i + 1].content?.replace(/^\)\**/, "");
					t && n.push(zd(t)), e.splice(i - 4, 8, ...n);
				} else e[i + 1]?.type === "link_open" ? e.splice(i - 4, 10, ...n) : e.splice(i - 4, 7, ...n);
				i -= n.length + 1;
			} else if (o.content?.startsWith("](") && e[i - 1].type === "strong_close" && e[i - 4]?.type === "text" && e[i - 4]?.content?.includes("**[")) {
				let t = [], n = e[i - 4].content.split("**[")[0];
				n && t.push(zd(n)), Bd(t, 2);
				let r = e[i - 2].content || "", a = o.content.slice(2), s = !0;
				if (e[i + 1]?.type === "text") {
					let t = (e[i + 1]?.content ?? "").indexOf(")");
					s = t === -1, t === -1 && (a += e[i + 1]?.content?.slice(0, t) || "", e[i + 1].content = "");
				}
				if (t.push(Hd(r, a, s)), Vd(t, 2), e[i + 1]?.type === "text") {
					let n = e[i + 1].content?.replace(/^\)\**/, "");
					n && t.push(zd(n)), e.splice(i - 4, 8, ...t);
				} else e[i + 1]?.type === "link_open" ? e.splice(i - 4, 10, ...t) : e.splice(i - 4, 7, ...t);
				i -= t.length + 1;
			} else {
				if (o.type === "strong_close" && e[i + 1]?.type === "text" && e[i + 1].content?.includes("](") && e[i - 1].type === "text" && /\[.*$/.test(e[i - 1].content || "")) {
					let t = [], [n, r] = e[i - 1].content?.split("[") || ["", ""];
					n && t.push(zd(n)), Bd(t, 2);
					let [a, s] = e[i + 1].content.split("](");
					a = r + a;
					let c = 4;
					if (e[i + 2]?.type === "link_open") {
						let t = e[i + 2].attrs?.find((e) => e[0] === "href")?.[1];
						e[i + 5]?.type === "text" && e[i + 5].content === "." ? (s = (t || s) + e[i + 5].content, e[i + 5].content = "") : s = t || s, c += 3;
					}
					let l = !0;
					if (o.nesting === -1 && (a = a.replace(/\*+$/, "")), e[i + 2]?.type === "text") {
						let t = (e[i + 2]?.content ?? "").indexOf(")");
						l = t === -1, t === -1 && (s += e[i + 2]?.content?.slice(0, t) || "", e[i + 2].content = "");
					}
					t.push(Hd(a, s, l)), Vd(t, 2), e.splice(i - 2, c, ...t);
				}
				if (o.type === "text" && /\*+\[[^\]]*$/.test(o.content || "") && e[i + 1]?.type === "strong_open" && e[i + 2]?.type === "text" && e[i + 2].content === "](" && e[i + 3]?.type === "link_open" && e[i + 5]?.type === "link_close" && e[i + 6]?.type === "text" && e[i + 6].content === ")" && e[i + 7]?.type === "strong_close") {
					let t = (o.content || "").match(/^(\*+)\[(.*)$/);
					if (t) {
						let n = (t[2] || "") + t[1], r = e[i + 3]?.attrs?.find((e) => e[0] === "href")?.[1] || "";
						!r && e[i + 4]?.type === "text" && (r = e[i + 4].content || "");
						let a = [];
						Bd(a, 2), a.push(Hd(n, r, !1)), Vd(a, 2), e.splice(i, 9, ...a), i -= a.length - 1;
						continue;
					}
				}
			}
		}
	}
	if (n) return e;
	for (let t = 0; t < e.length - 1; t++) {
		let n = e[t], r = e[t + 1];
		if (n?.type !== "link" || r?.type !== "text" || typeof r.content != "string" || !r.content.startsWith("!")) continue;
		let i = String(n.href ?? "");
		if (String(n.text ?? "") !== i || !i.endsWith("=") && !i.endsWith("#")) continue;
		Ud(n, "!");
		let a = r.content.slice(1);
		a ? (r.content = a, r.raw = a) : e.splice(t + 1, 1);
	}
	return e;
}
function Zd(e) {
	e.core.ruler.after("inline", "fix_list_item_tokens", (e) => {
		let t = e.tokens ?? [];
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (n && n.type === "inline" && Array.isArray(n.children)) try {
				n.children = Qd(n.children);
			} catch (e) {
				console.error("[applyFixListItem] failed to fix inline children", e);
			}
		}
	});
}
function Qd(e) {
	let t = e[e.length - 1], n = String(t?.content ?? "");
	return t?.type === "text" && /^\s*\d+\.\s*$/.test(n) && e[e.length - 2]?.tag === "br" && e.splice(e.length - 1, 1), e;
}
function $d(e) {
	e.core.ruler.after("inline", "fix_strong_tokens", (e) => {
		let t = e.tokens ?? [];
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			if (n && n.type === "inline" && Array.isArray(n.children)) try {
				n.children = ef(n.children);
			} catch (e) {
				console.error("[applyFixStrongTokens] failed to fix inline children", e);
			}
		}
	});
}
function ef(e) {
	let t = 0, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = o.type;
		if (s === "strong_open") {
			t++;
			let r = String(o.markup ?? ""), i = a - 1;
			for (; i >= 0 && e[i].type === "text" && e[i].content === "";) i--;
			let s = e[i], c = a + 1;
			for (; c < e.length && e[c].type === "text" && e[c].content === "";) c++;
			let l = e[c];
			r === "__" && (s?.content?.endsWith("_") || l?.content?.startsWith("_")) && (o.type = "text", o.tag = "", o.content = r, o.raw = r, o.markup = "", o.attrs = null, o.map = null, o.info = "", o.meta = null, n.add(t));
		} else if (s === "strong_close") n.has(t) && o.markup === "__" && (o.type = "text", o.content = o.markup, o.raw = String(o.markup ?? ""), o.tag = "", o.markup = "", o.attrs = null, o.map = null, o.info = "", o.meta = null), t--, t < 0 && (t = 0);
		else if (s === "em_open") {
			i++;
			let t = String(o.markup ?? ""), n = a - 1;
			for (; n >= 0 && e[n].type === "text" && e[n].content === "";) n--;
			let s = e[n], c = a + 1;
			for (; c < e.length && e[c].type === "text" && e[c].content === "";) c++;
			let l = e[c];
			t === "_" && (s?.content?.endsWith("_") || l?.content?.startsWith("_")) && (o.type = "text", o.tag = "", o.content = t, o.raw = t, o.markup = "", o.attrs = null, o.map = null, o.info = "", o.meta = null, r.add(i));
		} else s === "em_close" && (r.has(i) && o.markup === "_" && (o.type = "text", o.content = o.markup, o.raw = String(o.markup ?? ""), o.tag = "", o.markup = "", o.attrs = null, o.map = null, o.info = "", o.meta = null), i--, i < 0 && (i = 0));
	}
	if (e.length < 5) return e;
	let a = e.length - 4, o = e[a], s = [...e], c = e[a + 1], l = String(o.content ?? "");
	if (o.type === "link_open" && e[a - 1]?.type === "em_open" && e[a - 2]?.type === "text" && e[a - 2].content?.endsWith("*")) {
		let t = String(e[a - 2].content ?? "").slice(0, -1), n = [
			{
				type: "strong_open",
				tag: "strong",
				attrs: null,
				map: null,
				children: null,
				content: "",
				markup: "**",
				info: "",
				meta: null,
				raw: ""
			},
			e[a],
			e[a + 1],
			e[a + 2],
			{
				type: "strong_close",
				tag: "strong",
				attrs: null,
				map: null,
				children: null,
				content: "",
				markup: "**",
				info: "",
				meta: null,
				raw: ""
			}
		];
		t && n.unshift({
			type: "text",
			content: t,
			raw: t
		}), s.splice(a - 2, 6, ...n);
	} else if (o.type === "text" && l.endsWith("*") && c.type === "em_open") {
		let t = e[a + 2], n = t?.type === "text" ? 4 : 3, r = [
			{
				type: "strong_open",
				tag: "strong",
				attrs: null,
				map: null,
				children: null,
				content: "",
				markup: "**",
				info: "",
				meta: null,
				raw: ""
			},
			{
				type: "text",
				content: t?.type === "text" ? String(t.content ?? "") : "",
				raw: t?.type === "text" ? String(t.content ?? "") : ""
			},
			{
				type: "strong_close",
				tag: "strong",
				attrs: null,
				map: null,
				children: null,
				content: "",
				markup: "**",
				info: "",
				meta: null,
				raw: ""
			}
		], i = l.slice(0, -1);
		i && r.unshift({
			type: "text",
			content: i,
			raw: i
		}), s.splice(a, n, ...r);
	}
	return s = tf(s), s;
}
function tf(e) {
	if (e.length < 7) return e;
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = e[n + 1], a = e[n + 2], o = e[n + 3], s = e[n + 4], c = e[n + 5], l = e[n + 6];
		if (r?.type === "strong_open" && i?.type === "text" && a?.type === "strong_close" && o?.type === "strong_open" && s?.type === "math_inline" && c?.type === "strong_close" && l?.type === "text") {
			let e = String(l.content ?? ""), a = e.indexOf("**");
			if (a !== -1) {
				let o = e.slice(0, a), u = e.slice(a + 2);
				t.push(r), t.push(i), t.push(s), o && t.push({
					...l,
					type: "text",
					content: o,
					raw: o
				}), t.push(c), u && t.push({
					...l,
					type: "text",
					content: u,
					raw: u
				}), n += 6;
				continue;
			}
		}
		if (r?.type === "strong_open" && i?.type === "text" && a?.type === "strong_close" && o?.type === "strong_open" && s?.type === "math_inline" && c?.type === "strong_close") {
			let a = nf(e, n + 6);
			if (a) {
				t.push(r), t.push(i), t.push(s);
				for (let r = n + 6; r < a.index; r++) t.push(e[r]);
				a.beforeClose && t.push({
					...e[a.index],
					type: "text",
					content: a.beforeClose,
					raw: a.beforeClose
				}), t.push(c), a.afterClose && t.push({
					...e[a.index],
					type: "text",
					content: a.afterClose,
					raw: a.afterClose
				}), n = a.index;
				continue;
			}
		}
		t.push(r);
	}
	return t;
}
function nf(e, t) {
	for (let n = t; n < e.length; n++) {
		let t = e[n];
		if (t?.type === "strong_open") return null;
		if (t?.type !== "text") continue;
		let r = String(t.content ?? ""), i = r.indexOf("**");
		if (i !== -1) return {
			index: n,
			beforeClose: r.slice(0, i),
			afterClose: r.slice(i + 2)
		};
	}
	return null;
}
function rf(e) {
	e.core.ruler.after("block", "fix_table_tokens", (e) => {
		let t = e;
		try {
			let e = gf(t.tokens ?? [], !!t.env?.__markstreamFinal, t.src ?? "");
			Array.isArray(e) && (t.tokens = e);
		} catch (e) {
			console.error("[applyFixTableTokens] failed to fix table tokens", e);
		}
	});
}
function af(e) {
	let t = Array.isArray(e) ? [...e] : null, n = t ? [t[0], t[0] + 1] : null;
	return [
		{
			type: "table_open",
			tag: "table",
			attrs: null,
			map: t,
			children: null,
			content: "",
			markup: "",
			info: "",
			level: 0,
			nesting: 1,
			block: !0,
			loading: !0,
			meta: null
		},
		{
			type: "thead_open",
			tag: "thead",
			attrs: null,
			block: !0,
			level: 1,
			map: n,
			nesting: 1,
			children: null
		},
		{
			type: "tr_open",
			tag: "tr",
			attrs: null,
			block: !0,
			level: 2,
			map: n,
			nesting: 1,
			children: null
		}
	];
}
function of() {
	return [
		{
			type: "tr_close",
			tag: "tr",
			attrs: null,
			block: !0,
			level: 2,
			map: null,
			nesting: -1,
			children: null
		},
		{
			type: "thead_close",
			tag: "thead",
			attrs: null,
			block: !0,
			level: 1,
			map: null,
			nesting: -1,
			children: null
		},
		{
			type: "table_close",
			tag: "table",
			attrs: null,
			map: null,
			children: null,
			content: "",
			markup: "",
			info: "",
			level: 0,
			nesting: -1,
			block: !0,
			meta: null
		}
	];
}
function sf(e) {
	return [
		{
			type: "th_open",
			tag: "th",
			attrs: null,
			block: !0,
			level: 3,
			map: null,
			nesting: 1,
			children: null
		},
		{
			type: "inline",
			tag: "",
			children: null,
			content: e,
			level: 4,
			attrs: null,
			map: null,
			nesting: 0,
			block: !0
		},
		{
			type: "th_close",
			tag: "th",
			attrs: null,
			block: !0,
			level: 3,
			map: null,
			nesting: -1,
			children: null
		}
	];
}
function cf(e, t) {
	if (!e.startsWith("|") || e.includes("\n") || t && !e.endsWith("|")) return null;
	let n = e.slice(1).split("|");
	return n.at(-1) === "" && n.pop(), n.length > 0 && n.every((e) => e.trim().length > 0) ? n : null;
}
function lf(e) {
	return cf(e, !0) !== null;
}
function uf(e) {
	return /^:?-+:?$/.test(e.trim());
}
function df(e) {
	if (!e.startsWith("|")) return !1;
	let t = e.slice(1).split("|");
	return t.at(-1) === "" && t.pop(), t.length > 0 && t.every(uf);
}
function ff(e) {
	return /^(?:[:：]-*|:?-+:?)?$/.test(e.trim());
}
function pf(e) {
	if (e === "") return !0;
	if (!e.startsWith("|")) return !1;
	let t = e.slice(1).split("|"), n = t.at(-1) ?? "";
	return t.slice(0, -1).every(uf) && ff(n);
}
function mf(e) {
	return e === "|" || e === "|:";
}
function hf(e) {
	let t = cf(e, !0);
	return t !== null && t.every((e) => !e.includes(":"));
}
function gf(e, t = !1, n = "") {
	if (e.length < 3) return e;
	let r = e.length - 2, i = e[r];
	if (i.type !== "inline") return e;
	let a = e[r - 1]?.map, o = String(i.content ?? ""), s = o.split("\n")[0] ?? "", [c = "", l = "", ...u] = o.split("\n"), d = !t && !o.includes("\n") && /\r?\n$/.test(n) && lf(o), f = null;
	if (!t && (o.includes("\n") && u.length === 0 && lf(c) && pf(l) || d)) {
		let t = s.slice(1, -1).split("|").map((e) => e.trim()).flatMap((e) => sf(e)), n = [
			...af(a),
			...t,
			...of()
		];
		f = [...e], f.splice(r - 1, 3, ...n);
	} else if (o.includes("\n") && u.length === 0 && lf(c) && df(l)) {
		let t = s.slice(1, -1).split("|").map((e) => e.trim()).flatMap((e) => sf(e)), n = [
			...af(a),
			...t,
			...of()
		];
		f = [...e], f.splice(r - 1, 3, ...n);
	} else if (o.includes("\n") && u.length === 0 && hf(c) && mf(l)) return i.content = o.slice(0, -2), i.children.splice(2, 1), e;
	return f ?? e;
}
function _f(e, t, n, r) {
	let i = e.length;
	if (n === "$$" && r === "$$") {
		let n = t;
		for (; n < i - 1;) {
			if (e[n] === "$" && e[n + 1] === "$") {
				let t = n - 1, r = 0;
				for (; t >= 0 && e[t] === "\\";) r++, t--;
				if (r % 2 == 0) return n;
			}
			n++;
		}
		return -1;
	}
	let a = n[n.length - 1], o = r, s = 0, c = t;
	for (; c < i;) {
		if (e.slice(c, c + o.length) === o) {
			let t = c - 1, n = 0;
			for (; t >= 0 && e[t] === "\\";) n++, t--;
			if (n % 2 == 0) {
				if (s === 0) return c;
				s--, c += o.length;
				continue;
			}
		}
		let t = e[c];
		t === "\\" ? c += 2 : (t === a ? s++ : t === o[o.length - 1] && s > 0 && s--, c++);
	}
	return -1;
}
var vf = _f, yf = [
	"boldsymbol",
	"mathbb",
	"mathcal",
	"mathfrak",
	"mathrm",
	"mathit",
	"mathsf",
	"vec",
	"hat",
	"bar",
	"tilde",
	"overline",
	"underline",
	"mathscr",
	"mathnormal",
	"operatorname",
	"mathbf*"
].map((e) => e.replace(/[.*+?^${}()|[\\]"\]/g, "\\$&")).join("|"), bf = /\\[a-z]+/i, xf = "(?:\\\\|\\u0008)", Sf = new RegExp(String.raw`${xf}(?:${yf})\s*\{[^}]+\}`, "i"), Cf = new RegExp(String.raw`(?:${xf})?(?:${yf})\s*\{`, "i"), wf = /\\(?:text|frac|left|right|times)/, Tf = /(?:^|[^+])\+(?!\+)|[=\-*/^<>]|\\times|\\pm|\\cdot|\\le|\\ge|\\neq/, Ef = /\b[A-Z]{2,}-[A-Z]{2,}\b/i, Df = /[A-Z]+\s*\([^)]+\)/i, Of = /^\(\s*[a-z](?:\s*,\s*[a-z])+\s*\)$/i, kf = /\b(?:sin|cos|tan|log|ln|exp|sqrt|frac|sum|lim|int|prod)\b/, Af = /\b\d{4}\/\d{1,2}\/\d{1,2}(?:[ T]\d{1,2}:\d{2}(?::\d{2})?)?\b/, jf = {
	"\b": "\\b",
	"\v": "\\v",
	"\f": "\\f"
};
function Mf(e) {
	let t = "";
	for (let n of e) t += jf[n] ?? n;
	return t;
}
function Nf(e) {
	if (!e) return !1;
	let t = Mf(e), n = t.trim();
	if (Af.test(n) || n.includes("**")) return !1;
	if (n.length > 2e3) return !0;
	let r = bf.test(t), i = Sf.test(t), a = Cf.test(t), o = wf.test(t), s = /(?:^|[^\w\\])(?:[A-Z]|\\[A-Z]+)_(?:\{[^}]+\}|[A-Z0-9\\])/i.test(t) || /(?:^|[^\w\\])(?:[A-Z]|\\[A-Z]+)\^(?:\{[^}]+\}|[A-Z0-9\\])/i.test(t), c = Tf.test(t) && !Ef.test(t), l = Df.test(t), u = Of.test(n), d = kf.test(t), f = /^\([a-z]\)$/i.test(n) || /^(?:[a-z]|pi)$/i.test(n), p = /^(?:[A-Z][a-z]?(?:_\{?\d+\}?|\^\{?\d+\}?)?)+$/.test(n);
	return r || i || a || o || s || c || l || u || d || f || p;
}
var Pf = "__markstreamMathPluginApplied", Ff = 80, If = 2e4, Lf = 24096;
function Rf(e) {
	return !!e[Pf];
}
function zf(e) {
	e[Pf] = !0;
}
var Bf = /* @__PURE__ */ "ldots.cdots.quad.in.displaystyle.int_.lim.lim_.ce.pu.end.infty.perp.mid.operatorname.to.rightarrow.leftarrow.math.mathrm.mathit.mathbb.mathcal.mathfrak.implies.alpha.beta.gamma.delta.epsilon.lambda.sum.sum_.prod.sqrt.fbox.boxed.color.rule.edef.fcolorbox.hline.hdashline.cdot.times.pm.le.ge.neq.sin.cos.tan.log.ln.exp.frac.text.left.right".split("."), Vf = [
	"cdot",
	"mathbf{",
	"partial",
	"mu_{"
], Hf = Bf.slice().sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\\]\\\]/g, "\\$&")).join("|"), Uf = "[	\r\b\f\v]", Wf = RegExp(`([^\\\\])(${Vf.map((e) => e).join("|")})+`, "g"), Gf = /span\{([^}]+)\}/, Kf = /\\operatorname\{span\}\{((?:[^{}]|\{[^}]*\})+)\}/, qf = /(^|[^\\])\\\r?\n/g, Jf = /(^|[^\\])\\$/g, Yf = /[\p{L}\p{M}\p{N}\p{Pe}\p{Pf}'′″‴|‖]/u, Xf = RegExp(`(${Uf})|(${Hf})\\b`, "g"), Zf = /* @__PURE__ */ new Map(), Qf = /* @__PURE__ */ new Map();
function $f(e) {
	if (!e) return Xf;
	let t = [...e];
	t.sort((e, t) => t.length - e.length);
	let n = t.join(""), r = Zf.get(n);
	if (r) return r;
	let i = `(?:${t.map((e) => e.replace(/[.*+?^${}()|[\\]\\"\]/g, "\\$&")).join("|")})`, a = RegExp(`(${Uf})|(${i})\\b`, "g");
	return Zf.set(n, a), a;
}
function ep(e, t) {
	let n = e ? [] : [...t ?? []];
	e || n.sort((e, t) => t.length - e.length);
	let r = e ? "__default__" : n.join(""), i = Qf.get(r);
	if (i) return i;
	let a = e ? [yf, Hf].filter(Boolean).join("|") : [n.map((e) => e.replace(/[.*+?^${}()|[\\]\\\]/g, "\\$&")).join("|"), yf].filter(Boolean).join("|"), o = RegExp(`(^|[^\\\\\\w])(${a})\\s*\\{`, "g");
	return Qf.set(r, o), o;
}
var tp = {
	"	": "t",
	"\r": "r",
	"\b": "b",
	"\f": "f",
	"\v": "v"
};
function np(e) {
	let t = /(^|[^\\])(__|\*\*)/g, n = 0;
	for (; t.exec(e) !== null;) n++;
	return n;
}
function rp(e) {
	return e.replace(/(^|[^\\])!+/gu, (e, t) => {
		if (t && Yf.test(t)) return e;
		let n = t ? e.slice(t.length) : e;
		return `${t}${"\\!".repeat(n.length)}`;
	});
}
function ip(e) {
	let t = /(^|[^\\])(__|\*\*)/g, n, r = null;
	for (; (n = t.exec(e)) !== null;) r = {
		marker: n[2],
		index: n.index + (n[1]?.length ?? 0)
	};
	return r;
}
function ap(e, t) {
	let n = t?.commands ?? Bf, r = t?.escapeExclamation ?? !0, i = t?.commands == null, a = $f(i ? void 0 : n), o = e.replace(a, (e, t, r, i, a) => {
		if (t !== void 0 && tp[t] !== void 0) return `\\${tp[t]}`;
		if (r && n.includes(r)) {
			let t = a && typeof i == "number" ? a[i - 1] : void 0;
			return t === "\\" || t && /\w/.test(t) ? e : `\\${r}`;
		}
		return e;
	});
	r && (o = rp(o));
	let s = o, c = ep(i, i ? void 0 : n);
	return s = s.replace(c, (e, t, n) => `${t}\\${n}{`), s = s.replace(Gf, "span\\{$1\\}").replace(Kf, "\\operatorname{span}\\{$1\\}"), s = s.replace(qf, "$1\\\\\n"), s = s.replace(Jf, "$1\\\\"), s = s.replace(Wf, "$1\\$2"), s;
}
function op(e) {
	let t = e.trim();
	return !(!Nf(t) || /"[^"\n]{1,80}"\s*:\s*/.test(t) || !(/\\[a-z]+/i.test(t) || /[=+*/^<>]|\\times|\\pm|\\cdot|\\le|\\ge|\\neq/.test(t) || /[_^]/.test(t)) && /\s-\s/.test(t));
}
var sp = /* @__PURE__ */ new WeakMap();
function cp(e) {
	let t = sp.get(e);
	if (t) return t;
	let n = e.src, r = e.env?.__markstreamFinal !== !0, i = [];
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		(t === "$" || t === "\\") && i.push(e);
	}
	return t = {
		codeSpanRanges: up(n),
		imageRanges: fp(n, r),
		mathOpenerPositions: i
	}, sp.set(e, t), t;
}
function lp(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1;
		e[i] < t ? n = i + 1 : r = i;
	}
	return n < e.length;
}
function up(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		if (e[n] !== "`") {
			n++;
			continue;
		}
		let r = n, i = 1;
		for (; r + i < e.length && e[r + i] === "`";) i++;
		let a = r + i, o = -1;
		for (; a < e.length;) {
			if (e[a] !== "`") {
				a++;
				continue;
			}
			let t = 1;
			for (; a + t < e.length && e[a + t] === "`";) t++;
			if (t === i) {
				o = a;
				break;
			}
			a += t;
		}
		o === -1 ? n = r + i : (t.push([r, o + i]), n = o + i);
	}
	return t;
}
function dp(e, t) {
	for (let n of e) if (t >= n[0] && t < n[1]) return n;
	return null;
}
function fp(e, t = !1) {
	let n = [], r = 0;
	for (; r < e.length - 1;) {
		if (e[r] === "!" && e[r + 1] === "[") {
			let i = r, a = r + 2, o = 1;
			for (; a < e.length && o > 0;) e[a] === "\\" && a + 1 < e.length ? a += 2 : (e[a] === "[" ? o++ : e[a] === "]" && o--, a++);
			if (o === 0 && a < e.length && e[a] === "(") {
				let o = a + 1, s = 1;
				for (; o < e.length && s > 0;) e[o] === "\\" && o + 1 < e.length ? o += 2 : (e[o] === "(" ? s++ : e[o] === ")" && s--, o++);
				if (s === 0) {
					n.push([i, o]), r = o;
					continue;
				}
				if (t) {
					n.push([i, e.length]), r = e.length;
					continue;
				}
			}
		}
		r++;
	}
	return n;
}
function pp(e, t) {
	let n = t - 1, r = 0;
	for (; n >= 0 && e[n] === "\\";) r++, n--;
	return r % 2 == 1;
}
function mp(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e.indexOf("$", n);
		if (t === -1) return -1;
		if (pp(e, t)) n = t + 1;
		else return t;
	}
	return -1;
}
function hp(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = mp(e, n);
		if (t === -1) return -1;
		if (t > 0 && e[t - 1] === "$" || t + 1 < e.length && e[t + 1] === "$") n = t + 1;
		else return t;
	}
	return -1;
}
function gp(e, t, n = 0) {
	let r = Math.max(0, n);
	for (; r < e.length;) {
		let n = e.indexOf(t, r);
		if (n === -1) return -1;
		if (!pp(e, n)) return n;
		r = n + Math.max(1, t.length);
	}
	return -1;
}
function _p(e, t, n = 0, r = e.length, i = []) {
	let a = 0, o = Math.max(0, n), s = Math.min(e.length, Math.max(0, r));
	for (; o < s;) {
		let n = e.indexOf(t, o);
		if (n === -1 || n >= s) break;
		let r = dp(i, n);
		r ? o = Math.max(n + Math.max(1, t.length), r[1]) : (pp(e, n) || a++, o = n + Math.max(1, t.length));
	}
	return a;
}
function vp(e, t, n) {
	let r = bp(String(e ?? ""));
	if (!r.endsWith(t)) return -1;
	let i = r.length - t.length;
	if (i <= 0 || !bp(r.slice(0, i)).trim() || pp(r, i)) return -1;
	let a = up(r);
	if (dp(a, i)) return -1;
	let o = _p(r, t, 0, i, a);
	if (t === "$$") {
		if (o % 2 == 1) return -1;
	} else if (o > _p(r, n, 0, i, a)) return -1;
	return i;
}
function yp(e) {
	return e === " " || e === "	";
}
function bp(e) {
	let t = e.length;
	for (; t > 0 && yp(e[t - 1]);) t--;
	return e.slice(0, t);
}
function xp(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) e[n] === "\n" && t++;
	return t;
}
function Sp(e) {
	if (!e) return !1;
	let t = e.charCodeAt(0);
	return t >= 48 && t <= 57;
}
function Cp(e) {
	if (e.length < 3) return !1;
	let t = e[0];
	if (t !== "-" && t !== "*" && t !== "_" && t !== "=") return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i === t) n++;
		else if (!yp(i)) return !1;
	}
	return n >= 3;
}
function wp(e) {
	let t = e.trim();
	if (!t) return !1;
	let n = 0;
	t[n] === ":" && n++;
	let r = 0;
	for (; t[n] === "-";) r++, n++;
	return r < 3 ? !1 : (t[n] === ":" && n++, n === t.length);
}
function Tp(e) {
	if (!e.includes("|")) return !1;
	let t = e[0] === "|" ? e.slice(1) : e;
	return (t.endsWith("|") ? t.slice(0, -1) : t).split("|").every(wp);
}
function Ep(e) {
	let t = 0;
	if (!Sp(e[t])) return !1;
	for (; Sp(e[t]);) t++;
	return e[t] !== "." && e[t] !== ")" ? !1 : yp(e[t + 1]);
}
function Dp(e) {
	let t = e.trimStart();
	if (!t || t.startsWith("```") || t.startsWith("~~~") || t.startsWith(":::") || t[0] === ">" || t[0] === "<") return !0;
	if (t[0] === "#") {
		let e = 0;
		for (; t[e] === "#";) e++;
		if (e >= 1 && e <= 6 && yp(t[e])) return !0;
	}
	return !!((t[0] === "-" || t[0] === "+" || t[0] === "*") && yp(t[1]) || Ep(t) || Cp(t) || Tp(t));
}
function Op(e, t) {
	return e ? t ? `${e}\n${t}` : e : t;
}
function kp(e) {
	let t = String(e ?? "").trim();
	return t ? Nf(t) : !1;
}
function Ap(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) | 0;
	return t.toString(36);
}
function jp(e, t) {
	if (e.length <= Lf) return {
		source: e,
		lineOffset: 0
	};
	if (t) {
		let n = e.length - Lf, r = e.indexOf("\n", n);
		r = r === -1 ? e.length : r + 1;
		let i = t.lineOffset + xp(e.slice(t.windowStart, r));
		return t.lineOffset = i, t.windowStart = r, {
			source: e.slice(r),
			lineOffset: i
		};
	}
	let n = e.length - Lf, r = e.indexOf("\n", n);
	n = r === -1 ? e.length : r + 1;
	let i = xp(e.slice(0, n));
	return {
		source: e.slice(n),
		lineOffset: i
	};
}
function Mp(e, t) {
	let n = String(e ?? "");
	if (!n || !n.includes("$$") && !n.includes("\\[")) return !1;
	let { source: r } = jp(n, t);
	if (!r) return !1;
	let i = r.split(/\r?\n/), a = Math.max(0, i.length - Ff - 2), o = [["$$", "$$"], ["\\[", "\\]"]];
	for (let e = a; e < i.length; e++) {
		let t = bp(i[e]);
		if (t && !Dp(t)) {
			for (let [e, n] of o) if (vp(t, e, n) !== -1) return !0;
		}
	}
	return !1;
}
function Np(e, t) {
	let n = String(e ?? "");
	if (!n || !n.includes("$$") && !n.includes("\\[")) return null;
	let { source: r, lineOffset: i } = jp(n, t);
	if (!r) return null;
	let a = r.split(/\r?\n/), o = Math.max(0, a.length - Ff - 2), s = [["$$", "$$"], ["\\[", "\\]"]];
	for (let e = o; e < a.length - 1; e++) {
		let t = bp(a[e]);
		for (let [n, r] of s) {
			let o = vp(t, n, r);
			if (o === -1) continue;
			let s = "", c = !1;
			for (let t = e + 1; t < a.length; t++) {
				if (t - e > Ff) {
					c = !0;
					break;
				}
				let l = a[t], u = gp(l, r);
				if (u !== -1) {
					let a = Op(s, l.slice(0, u));
					if (!kp(a)) {
						c = !0;
						break;
					}
					let d = l.slice(u + r.length), f = d.trim() ? `suffix:${Ap(d)}` : "nosuffix";
					return [
						"closed",
						n,
						i + e,
						o,
						i + t,
						u,
						Ap(a),
						f
					].join(":");
				}
				if (Dp(l) || (s = Op(s, l), s.length > If)) {
					c = !0;
					break;
				}
			}
			if (!c && kp(s)) return [
				"pending",
				n,
				i + e,
				o
			].join(":");
		}
	}
	return null;
}
function Pp(e, t) {
	let n = String(e ?? "").trim();
	return !n || !/^\d[\d,.]*\s*[~～-]\s*$/.test(n) ? !1 : /\d/.test(String(t ?? ""));
}
function Fp(e) {
	let t = String(e ?? "").trimStart(), n = t.match(/^\d+(?:,\d{3})*(?:\.\d+)?/);
	if (!n) return !1;
	let r = t.slice(n[0].length);
	return /^\s*(?:[+\-*/^_=<>]|\\[a-z]+)/i.test(r) ? !1 : r === "" || /^[)\s,.!?;:]/.test(r);
}
function Ip(e) {
	let t = String(e ?? "").trim();
	return t ? /^(?:\.{3,}|…+)$/.test(t) : !1;
}
function Lp(e, t) {
	zf(e);
	let n = (e, t, n) => {
		let r = String(t ?? "").replace(/^[\t ]+/, "").replace(/[\t ]+$/, "");
		if (!r) return;
		let i = e.push("paragraph_open", "p", 1);
		i.map = [n, n + 1];
		let a = e.push("inline", "", 0);
		a.content = r, a.map = [n, n + 1], a.children = [], e.push("paragraph_close", "p", -1);
	}, r = (e, n) => {
		let r = e, i = !!t?.strictDelimiters, a = !r?.env?.__markstreamFinal, o = (e, t) => {
			let n = t;
			for (; n < e.length && (e[n] === " " || e[n] === "	");) n++;
			if (n === t || !(e[n] === "\n" || e[n] === "\r" && e[n + 1] === "\n")) return t;
			let i = e.slice(t, n), a = r.push("text", "", 0);
			return a.content = i, n;
		};
		if (/^\*[^*]+/.test(r.src)) return !1;
		let s = String(r.pending ?? ""), c = Math.max(0, r.pos - s.length), l = cp(r);
		if (!lp(l.mathOpenerPositions, c)) return !1;
		if (r.src[r.pos] === "$") {
			let e = r.pos + 1;
			for (; r.src[e] === "$";) e++;
			let t = e - r.pos, n = r.src[e];
			if (t >= 3 && (!n || /\s/.test(n))) {
				let t = r.push("text", "", 0);
				return t.content = r.src.slice(r.pos, e), r.pos = e, !0;
			}
		}
		let u = [
			["$$", "$$"],
			["$", "$"],
			["\\(", "\\)"]
		], d = c, f = c, p = c, m = r.src, { codeSpanRanges: h, imageRanges: g } = l;
		for (let [e, s] of u) {
			let c = !1;
			e === "$$" && d !== p && (d = p);
			let l = -1, u = -1, _ = 0, v = (n) => {
				if ((n === "undefined" || n == null) && (n = ""), n === "\\") {
					r.pos += n.length, d = r.pos;
					return;
				}
				if (n === "\\)" || n === "\\(") {
					let e = r.push("text_special", "", 0);
					e.content = n === "\\)" ? ")" : "(", e.markup = n, r.pos += n.length, d = r.pos;
					return;
				}
				if (!n) return;
				if (e === "$$" && n.includes("$")) {
					let e = 0;
					for (; e < n.length;) {
						let i = mp(n, e);
						if (i === -1) {
							let t = n.slice(e);
							if (t) {
								let e = r.push("text", "", 0);
								e.content = t, r.pos += t.length, d = r.pos;
							}
							break;
						}
						if (i > 0 && n[i - 1] === "$" || i + 1 < n.length && n[i + 1] === "$") {
							let t = n.slice(e, i + 1);
							if (t) {
								let e = r.push("text", "", 0);
								e.content = t, r.pos += t.length, d = r.pos;
							}
							e = i + 1;
							continue;
						}
						let a = n.slice(e, i);
						if (a) {
							let e = r.push("text", "", 0);
							e.content = a, r.pos += a.length, d = r.pos;
						}
						let o = hp(n, i + 1);
						if (o === -1) {
							let e = n.slice(i), t = r.push("text", "", 0);
							t.content = e, r.pos += e.length, d = r.pos;
							break;
						}
						let s = n.slice(i + 1, o), c = s.includes("`"), l = !s || !s.trim(), u = n[o + 1], f = Pp(s, u), p = Ip(s);
						if (!c && !l && !f && !p) {
							let n = r.push("math_inline", "math", 0);
							n.content = ap(s, t), n.markup = "$", n.raw = `$${s}$`, n.loading = !1, r.pos += o - i + 1, d = r.pos, e = o + 1;
							continue;
						}
						let m = r.push("text", "", 0);
						m.content = "$", r.pos += 1, d = r.pos, e = i + 1;
					}
					return;
				}
				let i = n.indexOf("![");
				if (i !== -1) {
					if (i > 0) {
						let e = n.slice(0, i), t = r.push("text", "", 0);
						t.content = e, r.pos += e.length, d = r.pos;
					}
					let e = n.slice(i).match(/^!\[([^\]]*)\]\(([^)]+)\)/);
					if (e) {
						let [, t, a] = e, o = a.match(/^(\S+)(?:\s+"([^"]+)")?\s*$/), s = o ? o[1] : a, c = o && o[2] ? o[2] : null, l = r.push("image", "img", 0);
						l.attrs = [["src", s], ["alt", t]], c && l.attrs.push(["title", c]), l.content = t, l.children = [{
							type: "text",
							content: t,
							tag: ""
						}], r.pos += e[0].length, d = r.pos;
						let u = n.slice(i + e[0].length);
						u && v(u);
						return;
					}
					let t = r.push("text", "", 0);
					t.content = n, r.pos += n.length, d = r.pos;
					return;
				}
				let a = r.push("text", "", 0);
				a.content = n, r.pos += n.length, d = r.pos;
			};
			for (; !(d >= m.length);) {
				let p = m.indexOf(e, d);
				if (p === -1) break;
				if (pp(m, p)) {
					d = p + Math.max(1, e.length);
					continue;
				}
				let y = dp(h, p);
				if (y) {
					d = y[1];
					continue;
				}
				let b = dp(g, p);
				if (b) {
					d = b[1];
					continue;
				}
				if (p === l && d === u) {
					if (_++, _ > 2) {
						d = p + Math.max(1, e.length);
						continue;
					}
				} else _ = 0, l = p, u = d;
				if (e === "(" && p > 0) {
					let t = p - 1;
					for (; t >= 0 && m[t] === " ";) t--;
					if (t >= 0 && m[t] === "]") {
						d = p + e.length;
						continue;
					}
				}
				if (e === "$" && p > 0 && m[p - 1] === "$") {
					d = p + 1;
					continue;
				}
				if (e === "$" && p < m.length - 1 && m[p + 1] === "$") {
					d = p + 2;
					continue;
				}
				let x = e === "$" ? hp(m, p + e.length) : vf(m, p + e.length, e, s);
				if (x === -1) {
					let o = m.slice(p + e.length);
					if (o.includes(e)) {
						d = m.indexOf(e, p + e.length);
						continue;
					}
					if (x === -1) {
						let l = e === "$" && Fp(o);
						if (a && !i && !l && Nf(o) && !o.includes("`")) {
							if (d = p + e.length, c = !0, !n) {
								r.pending = "";
								let n = f ? m.slice(f, d) : m.slice(0, d), i = np(n) % 2 == 1;
								if (f) v(m.slice(f, d));
								else {
									let t = m.slice(0, d);
									t.endsWith(e) && (t = t.slice(0, t.length - e.length)), v(t);
								}
								if (i) {
									let i = ip(n)?.marker ?? "**", a = r.push("strong_open", "", 0);
									a.markup = i;
									let c = r.push("math_inline", "math", 0);
									c.content = ap(o, t), c.markup = e === "$$" ? "$$" : e === "\\(" ? "\\(\\)" : e === "$" ? "$" : "()", c.raw = `${e}${o}${s}`, c.loading = !0, a.content = o, r.push("strong_close", "", 0);
								} else {
									let n = r.push("math_inline", "math", 0);
									n.content = ap(o, t), n.markup = e === "$$" ? "$$" : e === "\\(" ? "\\(\\)" : e === "$" ? "$" : "()", n.raw = `${e}${o}${s}`, n.loading = !0;
								}
								r.pos = m.length;
							}
							d = m.length, f = d;
						}
						break;
					}
				}
				let S = m.slice(p + e.length, x), C = S.includes("`"), w = !S || !S.trim(), T = e === "$", E = m[x + s.length], D = T && Pp(S, E), O = T && Ip(S);
				if (i ? C || w || D || O : C || w || D || O || !T && !Nf(S)) {
					d = x + s.length;
					let e = m.slice(r.pos, d);
					r.pending || (v(e), f = d);
				} else {
					if (c = !0, !n) {
						let n = m.slice(r.pos - (r.pending ?? "").length, p), i = m.slice(0, d) ? m.slice(f, p) : n, a = np(i) % 2 == 1;
						p !== r.pos && a && (i = r.pending + m.slice(r.pos, p));
						let c = a ? ip(i) : null, l = c?.marker ?? "**";
						if (r.pending !== i) {
							if (r.pending = "", a) {
								if (c) {
									let e = i.slice(c.index + l.length);
									v(i.slice(0, c.index));
									let t = r.push("strong_open", "", 0);
									t.markup = l;
									let n = r.push("text", "", 0);
									n.content = e, r.push("strong_close", "", 0);
								} else v(i);
							} else v(i);
						}
						if (a) {
							let n = r.push("strong_open", "", 0);
							n.markup = l;
							let i = r.push("math_inline", "math", 0);
							i.content = ap(S, t), i.markup = e === "$$" ? "$$" : e === "\\(" ? "\\(\\)" : e === "$" ? "$" : "()", i.raw = `${e}${S}${s}`, i.loading = !1;
							let a = m.slice(x + s.length).startsWith(l);
							return a && r.push("strong_close", "", 0), r.pos = o(m, x + s.length), d = r.pos, f = d, a || r.push("strong_close", "", 0), !0;
						}
						{
							let n = r.push("math_inline", "math", 0);
							n.content = ap(S, t), n.markup = e === "$$" ? "$$" : e === "\\(" ? "\\(\\)" : e === "$" ? "$" : "()", n.raw = `${e}${S}${s}`, n.loading = !1;
						}
					}
					return d = o(m, x + s.length), f = d, r.pos = d, !0;
				}
			}
			if (c) {
				if (n) r.pos = d;
				else {
					if (e === "$$" && d < m.length && m.slice(d).includes("$")) {
						let e = d;
						for (; !(e >= m.length);) {
							let n = mp(m, e);
							if (n === -1) break;
							if (n + 1 < m.length && m[n + 1] === "$") {
								e = n + 2;
								continue;
							}
							if (n > 0 && m[n - 1] === "$") {
								e = n + 1;
								continue;
							}
							let i = hp(m, n + 1);
							if (i === -1) break;
							let a = m.slice(n + 1, i), o = a.includes("`"), s = !a || !a.trim(), c = m[i + 1], l = Pp(a, c), u = Ip(a);
							if (!o && !s && !l && !u) {
								let o = m.slice(d, n);
								o && v(o);
								let s = r.push("math_inline", "math", 0);
								s.content = ap(a, t), s.markup = "$", s.raw = `$${a}$`, s.loading = !1, d = i + 1, e = i + 1;
							} else v("$"), e = n + 1;
						}
						e < m.length && v(m.slice(e));
					} else d < m.length && v(m.slice(d));
					r.pos = m.length;
				}
				return !0;
			}
		}
		return !1;
	}, i = (e, r, i, a) => {
		let o = e, s = !o?.env?.__markstreamFinal, c = t?.strictDelimiters, l = c ? [["\\[", "\\]"], ["$$", "$$"]] : [
			["\\[", "\\]"],
			["[", "]"],
			["$$", "$$"]
		], u = o.bMarks[r] + o.tShift[r], d = o.src.slice(u, o.eMarks[r]).trim(), f = !1, p = "", m = "", h = !1, g = "", _ = !1;
		for (let [e, n] of l) if (d.startsWith(e)) {
			if (e.includes("[")) {
				let a = e === "\\[" ? d.slice(e.length) : "";
				if (e === "\\[" && gp(a, n) === -1 && !/^\s*!\[/.test(a) && !a.includes("`") && Nf(a)) {
					f = !0, p = e, m = n;
					break;
				}
				if (t?.strictDelimiters) {
					if (d.replace("\\", "") === "[") {
						if (r + 1 < i) {
							f = !0, p = e, m = n;
							break;
						}
						continue;
					}
				} else if (d.replace("\\", "") === "[") {
					if (r + 1 < i) {
						f = !0, p = e, m = n;
						break;
					}
					continue;
				} else {
					let t = o.tokens[o.tokens.length - 1];
					if (t && t.type === "list_item_open" && t.mark === "-" && d.slice(e.length, d.indexOf("]")).trim() === "x") continue;
					if (d.replace("\\", "").startsWith("[") && !d.includes("](")) {
						let t = d.indexOf("]");
						if (d.slice(t).trim() !== "]") continue;
						let r = d.slice(e.length, t);
						if (e === "[" ? op(r) : Nf(r)) {
							f = !0, p = e, m = n;
							break;
						}
						continue;
					}
				}
			} else {
				f = !0, p = e, m = n;
				break;
			}
		} else if ((e === "$$" || e === "\\[") && d.endsWith(e) && r + 1 < i) {
			let t = vp(d, e, n);
			if (t === -1) continue;
			g = bp(d.slice(0, t)), _ = !0;
			let i = o.bMarks[r + 1] + o.tShift[r + 1];
			d = o.src.slice(i, o.eMarks[r + 1]).trim(), h = !0, f = !0, p = e, m = n;
			break;
		}
		if (!f) return !1;
		if (a && !_) return !0;
		let v = d.indexOf(p), y = v + p.length, b = !c && p === "[" ? d.indexOf("\\]", y) : -1, x = b >= 0 ? "\\]" : m, S = b >= 0 ? b : gp(d, m, y);
		if (!h && S > p.length) {
			let e = d.slice(v + p.length, S), t = o.push("math_block", "math", 0);
			t.content = ap(e), t.markup = p === "$$" ? "$$" : p === "[" ? "[]" : "\\[\\]", t.map = [r, r + 1], t.raw = `${p}${e}${x}`, t.block = !0, t.loading = !1, o.line = r + 1;
			let i = d.slice(S + x.length);
			return i.trim() && n(o, i, r), !0;
		}
		let C = r, w = "", T = !1, E = "", D = r, O = h ? d : d === p ? "" : d.slice(p.length), k = !c && p === "\\[" ? "]" : "", A = gp(O, m);
		if (A !== -1) {
			let e = A;
			w = O.slice(0, e), E = O.slice(e + m.length), D = h ? r + 1 : r, T = !0, C = D;
		} else for (O && !h && (w = O), C = r + 1; C < i; C++) {
			let e = o.bMarks[C] + o.tShift[C], t = o.eMarks[C], n = o.src.slice(e, t), r = n.trim();
			if (!c && p === "[" && r === "\\]") {
				m = "\\]", T = !0;
				break;
			}
			if (k && n.trim() === k) {
				m = k, T = !0;
				break;
			}
			if (r === m) {
				T = !0;
				break;
			}
			if (!c && p === "[" && n.includes("\\]")) {
				T = !0;
				let e = n.indexOf("\\]");
				m = "\\]";
				let t = n.slice(0, e);
				t && (w += (w ? "\n" : "") + t), E = n.slice(e + m.length), D = C;
				break;
			}
			if (gp(n, m) !== -1) {
				T = !0;
				let e = gp(n, m), t = n.slice(0, e);
				t && (w += (w ? "\n" : "") + t), E = n.slice(e + m.length), D = C;
				break;
			}
			w += (w ? "\n" : "") + n;
		}
		if ((!s || c) && !T) return !1;
		let j = /^\s*!\[/.test(w);
		if (!(_ ? !j && kp(w) : p === "$$" ? !j : p === "[" ? op(w) : Nf(w))) return !1;
		if (a) return !0;
		g && n(o, g, r);
		let M = o.push("math_block", "math", 0);
		return M.content = ap(w), M.markup = p === "$$" ? "$$" : p === "[" ? "[]" : "\\[\\]", M.raw = `${p}${w}${w.startsWith("\n") ? "\n" : ""}${m}`, M.map = [r, C + 1], M.block = !0, M.loading = !T, o.line = C + 1, E.trim() && n(o, E, D), !0;
	};
	e.inline.ruler.before("escape", "math", r), e.block.ruler.before("lheading", "explicit_math_block", (e, t, n, r) => {
		let a = e, o = a.bMarks[t] + a.tShift[t], s = a.src.slice(o, a.eMarks[t]).trim();
		return !s.startsWith("$$") && !s.startsWith("\\[") ? !1 : i(e, t, n, r);
	}, { alt: [
		"paragraph",
		"reference",
		"blockquote",
		"list"
	] }), e.block.ruler.before("paragraph", "math_block", i, { alt: [
		"paragraph",
		"reference",
		"blockquote",
		"list"
	] });
}
function Rp(e) {
	let t = e.renderer.rules.image || function(e, t, n, r, i) {
		let a = e, o = i;
		return o.renderToken ? o.renderToken(a, t, n) : "";
	};
	e.renderer.rules.image = (e, n, r, i, a) => {
		let o = e;
		return o[n].attrSet?.("loading", "lazy"), t(o, n, r, i, a);
	}, e.renderer.rules.fence = e.renderer.rules.fence || ((t, n) => {
		let r = t[n], i = String(r.info ?? "").trim();
		return `<pre class="${i ? `language-${e.utils.escapeHtml(i.split(/\s+/g)[0])}` : ""}"><code>${e.utils.escapeHtml(String(r.content ?? ""))}</code></pre>`;
	});
}
var zp = /^<a[>\s]/i, Bp = /^<\/a\s*>/i, Vp = /[@:]|\/\/|\.\S/;
function Hp(e, t) {
	if (e?.type !== "inline") return !1;
	let n = e.children;
	if (!Array.isArray(n) || n.length === 0) return t.test(String(e.content ?? ""));
	let r = 0;
	for (let e = n.length - 1; e >= 0; e--) {
		let i = n[e];
		if (i?.type === "link_close") for (e--; e >= 0 && n[e]?.level !== i.level && n[e]?.type !== "link_open";) e--;
		else {
			if (i?.type === "html_inline") {
				let e = String(i.content ?? "");
				zp.test(e) && r > 0 && r--, Bp.test(e) && r++;
			}
			if (!(r > 0) && i?.type === "text" && t.test(String(i.content ?? ""))) return !0;
		}
	}
	return !1;
}
function Up(e) {
	let t = e.core?.ruler, n = t.getNamedRules?.().find((e) => e.name === "linkify")?.fn;
	if (typeof n != "function") return;
	let r = e.options.linkify ? e.linkify : void 0, i = r?.test, a = r?.match, o = r?.re && Object.getPrototypeOf(r.re), s, c = !1;
	t.at("linkify", (e) => {
		if (!e.md?.options?.linkify) return;
		let t = Array.isArray(e.tokens) ? e.tokens : [], r = e.md.linkify;
		if (!r || !t.some((e) => e?.type === "inline")) return;
		let l = r.re, u = l && Object.getPrototypeOf(l) === o && !Object.values(l).some((e) => typeof e == "function"), d = r.test === i && r.match === a;
		if (d && u && s !== l.cache) {
			s = l.cache;
			let { schema_names: e = [], tlds: t = [] } = l.opts;
			c = e.every((e) => e === "//" || e.endsWith(":")) && t.every((e) => /^[\p{L}\p{N}-]+$/u.test(e));
		}
		let f = !!d && !!u && c && (e.env?.__markstreamFinal !== !1 || !!l?.cache.link_fuzzy_search), p = t.filter((e) => {
			if (f && e?.type === "inline") {
				let t = e.children;
				if (Array.isArray(t) && t.length > 0) {
					if (!t.some((e) => e?.type === "text" && Vp.test(String(e.content ?? "")))) return !1;
				} else if (!Vp.test(String(e.content ?? ""))) return !1;
				f = !1;
			}
			return Hp(e, r);
		});
		if (p.length) return n(Object.assign(Object.create(Object.getPrototypeOf(e)), e, { tokens: p }));
	});
}
function Wp(e) {
	let t = e.inline.ruler, n = t.getNamedRules?.(), r = n?.find((e) => e.name === "link")?.fn, i = n?.find((e) => e.name === "image")?.fn;
	if (typeof r != "function" || typeof i != "function") return;
	let a = e.validateLink, o = e;
	o.__markstreamOriginalValidateLink = a, t.at("link", (...e) => {
		let t = e[0].md, n = t?.validateLink === a ? t.options?.validateLink : t?.validateLink;
		if (!t || typeof n != "function") return r(...e);
		let i = t.validateLink;
		t.validateLink = n;
		try {
			return r(...e);
		} finally {
			t.validateLink = i;
		}
	}), t.at("image", (...e) => {
		let t = e[0].md;
		if (!t) return i(...e);
		let n = t.validateLink;
		t.validateLink = a;
		try {
			return i(...e);
		} finally {
			t.validateLink = n;
		}
	});
}
function Gp(e = {}) {
	let t = e.markdownItOptions ?? {}, n = typeof t.experimental == "object" && t.experimental !== null ? t.experimental : {}, r = !Object.prototype.hasOwnProperty.call(t, "stream") || !!t.stream, i = Object.prototype.hasOwnProperty.call(t, "validateLink"), a = {
		stream: r,
		...n
	}, o = new sl({
		html: !0,
		linkify: !0,
		typographer: !0,
		...t,
		experimental: a
	}), s = "streamTailLocalPostBlockRules";
	if (!(Object.prototype.hasOwnProperty.call(t, s) || Object.prototype.hasOwnProperty.call(n, s)) && Object.prototype.hasOwnProperty.call(o.options, s) && (o.options[s] = !0), !i) {
		let e = (e) => !Ll(e, {
			tagName: "a",
			attrName: "href"
		});
		Fd(e), o.set({ validateLink: e });
	}
	return Wp(o), Up(o), (e.cjkFriendly ?? !0) && o.use(ct), (e.enableMath ?? !0) && Lp(o, { ...e.mathOptions ?? {} }), (e.enableContainers ?? !0) && Wl(o), e.enableFixIndentedCodeBlock !== !1 && ju(o), Yd(o), $d(o), Zd(o), rf(o), Rp(o), ku(o, { customHtmlTags: e.customHtmlTags }), o;
}
var Kp = /* @__PURE__ */ new Map();
function qp(e, t) {
	let n = t ? `${e}:::${t}` : e, r = Kp.get(n);
	if (!r && (r = new RegExp(e, t), Kp.set(n, r), Kp.size > 200)) {
		let e = Array.from(Kp.keys()).slice(0, 50);
		for (let t of e) Kp.delete(t);
	}
	return r.lastIndex = 0, r;
}
var Jp = /\S/, Yp = /^(?:<!doctype\s+html[^>]*>\s*)?<html(?:\s[^>]*)?>/i, Xp = /<\/html>\s*$/i, Zp = /^<\s*[!?]/, Qp = /^([A-Z][\w:-]*)/i, $p = /\/\s*>$/;
function em(e) {
	let t = e.search(Jp);
	if (t === -1 || e.charCodeAt(t) !== 60) return null;
	let n = e.trim();
	if (!n) return null;
	let r = Yp.test(n), i = Xp.test(n);
	return !r || !i ? null : [{
		type: "html_block",
		tag: "html",
		raw: e,
		content: e,
		loading: !1
	}];
}
function tm(e) {
	let t = e.raw;
	if (typeof t == "string") return t;
	let n = e.content;
	return typeof n == "string" ? n : "";
}
function nm(e, t) {
	if (e.type !== "html_block" || !t) return !1;
	let n = String(e.raw ?? e.content ?? "");
	return qp(String.raw`^\s*<\s*\/\s*${Gl(t)}\s*>\s*$`, "i").test(n);
}
var rm = /* @__PURE__ */ new Set([
	"iframe",
	"script",
	"style",
	"textarea",
	"title"
]);
function im(e, t, n) {
	if (!e || !t) return null;
	let r = t.toLowerCase(), i = (t) => {
		if (e.startsWith("<!--", t)) {
			let n = e.indexOf("-->", t + 4);
			return {
				closing: !1,
				end: n === -1 ? e.length : n + 3,
				selfClosing: !1,
				tag: ""
			};
		}
		if (e.startsWith("<![CDATA[", t)) {
			let n = e.indexOf("]]>", t + 9);
			return {
				closing: !1,
				end: n === -1 ? e.length : n + 3,
				selfClosing: !1,
				tag: ""
			};
		}
		let n = Kl(e, t);
		if (n === -1) return null;
		let r = n + 1, i = e.slice(t, r);
		if (Zp.test(i)) return {
			closing: !1,
			end: r,
			selfClosing: !1,
			tag: ""
		};
		let a = i.slice(1).trimStart(), o = a.startsWith("/");
		o && (a = a.slice(1).trimStart());
		let s = a.match(Qp);
		return s?.[1] ? {
			closing: o,
			end: r,
			selfClosing: $p.test(i),
			tag: s[1].toLowerCase()
		} : {
			closing: !1,
			end: t + 1,
			selfClosing: !1,
			tag: ""
		};
	}, a = (t, n) => {
		let r = qp(String.raw`<\s*\/\s*${Gl(t)}(?=\s|>)`, "gi");
		r.lastIndex = n;
		let a = r.exec(e);
		if (!a || a.index == null) return null;
		let o = i(a.index);
		return o ? {
			start: a.index,
			end: o.end
		} : null;
	}, o = -1, s = -1, c = Math.max(0, n);
	for (; c < e.length;) {
		let t = e.indexOf("<", c);
		if (t === -1) return null;
		let n = i(t);
		if (!n) return null;
		if (!n.closing && n.tag === r) {
			o = t, s = n.end - 1;
			break;
		}
		c = !n.closing && rm.has(n.tag) ? a(n.tag, n.end)?.end ?? e.length : n.end;
	}
	if (o === -1 || s === -1) return null;
	let l = e.slice(o, s + 1);
	if (_l.has(r) || $p.test(l)) return {
		raw: l,
		start: o,
		end: s + 1,
		closed: !0
	};
	if (rm.has(r)) {
		let t = a(r, s + 1);
		return t ? {
			raw: e.slice(o, t.end),
			start: o,
			end: t.end,
			closeStart: t.start,
			closed: !0
		} : {
			raw: e.slice(o),
			start: o,
			end: e.length,
			closed: !1
		};
	}
	let u = 1, d = s + 1;
	for (; d < e.length;) {
		let t = e.indexOf("<", d);
		if (t === -1) return {
			raw: e.slice(o),
			start: o,
			end: e.length,
			closed: !1
		};
		let n = i(t);
		if (!n) return null;
		if (n.closing && n.tag === r) {
			u--;
			let r = n.end;
			if (u === 0) return {
				raw: e.slice(o, r),
				start: o,
				end: r,
				closeStart: t,
				closed: !0
			};
			d = r;
		} else !n.closing && n.tag === r ? (!n.selfClosing && !_l.has(n.tag) && u++, d = n.end) : d = !n.closing && rm.has(n.tag) ? a(n.tag, n.end)?.end ?? e.length : n.end;
	}
	return {
		raw: e.slice(o),
		start: o,
		end: e.length,
		closed: !1
	};
}
function am(e, t) {
	if (!t) return 0;
	let n = 0, r = 0;
	for (; n < e.length && r < t.length;) if (e[n] === t[r]) n++, r++;
	else if (e[n] === "\r" || e[n] === "\n") n++;
	else return -1;
	return r === t.length ? n : -1;
}
function om(e, t, n) {
	return n ? e : `${e.replace(/<[^>]*$/, "")}\n</${t}>`;
}
function sm(e) {
	return e.replace(/\r\n/g, "\n").replace(/(^|\n)[ \t]{1,4}/g, "$1");
}
function cm(e, t, n) {
	return n ? e.includes(n, t) ? !0 : sm(e.slice(Math.max(0, t))).includes(sm(n)) : !1;
}
function lm(e, t) {
	let n = Math.max(0, t);
	for (; n < e.length && (e[n] === " " || e[n] === "	");) n++;
	return e[n] === "\r" ? (n++, e[n] === "\n" && n++, n) : e[n] === "\n" ? n + 1 : t;
}
function um(e, t) {
	let n = qp(String.raw`<\s*\/\s*${Gl(t)}(?=\s|>)`, "gi"), r = -1, i;
	for (; (i = n.exec(e)) !== null;) r = i.index;
	return r;
}
var dm = /^\s*(?:<!--|<!|<\?)/, fm = /^\s*<([A-Z][\w:-]*)/i, pm = /\/\s*>$/, mm = /<[^>]*$/;
function hm(e, t, n) {
	let r = t.toLowerCase(), i = qp(String.raw`^<\s*${r}(?=\s|>|/)`, "i"), a = qp(String.raw`^<\s*\/\s*${r}(?=\s|>)`, "i"), o = 0, s = Math.max(0, n);
	for (; s < e.length;) {
		let t = e.indexOf("<", s);
		if (t === -1) return -1;
		let n = e.slice(t);
		if (a.test(n)) {
			let e = Kl(n);
			if (e === -1) return -1;
			if (o === 0) return t + e + 1;
			o--, s = t + e + 1;
		} else if (i.test(n)) {
			let e = Kl(n);
			if (e === -1) return -1;
			let r = n.slice(0, e + 1);
			pm.test(r) || o++, s = t + e + 1;
		} else s = t + 1;
	}
	return -1;
}
function gm(e) {
	let t = String(e.content ?? "");
	if (dm.test(t)) return {
		type: "html_block",
		content: t,
		raw: t,
		tag: "",
		loading: !1
	};
	let n = (t.match(fm)?.[1] || "").toLowerCase();
	if (!n) return {
		type: "html_block",
		content: t,
		raw: t,
		tag: "",
		loading: !1
	};
	let r = Kl(t), i = r === -1 ? t : t.slice(0, r + 1), a = r !== -1 && pm.test(i), o = _l.has(n), s = ql(i), c = (r === -1 ? -1 : hm(t, n, r + 1)) !== -1, l = !(o || a || c);
	return {
		type: "html_block",
		content: l ? `${t.replace(mm, "")}\n</${n}>` : t,
		raw: t,
		tag: n,
		attrs: s.length ? s : void 0,
		loading: l
	};
}
function _m(e, t, n) {
	let r = Nu(n) ? n.sourceLineMapper : void 0;
	if (!r) return {
		startLine: e,
		endLine: t
	};
	let i = r(e), a = t > e ? r(t - 1).endLine : r(t).startLine;
	return {
		startLine: i.startLine,
		endLine: Math.max(i.startLine, a)
	};
}
function vm(e, t) {
	let n = Math.max(0, Math.min(e.length, Math.trunc(t))), r = 0;
	for (let t = 0; t < n; t++) e[t] === "\n" && r++;
	return r;
}
function ym(e, t, n) {
	let r = Math.max(0, Math.min(e.length, Math.trunc(t))), i = Math.max(r, Math.min(e.length, Math.trunc(n))), a = vm(e, r), o = vm(e, i);
	return i > r && e[i - 1] !== "\n" && o++, {
		startLine: a,
		endLine: o
	};
}
function bm(e, t, n, r) {
	let i = ym(e, t, n);
	return _m(i.startLine, i.endLine, r);
}
function xm(e, t) {
	let n = e?.map;
	if (!Array.isArray(n) || n.length < 2) return null;
	let r = Number(n[0]), i = Number(n[1]);
	return !Number.isFinite(r) || !Number.isFinite(i) ? null : _m(r, i, t);
}
function Y(e, t, n) {
	if (!n?.includeSourceMap) return e;
	let r = xm(t, n);
	if (!r) return e;
	if (e.sourceMap = r, e.type === "code_block") {
		let t = e;
		t.startLine = r.startLine, t.endLine = r.endLine;
	}
	return e;
}
function Sm(e, t, n, r) {
	if (!r?.includeSourceMap) return e;
	let i = t?.map;
	if (!Array.isArray(i) || i.length < 2) return e;
	let a = Number(i[0]), o = Number(i[1]), s = Number(n);
	return Number.isFinite(a) && Number.isFinite(o) && Number.isFinite(s) && (e.sourceMap = _m(a, Math.max(o, s), r)), e;
}
function Cm(e) {
	let t = Object.assign(Object.create(Object.getPrototypeOf(e)), e);
	return Array.isArray(e.attrs) && (t.attrs = e.attrs.map((e) => [...e])), Array.isArray(e.map) && (t.map = [...e.map]), Array.isArray(e.children) && (t.children = e.children.map((e) => Cm(e))), Pd(e, t), t;
}
function wm(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Tm(e, t, n) {
	for (let r of Reflect.ownKeys(e)) {
		let i = Object.getOwnPropertyDescriptor(e, r);
		if (!i || !("value" in i)) continue;
		let a = Object.getOwnPropertyDescriptor(t, r);
		(!a || "value" in a && a.writable !== !1) && (t[r] = Em(i.value, n));
	}
}
function Em(e, t = /* @__PURE__ */ new WeakMap()) {
	if (!e || typeof e != "object") return e;
	let n = e, r = t.get(n);
	if (r) return r;
	if (Array.isArray(e)) {
		let r = [];
		t.set(n, r);
		for (let n of e) r.push(Em(n, t));
		return r;
	}
	if (e instanceof Map) {
		let r = /* @__PURE__ */ new Map();
		t.set(n, r);
		for (let [n, i] of e) r.set(Em(n, t), Em(i, t));
		return r;
	}
	if (e instanceof Set) {
		let r = /* @__PURE__ */ new Set();
		t.set(n, r);
		for (let n of e) r.add(Em(n, t));
		return r;
	}
	if (e instanceof Date) {
		let r = new Date(e.getTime());
		return t.set(n, r), r;
	}
	if (e instanceof RegExp) {
		let r = new RegExp(e.source, e.flags);
		return r.lastIndex = e.lastIndex, t.set(n, r), r;
	}
	if (typeof URL < "u" && e instanceof URL) {
		let r = new URL(e.href);
		return t.set(n, r), Tm(n, r, t), r;
	}
	if (typeof URLSearchParams < "u" && e instanceof URLSearchParams) {
		let r = new URLSearchParams(e.toString());
		return t.set(n, r), Tm(n, r, t), r;
	}
	if (e instanceof Error) {
		let r, i = e.constructor;
		try {
			r = new i(e.message);
		} catch {
			r = Error(e.message);
		}
		return Object.setPrototypeOf(r, Object.getPrototypeOf(e)), t.set(n, r), Tm(n, r, t), r;
	}
	if (typeof Promise < "u" && e instanceof Promise || typeof Node < "u" && e instanceof Node) return t.set(n, e), e;
	if (!wm(e)) {
		let r = Object.create(Object.getPrototypeOf(e));
		return t.set(n, r), Tm(n, r, t), r;
	}
	let i = {};
	t.set(n, i);
	let a = e;
	for (let e of Object.keys(a)) i[e] = Em(a[e], t);
	return i;
}
function Dm(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = Object.getOwnPropertyDescriptor(e, t[n]);
		if (t[n] === "__proto__" || !r || !("value" in r) || r.writable !== !0 || r.configurable !== !0) return !1;
	}
	return !0;
}
function Om(e, t = !0) {
	let n = km(e, t);
	return Pd(e, n), n;
}
function km(e, t = !0) {
	if (!t) return Cm(e);
	let n = Reflect.ownKeys(e), r = Object.keys(e);
	if (n.length === r.length && Dm(e, r)) try {
		return Am(e, r, t);
	} catch {
		return jm(e, t);
	}
	return jm(e, t);
}
function Am(e, t, n) {
	let r = Object.getPrototypeOf(e), i = {}, a = /* @__PURE__ */ new WeakMap(), o = e.children, s = e.attrs, c = e.map, l = e;
	for (let e = 0; e < t.length; e++) {
		let r = t[e], u = l[r];
		if (r === "children" && Array.isArray(o)) {
			let e = Array(o.length);
			for (let t = 0; t < o.length; t++) e[t] = Om(o[t], n);
			i[r] = e;
		} else if (r === "attrs" && Array.isArray(s)) {
			let e = Array(s.length);
			for (let t = 0; t < s.length; t++) {
				let n = s[t];
				e[t] = [n[0], n[1]];
			}
			i[r] = e;
		} else i[r] = r === "map" && Array.isArray(c) ? [c[0], c[1]] : n && u && typeof u == "object" ? Em(u, a) : u;
	}
	return Object.setPrototypeOf(i, r), i;
}
function jm(e, t = !0) {
	let n = Object.create(Object.getPrototypeOf(e)), r = /* @__PURE__ */ new WeakMap();
	for (let i of Reflect.ownKeys(e)) {
		let a = Object.getOwnPropertyDescriptor(e, i);
		if (!a) continue;
		if (!("value" in a)) {
			Object.defineProperty(n, i, a);
			continue;
		}
		let o = a.value, s = o;
		i === "attrs" && Array.isArray(o) ? s = o.map((e) => [...e]) : i === "map" && Array.isArray(o) ? s = [...o] : i === "children" && Array.isArray(o) ? s = o.map((e) => Om(e, t)) : t && o && typeof o == "object" && (s = Em(o, r)), Object.defineProperty(n, i, {
			...a,
			value: s
		});
	}
	return n;
}
function Mm(e, t = !0) {
	return e.map((e) => Om(e, t));
}
function Nm(e, t) {
	let n = t - 1, r = 0;
	for (; n >= 0 && e[n] === "\\";) r++, n--;
	return r % 2 == 1;
}
function Pm(e) {
	return e === " " || e === "	";
}
function Fm(e, t) {
	return t === " " ? e + 1 : e + 4 - e % 4;
}
function Im(e) {
	let t = 0, n = 0;
	for (; t < e.length && Pm(e[t]);) n = Fm(n, e[t]), t++;
	return {
		index: t,
		column: n
	};
}
function Lm(e) {
	let t = Im(e);
	return t.column > 3 ? null : t;
}
function Rm(e) {
	let t = Lm(e);
	if (!t) return null;
	let n = t.index, r = e[n];
	if (r !== "`" && r !== "~") return null;
	let i = n;
	for (; i < e.length && e[i] === r;) i++;
	let a = i - n;
	if (a < 3) return null;
	let o = e.slice(i);
	return r === "`" && o.includes("`") ? null : {
		markerChar: r,
		markerLen: a,
		rest: o
	};
}
function zm(e) {
	let t = Lm(e);
	if (!t) return null;
	let n = e.slice(t.index), r = /^(?:[-+*]|\d{1,9}[.)])(?=[\t ]|$)/.exec(n)?.[0];
	if (!r) return null;
	let i = t.index + r.length, a = t.column + r.length;
	if (!Pm(e[i])) return null;
	for (; i < e.length && Pm(e[i]);) a = Fm(a, e[i]), i++;
	return {
		content: e.slice(i),
		contentIndent: a
	};
}
function Bm(e) {
	let t = e, n = !1;
	for (;;) {
		let e = Lm(t);
		if (!e) return n ? t : null;
		let r = e.index;
		if (t[r] !== ">") return n ? t : null;
		n = !0, r++, (t[r] === " " || t[r] === "	") && r++, t = t.slice(r);
	}
}
function Vm(e) {
	let t = Rm(e);
	if (t) return {
		...t,
		inBlockquote: !1,
		inList: !1,
		listIndent: 0
	};
	let n = Bm(e), r = n == null ? null : Rm(n);
	if (r) return {
		...r,
		inBlockquote: !0,
		inList: !1,
		listIndent: 0
	};
	let i = zm(e);
	if (!i) return null;
	let a = Rm(i.content);
	return a == null ? null : {
		...a,
		inBlockquote: !1,
		inList: !0,
		listIndent: i.contentIndent
	};
}
function Hm(e, t, n) {
	let r = t;
	for (; r < e.length && e[r] === n;) r++;
	return r - t;
}
function Um(e, t, n) {
	let r = t;
	for (; r < e.length;) {
		let t = e.indexOf("`", r);
		if (t === -1) return -1;
		let i = Hm(e, t, "`");
		if (i === n) return t;
		r = t + i;
	}
	return -1;
}
var Wm = ["$", "\\["], Gm = /(^|\r?\n)[\t ]*:::[\t ]*(?:warning|info|note|tip|danger|caution|error)(?=[\t ]|\r?\n|$)[^\r\n]*(?:\r?\n[\t ]*)*$/;
function Km() {
	return {
		fenceChar: "",
		fenceInBlockquote: !1,
		fenceInList: !1,
		fenceLen: 0,
		fenceListIndent: 0,
		inDollarMath: !1,
		inFence: !1,
		inMath: !1,
		listContentIndent: null,
		dollarMathOpenOffset: null,
		mathOpenOffset: null
	};
}
function qm(e) {
	return { ...e };
}
function Jm(e, t, n, r = oh(t).state, i = {
	lineOffset: 0,
	windowStart: 0
}) {
	e.tolerantMathBoundary = {
		explicitBracketMath: r,
		source: t,
		key: n,
		pendingCandidate: n === null && Mp(t, i),
		scanWindow: i
	};
}
function Ym(e) {
	return e.endsWith("$") || e.endsWith("\\");
}
function Xm(e) {
	let t = Math.max(e.lastIndexOf("\n") + 1, 0), n = e.slice(t).replace(/[\t ]+$/, "");
	return Wm.some((e) => n.endsWith(e));
}
function Zm(e, t) {
	return t ? !!(t.includes("$$") || t.includes("\\[") || e.endsWith("$") && t[0] === "$" || e.endsWith("\\") && t[0] === "[" || Xm(e) && /[\r\n]/.test(t)) : !1;
}
function Qm(e, t) {
	let n = !1, r = "", i = 0, a = !1, o = !1, s = 0, c = null, l = 0;
	for (; l < t;) {
		let u = e.indexOf("\n", l), d = u === -1 || u >= t ? t : u, f = e.slice(l, d), p = f.endsWith("\r") ? f.slice(0, -1) : f, m = Im(p), h = zm(p);
		n && a && p.trim() && Bm(p) == null && (n = !1, r = "", i = 0, a = !1, o = !1, s = 0), n && o && p.trim() && m.column < s && !h && (n = !1, r = "", i = 0, a = !1, o = !1, s = 0), h ? c = h.contentIndent : p.trim() && c != null && m.column < c && !n && (c = null);
		let g = Vm(p);
		if (g && (n ? g.markerChar === r && g.markerLen >= i && /^\s*$/.test(g.rest) && (n = !1, r = "", i = 0, a = !1, o = !1, s = 0) : (n = !0, r = g.markerChar, i = g.markerLen, a = g.inBlockquote, o = g.inList || c != null && !g.inBlockquote && m.column >= c, s = g.listIndent || c || 0)), u === -1 || u >= t) break;
		l = u + 1;
	}
	return n;
}
function $m(e, t) {
	let n = (e) => e === " " || e === "	", r = (e) => {
		let t = e.charCodeAt(0);
		return t >= 65 && t <= 90 || t >= 97 && t <= 122 || t >= 48 && t <= 57 || e === "_" || e === "-" || e === ":";
	}, i = (e) => {
		if (e[0] !== "<") return null;
		let t = 1;
		for (; t < e.length && n(e[t]);) t++;
		let i = e[t] === "/";
		if (i) for (t++; t < e.length && n(e[t]);) t++;
		let a = t;
		for (; t < e.length && r(e[t]);) t++;
		if (t === a) return null;
		let o = e.slice(a, t).toLowerCase();
		if (!vl.has(o)) return null;
		let s = e[t];
		if (s && s !== " " && s !== "	" && s !== ">" && s !== "/") return null;
		let c = Kl(e);
		if (c === -1) return null;
		let l = c - 1;
		for (; l >= 0 && n(e[l]);) l--;
		return {
			closing: i,
			tag: o,
			selfClosing: !i && e[l] === "/",
			after: e.slice(c + 1)
		};
	}, a = (e, t) => {
		let r = e.toLowerCase(), i = 0;
		for (; i < r.length;) {
			let e = r.indexOf("</", i);
			if (e === -1) return !1;
			for (i = e + 2; i < r.length && n(r[i]);) i++;
			if (r.startsWith(t, i)) {
				let e = r[i + t.length];
				if (!e || e === " " || e === "	" || e === ">") return !0;
			}
		}
		return !1;
	}, o = [], s = !1, c = !1, l = !1, u = 0;
	for (; u < t;) {
		let n = e.indexOf("\n", u), r = n === -1 || n >= t ? t : n, d = e.slice(u, r), f = d.endsWith("\r") ? d.slice(0, -1) : d, p = Lm(f);
		if (p) {
			let e = f.slice(p.index);
			if (s) s = !e.includes("-->");
			else if (c) c = !e.includes(">");
			else if (l) l = !e.includes("?>");
			else if (e.startsWith("<!--")) s = !e.includes("-->");
			else if (e.startsWith("<?")) l = !e.includes("?>");
			else if (e.startsWith("<!")) c = !e.includes(">");
			else {
				let t = i(e);
				if (t) {
					if (t.closing) {
						for (let e = o.length - 1; e >= 0; e--) if (o[e] === t.tag) {
							o.length = e;
							break;
						}
					} else t.selfClosing || a(t.after, t.tag) || o.push(t.tag);
				}
			}
		}
		if (n === -1 || n >= t) break;
		u = n + 1;
	}
	return s || c || l || o.length > 0;
}
function eh(e, t, n) {
	if (!n?.length) return !1;
	let r = new Set(Zl(n));
	if (!r.size) return !1;
	let i = (e) => {
		let t = e.charCodeAt(0);
		return t >= 65 && t <= 90 || t >= 97 && t <= 122 || t >= 48 && t <= 57 || e === "_" || e === "-" || e === ":";
	}, a = (e) => e === " " || e === "	", o = (e) => {
		if (e[0] !== "<") return null;
		let t = 1;
		for (; t < e.length && a(e[t]);) t++;
		let n = e[t] === "/";
		if (n) for (t++; t < e.length && a(e[t]);) t++;
		let o = t;
		for (; t < e.length && i(e[t]);) t++;
		if (t === o) return null;
		let s = e.slice(o, t).toLowerCase();
		if (!r.has(s)) return null;
		let c = e[t];
		if (c && c !== " " && c !== "	" && c !== ">" && c !== "/") return null;
		let l = e.indexOf(">", t);
		if (l === -1) return null;
		let u = l - 1;
		for (; u >= 0 && a(e[u]);) u--;
		return {
			closing: n,
			tag: s,
			selfClosing: !n && e[u] === "/",
			after: e.slice(l + 1)
		};
	}, s = (e, t) => {
		let n = e.toLowerCase(), r = 0;
		for (; r < n.length;) {
			let e = n.indexOf("</", r);
			if (e === -1) return !1;
			for (r = e + 2; r < n.length && a(n[r]);) r++;
			if (n.startsWith(t, r)) {
				let e = n[r + t.length];
				if (!e || e === " " || e === "	" || e === ">") return !0;
			}
		}
		return !1;
	}, c = [], l = 0;
	for (; l < t;) {
		let n = e.indexOf("\n", l), r = n === -1 || n >= t ? t : n, i = e.slice(l, r), a = i.endsWith("\r") ? i.slice(0, -1) : i, u = Lm(a);
		if (u) {
			let e = o(a.slice(u.index));
			if (e) {
				if (e.closing) {
					for (let t = c.length - 1; t >= 0; t--) if (c[t] === e.tag) {
						c.length = t;
						break;
					}
				} else e.selfClosing || s(e.after, e.tag) || c.push(e.tag);
			}
		}
		if (n === -1 || n >= t) break;
		l = n + 1;
	}
	return c.length > 0;
}
function th(e, t) {
	let n = Gm.exec(e);
	if (!n) return null;
	let r = n[1] ?? "", i = n.index + r.length, a = e.indexOf("\n", i), o = e.slice(i, a === -1 ? e.length : a);
	return !Lm(o.endsWith("\r") ? o.slice(0, -1) : o) || Qm(e, i) || $m(e, i) || eh(e, i, t) ? null : `${e.slice(0, n.index)}${r}`;
}
function nh(e) {
	e.inFence = !1, e.fenceChar = "", e.fenceLen = 0, e.fenceInBlockquote = !1, e.fenceInList = !1, e.fenceListIndent = 0;
}
function rh(e, t, n, r, i) {
	let a = 0, o = !1;
	for (; a < e.length;) {
		let s = a;
		if (t.inMath) {
			if (e.startsWith("\\]", a) && !Nm(e, s)) {
				r != null && i && n + a + 2 > r && (o = !0), t.inMath = !1, t.mathOpenOffset = null, a += 2;
				continue;
			}
			a++;
		} else if (t.inDollarMath) {
			if (e.startsWith("$$", a) && !Nm(e, s)) {
				r != null && i && n + a + 2 > r && (o = !0), t.inDollarMath = !1, t.dollarMathOpenOffset = null, a += 2;
				continue;
			}
			a++;
		} else if (e[a] === "`" && !Nm(e, s)) {
			let t = Hm(e, a, "`"), n = Um(e, a + t, t);
			if (n === -1) break;
			a = n + t;
		} else e.startsWith("\\[", a) && !Nm(e, s) ? (t.inMath = !0, t.mathOpenOffset = n + a, a += 2) : e.startsWith("$$", a) && !Nm(e, s) ? (t.inDollarMath = !0, t.dollarMathOpenOffset = n + a, a += 2) : a++;
	}
	return o;
}
function ih(e, t, n = !0) {
	let r = t.markdownIt;
	if (!Rf(r)) return e;
	let i = n ? t.pendingExplicitMathTail : void 0, a = i?.source === e ? i.state : i && t.sourceExtends(i.source, e) ? sh(i.state, e.slice(i.source.length), i.source.length - i.state.lineBuffer.length).state : oh(e).state;
	n && (t.pendingExplicitMathTail = {
		source: e,
		state: a
	});
	let { context: o } = a, s = o.inMath ? o.mathOpenOffset : o.inDollarMath ? o.dollarMathOpenOffset : null;
	if (s == null) return e;
	let c = e.slice(s + 2), l = e.lastIndexOf("\n", s - 1) + 1;
	if (e.slice(l, s).trim() !== "" && !/^\r?\n/.test(c) || /^\s*!\[/.test(c)) return e;
	let u = c.trim(), d = /^(?:[a-z]|pi)$/i.test(u);
	return Nf(c) && !d ? e : e.slice(0, s);
}
function ah(e, t, n, r, i) {
	let a = Im(e), o = zm(e);
	if (t.inFence && t.fenceInBlockquote && e.trim() && Bm(e) == null && nh(t), t.inFence && t.fenceInList && e.trim() && a.column < t.fenceListIndent && !o && nh(t), o ? t.listContentIndent = o.contentIndent : e.trim() && t.listContentIndent != null && a.column < t.listContentIndent && !t.inFence && (t.listContentIndent = null), !t.inMath && !t.inDollarMath) {
		let o = Vm(e);
		if (o) t.inFence ? o.markerChar === t.fenceChar && o.markerLen >= t.fenceLen && /^\s*$/.test(o.rest) && nh(t) : (t.inFence = !0, t.fenceChar = o.markerChar, t.fenceLen = o.markerLen, t.fenceInBlockquote = o.inBlockquote, t.fenceInList = o.inList || t.listContentIndent != null && !o.inBlockquote && a.column >= t.listContentIndent, t.fenceListIndent = o.listIndent || t.listContentIndent || 0);
		else if (!t.inFence) return rh(e, t, n, r, i);
	} else return rh(e, t, n, r, i);
	return !1;
}
function oh(e, t = Km(), n = null, r = !1, i = 0) {
	let a = qm(t), o = qm(t), s = "", c = !1, l = 0;
	for (; l < e.length;) {
		let t = e.indexOf("\n", l), u = t !== -1, d = u && t > l && e[t - 1] === "\r" ? t - 1 : u ? t : e.length, f = e.slice(l, d);
		ah(f, a, i + l, n, r) && (c = !0), u ? (o = qm(a), s = "") : s = f, l = u ? t + 1 : e.length;
	}
	return {
		closedOpenMath: c,
		state: {
			committedContext: o,
			context: a,
			lineBuffer: s
		}
	};
}
function sh(e, t, n = 0) {
	return t && !e.context.inMath && !e.context.inDollarMath && !e.context.inFence && !e.committedContext.inFence && !/[\\$`~\r\n]/.test(t) && (!e.lineBuffer.endsWith("\\") || t[0] !== "[" && t[0] !== "]") ? {
		closedOpenMath: !1,
		state: {
			committedContext: qm(e.committedContext),
			context: qm(e.context),
			lineBuffer: e.lineBuffer + t
		}
	} : oh(e.lineBuffer + t, e.committedContext, n + e.lineBuffer.length, e.context.inMath || e.context.inDollarMath, n);
}
function ch(e, t) {
	let n = e.markdownIt;
	if (!Rf(n) || typeof n.stream?.reset != "function") return;
	let r = e.tolerantMathBoundary;
	if (r?.source === t) return;
	let i = r ? e.sourceExtends(r.source, t) : !1, a = i && r ? t.slice(r.source.length) : "", o = i && r ? sh(r.explicitBracketMath, a, r.source.length - r.explicitBracketMath.lineBuffer.length) : oh(t), s = o.state, c = i && r ? o.closedOpenMath : !1;
	if (r && i && r.key === null && r.pendingCandidate === !1 && !c && !Zm(r.source, a) && !Ym(t)) {
		r.source = t, r.explicitBracketMath = s;
		return;
	}
	let l = i && r ? r.scanWindow : {
		lineOffset: 0,
		windowStart: 0
	}, u = Np(t, l);
	(r && (r && !i || r.key !== u || c) || !r && u) && e.resetStreamOnly(), Jm(e, t, u, s, l);
}
function lh(e) {
	let t = e.tolerantMathBoundary;
	return typeof t?.key == "string" && t.key.startsWith("pending:");
}
function uh(e) {
	let t = !1, n = "", r = 0, i = !1, a = !1, o = !1, s = 0, c = (e, s) => {
		let c = Vm(e);
		if (c) {
			t ? c.markerChar === n && c.markerLen >= r && /^\s*$/.test(c.rest) && (t = !1, n = "", r = 0) : (t = !0, n = c.markerChar, r = c.markerLen);
			return;
		}
		if (t) return;
		let l = 0;
		for (; l < e.length;) {
			if (i) {
				e.startsWith("$$", l) && !Nm(e, l) ? (i = !1, l += 2) : l++;
				continue;
			}
			if (a) {
				e.startsWith("\\]", l) && !Nm(e, l) ? (a = !1, l += 2) : l++;
				continue;
			}
			let t = e[l];
			if (t === "`") {
				let t = Hm(e, l, "`"), n = Um(e, l + t, t);
				if (n === -1) break;
				l = n + t;
			} else if (t === "\\") {
				let t = e[l + 1];
				t === "[" && !Nm(e, l) ? (a = !0, l += 2) : (t === "]" && Nm(e, l), l += 2);
			} else if (t === "$") {
				if (e[l + 1] === "$" && !Nm(e, l)) {
					i = !0, o = !1, l += 2;
					continue;
				}
				if (o) {
					o = !1, l++;
					continue;
				}
				let t = e[l + 1];
				(t === void 0 || t !== " " && t !== "	" && !/\d/.test(t)) && (o = !0), l++;
			} else l++;
		}
	};
	return {
		scanTo: (t) => {
			for (; s < t;) {
				let n = e.indexOf("\n", s), r = n === -1 || n >= t ? t : n, i = r > s && e[r - 1] === "\r" ? r - 1 : r;
				if (c(e.slice(s, i), s), n === -1 || n >= t) {
					s = t;
					break;
				}
				o = !1, s = n + 1;
			}
		},
		inMath: () => i || a || o
	};
}
function dh() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
function fh(e, t) {
	let n = t.__markstreamFinal === !0 ? "final" : "streaming", r = e.streamParseEnvs.get(n);
	r || (r = {}, e.streamParseEnvs.set(n, r));
	for (let e of Object.keys(r)) Object.prototype.hasOwnProperty.call(t, e) || delete r[e];
	return Object.assign(r, t), r;
}
function ph(e, t) {
	let n = e.markdownIt, r = n.stream, i = t.streamParse ?? "auto";
	return t.disableStreamParse !== !0 && n.__markstreamHasCustomParserExtensions === !1 && (i === !0 || i === "auto" && t.final !== !0) && r?.enabled === !0 && typeof r.parse == "function";
}
function mh(e, t) {
	let n = e.markdownIt, r = t.streamParse ?? "auto", i = n.stream;
	return t.final === !0 && r === "auto" && t.disableStreamParse !== !0 && n.__markstreamHasCustomParserExtensions === !1 && i?.enabled === !0 && typeof i.reset == "function";
}
function hh(e, t) {
	return mh(e, t) ? (e.resetForFinalAutoParse(), !0) : !1;
}
function gh(e) {
	return typeof e.preTransformTokens == "function" || typeof e.postTransformTokens == "function";
}
function _h(e, t) {
	let n = e?.map, r = t?.map;
	return n === r ? !0 : !Array.isArray(n) || !Array.isArray(r) ? !1 : n.length === r.length && n.every((e, t) => e === r[t]);
}
function vh(e, t) {
	return !!e && !!t && e.type === t.type && e.tag === t.tag && e.nesting === t.nesting && e.markup === t.markup && e.content === t.content && _h(e, t);
}
function yh(e, t) {
	return e[t]?.type === "paragraph_open" && e[t + 1]?.type === "inline" && e[t + 2]?.type === "paragraph_close";
}
function bh(e) {
	for (let t = 0; t + 5 < e.length; t++) if (yh(e, t) && yh(e, t + 3) && vh(e[t], e[t + 3]) && vh(e[t + 1], e[t + 4]) && vh(e[t + 2], e[t + 5])) return !0;
	return !1;
}
function xh(e, t, n) {
	return Rf(e) && Mp(t) && bh(n);
}
function Sh(e) {
	return e.topLevelStreamParseMode;
}
function Ch(e, t, n, r, i) {
	let a = e.markdownIt;
	if (r.customHtmlTags?.length && (n.__markstreamCustomHtmlTags = r.customHtmlTags), !ph(e, r)) return r.isFragment || (e.topLevelStreamParseMode = "sync"), a.parse(t, n);
	if (ch(e, t), lh(e)) return e.topLevelStreamParseMode = "sync", a.parse(t, n);
	e.markStreamParseStarted();
	let o = a.stream.parse(t, fh(e, n));
	if (xh(a, t, o)) return e.resetStreamOnly(), e.topLevelStreamParseMode = "sync", a.parse(t, n);
	if (e.topLevelStreamParseMode = a.stream?.stats?.()?.lastMode ?? "stream", !gh(r)) return o;
	if (!i?.recordTokenCloneMs) return Mm(o, !0);
	let s = dh(), c = Mm(o, !0);
	return i.recordTokenCloneMs(dh() - s), c;
}
var wh = /* @__PURE__ */ new Set([
	"code_inline",
	"em_close",
	"em_open",
	"emoji",
	"hardbreak",
	"html_block",
	"html_inline",
	"image",
	"ins_close",
	"ins_open",
	"link",
	"link_close",
	"link_open",
	"mark_close",
	"mark_open",
	"math_inline",
	"s_close",
	"s_open",
	"softbreak",
	"strong_close",
	"strong_open",
	"sub",
	"sup",
	"text"
]), Th = /* @__PURE__ */ new Map([
	["paragraph_open", "paragraph_close"],
	["heading_open", "heading_close"],
	["bullet_list_open", "bullet_list_close"],
	["ordered_list_open", "ordered_list_close"],
	["blockquote_open", "blockquote_close"],
	["table_open", "table_close"]
]), Eh = /* @__PURE__ */ new Set([
	"code_block",
	"fence",
	"hr",
	"html_block",
	"inline",
	"math_block"
]);
function Dh(e, t) {
	return e.every((e) => {
		if (!wh.has(e.type) || (e.type === "link" || e.type === "link_open" || e.type === "link_close") && !Id(t)) return !1;
		if (e.type === "link") {
			let t = Md(e);
			if (t !== "explicit" && t !== "linkify" && t !== "autolink") return !1;
		}
		if (e.type === "link_open" || e.type === "link_close") {
			let t = e.markup ?? "";
			if (t !== "" && t !== "linkify" && t !== "autolink") return !1;
		}
		let n = e.children;
		return !Array.isArray(n) || Dh(n, t);
	});
}
function Oh(e) {
	let t = Th.get(e);
	if (t) return t;
	let n = /^container_(.+)_open$/.exec(e);
	return n ? `container_${n[1]}_close` : void 0;
}
function kh(e, t, n = 0) {
	let r = [], i = !1, a = n;
	for (; a < e.length;) {
		let n = e[a];
		if (!n || n.level !== 0) return null;
		let o = Oh(n.type), s = a + 1;
		if (o) {
			if (n.nesting !== 1) return null;
			for (; s < e.length;) {
				let t = e[s];
				if (t.level === 0) {
					if (t.type !== o || t.nesting !== -1) return null;
					s++;
					break;
				}
				s++;
			}
			if (e[s - 1]?.type !== o) return null;
			if (n.type === "paragraph_open" || n.type === "heading_open") {
				if (s !== a + 3 || e[a + 1]?.type !== "inline") return null;
			} else i = !0;
		} else if (Eh.has(n.type)) {
			if (n.nesting !== 0) return null;
			i = !0;
		} else return null;
		for (let n = a; n < s; n++) {
			let r = e[n];
			if (r.type !== "inline") continue;
			let i = r.children;
			if (!Array.isArray(i) || !Dh(i, t)) return null;
		}
		r.push(a), a = s;
	}
	return {
		mixed: i,
		starts: r
	};
}
function Ah(e) {
	return /\r?\n[\t ]*\r?\n[\t ]*$/.test(e);
}
function jh(e) {
	return e.reuseStableTopLevelNodes === !0 && e.final !== !0 && !e.preTransformTokens && !e.postTransformTokens && !e.postTransformNodes && !e.customHtmlTags?.length && e.includeSourceMap !== !0;
}
function Mh(e, t) {
	let n = e?.map, r = t?.map;
	return n === r ? !0 : !Array.isArray(n) || !Array.isArray(r) ? !1 : n.length === r.length && n.every((e, t) => e === r[t]);
}
function Nh(e, t) {
	let n = e?.attrs, r = t?.attrs;
	if (n === r) return !0;
	if (!Array.isArray(n) || !Array.isArray(r) || n.length !== r.length) return !1;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], i = r[e];
		if (t[0] !== i[0] || t[1] !== i[1]) return !1;
	}
	return !0;
}
function Ph(e, t) {
	return !!e && !!t && e.type === t.type && e.tag === t.tag && e.nesting === t.nesting && e.level === t.level && e.markup === t.markup && e.content === t.content && e.info === t.info && Mh(e, t) && Nh(e, t);
}
function Fh(e, t, n, r, i, a, o, s = 0, c) {
	let l = r.starts;
	if (l.length === 0 || i.length !== l.length) {
		e.structuredStream = void 0;
		return;
	}
	let u = l.map((e, t) => {
		let r = l[t + 1] ?? n.length;
		return {
			firstToken: n[e],
			lastToken: n[r - 1],
			tokenCount: r - e
		};
	}), d = r.mixed ? Math.max(0, l.length - 1) : Ah(t) ? l.length : Math.max(0, l.length - 1), f = d - s - 1, p = f >= 0 ? o?.[f] : c;
	e.structuredStream = {
		groupBoundaries: u,
		groupStarts: l,
		tokenCount: n.length,
		tokens: n,
		mixed: r.mixed,
		source: t,
		nodes: i,
		linkifyDemotionContext: p,
		stableGroupCount: d,
		requireClosingStrong: a.requireClosingStrong,
		validateLink: a.validateLink
	};
}
function Ih(e, t, n, r) {
	if (e.tokens === t) return !0;
	let i = n.length - 1;
	for (let a = 0; a < r; a++) {
		let r = n[a], o = n[a + 1] ?? t.length, s = e.groupBoundaries[a];
		if (!s || s.tokenCount !== o - r || (s.firstToken !== t[r] || s.lastToken !== t[o - 1]) && (a >= i || !Ph(s.firstToken, t[r]) || !Ph(s.lastToken, t[o - 1]))) return !1;
	}
	return !0;
}
function Lh(e, t, n, r, i) {
	let a = r.disableStructuredReuse, o = ph(e, r) && jh(r);
	if (r.isFragment || (e.structuredReuseTailStart = void 0), !o) return a || (e.structuredStream = void 0), i.processTokens(n, r);
	if (a) return i.processTokens(n, r);
	let s = e.structuredStream, c = Sh(e), l = !!s && (c === "append" || c === "tail") && s.tokenCount !== void 0 && s.tokenCount <= n.length && n === s.tokens, u;
	if (l) {
		let e = kh(n, r.validateLink, s.tokenCount);
		u = e ? {
			starts: s.groupStarts.concat(e.starts),
			mixed: s.mixed || e.mixed
		} : kh(n, r.validateLink);
	} else u = kh(n, r.validateLink);
	if (!u) return e.structuredStream = void 0, i.processTokens(n, r);
	let d = u.starts, f = s && u.mixed ? Math.min(s.stableGroupCount, Math.max(0, s.groupBoundaries.length - 1)) : s?.stableGroupCount ?? 0;
	if (s && f > 0 && s.requireClosingStrong === r.requireClosingStrong && s.validateLink === r.validateLink && e.sourceExtends(s.source, t) && d.length >= f && (c === "append" || c === "tail") && Ih(s, n, d, f)) {
		let a = d[f] ?? n.length, o = {
			...r,
			linkifyDemotionSeedContext: s.linkifyDemotionContext
		}, c = i.processTokens(n.slice(a), o), l = d.length - f;
		if (c.length === l) {
			let a = s.nodes.slice(0, f).concat(c);
			return e.structuredReuseTailStart = f, i.recordReusedTopLevelNodes?.(f), Fh(e, t, n, u, a, r, o.linkifyDemotionResultContexts, f, s.linkifyDemotionContext), a;
		}
	}
	let p = i.processTokens(n, r);
	return Fh(e, t, n, u, p, r, r.linkifyDemotionResultContexts), p;
}
function Rh(e) {
	if (e.type !== "html_block" || String(e.tag ?? "").toLowerCase() !== "details") return !1;
	let t = String(e.raw ?? e.content ?? "");
	return /^\s*<details\b/i.test(t);
}
function zh(e) {
	if (e.type !== "html_block") return !1;
	let t = String(e.raw ?? e.content ?? "");
	return /^\s*<\/details\b/i.test(t);
}
function Bh(e, t) {
	return Iu(e, {
		final: t,
		requireClosingStrong: e.requireClosingStrong,
		customHtmlTags: e.customHtmlTags,
		validateLink: e.validateLink
	}, {
		disableStreamParse: !0,
		disableStructuredReuse: !0,
		isFragment: !0
	});
}
var Vh = /* @__PURE__ */ new Set([
	"admonition",
	"blockquote",
	"code_block",
	"definition_list",
	"footnote",
	"heading",
	"list",
	"math_block",
	"table",
	"thematic_break"
]), Hh = /(?:^|\n)\s{0,3}(?:#{1,6}\s+\S|[-+*]\s+\S|\d+[.)]\s+\S|>\s*\S|`{3,}|~{3,}|(?:\*{3,}|-{3,}|_{3,})(?:\s|$)|\|.*\|)/m, Uh = /(?:^|\n)(?: {4}|\t)(?![ \t]*<)\S/m;
function Wh(e) {
	return /\n\s*\n/.test(e) || Hh.test(e) || Uh.test(e);
}
function Gh(e) {
	if (e.length === 0) return !1;
	if (e.some((e) => Vh.has(String(e?.type ?? "").toLowerCase())) || e.some((e) => {
		if (e?.type !== "html_block") return !1;
		let t = e;
		return Array.isArray(t.children) && t.children.length > 0;
	}) || e.length > 1) return !0;
	let [t] = e;
	return !!(t && t.type === "paragraph");
}
function Kh(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		for (; /\s/.test(e[n] ?? "");) n++;
		if (n >= e.length) break;
		let r = e.slice(n).match(/^<([A-Z][\w:-]*)/i);
		if (!r?.[1]) return null;
		let i = im(e, r[1], n);
		if (!i || i.start !== n) return null;
		t.push(i.raw), n = i.end;
	}
	return t.length > 1 ? t : null;
}
function qh(e, t, n) {
	return e.trim() ? t.parseFragment(e, n) : [];
}
function Jh(e, t, n, r, i) {
	let a = n.customHtmlTags?.join("\0") ?? "", o = n.runtime, s = i ? o?.siblingHtmlChildren : void 0, c = s && s.final === r && s.customHtmlTags === a && s.requireClosingStrong === n.requireClosingStrong && s.validateLink === n.validateLink, l = e.map((e, r) => c && s.blocks[r] === e ? s.children[r] : qh(e, t, n));
	return i && o && (o.siblingHtmlChildren = {
		blocks: e,
		children: l,
		customHtmlTags: a,
		final: r,
		requireClosingStrong: n.requireClosingStrong,
		validateLink: n.validateLink
	}), l.flat();
}
function Yh(e, t, n, r) {
	return e.map((e) => {
		if (e?.type !== "html_block") return e;
		let i = e, a = String(i.tag ?? "").toLowerCase();
		if (!a || a === "details" || wl.has(a) || Array.isArray(i.children)) return e;
		let o = String(e.raw ?? i.content ?? "");
		if (!o) return e;
		let s = Kl(o);
		if (s === -1) return e;
		let c = im(o, a, 0), l = c?.closeStart ?? -1, u = c?.closed === !0 && l >= s + 1, d = u ? o.slice(s + 1, l) : o.slice(s + 1);
		if (!d.trim() || !Wh(d)) return e;
		let f = Bh(n, r), p = u ? null : Kh(d), m = !n.isFragment && typeof n.preTransformTokens != "function" && typeof n.postTransformTokens != "function" && typeof n.postTransformNodes != "function" && t.markdownIt.__markstreamHasCustomParserExtensions === !1 && Id(n.validateLink), h = p ? Jh(p, t, f, r, m) : qh(d, t, f);
		return Gh(h) && (i.children = h), e;
	});
}
function Xh(e, t = 0) {
	for (let n = t; n < e.length; n++) if (e[n]?.type === "html_block") return !0;
	return !1;
}
function Zh(e, t, n) {
	let r = qh(e, t, n), i = r[0];
	return r.length === 1 && i?.type === "paragraph" && Array.isArray(i.children) ? i.children : r;
}
function Qh(e, t, n) {
	let r = gm({ content: e }), i = Kl(e), a = um(e, "summary");
	if (i !== -1 && a !== -1 && a >= i + 1) {
		let o = Zh(e.slice(i + 1, a), t, n);
		o.length > 0 && (r.children = o);
	}
	return r.raw = e, r;
}
function $h(e, t, n) {
	let r = Kl(e);
	if (r === -1) return [];
	let i = e.slice(r + 1);
	if (!i.trim()) return [];
	let a = im(i, "summary", 0);
	if (!a) return qh(i, t, n);
	let o = i.slice(0, a.start), s = i.slice(a.end);
	return [
		...qh(o, t, n),
		Qh(a.raw, t, n),
		...qh(s, t, n)
	];
}
function eg(e, t, n, r, i, a = 0) {
	let o = [], s = a;
	for (let a = 0; a < e.length; a++) {
		let c = e[a], l = tm(c), u = -1;
		if (l && (u = t.indexOf(l, s), u !== -1 && (s = u + l.length)), !Rh(c)) {
			o.push(c);
			continue;
		}
		let d = String(c.raw ?? tm(c) ?? ""), f = u === -1 ? t.indexOf(d, Math.max(0, s - d.length)) : u;
		if (f === -1) {
			o.push(c);
			continue;
		}
		let p = 1, m = -1;
		for (let t = a + 1; t < e.length; t++) {
			let n = e[t];
			if (Rh(n)) p++;
			else if (zh(n) && (p--, p === 0)) {
				m = t;
				break;
			}
		}
		let h = im(t, "details", f), g = m === -1 && h?.closed === !0, _ = g ? (() => {
			let e = um(d, "details");
			return e === -1 ? d : d.slice(0, e);
		})() : d, v = m === -1 ? "</details>" : String(e[m].raw ?? tm(e[m]) ?? "</details>"), y = g || m !== -1 && h?.closed === !0, b = v.replace(/[\t\r\n ]+$/, ""), x = y ? (() => {
			let e = (h?.raw ?? "").lastIndexOf(b);
			return e === -1 ? t.length : f + e;
		})() : t.length, S = Kl(d), C = S === -1 ? f + d.length : f + S + 1, w = t.slice(C, x === -1 ? t.length : x), T = x + b.length, E = y ? Math.max(x + v.length, lm(t, T)) : t.length, D = y ? t.slice(x, E) : v, O = y ? t.slice(f, E) : t.slice(f), k = jh(r) && (r.runtime?.structuredReuseTailStart ?? 0) > 0 ? r.runtime?.detailsStitchCache : void 0, A = k?.get(c);
		if (A && A.openRaw === d && A.explicitClose === y && A.closeSliceEnd === E && A.middleSource === w) {
			if (o.push(A.node), s = y ? E : t.length, m === -1 && !g) break;
			m !== -1 && (a = m);
			continue;
		}
		let [j] = eg(g ? [] : m === -1 ? e.slice(a + 1) : e.slice(a + 1, m), t, n, r, i, f + d.length), M = $h(_, n, Bh(r, i)), ee = j, N = j[0];
		if (!M.some((e) => {
			let t = e;
			return t?.type === "html_block" && String(t.tag ?? "").toLowerCase() === "summary";
		})) {
			if (N?.type === "html_block" && String(N.tag ?? "").toLowerCase() === "summary" && !Array.isArray(N.children)) ee = [Qh(String(N.raw ?? N.content ?? ""), n, Bh(r, i)), ...j.slice(1)];
			else if (S !== -1) {
				let e = im(t, "summary", f + S + 1);
				if (e && e.closed) {
					let a = t.slice(f + S + 1, e.start);
					/^[\t \r\n]*$/.test(a) && (M = [Qh(e.raw, n, Bh(r, i)), ...M]);
				}
			}
		}
		let te = n.markdownIt.parse(w, { __markstreamFinal: i }), P = n.markdownIt.renderer.render(te, n.markdownIt.options, { __markstreamFinal: i }), ne = S === -1 ? d : t.slice(f, f + S + 1), F = {
			...c,
			tag: "details",
			attrs: ql(d.slice(0, S + 1)),
			raw: O,
			content: `${ne}${P}${D}`,
			children: [...M, ...ee],
			loading: !i && !y
		};
		if (r.includeSourceMap && (F.sourceMap = bm(t, f, y ? E : t.length, r)), k && y && k.set(c, {
			openRaw: d,
			explicitClose: y,
			closeSliceEnd: E,
			middleSource: w,
			node: F
		}), o.push(F), s = y ? E : t.length, m === -1 && !g) break;
		m !== -1 && (a = m);
	}
	return [o, s];
}
function tg(e, t, n, r, i) {
	if (!t) return -1;
	let a = i.getInternalNodeSourceRange(e)?.start ?? -1, o = a >= r && n.startsWith(t, a);
	return e?.type === "html_block" ? o && a === r ? a : n.indexOf(t, r) : a < 0 ? n.indexOf(t, r) : o ? a : -1;
}
function ng(e, t, n, r, i, a = 0) {
	if (!n) return e;
	let o = e.slice(), s = a;
	for (let e = 0; e < o.length; e++) {
		let a = o[e], c = tm(a), l = tg(a, c, n, s, r);
		if (a?.type !== "html_block") {
			l !== -1 && (s = l + c.length);
			continue;
		}
		let u = String(a.tag ?? "").toLowerCase();
		if (!u) continue;
		if (u === "details") {
			l !== -1 && (s = l + c.length);
			continue;
		}
		let d = im(n, u, l === -1 ? s : l);
		if (!d) continue;
		s = d.end;
		let f = String(a.content ?? c), p = String(a.raw ?? f), m = l + p.length;
		if (l !== -1 && d.end < m && n.slice(l, m) === p) {
			s = m, i?.includeSourceMap && (a.sourceMap = bm(n, l, m, i));
			continue;
		}
		let h = om(d.raw, u, d.closed), g = !t && !d.closed, _ = f !== h || p !== d.raw || !!a.loading !== g, v = Kl(d.raw), y = v === -1 ? "" : d.raw.slice(0, v + 1), b = y ? ql(y) : [];
		if (a.content = h, a.raw = d.raw, a.loading = g, a.attrs = b.length ? b : void 0, i?.includeSourceMap && (a.sourceMap = bm(n, d.start, d.end, i)), !_) continue;
		let x = am(d.raw, p);
		x === -1 && (x = 0);
		let S = e + 1;
		for (; S < o.length;) {
			if (d.closed && nm(o[S], u)) {
				o.splice(S, 1);
				continue;
			}
			let e = tm(o[S]);
			if (!e) break;
			let t = d.raw.indexOf(e, x);
			if (t === -1) {
				if (cm(n, d.end, e)) break;
				let t = r.getInternalNodeSourceRange(o[S]);
				if (!t) break;
				if (t.start >= d.start && t.end <= d.end) {
					o.splice(S, 1);
					continue;
				}
				break;
			}
			x = t + e.length, o.splice(S, 1);
		}
	}
	return o;
}
function rg(e) {
	let t = e.meta ?? {};
	return {
		type: "checkbox",
		checked: t.checked === !0,
		raw: t.checked ? "[x]" : "[ ]"
	};
}
function ig(e) {
	let t = e, n = t.attrGet ? t.attrGet("checked") : void 0, r = n === "" || n === "true";
	return {
		type: "checkbox_input",
		checked: r,
		raw: r ? "[x]" : "[ ]"
	};
}
function ag(e) {
	let t = String(e.content ?? "");
	return {
		type: "emoji",
		name: t,
		markup: String(e.markup ?? ""),
		raw: `:${t}:`
	};
}
function og(e, t, n, r, i = !1) {
	let a = "", o = t + 1, s = 1, c = [];
	for (; o < e.length;) {
		if (e[o].type === n) {
			if (s === 1) break;
			s--;
		}
		r && e[o].type === r && s++;
		let t = e[o];
		a += String(i ? e[o].content ?? t.text ?? "" : e[o].content ?? ""), c.push(e[o]), o++;
	}
	return {
		content: a,
		innerTokens: c,
		nextIndex: o < e.length ? o + 1 : e.length
	};
}
function sg(e, t, n, r) {
	let i = [], { content: a, innerTokens: o, nextIndex: s } = og(e, t, "em_close", void 0, !0);
	return i.push(...n(o, void 0, void 0, r)), {
		node: {
			type: "emphasis",
			children: i,
			raw: `*${a}*`
		},
		nextIndex: s
	};
}
function cg(e) {
	return qp(`(?:^|\\r\\n|\\n|\\r) {0,3}${e}+[ \\t]*$`);
}
var lg = [
	"diff ",
	"index ",
	"--- ",
	"+++ ",
	"@@ "
], ug = /\r?\n/;
function dg(e) {
	let t = String(e ?? "");
	return t ? lg.some((e) => e.startsWith(t) || t.startsWith(e)) : !1;
}
function fg(e, t, n, r) {
	n.length > 0 && e.push(...n), r.length > 0 && t.push(...r), n.length = 0, r.length = 0;
}
function pg(e, t) {
	return !t && e.startsWith(" ") && !e.startsWith("  ") ? ` ${e}` : e;
}
function mg(e, t) {
	let n = [], r = [], i = [], a = [], o = e.split(ug), s = /\r?\n$/.test(e), c = o.some((e) => e.startsWith("diff ") || e.startsWith("--- ") || e.startsWith("+++ ") || e.startsWith("@@ ")), l = (e) => {
		let t = e;
		if (!lg.some((e) => t.startsWith(e))) {
			if (t.startsWith("-")) {
				let e = t.slice(1);
				i.push(pg(e, c));
			} else if (t.startsWith("+")) {
				let e = t.slice(1);
				a.push(pg(e, c));
			} else {
				fg(n, r, i, a);
				let e = c && t.startsWith(" ") ? t.slice(1) : t;
				n.push(e), r.push(e);
			}
		}
	}, u = s ? Math.max(0, o.length - 1) : o.length;
	for (let e = 0; e < u; e++) {
		let n = o[e] ?? "";
		(t || s || e !== u - 1 || !dg(n)) && l(n);
	}
	(t || i.length > 0 || a.length > 0) && fg(n, r, i, a);
	let d = n.join("\n"), f = r.join("\n");
	return {
		original: t && s && d ? `${d}\n` : d,
		updated: t && s && f ? `${f}\n` : f
	};
}
function hg(e) {
	let t = Array.isArray(e.map) && e.map.length === 2, n = e.meta ?? {}, r = typeof n.closed == "boolean" ? n.closed : void 0, i = r === !0 || r !== !1 && t, a = String(e.info ?? ""), o = a.startsWith("diff"), s = o ? (() => {
		let e = a, t = e.indexOf(" ");
		return t === -1 ? "" : String(e.slice(t + 1) ?? "");
	})() : a, c = String(e.content ?? "");
	if (!i && e.markup) {
		let t = e.markup[0], n = cg(t);
		n.test(c) && (c = c.replace(n, ""));
	}
	if (o) {
		let { original: e, updated: n } = mg(c, i === !0);
		return {
			type: "code_block",
			language: s,
			code: String(n ?? ""),
			raw: String(c ?? ""),
			diff: o,
			loading: r === !0 ? !1 : r === !1 || !t,
			originalCode: e,
			updatedCode: n
		};
	}
	return {
		type: "code_block",
		language: s,
		code: String(c ?? ""),
		raw: String(c ?? ""),
		diff: o,
		loading: r === !0 ? !1 : r === !1 || !t
	};
}
function gg(e) {
	let t = e.meta ?? {};
	return {
		type: "footnote_reference",
		id: String(t.label ?? ""),
		raw: `[^${String(t.label ?? "")}]`
	};
}
function _g() {
	return {
		type: "hardbreak",
		raw: "\\\n"
	};
}
function vg(e, t, n, r) {
	let i = [], { content: a, innerTokens: o, nextIndex: s } = og(e, t, "mark_close");
	return i.push(...n(o, void 0, void 0, r)), {
		node: {
			type: "highlight",
			children: i,
			raw: `==${a}==`
		},
		nextIndex: s
	};
}
function yg(e) {
	let t = e?.customHtmlTags;
	if (!Array.isArray(t) || t.length === 0) return yl;
	let n = new Set(yl);
	for (let e of Zl(t)) e && n.add(e);
	return n;
}
var bg = null, xg = /* @__PURE__ */ new WeakMap();
function Sg() {
	return bg ||= {
		customTagSet: null,
		allowedTagSet: yg()
	}, bg;
}
function Cg(e) {
	let t = e.match(/^<\s*(?:\/\s*)?([\w-]+)/);
	return t ? t[1].toLowerCase() : "";
}
function wg(e) {
	return /^<\s*\//.test(e);
}
function Tg(e, t) {
	return /\/\s*>\s*$/.test(t) || _l.has(e);
}
function Eg(e) {
	if (!e || e.length === 0) return Sg();
	let t = xg.get(e);
	if (t) return t;
	let n = e.map(Xl).filter(Boolean);
	if (!n.length) {
		let t = Sg();
		return xg.set(e, t), t;
	}
	let r = {
		customTagSet: new Set(n),
		allowedTagSet: yg({ customHtmlTags: e })
	};
	return xg.set(e, r), r;
}
function Dg(e) {
	let t = e, n = t.raw ?? t.content ?? t.markup ?? "";
	return String(n ?? "");
}
function Og(e) {
	let t = e.meta, n = t?.markstreamCustomHtmlRaw, r = t?.markstreamCustomHtmlInner;
	return typeof n == "string" && typeof r == "string" ? {
		raw: n,
		inner: r
	} : null;
}
function kg(e, t) {
	let n = t.toLowerCase();
	for (let t = e.length - 1; t >= 0; t--) {
		let [r, i] = e[t];
		if (String(r).toLowerCase() === n) return i;
	}
}
function Ag(e, t, n) {
	let r = e.slice();
	return kg(r, "href") || r.push(["href", t]), n != null && !kg(r, "title") && r.push(["title", n]), r;
}
function jg(e) {
	return e.map(Dg).join("");
}
function Mg(e) {
	let t = [], n = (e) => {
		let n = String(e ?? "");
		if (!n) return;
		let r = t[t.length - 1];
		r?.type === "text" ? (r.content = `${r.content}${n}`, r.raw = `${r.raw}${n}`) : t.push({
			type: "text",
			content: n,
			raw: n
		});
	};
	for (let r of e) r && (r.type === "reference" || r.type === "footnote_reference" ? n(String(r.raw ?? "")) : "children" in r && Array.isArray(r.children) ? t.push({
		...r,
		children: Mg(r.children)
	}) : t.push(r));
	return t;
}
function Ng(e, t, n) {
	let r = 0;
	for (let i = t; i < e.length; i++) {
		let t = e[i];
		if (t.type !== "html_inline") continue;
		let a = String(t.content ?? ""), o = Cg(a), s = wg(a), c = Tg(o, a);
		if (!s && !c && o === n) r++;
		else if (s && o === n) {
			if (r === 0) return i;
			r--;
		}
	}
	return -1;
}
function Pg(e, t, n) {
	let r = [e[t]], i = [], a = t + 1, o = !1, s = n ? Ng(e, t + 1, n) : -1;
	return s === -1 ? (i = e.slice(t + 1), i.length && r.push(...i), a = e.length) : (i = e.slice(t + 1, s), r.push(...i, e[s]), a = s + 1, o = !0), {
		closed: o,
		html: jg(r),
		innerTokens: i,
		nextIndex: a
	};
}
function Fg(e, t, n, r, i, a, o) {
	let s = String(e.content ?? ""), c = Cg(s), { customTagSet: l, allowedTagSet: u } = Eg(o?.customHtmlTags);
	if (!c) return [{
		type: "inline_code",
		code: s,
		raw: s
	}, n + 1];
	if (!u.has(c) && !Pg(t, n, c).closed) {
		let t = Dg(e);
		return [{
			type: "text",
			content: t,
			raw: t
		}, n + 1];
	}
	if (c === "br") return [{
		type: "hardbreak",
		raw: s
	}, n + 1];
	let d = wg(s), f = Tg(c, s);
	if (d) return [{
		type: "html_inline",
		tag: c,
		content: s,
		children: [],
		raw: s,
		loading: !1
	}, n + 1];
	if (c === "a") {
		let e = Pg(t, n, c), l = ql(s), u = e.innerTokens, d = String(kg(l, "href") ?? ""), f = kg(l, "title"), p = f == null ? null : String(f), m = Ag(l, d, p), h = Mg(u.length ? r(u, i, a, o) : []), g = u.length ? jg(u) : d || "";
		return !h.length && g && h.push({
			type: "text",
			content: g,
			raw: g
		}), [{
			type: "link",
			href: d,
			title: p,
			text: g,
			attrs: m,
			children: h,
			loading: !e.closed,
			raw: e.html || s,
			markup: "html"
		}, e.nextIndex];
	}
	if (f) return [{
		type: l?.has(c) ? c : "html_inline",
		tag: c,
		content: s,
		children: [],
		raw: s,
		loading: !1
	}, n + 1];
	let p = Pg(t, n, c);
	if (c === "p" || c === "div") return [{
		type: "paragraph",
		children: Mg(p.innerTokens.length ? r(p.innerTokens, i, a, o) : []),
		raw: p.html
	}, p.nextIndex];
	let m = Mg(p.innerTokens.length ? r(p.innerTokens, i, a, o) : []), h = p.html || s, g = !p.closed, _ = !1;
	if (!p.closed) {
		let e = `</${c}>`;
		h.toLowerCase().includes(e.toLowerCase()) || (h += e), _ = !0, g = !0;
	}
	let v = [], y = /\s([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, b;
	for (; (b = y.exec(s)) !== null;) {
		let e = b[1], t = b[2] || b[3] || b[4] || "";
		v.push([e, t]);
	}
	if (l?.has(c)) {
		let t = Og(e);
		return [{
			type: c,
			tag: c,
			attrs: v,
			content: t ? t.inner : p.innerTokens.length ? jg(p.innerTokens) : "",
			children: p.innerTokens.length ? r(p.innerTokens, i, a, o) : [],
			raw: t?.raw ?? h,
			loading: e.loading || g,
			autoClosed: _
		}, p.nextIndex];
	}
	return [{
		type: "html_inline",
		tag: c,
		attrs: v,
		content: h,
		children: m,
		raw: h,
		loading: g,
		autoClosed: _
	}, p.nextIndex];
}
function Ig(e) {
	let t = String(e.content ?? "");
	return {
		type: "inline_code",
		code: t,
		raw: t
	};
}
function Lg(e, t, n, r) {
	let i = [], { content: a, innerTokens: o, nextIndex: s } = og(e, t, "ins_close");
	return i.push(...n(o, void 0, void 0, r)), {
		node: {
			type: "insert",
			children: i,
			raw: `++${String(a)}++`
		},
		nextIndex: s
	};
}
function Rg(e) {
	if (e.type === "math_inline") {
		if (e.raw) return String(e.raw);
		let t = e.markup === "$$" ? "$$" : "$";
		return `${t}${String(e.content ?? "")}${t}`;
	}
	return Array.isArray(e.children) && e.children.length > 0 ? e.children.map((e) => Rg(e)).join("") : String(e.content ?? "");
}
function zg(e) {
	return !e || !Array.isArray(e.children) || e.children.length === 0 ? "" : e.children.map((e) => Rg(e)).join("");
}
function Bg(e, t = !1) {
	let n = e.attrs ?? [], r = null;
	if ((!n || n.length === 0) && Array.isArray(e.children)) for (let t of e.children) {
		let e = t.attrs;
		if (Array.isArray(e) && e.length > 0) {
			n = e, r = t;
			break;
		}
	}
	let i = String(n.find((e) => e[0] === "src")?.[1] ?? ""), a = n.find((e) => e[0] === "alt")?.[1], o = zg(r ?? e), s = "";
	o ? s = o : a != null && String(a).length > 0 ? s = String(a) : r?.content != null && String(r.content).length > 0 ? s = String(r.content) : Array.isArray(r?.children) && r.children[0]?.content ? s = String(r.children[0].content) : Array.isArray(e.children) && e.children[0]?.content ? s = String(e.children[0].content) : e.content != null && String(e.content).length > 0 && (s = String(e.content));
	let c = n.find((e) => e[0] === "title")?.[1] ?? null, l = c === null ? null : String(c), u = String(e.content ?? "");
	return {
		type: "image",
		src: i,
		alt: s,
		title: l,
		raw: u,
		loading: t
	};
}
function Vg(e) {
	let t = [];
	if (!Array.isArray(e)) return t;
	for (let n of e) {
		let e = n?.[0];
		e && t.push([String(e), String(n?.[1] ?? "")]);
	}
	return t;
}
function Hg(e, t) {
	let n = t.toLowerCase();
	for (let t = e.length - 1; t >= 0; t--) {
		let [r, i] = e[t];
		if (String(r).toLowerCase() === n) return i;
	}
}
function Ug(e, t, n) {
	let r = e.slice();
	return Hg(r, "href") || r.push(["href", t]), n != null && !Hg(r, "title") && r.push(["title", n]), r;
}
function Wg(e, t, n, r) {
	let i = e[t], a = Vg(i.attrs), o = String(Hg(a, "href") ?? ""), s = Hg(a, "title"), c = s == null ? null : String(s), l = Ug(a, o, c), u = t + 1, d = [], f = !0;
	for (; u < e.length && e[u].type !== "link_close";) d.push(e[u]), u++;
	e[u]?.type === "link_close" && (f = !1);
	let p = d, m = d[d.length - 1];
	if (Nu(r) && r.insideStrong && m?.type === "text" && String(m.content ?? "").endsWith("**") && !d.some((e) => e.type === "strong_open")) {
		let e = String(m.content ?? ""), t = String(m.raw ?? e), n = Cm(m);
		n.content = e.slice(0, -2), n.raw = t.replace(/\*\*$/, ""), p = d.slice(), p[p.length - 1] = n;
	}
	let h = n(p, void 0, void 0, r), g = h.map((e) => {
		let t = e;
		return "content" in e ? String(t.content ?? "") : String(t.raw ?? "");
	}).join("");
	return {
		node: {
			type: "link",
			href: o,
			title: c,
			text: g,
			children: h,
			raw: String(`[${g}](${o}${c ? ` "${c}"` : ""})`),
			loading: f,
			attrs: l,
			markup: Nd(i)
		},
		nextIndex: u < e.length ? u + 1 : e.length
	};
}
var Gg = /\\([\\()[\]`$|*_\-!])/g, Kg = /* @__PURE__ */ new Set([
	"\\",
	"(",
	")",
	"[",
	"]",
	"`",
	"$",
	"|",
	"*",
	"_",
	"-",
	"!"
]), qg = 1, Jg = 2, Yg = 4, Xg = 8, Zg = 16, Qg = 32, $g = 64, e_ = 128, t_ = 256, n_ = 512, r_ = 1024, i_ = 1982;
function a_(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) switch (e.charCodeAt(n)) {
		case 33:
			t |= e_;
			break;
		case 36:
			t |= t_;
			break;
		case 40:
			t |= r_;
			break;
		case 42:
			t |= Jg;
			break;
		case 91:
			t |= Qg;
			break;
		case 92:
			t |= qg;
			break;
		case 93:
			t |= $g;
			break;
		case 95:
			t |= Yg;
			break;
		case 96:
			t |= Zg;
			break;
		case 124:
			t |= n_;
			break;
		case 126: t |= Xg;
	}
	return t;
}
function o_(e) {
	let t = "", n = 0;
	for (; n < e.length;) {
		if (e[n] !== "\\") {
			t += e[n], n++;
			continue;
		}
		let r = 0;
		for (; n + r < e.length && e[n + r] === "\\";) r++;
		let i = e[n + r];
		if (t += "\\".repeat(Math.floor(r / 2)), r % 2 == 1) {
			if (i && Kg.has(i)) {
				t += i, n += r + 1;
				continue;
			}
			t += "\\";
		}
		n += r;
	}
	return t;
}
function s_(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = e[r + 1];
		if (i === "\\" && a && Kg.has(a)) {
			if (n === t) return r + 1;
			n++, r++;
		} else {
			if (n === t) return r;
			n++;
		}
	}
	return -1;
}
function c_(e, t, n) {
	let r = s_(e, t);
	if (r === -1 || n && e[r] !== n) return !1;
	let i = 0;
	for (let t = r - 1; t >= 0 && e[t] === "\\"; t--) i++;
	return i % 2 == 1;
}
function l_(e, t) {
	if (!e || !t) return null;
	let n = e.match(/\[([^\]\n]+)\]\(([^)]*)$/);
	return n && n[2] === t ? n[1] : null;
}
function u_(e, t) {
	return String(e.markup ?? "").startsWith(t);
}
function d_(e, t, n = a_(e)) {
	let r = e, i = String(t.content ?? "");
	return (n & qg) !== 0 && r.endsWith("\\") && !u_(t, "\\\\") && !i.endsWith("\\\\") && (r = r.slice(0, -1)), (n & r_) !== 0 && r.endsWith("(") && !u_(t, "\\(") && !i.endsWith("\\(") && (r = r.slice(0, -1)), (n & Jg) !== 0 && /\*+$/.test(r) && !u_(t, "\\*") && !i.endsWith("\\*") && (r = r.replace(/\*+$/, "")), r;
}
function f_(e, t) {
	if (!e) return;
	let n = String(e);
	if (n && (n === t || n.replace(Gg, "$1") === t)) return n;
}
function p_(e, t, n, r, i) {
	let a = [], { content: o, innerTokens: s, nextIndex: c } = og(e, t, "strong_close", "strong_open"), l = {
		...Fu(i),
		insideStrong: !0
	};
	return a.push(...n(s, f_(r, o), void 0, l)), {
		node: {
			type: "strong",
			children: a,
			raw: `**${String(o)}**`
		},
		nextIndex: c
	};
}
var m_ = /^(?:https?:\/\/|mailto:|ftp:\/\/)/i, h_ = /:\/\//;
function g_(e) {
	return e ? m_.test(e) || h_.test(e) : !1;
}
function __(e, t, n) {
	if (!t) return;
	let r = e.parseInlineTokens([{
		...n,
		type: "text",
		content: t,
		raw: t
	}], t, e.pPreToken, e.options);
	if (r.length === 1 && r[0]?.type === "text") {
		let t = r[0];
		e.pushText(String(t.content ?? ""), String(t.raw ?? t.content ?? ""));
	} else for (let t of r) e.pushParsed(t);
}
function v_(e, t) {
	return t.endsWith("](") ? e.tokens[e.index + 1]?.type === "link_open" && e.tokens[e.index + 1]?.markup === "linkify" && e.tokens[e.index + 2]?.type === "text" && e.tokens[e.index + 3]?.type === "link_close" && e.tokens[e.index + 4]?.type === "text" && String(e.tokens[e.index + 4]?.content ?? "").startsWith(")") : !1;
}
function y_(e, t) {
	if (b_(e, t)) return;
	if (j_(e)) {
		let { node: t, nextIndex: n } = Wg(e.tokens, e.index, e.parseInlineTokens, e.options), r = String(t.text || t.href || "");
		e.pushText(r, r), e.index = n;
		return;
	}
	e.resetCurrentTextNode();
	let n = e.index, { node: r, nextIndex: i } = Wg(e.tokens, e.index, e.parseInlineTokens, e.options);
	e.index = i;
	let a = r.text || r.href || "";
	if (t.markup === "linkify" && !xd(a, r.href, e.raw) && Od(a, e.options.linkifyDemotionContext)) {
		e.pushText(a, a);
		return;
	}
	let o = r.children.length === 1 && r.children[0]?.type === "text";
	if (r.loading && e.raw && r.text === r.href && o) {
		let t = l_(e.raw, r.href);
		t && (r.text = t, r.children = [{
			type: "text",
			content: t,
			raw: t
		}], r.raw = String(`[${t}](${r.href}${r.title ? ` "${r.title}"` : ""})`));
	}
	if (e.options?.validateLink && !e.options.validateLink(r.href)) {
		e.pushText(r.text, r.text);
		return;
	}
	let s = t.attrs?.find(([e]) => e === "href")?.[1], c = String(s ?? "");
	if (e.raw && c) {
		let t = e.raw.indexOf("](");
		if (t !== -1) {
			let n = e.raw.indexOf(")", t + 2);
			n === -1 ? r.loading = !0 : r.loading && e.raw.slice(t + 2, n).includes(c) && (r.loading = !1);
		}
	}
	/^file:\/\/\/[a-z]:\//i.test(r.href) && w_(e, r, n - 1) || x_(e, r) || e.pushParsed(r);
}
function b_(e, t) {
	if (t.markup !== "linkify") return !1;
	let { node: n, nextIndex: r } = Wg(e.tokens, e.index, e.parseInlineTokens, e.options);
	return C_(e, n, r) ? (e.index = r, !0) : !1;
}
function x_(e, t) {
	if (t.type !== "link") return !1;
	let n = e.result[e.result.length - 1];
	if (!n || n.type !== "text") return !1;
	let r = String(n.content ?? "").match(/^([^[]*)\[([^\]\n]+)\]\($/);
	if (!r) return !1;
	let i = t, a = String(i.href ?? ""), o = String(i.text ?? ""), s = String(r[2] ?? ""), c = a.replace(/^(?:https?:\/\/|mailto:|ftp:\/\/)/i, "");
	if (!a || !(o === a || o === c || g_(o))) return !1;
	let l = String(r[1] ?? "");
	return l ? (n.content = l, n.raw = l) : e.result.pop(), e.pushParsed({
		...t,
		text: s,
		children: [{
			type: "text",
			content: s,
			raw: s
		}],
		raw: String(`[${s}](${a}${i.title ? ` "${i.title}"` : ""})`),
		markup: Nd(t)
	}), !0;
}
function S_(e, t) {
	if (t.type !== "link") return !1;
	let n = t, r = String(n.href ?? "");
	return r ? C_(e, {
		href: r,
		title: n.title == null || n.title === "" ? null : String(n.title),
		loading: !!n.loading
	}, e.index + 1) : !1;
}
function C_(e, t, n) {
	let r = e.result[e.result.length - 1];
	if (r?.type !== "image" || r.src || !r.loading || !String(r.raw ?? "").endsWith("](")) return !1;
	let i = e.tokens[n], a = String(i?.content ?? "");
	if (i?.type !== "text" || !a.startsWith(")")) return !1;
	e.result.pop(), e.currentTextNode = null;
	let o = String(r.alt ?? "");
	e.pushParsed({
		type: "image",
		src: t.href,
		alt: o,
		title: t.title,
		raw: String(`![${o}](${t.href}${t.title ? ` "${t.title}"` : ""})`),
		loading: !!t.loading
	});
	let s = a.slice(1), c = Cm(i);
	return c.content = s, c.raw = s, e.ensureWorkingTokens()[n] = c, !0;
}
function w_(e, t, n = e.index - 1) {
	if (t.type !== "link") return !1;
	let r = e.result[e.result.length - 1], i = e.tokens[n];
	if (!r || r.type !== "text" || i?.type !== "text") return !1;
	let a = String(r.content ?? ""), o = String(i.content ?? "");
	if (!a.endsWith("!") || !o.endsWith("!") || u_(i, "\\!")) return !1;
	let s = a.slice(0, -1);
	s ? (r.content = s, r.raw = s, e.currentTextNode = r) : (e.result.pop(), e.currentTextNode = null);
	let c = t, l = String(c.text ?? c.children?.map((e) => String(e?.content ?? e?.raw ?? "")).join("") ?? ""), u = String(c.href ?? ""), d = c.title == null || c.title === "" ? null : String(c.title);
	return e.pushParsed({
		type: "image",
		src: u,
		alt: l,
		title: d,
		raw: String(`![${l}](${u}${d ? ` "${d}"` : ""})`),
		loading: !!c.loading
	}), !0;
}
function T_(e, t = "", n = null) {
	let r = String(e.alt ?? e.raw ?? "");
	return {
		type: "link",
		href: t,
		title: n,
		text: r,
		children: [e],
		raw: String(`[${r}](${t}${n ? ` "${n}"` : ""})`),
		loading: !0,
		markup: ""
	};
}
function E_(e) {
	let t = e.startsWith("![") ? e : `![${e}`, n = t.slice(2), r = n.indexOf("](");
	return {
		type: "image",
		src: "",
		alt: r === -1 ? n.replace(/\]$/, "") : n.slice(0, r),
		title: null,
		raw: t,
		loading: !0
	};
}
function D_(e, t) {
	let n = t.indexOf("[![");
	if (n === -1 || typeof e.raw == "string" && e.tokens.length === 1 && c_(e.raw, n, "[")) return !1;
	let r = t.slice(0, n);
	r && e.pushText(r, r);
	let i = E_(t.slice(n + 1));
	return e.pushParsed(T_(i)), e.index++, !0;
}
function O_(e, t) {
	if (e.options?.final) return !1;
	let n = e.tokens[e.index - 1];
	if (n?.type !== "text" || !String(n.content ?? "").endsWith("[") || u_(n, "\\[")) return !1;
	let r = e.result[e.result.length - 1];
	if (r?.type === "text" && r.content.endsWith("[")) {
		let t = r.content.slice(0, -1);
		t ? (r.content = t, r.raw = t, e.currentTextNode = r) : (e.result.pop(), e.currentTextNode = null);
	}
	let i = Bg(t);
	return e.pushParsed(T_(i)), e.index++, !0;
}
function k_(e, t) {
	if (t.type !== "link") return !1;
	let n = t, r = String(n.raw ?? ""), i = String(n.text ?? "");
	if (!r.startsWith("[![") && !i.startsWith("![")) return !1;
	let a = n.title == null || n.title === "" ? null : String(n.title), o = {
		type: "image",
		src: String(n.href ?? ""),
		alt: i.replace(/^!\[/, "").replace(/\]$/, ""),
		title: a,
		raw: r.startsWith("[![") ? r.slice(1) : r,
		loading: !0
	};
	return e.pushParsed(T_(o)), !0;
}
function A_(e, t) {
	if (!t.startsWith("](")) return !1;
	let n = e.tokens[e.index - 2];
	if (n?.type === "text" && String(n.content ?? "").endsWith("[") && u_(n, "\\[")) return !1;
	let r = e.result[e.result.length - 1];
	if (r?.type !== "image" && r?.type !== "link") return !1;
	let i = r, a = r?.type === "link" && Array.isArray(i.children) && i.children.length === 1 && i.children[0]?.type === "image" ? e.result.pop() : null, o = a ? a.children[0] : e.result.pop();
	if (!o || o.type !== "image") return !1;
	let s = e.tokens[e.index + 1], c = String(a?.href ?? ""), l = a?.title == null ? null : String(a.title), u = !0;
	if (s?.type === "link_open") {
		let { node: t, nextIndex: n } = Wg(e.tokens, e.index + 1, e.parseInlineTokens, e.options);
		c = t.href, l = t.title, u = !0, e.index = n;
	} else {
		if (c = t.slice(2), c.includes("\"")) {
			let e = c.split("\"");
			c = String(e[0] ?? "").trim(), l = e[1] == null ? null : String(e[1]).trim();
		}
		e.index++;
	}
	let d = T_(o, c, l);
	return d.loading = u, e.pushParsed(d), !0;
}
function j_(e) {
	let t = e.tokens[e.index - 3];
	return e.tokens[e.index - 2]?.type === "image" && e.tokens[e.index - 1]?.type === "text" && String(e.tokens[e.index - 1].content ?? "") === "](" && t?.type === "text" && String(t.content ?? "").endsWith("[") && u_(t, "\\[");
}
function M_(e, t, n) {
	let r = t.indexOf("[");
	if (r === -1) return !1;
	let i = t.slice(0, r), a = t.indexOf("](", r);
	if (a !== -1) {
		let o = e.tokens[e.index + 2], s = t.slice(r + 1, a);
		if (s.includes("[")) {
			let e = s.indexOf("[");
			i += t.slice(0, r + e + 1);
			let n = r + e + 1;
			s = t.slice(n + 1, a);
		}
		let c = e.tokens[e.index + 1];
		if (t.endsWith("](") && c?.type === "link_open" && o) {
			let t = e.tokens[e.index + 4], r = 4, a = !0;
			if (t?.type === "text") {
				let n = String(t.content ?? "");
				if (n.startsWith(")")) {
					a = !1;
					let i = n.slice(1);
					if (i) {
						let n = Cm(t);
						n.content = i, n.raw = i, e.ensureWorkingTokens()[e.index + 4] = n;
					} else r++;
				} else n === "." && r++;
			}
			__(e, i, n);
			let c = String(o.content ?? "");
			return e.options?.validateLink && !e.options.validateLink(c) ? e.pushText(s, s) : e.pushParsed({
				type: "link",
				href: c,
				title: null,
				text: s,
				children: [{
					type: "text",
					content: s,
					raw: s
				}],
				loading: a,
				markup: ""
			}), e.index += r, !0;
		}
		let l = t.indexOf(")", a), u = l === -1 ? "" : t.slice(a + 2, l), d = l === -1, f = i.match(/\*+$/);
		if (f && (i = i.replace(/\*+$/, "")), __(e, i, n), f ||= s.match(/^\*+/), !e.requireClosingStrong && f) {
			let t = f[0].length;
			s = s.replace(/^\*+/, "").replace(/\*+$/, "");
			let n = [];
			if (t === 1 ? n.push({
				type: "em_open",
				tag: "em",
				nesting: 1
			}) : t === 2 ? n.push({
				type: "strong_open",
				tag: "strong",
				nesting: 1
			}) : t === 3 && (n.push({
				type: "strong_open",
				tag: "strong",
				nesting: 1
			}), n.push({
				type: "em_open",
				tag: "em",
				nesting: 1
			})), n.push({
				type: "link",
				href: u,
				title: null,
				text: s,
				children: [{
					type: "text",
					content: s,
					raw: s
				}],
				loading: d,
				markup: ""
			}), t === 1) {
				n.push({
					type: "em_close",
					tag: "em",
					nesting: -1
				});
				let { node: t } = sg(n, 0, e.parseInlineTokens, e.options);
				e.pushParsed(t);
			} else if (t === 2) {
				n.push({
					type: "strong_close",
					tag: "strong",
					nesting: -1
				});
				let { node: t } = p_(n, 0, e.parseInlineTokens, void 0, e.options);
				e.pushParsed(t);
			} else if (t === 3) {
				n.push({
					type: "em_close",
					tag: "em",
					nesting: -1
				}), n.push({
					type: "strong_close",
					tag: "strong",
					nesting: -1
				});
				let { node: t } = p_(n, 0, e.parseInlineTokens, void 0, e.options);
				e.pushParsed(t);
			} else {
				let { node: t } = sg(n, 0, e.parseInlineTokens, e.options);
				e.pushParsed(t);
			}
		} else e.options?.validateLink && !e.options.validateLink(u) ? e.pushText(s, s) : e.pushParsed({
			type: "link",
			href: u,
			title: null,
			text: s,
			children: [{
				type: "text",
				content: s,
				raw: s
			}],
			loading: d,
			markup: ""
		});
		let p = l === -1 ? "" : t.slice(l + 1);
		return p && (e.dispatchToken({
			type: "text",
			content: p,
			raw: p
		}), e.index--), e.index++, !0;
	}
	return !1;
}
function N_(e, t) {
	let n = t.indexOf("![");
	if (n === -1) return !1;
	let r = t.slice(0, n);
	return r && !e.currentTextNode ? e.currentTextNode = {
		type: "text",
		content: r,
		raw: r
	} : r && e.currentTextNode && (e.currentTextNode.content += r), e.currentTextNode &&= (e.result.push(e.currentTextNode), null), e.pushParsed(E_(t.slice(n))), e.index++, !0;
}
function P_(e, t) {
	O_(e, t) || (e.resetCurrentTextNode(), e.pushParsed(Bg(t)), e.index++);
}
function F_(e, t) {
	let n = t;
	if (t.type === "link" && n.href != null && e.options.validateLink && !e.options.validateLink(String(n.href))) {
		e.resetCurrentTextNode();
		let t = String(n.text ?? "");
		e.pushText(t, t), e.index++;
	} else k_(e, t) || S_(e, t) || w_(e, t) || x_(e, t) || e.pushToken(t), e.index++;
}
function I_(e) {
	let t = e.content ?? "", n = e.raw === "$$" ? `$${t}$` : e.raw || "";
	return {
		type: "math_inline",
		content: t,
		loading: !!e.loading,
		raw: n,
		markup: e.markup
	};
}
function L_(e) {
	return {
		type: "reference",
		id: String(e.content ?? ""),
		raw: String(e.markup ?? `[${e.content ?? ""}]`)
	};
}
function R_(e, t, n, r) {
	let i = [], { content: a, innerTokens: o, nextIndex: s } = og(e, t, "s_close");
	return i.push(...n(o, void 0, void 0, r)), {
		node: {
			type: "strikethrough",
			children: i,
			raw: `~~${a}~~`
		},
		nextIndex: s
	};
}
function z_(e, t, n, r) {
	let i = [], { content: a, innerTokens: o, nextIndex: s } = og(e, t, "sub_close");
	i.push(...n(o, void 0, void 0, r));
	let c = String(e[t].content ?? ""), l = a || c;
	return {
		node: {
			type: "subscript",
			children: i.length > 0 ? i : [{
				type: "text",
				content: l,
				raw: l
			}],
			raw: `~${l}~`
		},
		nextIndex: s
	};
}
function B_(e, t, n, r) {
	let i = [], { content: a, innerTokens: o, nextIndex: s } = og(e, t, "sup_close");
	return i.push(...n(o, void 0, void 0, r)), {
		node: {
			type: "superscript",
			children: i.length > 0 ? i : [{
				type: "text",
				content: a || String(e[t].content ?? ""),
				raw: a || String(e[t].content ?? "")
			}],
			raw: `^${a || String(e[t].content ?? "")}^`
		},
		nextIndex: s
	};
}
var V_ = /\s/u, H_ = /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/, U_ = /\p{P}/u, W_ = /^[\x22\x27《「『【〔〖〘〚〈（［｛“‘﹁﹃﹙﹛﹝]$/u, G_ = /^[\x22\x27》」』】〕〗〙〛〉）］｝”’﹂﹄﹚﹜﹞]$/u;
function K_(e) {
	let t = 0, n = 0;
	for (; n < e.length;) e[n] === "\\" && n + 1 < e.length && e[n + 1] === "*" ? n += 2 : (e[n] === "*" && t++, n++);
	return t;
}
function q_(e, t = 0) {
	if (!e) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = e[r + 1];
		if (i === "\\" && a && Kg.has(a)) {
			if (a === "*" && n >= t) {
				n++, r++;
				continue;
			}
			n++, r++;
		} else {
			if (i === "*" && n >= t) return n;
			n++;
		}
	}
	return -1;
}
function J_(e) {
	return !!e && V_.test(e);
}
function Y_(e) {
	return !!e && (H_.test(e) || U_.test(e));
}
function X_(e, t) {
	return !!e && !!t && /^\p{Script=Han}$/u.test(t) && W_.test(e);
}
function Z_(e, t) {
	return !!e && !!t && /^[\p{L}\p{N}]$/u.test(t) && G_.test(e);
}
function Q_(e, t) {
	let n = t > 0 ? e[t - 1] : void 0, r = e[t + 1];
	return !r || J_(r) ? !1 : !(Y_(r) && !X_(r, n) && n && !J_(n) && !Y_(n));
}
function $_(e, t) {
	let n = t > 0 ? e[t - 1] : void 0, r = e[t + 1];
	return !n || J_(n) ? !1 : !(Y_(n) && !Z_(n, r) && r && !J_(r) && !Y_(r));
}
function ev(e, t, n = 0) {
	let r = n, i = !1;
	for (; r < t.length;) {
		let n = e ? q_(e, r) : t.indexOf("*", r);
		if (n === -1) break;
		if ($_(t, n)) return {
			index: n,
			sawInvalidClose: i
		};
		i = !0, r = n + 1;
	}
	return {
		index: -1,
		sawInvalidClose: i
	};
}
function tv(e, t) {
	let n = t > 0 ? e[t - 1] : void 0, r = e[t + 2];
	return !r || J_(r) ? !1 : !(Y_(r) && !X_(r, n) && n && !J_(n) && !Y_(n));
}
function nv(e, t) {
	let n = t > 0 ? e[t - 1] : void 0, r = e[t + 2];
	return !n || J_(n) ? !1 : !(Y_(n) && !Z_(n, r) && r && !J_(r) && !Y_(r));
}
function rv(e, t = 0) {
	let n = t, r = !1;
	for (; n < e.length;) {
		let t = e.indexOf("**", n);
		if (t === -1) break;
		if (nv(e, t)) return {
			index: t,
			sawInvalidClose: r
		};
		r = !0, n = t + 2;
	}
	return {
		index: -1,
		sawInvalidClose: r
	};
}
var iv = /[\p{L}\p{N}]/u, av = /^[\p{L}\p{N}]+$/u;
function ov(e) {
	return e ? iv.test(e) : !1;
}
function sv(e) {
	return e ? av.test(e) : !1;
}
function cv(e, t) {
	let n = t;
	for (; n < e.length && e[n] === "*";) n++;
	let r = t > 0 ? e[t - 1] : void 0, i = n < e.length ? e[n] : void 0;
	return {
		len: n - t,
		prev: r,
		next: i,
		intraword: ov(r) && ov(i)
	};
}
function lv(e) {
	let t = [];
	for (let n = 0; n < e.length;) {
		if (e[n] !== "*") {
			n++;
			continue;
		}
		let r = cv(e, n), i = n + r.len;
		r.len >= 2 && r.intraword && t.push({
			start: n,
			end: i
		}), n = i;
	}
	for (let n = 0; n < t.length - 1; n++) {
		let r = t[n], i = t[n + 1];
		if (!sv(e.slice(r.end, i.start))) return i.end;
	}
	return -1;
}
function uv(e) {
	return !!e && e.trim() === e && /^[\p{L}\p{N}\s]+$/u.test(e);
}
function dv(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e.indexOf("***", n);
		if (t === -1) return -1;
		let r = cv(e, t);
		if (r.len >= 3) return t;
		n = t + r.len;
	}
	return -1;
}
function fv(e) {
	let t = String(e.content ?? "");
	return {
		type: "text",
		content: t,
		raw: t
	};
}
var pv = /[^~]*~{2,}[^~]+/, mv = /\*\*/, hv = /[[_*^~]/;
function gv(e, t) {
	return t === e.tokens[e.index];
}
function _v(e, t, n) {
	let r = gv(e, n) && e.tokens.length === 1 ? e.raw : String(n.content ?? ""), i = [], a = lv(t);
	if (a !== -1) {
		e.pushText(t.slice(0, a), t.slice(0, a));
		let n = t.slice(a);
		return n && (e.dispatchToken({
			type: "text",
			content: n,
			raw: n
		}), e.index--), e.index++, !0;
	}
	if (pv.test(t)) {
		let e = t.indexOf("~~");
		e !== -1 && i.push({
			type: "strikethrough",
			index: e
		});
	}
	if (mv.test(t)) {
		let e = t.indexOf("**");
		e !== -1 && i.push({
			type: "strong",
			index: e
		});
	}
	if (/[^*]*\*[^*]+/.test(t)) {
		let e = r ? q_(r, 0) : t.indexOf("*");
		if (r && e === -1) return !1;
		e !== -1 && i.push({
			type: "emphasis",
			index: e
		});
	}
	i.sort((e, t) => e.index === t.index ? e.type === t.type ? 0 : e.type === "strong" ? -1 : +(t.type === "strong") : e.index - t.index);
	let o = i[0];
	if (!o) return !1;
	if (o.type === "strikethrough") {
		let n = o.index, r = n > -1 ? t.slice(0, n) : "";
		if (r && e.pushText(r, r), n === -1) return e.index++, !0;
		let i = t.indexOf("~~", n + 2), a = i === -1 ? t.slice(n + 2) : t.slice(n + 2, i), s = i === -1 ? "" : t.slice(i + 2), { node: c } = R_([
			{
				type: "s_open",
				tag: "s",
				content: "",
				markup: "~~",
				info: "",
				meta: null
			},
			{
				type: "text",
				tag: "",
				content: a,
				markup: "",
				info: "",
				meta: null
			},
			{
				type: "s_close",
				tag: "s",
				content: "",
				markup: "~~",
				info: "",
				meta: null
			}
		], 0, e.parseInlineTokens, e.options);
		return e.resetCurrentTextNode(), e.pushParsed(c), s && (e.dispatchToken({
			type: "text",
			content: s,
			raw: s
		}), e.index--), e.index++, !0;
	}
	if (o.type === "strong") {
		let n = o.index, r = n > -1 ? t.slice(0, n) : "";
		if (r && e.pushText(r, r), n === -1) return e.index++, !0;
		if (e.raw && n === 0) {
			let n = !1, r = 0;
			for (; r < t.length && t[r] === "*";) r++;
			if (e.raw.startsWith("\\*") && (n = !0), n) {
				let n = 0, i = 0;
				for (; i < e.raw.length && n < r;) if (e.raw[i] === "\\" && i + 1 < e.raw.length && e.raw[i + 1] === "*") n += 1, i += 2;
				else if (e.raw[i] === "*") break;
				else i++;
				if (n >= 2) return e.pushText(t, t), e.index++, !0;
			}
		}
		if (e.raw && (t.match(/\*/g) || []).length > K_(e.raw)) return e.pushText(t.slice(r.length), t.slice(r.length)), e.index++, !0;
		let i = cv(t, n);
		if (i.len >= 3) {
			let r = dv(t, n + i.len);
			if (r !== -1) {
				let a = t.slice(n + i.len, r);
				if (uv(a)) {
					let { node: n } = p_([
						{
							type: "strong_open",
							tag: "strong",
							content: "",
							markup: "**",
							info: "",
							meta: null
						},
						{
							type: "em_open",
							tag: "em",
							content: "",
							markup: "*",
							info: "",
							meta: null
						},
						{
							type: "text",
							tag: "",
							content: a,
							markup: "",
							info: "",
							meta: null
						},
						{
							type: "em_close",
							tag: "em",
							content: "",
							markup: "*",
							info: "",
							meta: null
						},
						{
							type: "strong_close",
							tag: "strong",
							content: "",
							markup: "**",
							info: "",
							meta: null
						}
					], 0, e.parseInlineTokens, e.raw, e.options);
					e.resetCurrentTextNode(), e.pushParsed(n);
					let i = t.slice(r + 3);
					return i && (e.dispatchToken({
						type: "text",
						content: i,
						raw: i
					}), e.index--), e.index++, !0;
				}
			}
		}
		if (!tv(t, n)) {
			let r = t.slice(n, n + i.len);
			e.pushText(r, r);
			let a = t.slice(n + i.len);
			return a && (e.dispatchToken({
				type: "text",
				content: a,
				raw: a
			}), e.index--), e.index++, !0;
		}
		let a = rv(t, n + 2), s = "", c = "";
		if (a.index !== -1) {
			s = t.slice(n + 2, a.index), c = t.slice(a.index + 2);
			let o = a.index, l = cv(t, o);
			if (i.intraword && l.intraword && !sv(s) || !s && i.len >= 4 && i.intraword) return e.pushText(t.slice(r.length), t.slice(r.length)), e.index++, !0;
		} else {
			if (e.requireClosingStrong || a.sawInvalidClose || e.options?.final || i.intraword) return e.pushText(t.slice(r.length), t.slice(r.length)), e.index++, !0;
			s = t.slice(n + 2), c = "";
		}
		if (!s && /^\*+$/.test(c)) return e.pushText(t, t), e.index++, !0;
		let { node: l } = p_([
			{
				type: "strong_open",
				tag: "strong",
				content: "",
				markup: "**",
				info: "",
				meta: null
			},
			{
				type: "text",
				tag: "",
				content: s,
				markup: "",
				info: "",
				meta: null
			},
			{
				type: "strong_close",
				tag: "strong",
				content: "",
				markup: "**",
				info: "",
				meta: null
			}
		], 0, e.parseInlineTokens, e.raw, e.options);
		return e.resetCurrentTextNode(), e.pushParsed(l), c && (e.dispatchToken({
			type: "text",
			content: c,
			raw: c
		}), e.index--), e.index++, !0;
	}
	if (o.type === "emphasis") {
		let n = o.index;
		n === -1 && (n = 0);
		let i = t.slice(0, n);
		if (i && e.pushText(i, i), !Q_(t, n)) {
			e.pushText(t[n], t[n]);
			let r = t.slice(n + 1);
			return r && (e.dispatchToken({
				type: "text",
				content: r,
				raw: r
			}), e.index--), e.index++, !0;
		}
		let a = cv(t, n), s = ev(r, t, n + 1), c = s.index, l = e.tokens[e.index + 1];
		if (e.options?.final && l?.type === "em_open" && c !== -1 && t.slice(n + 1, c).trim() !== t.slice(n + 1, c) || c === -1 && (s.sawInvalidClose || e.options?.final || a.intraword || !ov(t[n + 1]))) return e.pushText(t.slice(n), t.slice(n)), e.index++, !0;
		let { node: u } = sg([
			{
				type: "em_open",
				tag: "em",
				content: "",
				markup: "*",
				info: "",
				meta: null
			},
			{
				type: "text",
				tag: "",
				content: c > -1 ? t.slice(n + 1, c) : t.slice(n + 1),
				markup: "",
				info: "",
				meta: null
			},
			{
				type: "em_close",
				tag: "em",
				content: "",
				markup: "*",
				info: "",
				meta: null
			}
		], 0, e.parseInlineTokens, e.options);
		if (e.resetCurrentTextNode(), e.pushParsed(u), c !== -1 && c < t.length - 1) {
			let n = t.slice(c + 1);
			n && (e.dispatchToken({
				type: "text",
				content: n,
				raw: n
			}), e.index--);
		}
		return e.index++, !0;
	}
	return !1;
}
function vv(e, t, n) {
	if (!t.includes("`")) return !1;
	let r = ((e) => {
		for (let t = 0; t < e.length; t++) {
			if (e[t] !== "`") continue;
			let n = 0;
			for (let r = t - 1; r >= 0 && e[r] === "\\"; r--) n++;
			if (n % 2 == 0) return t;
		}
		return -1;
	})(t);
	if (r === -1) return !1;
	let i = 1;
	for (let e = r + 1; e < t.length && t[e] === "`"; e++) i++;
	let a = "`".repeat(i), o = r + i, s = t.indexOf(a, o);
	if (s === -1) {
		if (i === 1) {
			let i = t.slice(0, r), a = t.slice(r + 1);
			return i && (_v(e, i, n) ? e.index-- : e.pushText(i, i)), e.pushParsed({
				type: "inline_code",
				code: a,
				raw: String(a)
			}), e.index++, !0;
		}
		let a = t;
		for (let t = e.index + 1; t < e.tokens.length; t++) a += String((e.tokens[t].content ?? "") + (e.tokens[t].markup ?? ""));
		return e.index = e.tokens.length - 1, e.pushText(a, a), e.index++, !0;
	}
	e.resetCurrentTextNode();
	let c = t.slice(0, r), l = t.slice(r + i, s), u = t.slice(s + i);
	return c && (_v(e, c, n) ? e.index-- : e.pushText(c, c)), e.pushParsed({
		type: "inline_code",
		code: l,
		raw: String(l ?? "")
	}), u && (e.dispatchToken({
		type: "text",
		content: u,
		raw: u
	}), e.index--), e.index++, !0;
}
function yv(e, t) {
	let n = e.options.markdownIt;
	if (!n || e.tokens.length <= 1 || !e.tokens.some((e) => e?.type === "math_inline") || !hv.test(t)) return null;
	let r = n.parseInline(t, { __markstreamFinal: !!e.options?.final });
	if (!Array.isArray(r) || r.length === 0) return null;
	let i = (r.find((e) => e?.type === "inline")?.children ?? []).filter((e) => e?.type !== "text" || String(e.content ?? "") !== "");
	if (!i.length || !i.some((e) => e?.type !== "text") || i.length === 1 && i[0]?.type === "text" && String(i[0].content ?? "") === t) return null;
	let a = e.parseInlineTokens(i, t, e.pPreToken, e.options);
	return a.length ? a : null;
}
function bv(e, t, n, r, i, a = a_(t)) {
	let o = fv({
		...n,
		content: t
	});
	if (e.currentTextNode) {
		e.currentTextNode.content += e.options?.final ? o.content : d_(o.content, n, a), e.currentTextNode.raw += o.raw;
		return;
	}
	let s = r?.tag === "br" && e.tokens[e.index - 2]?.content === "[";
	i || (o.content = e.options?.final ? o.content : d_(o.content, n, a)), e.currentTextNode = o, e.currentTextNode.center = s, e.result.push(e.currentTextNode);
}
function xv(e, t) {
	let n = String(t.content ?? ""), r = a_(n), i = (r & qg) !== 0, a = gv(e, t) && e.tokens.length === 1 && i && typeof e.raw == "string" ? String(e.raw) : "", o = a ? o_(a) : i ? n.replace(Gg, "$1") : n, s = o === n ? r : a_(o);
	if (t.content === "<" || o === "1" && e.tokens[e.index - 1]?.tag === "br") {
		e.index++;
		return;
	}
	let c = (s & t_) === 0 ? -1 : o.indexOf("$");
	c !== -1 && c === o.lastIndexOf("$") && o.endsWith("$") && (o = o.slice(0, -1)), o.endsWith("undefined") && !e.raw?.endsWith("undefined") && (o = o.slice(0, -9));
	let l = e.result.length, u = "";
	for (let t = e.result.length - 1; t >= 0; t--) {
		let n = e.result[t];
		if (n.type !== "text") break;
		l = t, u = String(n.content ?? "") + u;
	}
	l < e.result.length && (o.startsWith(u) ? (e.currentTextNode = null, e.result.length = l) : e.currentTextNode = e.result[e.result.length - 1]);
	let d = e.tokens[e.index + 1];
	if (e.options?.final !== !0 && ((o === "`" || o === "|" || o === "$") && !u_(t, `\\${o}`) || /^\*+$/.test(o) && !u_(t, "\\*")) || (!d && e.options?.final !== !0 && (s & r_) !== 0 && /[^\]]\s*\(\s*$/.test(o) && (o = o.replace(/\(\s*$/, "")), !o)) {
		e.index++;
		return;
	}
	if ((s & 160) == 160 && D_(e, o) || (s & 1088) == 1088 && A_(e, o)) return;
	if ((s & i_) === 0) {
		bv(e, o, t, e.tokens[e.index - 1], d, s), e.index++;
		return;
	}
	if ((s & Qg) !== 0 && Sv(e, o)) return;
	let f = e.tokens[e.index - 1];
	if ((s & Qg) !== 0 && o === "[" && !d?.markup?.includes("*") && !u_(t, "\\[") || (s & $g) !== 0 && o === "]" && !f?.markup?.includes("*") && !u_(t, "\\]")) {
		e.index++;
		return;
	}
	if ((s & Zg) !== 0 && vv(e, n, t) || (s & 160) == 160 && N_(e, o) || (s & Qg) !== 0 && (e.tokens[e.index + 1]?.type !== "link_open" || v_(e, o)) && M_(e, o, t)) return;
	let p = yv(e, n);
	if (p) {
		e.resetCurrentTextNode();
		for (let t of p) e.pushParsed(t);
		e.index++;
	} else _v(e, o, t) || (bv(e, o, t, f, d, s), e.index++);
}
function Sv(e, t) {
	if (!(t?.startsWith("[") && e.pPreToken?.type === "list_item_open")) return !1;
	let n = t.slice(1).match(/[^\s\]]/);
	if (n === null) return e.index++, !0;
	if (n && /x/i.test(n[0])) {
		let t = n[0] === "x" || n[0] === "X";
		return e.pushParsed({
			type: "checkbox_input",
			checked: t,
			raw: t ? "[x]" : "[ ]"
		}), e.index++, !0;
	}
	return !1;
}
function Cv(e, t) {
	if (!e.currentTextNode || t.loading !== !0 || t.markup !== "\\(\\)") return;
	let n = e.tokens[e.index - 1];
	n && n.type === "text" && u_(n, "\\(") && e.currentTextNode.content.endsWith("(") && (e.currentTextNode.content = e.currentTextNode.content.slice(0, -1), e.currentTextNode.raw.endsWith("(") && (e.currentTextNode.raw = e.currentTextNode.raw.slice(0, -1)), !e.currentTextNode.content && e.result[e.result.length - 1] === e.currentTextNode && (e.result.pop(), e.currentTextNode = null));
}
function wv(e, t) {
	switch (t.type) {
		case "text":
			xv(e, t);
			break;
		case "softbreak":
			e.currentTextNode ? (e.currentTextNode.content += "\n", e.currentTextNode.raw += "\n") : (e.currentTextNode = {
				type: "text",
				content: "\n",
				raw: "\n"
			}, e.result.push(e.currentTextNode)), e.index++;
			break;
		case "code_inline":
			e.pushParsed(Ig(t)), e.index++;
			break;
		case "html_inline": {
			let [n, r] = Fg(t, e.tokens, e.index, e.parseInlineTokens, e.raw, e.pPreToken, e.options);
			e.pushParsed(n), e.index = r;
			break;
		}
		case "link_open":
			y_(e, t);
			break;
		case "image":
			P_(e, t);
			break;
		case "strong_open": {
			e.resetCurrentTextNode();
			let { node: n, nextIndex: r } = p_(e.tokens, e.index, e.parseInlineTokens, t.content, e.options);
			e.pushParsed(n), e.index = r;
			break;
		}
		case "em_open": {
			e.resetCurrentTextNode();
			let { node: t, nextIndex: n } = sg(e.tokens, e.index, e.parseInlineTokens, e.options);
			e.pushParsed(t), e.index = n;
			break;
		}
		case "s_open": {
			e.resetCurrentTextNode();
			let { node: t, nextIndex: n } = R_(e.tokens, e.index, e.parseInlineTokens, e.options);
			e.pushParsed(t), e.index = n;
			break;
		}
		case "mark_open": {
			e.resetCurrentTextNode();
			let { node: t, nextIndex: n } = vg(e.tokens, e.index, e.parseInlineTokens, e.options);
			e.pushParsed(t), e.index = n;
			break;
		}
		case "ins_open": {
			e.resetCurrentTextNode();
			let { node: t, nextIndex: n } = Lg(e.tokens, e.index, e.parseInlineTokens, e.options);
			e.pushParsed(t), e.index = n;
			break;
		}
		case "sub_open": {
			e.resetCurrentTextNode();
			let { node: t, nextIndex: n } = z_(e.tokens, e.index, e.parseInlineTokens, e.options);
			e.pushParsed(t), e.index = n;
			break;
		}
		case "sup_open": {
			e.resetCurrentTextNode();
			let { node: t, nextIndex: n } = B_(e.tokens, e.index, e.parseInlineTokens, e.options);
			e.pushParsed(t), e.index = n;
			break;
		}
		case "sub":
			e.resetCurrentTextNode(), e.pushParsed({
				type: "subscript",
				children: [{
					type: "text",
					content: String(t.content ?? ""),
					raw: String(t.content ?? "")
				}],
				raw: `~${String(t.content ?? "")}~`
			}), e.index++;
			break;
		case "sup":
			e.resetCurrentTextNode(), e.pushParsed({
				type: "superscript",
				children: [{
					type: "text",
					content: String(t.content ?? ""),
					raw: String(t.content ?? "")
				}],
				raw: `^${String(t.content ?? "")}^`
			}), e.index++;
			break;
		case "emoji": {
			e.resetCurrentTextNode();
			let n = e.tokens[e.index - 1];
			n?.type === "text" && /\|:-+/.test(String(n.content ?? "")) ? e.pushText("", "") : e.pushParsed(ag(t)), e.index++;
			break;
		}
		case "checkbox":
			e.resetCurrentTextNode(), e.pushParsed(rg(t)), e.index++;
			break;
		case "checkbox_input":
			e.resetCurrentTextNode(), e.pushParsed(ig(t)), e.index++;
			break;
		case "footnote_ref":
			e.resetCurrentTextNode(), e.pushParsed(gg(t)), e.index++;
			break;
		case "footnote_anchor": {
			e.resetCurrentTextNode();
			let n = t.meta ?? {}, r = String(n.label ?? t.content ?? "");
			e.pushParsed({
				type: "footnote_anchor",
				id: r,
				raw: String(t.content ?? "")
			}), e.index++;
			break;
		}
		case "hardbreak":
			e.resetCurrentTextNode(), e.pushParsed(_g()), e.index++;
			break;
		case "fence":
			e.resetCurrentTextNode(), e.pushParsed(hg(e.tokens[e.index])), e.index++;
			break;
		case "math_inline":
			Cv(e, t), e.resetCurrentTextNode(), !t.content && t.markup === "$" && e.tokens[e.index + 1]?.type === "text" && e.tokens[e.index + 2]?.type === "math_inline" ? (e.pushParsed(I_({
				...t,
				content: e.tokens[e.index + 1].content
			})), e.index += 2) : e.pushParsed(I_(t)), e.index++;
			break;
		case "reference":
			Tv(e, t);
			break;
		case "text_special":
			e.pushText(String(t.content ?? ""), String(t.content ?? "")), e.index++;
			break;
		default: F_(e, t);
	}
}
function Tv(e, t) {
	e.resetCurrentTextNode(), e.pushParsed(L_(t)), e.index++;
}
var Ev = /[!$(*[\\\]_`|~]/;
function Dv(e, t, n, r) {
	if (!e || e.length === 0) return [];
	if (e.length === 1 && e[0].type === "text") {
		let t = e[0].content;
		if (typeof t == "string" && t && t !== "<" && !t.endsWith("undefined") && !Ev.test(t)) return [{
			type: "text",
			content: t,
			raw: t,
			center: !1
		}];
	}
	let i = Fu(r), a = i.linkifyDemotionContext, o = Cd(t), s = {
		filename: a?.filename || o.filename,
		explicitFilename: a?.explicitFilename || o.explicitFilename,
		marketTicker: a?.marketTicker || o.marketTicker
	};
	(s.filename || s.explicitFilename || s.marketTicker) && (i = {
		...i,
		linkifyDemotionContext: s
	}), r = i;
	let c = r?.requireClosingStrong, l = e, u = {
		currentTextNode: null,
		index: 0,
		options: i,
		parseInlineTokens: Dv,
		pPreToken: n,
		raw: t,
		requireClosingStrong: c,
		result: [],
		tokens: e,
		dispatchToken: (e) => wv(u, e),
		ensureWorkingTokens: d,
		pushParsed: p,
		pushText: h,
		pushToken: m,
		resetCurrentTextNode: f
	};
	function d() {
		return u.tokens === l && (u.tokens = u.tokens.slice()), u.tokens;
	}
	function f() {
		u.currentTextNode = null;
	}
	function p(e) {
		f(), u.result.push(e);
	}
	function m(e) {
		f();
		let t = Cm(e);
		t.type === "link" && (t.markup = Nd(e)), u.result.push(t);
	}
	function h(e, t) {
		u.currentTextNode ? (u.currentTextNode.content += e, u.currentTextNode.raw += t ?? e) : (u.currentTextNode = {
			type: "text",
			content: String(e ?? ""),
			raw: String(t ?? e ?? "")
		}, u.result.push(u.currentTextNode));
	}
	for (; u.index < u.tokens.length;) {
		let e = u.tokens[u.index];
		wv(u, e);
	}
	return u.result;
}
function Ov(e) {
	let t = /* @__PURE__ */ new WeakSet(), n = (e) => {
		if (!e || typeof e != "object" || t.has(e)) return;
		if (t.add(e), Array.isArray(e)) {
			for (let t of e) n(t);
			return;
		}
		let r = e;
		r.type === "html_block" && r.loading === !0 && (r.loading = !1);
		for (let e of Object.values(r)) n(e);
	};
	n(e);
}
function kv(e, t) {
	let n = t.postTransformNodes;
	if (typeof n != "function") return e;
	let r = n(e);
	return Array.isArray(r) ? r : e;
}
function Av(e) {
	let t = String(e.content ?? ""), n = t.replace(/[ \t\r\n]+$/g, "");
	if (n === t) return;
	e.content = n;
	let r = e.children;
	if (Array.isArray(r) && r.length !== 0) for (; r.length;) {
		let e = r[r.length - 1];
		if (!e) r.pop();
		else if (e.type === "softbreak" || e.type === "hardbreak") r.pop();
		else if (e.type === "text") {
			let t = String(e.content ?? ""), n = t.replace(/[ \t\r\n]+$/g, "");
			if (n === t) break;
			if (n) {
				e.content = n;
				break;
			}
			r.pop();
		} else break;
	}
}
function jv(e) {
	let t = String(e.content ?? ""), n = t.match(/\r?\n\s*\d+[.)]?\s*$/);
	if (!n || typeof n.index != "number") return;
	e.content = t.slice(0, n.index);
	let r = e.children;
	if (Array.isArray(r) && r.length !== 0) for (; r.length;) {
		let e = r[r.length - 1];
		if (!e) r.pop();
		else if (e.type === "softbreak" || e.type === "hardbreak") r.pop();
		else {
			if (e.type === "text") {
				let t = String(e.content ?? "");
				if (/^[ \t\r\n\d.)]*$/.test(t)) {
					r.pop();
					continue;
				}
				let n = t.replace(/[ \t\r\n\d.)]+$/g, "");
				n !== t && (n ? e.content = n : r.pop());
			}
			break;
		}
	}
}
function Mv(e) {
	let t = String(e.content ?? "");
	return /[ \t\r\n]+$/.test(t) || /\r?\n\s*\d+[.)]?\s*$/.test(t);
}
function Nv(e, t, n, r) {
	let i = e[t], a = [], o = hd(n, !0), s = t + 1;
	for (; s < e.length && e[s].type !== "bullet_list_close" && e[s].type !== "ordered_list_close";) if (e[s].type === "list_item_open") {
		let t = [], i = s + 1;
		for (; i < e.length && e[i].type !== "list_item_close";) if (e[i].type === "paragraph_open") {
			let a = e[i + 1], s = Mv(a) ? Cm(a) : a, c = e[i - 1];
			s !== a && (jv(s), Av(s));
			let l = String(s.content ?? ""), u = {
				type: "paragraph",
				children: r(s.children || [], l, c, o.options()),
				raw: l
			};
			n?.includeSourceMap && Y(u, e[i], n), t.push(u), o.remember(l), i += 3;
		} else if (e[i].type === "blockquote_open") {
			let [n, a] = Vv(e, i, o.options(), r);
			t.push(n), o.remember(n.raw), i = a;
		} else if (e[i].type === "bullet_list_open" || e[i].type === "ordered_list_open") {
			let [n, a] = Nv(e, i, o.options(), r);
			t.push(n), o.remember(n.raw), i = a;
		} else {
			let n = my(e, i, o.options(), Bv, r);
			n ? (t.push(n[0]), o.remember(n[0].raw), i = n[1]) : i += 1;
		}
		let c = {
			type: "list_item",
			children: t,
			raw: t.map((e) => e.raw).join("")
		};
		n?.includeSourceMap && Y(c, e[s], n), a.push(c), s = i + 1;
	} else s += 1;
	let c = {
		type: "list",
		ordered: i.type === "ordered_list_open",
		start: (() => {
			if (i.attrs && i.attrs.length) {
				let e = i.attrs.find((e) => e[0] === "start");
				if (e) {
					let t = Number(e[1]);
					return Number.isFinite(t) && t !== 0 ? t : 1;
				}
			}
		})(),
		items: a,
		raw: a.map((e) => e.raw).join("\n")
	};
	return n?.includeSourceMap && Y(c, i, n), [c, s + 1];
}
function Pv(e, t, n, r, i) {
	let a = String(n[1] ?? "note"), o = String(n[2] ?? a.charAt(0).toUpperCase() + a.slice(1)), s = [], c = hd(r, !0), l = t + 1;
	for (; l < e.length && e[l].type !== "container_close";) if (e[l].type === "paragraph_open") {
		let t = e[l + 1];
		if (t) {
			let n = {
				type: "paragraph",
				children: i(t.children || [], String(t.content ?? ""), void 0, c.options()),
				raw: String(t.content ?? "")
			};
			r?.includeSourceMap && Y(n, e[l], r), s.push(n), c.remember(n.raw);
		}
		l += 3;
	} else if (e[l].type === "bullet_list_open" || e[l].type === "ordered_list_open") {
		let [t, n] = Nv(e, l, c.options(), i);
		r?.includeSourceMap && Y(t, e[l], r), s.push(t), c.remember(t.raw), l = n;
	} else if (e[l].type === "blockquote_open") {
		let [t, n] = Vv(e, l, c.options(), i);
		r?.includeSourceMap && Y(t, e[l], r), s.push(t), c.remember(t.raw), l = n;
	} else {
		let t = py(e, l, c.options(), i);
		t ? (s.push(t[0]), c.remember(t[0].raw), l = t[1]) : l++;
	}
	return [{
		type: "admonition",
		kind: a,
		title: o,
		children: s,
		raw: `:::${a} ${o}\n${s.map((e) => e.raw).join("\n")}\n:::`
	}, l + 1];
}
var Fv = /* @__PURE__ */ new Set([
	"warning",
	"info",
	"note",
	"tip",
	"danger",
	"caution"
]);
function Iv(e) {
	let t = 0;
	for (; t < e.length && t < 3 && e[t] === ":";) t++;
	if (t === 0 || e[t] === ":") return null;
	let n = e.slice(t).trimStart();
	if (!n) return null;
	let r = n.search(/\s/), i = (r === -1 ? n : n.slice(0, r)).toLowerCase();
	return Fv.has(i) ? {
		kind: i,
		title: r === -1 ? "" : n.slice(r).trim()
	} : null;
}
function Lv(e, t, n, r) {
	let i = e[t], a = "note", o = "", s = i.type.match(/^container_(\w+)_open$/);
	if (s) {
		a = s[1];
		let e = String(i.info ?? "").trim();
		if (e && !e.startsWith(":::") && e.toLowerCase().startsWith(a)) {
			let t = e.slice(a.length).trim();
			t && (o = t);
		}
	} else {
		let e = Iv(String(i.info ?? "").trim());
		e && (a = e.kind, o = e.title);
	}
	o ||= a.charAt(0).toUpperCase() + a.slice(1);
	let c = [], l = hd(n, !0), u = t + 1, d = /* @__PURE__ */ RegExp(`^container_${a}_close$`);
	for (; u < e.length && e[u].type !== "container_close" && !d.test(e[u].type);) if (e[u].type === "paragraph_open") {
		let t = e[u + 1];
		if (t) {
			let i = t.children || [], a = -1;
			for (let e = i.length - 1; e >= 0; e--) {
				let t = i[e];
				if (t.type === "text" && /:+/.test(t.content)) {
					a = e;
					break;
				}
			}
			let o = {
				type: "paragraph",
				children: r((a === -1 ? i : i.slice(0, a)) || [], void 0, void 0, l.options()),
				raw: String(t.content ?? "").replace(/\n:+$/, "").replace(/\n\s*:::\s*$/, "")
			};
			n?.includeSourceMap && Y(o, e[u], n), c.push(o), l.remember(o.raw);
		}
		u += 3;
	} else if (e[u].type === "bullet_list_open" || e[u].type === "ordered_list_open") {
		let [t, i] = Nv(e, u, l.options(), r);
		n?.includeSourceMap && Y(t, e[u], n), c.push(t), l.remember(t.raw), u = i;
	} else if (e[u].type === "blockquote_open") {
		let [t, i] = Vv(e, u, l.options(), r);
		n?.includeSourceMap && Y(t, e[u], n), c.push(t), l.remember(t.raw), u = i;
	} else {
		let t = py(e, u, l.options(), r);
		t ? (c.push(t[0]), l.remember(t[0].raw), u = t[1]) : u++;
	}
	return [{
		type: "admonition",
		kind: a,
		title: o,
		children: c,
		raw: `:::${a} ${o}\n${c.map((e) => e.raw).join("\n")}\n:::`
	}, u + 1];
}
var Rv = /^::: ?(warning|info|note|tip|danger|caution|error) ?(.*)$/;
function zv(e, t, n, r) {
	let i = e[t];
	if (i.type !== "container_open") return null;
	let a = Rv.exec(String(i.info ?? ""));
	return a ? Pv(e, t, a, n, r) : null;
}
var Bv = {
	parseContainer: (e, t, n, r) => Lv(e, t, n, r),
	matchAdmonition: zv
};
function Vv(e, t, n, r) {
	let i = [], a = hd(n, !0), o = t + 1;
	for (; o < e.length && e[o].type !== "blockquote_close";) {
		let t = e[o];
		switch (t.type) {
			case "paragraph_open": {
				let s = e[o + 1], c = {
					type: "paragraph",
					children: r(s.children || [], String(s.content ?? ""), void 0, a.options()),
					raw: String(s.content ?? "")
				};
				n?.includeSourceMap && Y(c, t, n), i.push(c), a.remember(c.raw), o += 3;
				break;
			}
			case "bullet_list_open":
			case "ordered_list_open": {
				let [t, n] = Nv(e, o, a.options(), r);
				i.push(t), a.remember(t.raw), o = n;
				break;
			}
			case "blockquote_open": {
				let [t, n] = Vv(e, o, a.options(), r);
				i.push(t), a.remember(t.raw), o = n;
				break;
			}
			default: {
				let t = my(e, o, a.options(), Bv, r);
				t ? (i.push(t[0]), a.remember(t[0].raw), o = t[1]) : o++;
				break;
			}
		}
	}
	let s = {
		type: "blockquote",
		children: i,
		raw: i.map((e) => e.raw).join("\n")
	};
	return n?.includeSourceMap && Y(s, e[t], n), [s, o + 1];
}
function Hv(e) {
	if (e.info?.startsWith("diff")) return hg(e);
	let t = String(e.content ?? ""), n = t.match(/ type="application\/vnd\.ant\.([^"]+)"/), r = t;
	n?.[1] && (r = t.replace(/<antArtifact[^>]*>/g, "").replace(/<\/antArtifact>/g, ""));
	let i = Array.isArray(e.map) && e.map.length === 2;
	return {
		type: "code_block",
		language: n ? n[1] : String(e.info ?? ""),
		code: r,
		raw: r,
		loading: !i
	};
}
function Uv(e, t, n, r) {
	let i = [], a = t + 1, o = [], s = [], c = hd(n, !0);
	for (; a < e.length && e[a].type !== "dl_close";) if (e[a].type === "dt_open") {
		let t = e[a + 1];
		o = r(t.children || [], void 0, void 0, c.options()), c.remember(o.map((e) => e.raw).join("")), a += 3;
	} else if (e[a].type === "dd_open") {
		let t = a + 1;
		for (s = []; t < e.length && e[t].type !== "dd_close";) if (e[t].type === "paragraph_open") {
			let n = e[t + 1];
			s.push({
				type: "paragraph",
				children: r(n.children || [], String(n.content ?? ""), void 0, c.options()),
				raw: String(n.content ?? "")
			}), c.remember(String(n.content ?? "")), t += 3;
		} else t++;
		o.length > 0 && (i.push({
			type: "definition_item",
			term: o,
			definition: s,
			raw: `${o.map((e) => e.raw).join("")}: ${s.map((e) => e.raw).join("\n")}`
		}), o = []), a = t + 1;
	} else a++;
	return [{
		type: "definition_list",
		items: i,
		raw: i.map((e) => e.raw).join("\n")
	}, a + 1];
}
function Wv(e, t, n, r) {
	let i = e[t].meta ?? {}, a = String(i?.label ?? "0"), o = [], s = hd(n, !0), c = t + 1;
	for (; c < e.length && e[c].type !== "footnote_close";) if (e[c].type === "paragraph_open") {
		let t = e[c + 1], n = t.children ? [...t.children] : [];
		e[c + 2].type === "footnote_anchor" && n.push(e[c + 2]);
		let i = {
			type: "paragraph",
			children: r(n, String(t.content ?? ""), void 0, s.options()),
			raw: String(t.content ?? "")
		};
		o.push(i), s.remember(i.raw), c += 3;
	} else c++;
	return [{
		type: "footnote",
		id: a,
		children: o,
		raw: `[^${a}]: ${o.map((e) => e.raw).join("\n")}`
	}, c + 1];
}
function Gv(e, t, n, r) {
	let i = e[t], a = i.attrs, o = Array.isArray(a) && a.length ? Object.fromEntries(a.filter((e) => Array.isArray(e) && e.length >= 1 && e[0]).map(([e, t]) => [String(e), t == null || t === "" || String(t)])) : void 0, s = String(i.tag?.substring(1) ?? "1"), c = Number.parseInt(s, 10), l = e[t + 1], u = String(l.content ?? "");
	return {
		type: "heading",
		level: c,
		text: u,
		...o ? { attrs: o } : {},
		children: r(l.children || [], u, void 0, n),
		raw: u
	};
}
function Kv(e) {
	let t = String(e.content ?? ""), n = e.raw === "$$" ? `$$${t}$$` : String(e.raw ?? "");
	return {
		type: "math_block",
		content: t,
		loading: !!e.loading,
		raw: n,
		markup: e.markup
	};
}
function qv(e) {
	if (!e) return "left";
	for (let t of e) {
		if (!t) continue;
		let [e, n] = t;
		if (!n) continue;
		let r = String(n).trim().toLowerCase();
		if (e === "style") {
			let e = /text-align\s*:\s*(left|right|center)/i.exec(r);
			if (e) return e[1].toLowerCase();
		}
	}
	return "left";
}
function Jv(e) {
	return e?.filename === !0 || e?.explicitFilename === !0 || e?.marketTicker === !0;
}
function Yv(e, t) {
	let n = {
		filename: e?.filename || t?.filename,
		explicitFilename: e?.explicitFilename || t?.explicitFilename,
		marketTicker: e?.marketTicker || t?.marketTicker
	};
	return Jv(n) ? n : void 0;
}
function Xv(e, t, n) {
	let r = Yv(Cd(t), n);
	if (!Jv(r)) return e;
	let i = Fu(e), a = i.linkifyDemotionContext;
	return {
		...i,
		linkifyDemotionContext: {
			filename: a?.filename || r?.filename,
			explicitFilename: a?.explicitFilename || r?.explicitFilename,
			marketTicker: a?.marketTicker || r?.marketTicker
		}
	};
}
function Zv(e, t, n, r) {
	let i = t + 1, a = null, o = [], s = !1;
	for (; i < e.length && e[i].type !== "table_close";) if (e[i].type === "thead_open") s = !0, i++;
	else if (e[i].type === "thead_close") s = !1, i++;
	else if (e[i].type === "tbody_open" || e[i].type === "tbody_close") i++;
	else if (e[i].type === "tr_open") {
		let t = [], c = i + 1, l;
		for (; c < e.length && e[c].type !== "tr_close";) if (e[c].type === "th_open" || e[c].type === "td_open") {
			let i = e[c].type === "th_open", o = e[c + 1], u = String(o.content ?? ""), d = qv(e[c].attrs), f = t.length, p = !i && !s, m = p ? a?.cells[f]?.raw : void 0;
			t.push({
				type: "table_cell",
				header: i || s,
				children: r(o.children || [], u, void 0, Xv(n, m, p ? l : void 0)),
				raw: u,
				align: d
			}), p && (l = Yv(l, Cd(u))), c += 3;
		} else c++;
		let u = {
			type: "table_row",
			cells: t,
			raw: t.map((e) => e.raw).join("|")
		};
		s ? a = u : o.push(u), i = c + 1;
	} else i++;
	a ||= {
		type: "table_row",
		cells: [],
		raw: ""
	};
	let c = e[t].loading === !0;
	return [{
		type: "table",
		header: a,
		rows: o,
		loading: c && !n?.final && o.length === 0,
		raw: [a, ...o].map((e) => e.raw).join("\n")
	}, i + 1];
}
function Qv() {
	return {
		type: "thematic_break",
		raw: "---"
	};
}
var $v = null, ey = /* @__PURE__ */ new WeakMap();
function ty() {
	return $v ||= {
		allowedTagSet: yg(),
		customTagSet: null
	}, $v;
}
function ny(e) {
	if (!e || e.length === 0) return ty();
	let t = ey.get(e);
	if (t) return t;
	let n = e.map(Xl).filter(Boolean);
	if (!n.length) {
		let t = ty();
		return ey.set(e, t), t;
	}
	let r = {
		allowedTagSet: yg({ customHtmlTags: e }),
		customTagSet: new Set(n)
	};
	return ey.set(e, r), r;
}
function ry(e, t, n, r) {
	let i = e[t], a = i.attrs, o = "", s = {};
	if (a) {
		for (let [e, t] of a) if (e === "class") {
			let e = t.match(/(?:\s|^)vmr-container-(\S+)/);
			e && (o = e[1]);
		} else if (e.startsWith("data-")) {
			let n = e.slice(5);
			try {
				s[n] = JSON.parse(t);
			} catch {
				s[n] = t;
			}
		}
	}
	let c = [], l = hd(n, !0), u = t + 1;
	for (; u < e.length && e[u].type !== "vmr_container_close";) if (e[u].type === "paragraph_open") {
		let t = e[u + 1];
		if (t) {
			let i = {
				type: "paragraph",
				children: r(t.children || [], void 0, void 0, l.options()),
				raw: String(t.content ?? "")
			};
			n?.includeSourceMap && Y(i, e[u], n), c.push(i), l.remember(i.raw);
		}
		u += 3;
	} else if (e[u].type === "bullet_list_open" || e[u].type === "ordered_list_open") {
		let [t, i] = Nv(e, u, l.options(), r);
		n?.includeSourceMap && Y(t, e[u], n), c.push(t), l.remember(t.raw), u = i;
	} else if (e[u].type === "blockquote_open") {
		let [t, i] = Vv(e, u, l.options(), r);
		n?.includeSourceMap && Y(t, e[u], n), c.push(t), l.remember(t.raw), u = i;
	} else {
		let t = py(e, u, l.options(), r);
		t ? (c.push(t[0]), l.remember(t[0].raw), u = t[1]) : u++;
	}
	let d = u < e.length && e[u].type === "vmr_container_close", f = d && i.meta?.unclosed !== !0 || !!n?.final, p = `::: ${o}`;
	return Object.keys(s).length > 0 && (p += ` ${JSON.stringify(s)}`), p += "\n", c.length > 0 && (p += i.raw ?? c.map((e) => e.raw).join("\n"), p += "\n"), p += ":::", [{
		type: "vmr_container",
		name: o,
		loading: !f,
		attrs: Object.keys(s).length > 0 ? s : void 0,
		children: c,
		raw: p
	}, d ? u + 1 : u];
}
function iy(e, t, n, r) {
	if (n?.type.endsWith("_close")) {
		let i = Array.isArray(n.map) ? Number(n.map[1]) : NaN;
		return Number.isFinite(i) || (i = Array.isArray(t.map) ? Number(t.map[1]) + 1 : NaN), Sm(e, t, i, r);
	}
	return Y(e, t, r);
}
function ay(e) {
	return e.replace(/^\r?\n/, "").replace(/\r?\n$/, "");
}
var oy = /* @__PURE__ */ new Map();
function sy(e) {
	let t = oy.get(e);
	if (t) return t;
	let n = Gl(e);
	return t = {
		strip: RegExp(`[\\t ]*<\\s*\\/\\s*${n}[^>]*$`, "i"),
		search: RegExp(`<\\s*${n}(?=\\s|>|/)`, "gi"),
		openAny: RegExp(`<\\s*${n}(?=\\s|>|/)`, "gi"),
		closeAny: RegExp(`<\\s*\\/\\s*${n}(?=\\s|>)`, "gi")
	}, oy.set(e, t), t;
}
function cy(e, t) {
	if (!e || !t) return e;
	let n = sy(t).strip;
	return e.replace(n, "");
}
function ly(e, t, n) {
	if (!e || !t) return null;
	let { openAny: r, closeAny: i } = sy(t.toLowerCase()), a = 0, o = Math.max(0, n);
	for (; o < e.length;) {
		let t = e.indexOf("<", o);
		if (t === -1) break;
		if (i.lastIndex = t, i.exec(e)?.index === t) {
			let n = Kl(e.slice(t));
			if (n === -1) return null;
			if (a === 0) return {
				start: t,
				end: t + n + 1
			};
			a--, o = t + n + 1;
		} else if (r.lastIndex = t, r.exec(e)?.index === t) {
			let n = Kl(e.slice(t));
			if (n === -1) return null;
			let r = e.slice(t, t + n + 1);
			/\/\s*>$/.test(r) || a++, o = t + n + 1;
		} else o = t + 1;
	}
	return null;
}
function uy(e, t, n) {
	if (!e || !t) return null;
	let { search: r, openAny: i, closeAny: a } = sy(t.toLowerCase());
	r.lastIndex = Math.max(0, n || 0);
	let o = r.exec(e);
	if (!o || o.index == null) return null;
	let s = o.index, c = e.slice(s), l = Kl(c);
	if (l === -1) return null;
	let u = s + l;
	if (/\/\s*>\s*$/.test(c.slice(0, l + 1))) {
		let t = u + 1;
		return {
			raw: e.slice(s, t),
			start: s,
			end: t
		};
	}
	let d = 1, f = u + 1, p = (t) => (i.lastIndex = t, i.exec(e)?.index === t), m = (t) => (a.lastIndex = t, a.exec(e)?.index === t);
	for (; f < e.length;) {
		let t = e.indexOf("<", f);
		if (t === -1) return {
			raw: e.slice(s),
			start: s,
			end: e.length
		};
		if (m(t)) {
			let n = e.indexOf(">", t);
			if (n === -1) return null;
			if (d--, d === 0) {
				let t = n + 1;
				return {
					raw: e.slice(s, t),
					start: s,
					end: t
				};
			}
			f = n + 1;
		} else if (p(t)) {
			let n = Kl(e.slice(t));
			if (n === -1) return null;
			d++, f = t + n + 1;
		} else f = t + 1;
	}
	return {
		raw: e.slice(s),
		start: s,
		end: e.length
	};
}
function dy(e) {
	return Number.isFinite(e) && e > 0 ? e : 0;
}
function fy(e, t) {
	let n = dy(t);
	if (!e || n <= 0) return 0;
	let r = 0;
	for (let t = 0; t < e.length; t++) if (e[t] === "\n" && (r++, r === n)) return t + 1;
	return e.length;
}
function py(e, t, n, r) {
	let i = e[t], a = n?.includeSourceMap === !0;
	switch (i.type) {
		case "heading_open": {
			let o = Gv(e, t, n, r);
			return a && Y(o, i, n), [o, t + 3];
		}
		case "code_block": {
			let e = Hv(i);
			return a && Y(e, i, n), [e, t + 1];
		}
		case "fence": {
			let e = hg(i);
			return a && Y(e, i, n), [e, t + 1];
		}
		case "math_block": {
			let e = Kv(i);
			return a && Y(e, i, n), [e, t + 1];
		}
		case "html_block": {
			let e = gm(i), r = e.tag ? ny(n?.customHtmlTags) : null;
			if (e.tag && e.loading && r && !r.allowedTagSet.has(e.tag)) {
				let e = String(i.content ?? "").replace(/\n+$/, ""), r = {
					type: "paragraph",
					children: e ? [{
						type: "text",
						content: e,
						raw: e
					}] : [],
					raw: e
				};
				return a && Y(r, i, n), [r, t + 1];
			}
			if (e.tag && r?.customTagSet?.has(e.tag)) {
				let r = e.tag, o = Nu(n) ? n : void 0, s = String(o?.sourceMarkdown ?? ""), c = Number(o?.customHtmlBlockCursor ?? 0), l = Number(i.map?.[0] ?? 0), u = Array.isArray(i.map) ? o?.sourceLineOffsets?.[l] ?? fy(s, l) : 0, d = uy(s, r, Math.max(dy(c), dy(u)));
				d && o && (o.customHtmlBlockCursor = d.end);
				let f = String(d?.raw ?? e.raw ?? ""), p = Kl(f), m = p === -1 ? f : f.slice(0, p + 1), h = p !== -1 && /\/\s*>\s*$/.test(m), g = p === -1 ? null : ly(f, r, p + 1), _ = g?.start ?? -1, v = "";
				p !== -1 && (v = _ !== -1 && p < _ ? f.slice(p + 1, _) : f.slice(p + 1)), _ === -1 && (v = cy(v, r));
				let y = [], b = /\s([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, x;
				for (; (x = b.exec(m)) !== null;) {
					let e = x[1];
					if (!e || e.toLowerCase() === r) continue;
					let t = x[2] || x[3] || x[4] || "";
					y.push([e, t]);
				}
				let S = !n?.final && !h && g == null, C = {
					type: r,
					tag: r,
					content: ay(v),
					raw: String(d?.raw ?? e.raw ?? f),
					loading: S,
					attrs: y.length ? y : void 0
				};
				return a && (d ? C.sourceMap = bm(s, d.start, d.end, n) : Y(C, i, n)), [C, t + 1];
			}
			return a && Y(e, i, n), [e, t + 1];
		}
		case "table_open": {
			let [o, s] = Zv(e, t, n, r);
			return a && Y(o, i, n), [o, s];
		}
		case "dl_open": {
			let [o, s] = Uv(e, t, n, r);
			return a && Y(o, i, n), [o, s];
		}
		case "footnote_open": {
			let [o, s] = Wv(e, t, n, r);
			return a && Y(o, i, n), [o, s];
		}
		case "hr": {
			let e = Qv();
			return a && Y(e, i, n), [e, t + 1];
		}
	}
	return null;
}
function my(e, t, n, r, i) {
	let a = py(e, t, n, i);
	if (a) return a;
	let o = e[t], s = n?.includeSourceMap === !0;
	switch (o.type) {
		case "container_warning_open":
		case "container_info_open":
		case "container_note_open":
		case "container_tip_open":
		case "container_danger_open":
		case "container_caution_open":
		case "container_error_open":
			if (r?.parseContainer) {
				let a = r.parseContainer(e, t, n, i);
				return s && iy(a[0], o, e[a[1] - 1], n), a;
			}
			break;
		case "container_open":
			if (r?.matchAdmonition) {
				let a = r.matchAdmonition(e, t, n, i);
				if (a) return s && iy(a[0], o, e[a[1] - 1], n), a;
			}
			break;
		case "vmr_container_open": {
			let r = ry(e, t, n, i);
			return s && iy(r[0], o, e[r[1] - 1], n), r;
		}
	}
	return null;
}
function hy() {
	return {
		type: "hardbreak",
		raw: "\\\n"
	};
}
function gy(e, t, n, r) {
	let i = e[t + 1], a = String(i.content ?? "");
	return {
		type: "paragraph",
		children: r(i.children || [], a, void 0, n),
		raw: a
	};
}
function _y(e, t, n) {
	let r = t?.map, i = n.sourceMarkdown, a = n.runtime;
	if (!Array.isArray(r) || r.length < 2 || typeof i != "string" || !a) return;
	let o = Number(r[0]), s = Number(r[1]);
	if (!Number.isFinite(o) || !Number.isFinite(s)) return;
	let c = n.sourceLineOffsets;
	if (!c) {
		c = [0];
		for (let e = 0; e < i.length; e++) i[e] === "\n" && c.push(e + 1);
		n.sourceLineOffsets = c;
	}
	a.nodeSourceRanges.set(e, {
		start: c[Math.max(0, Math.trunc(o))] ?? i.length,
		end: c[Math.max(0, Math.trunc(s))] ?? i.length
	});
}
function vy(e, t) {
	return t.nodeSourceRanges.get(e);
}
function yy(e) {
	return e;
}
var by = /* @__PURE__ */ new Map();
function xy(e) {
	let t = e?.customHtmlTags;
	if (!Array.isArray(t) || t.length === 0) return null;
	let n = t.join("\0"), r = by.get(n);
	if (r) return r;
	let i = Zl(t), a = i.length ? new Set(i) : null;
	return a && by.set(n, a), a;
}
function Sy(e) {
	let t = e.raw;
	if (typeof t == "string") return t;
	let n = yy(e).content;
	return typeof n == "string" ? n : e.type === "hardbreak" ? "<br>" : "";
}
function Cy(e) {
	return {
		type: "paragraph",
		children: e,
		raw: e.map(Sy).join("")
	};
}
function wy(e, t) {
	if (t.sourceMap) for (let n of e) n.sourceMap ||= t.sourceMap;
}
function Ty(e, t) {
	if (e.type !== "paragraph") return null;
	let n = yy(e).children, r = Array.isArray(n) ? n : [];
	if (r.length === 0) return null;
	let i = xy(t);
	if (!i?.size) return null;
	let a = -1;
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		if (!i.has(String(t?.type ?? "").toLowerCase())) continue;
		let n = r.slice(0, e);
		if (String(yy(t).content ?? "").trim() && n.some((e) => e?.type === "hardbreak")) {
			a = e;
			break;
		}
	}
	if (a === -1) return null;
	let o = r.slice(0, a), s = r[a];
	if (!s) return null;
	let c = [];
	o.length && c.push(Cy(o)), c.push(s);
	let l = r.slice(a + 1);
	return l.length && c.push(Cy(l)), c;
}
function Ey(e, t, n) {
	if (!e || !Array.isArray(e)) return [];
	let r = [], i = [], a = hd(t), o = t?.includeSourceMap === !0, s = 0;
	for (; s < e.length;) {
		let c = my(e, s, a.options(), Bv, n);
		if (c) {
			_y(c[0], e[s], t), r.push(c[0]), a.remember(c[0].raw), i.push(a.snapshot()), s = c[1];
			continue;
		}
		let l = e[s];
		switch (l.type) {
			case "paragraph_open": {
				let i = String(e[s + 1]?.content ?? ""), c = gy(e, s, a.options(i), n);
				o && Y(c, l, t);
				let u = Ty(c, t);
				if (u) {
					o && wy(u, c);
					for (let e of u) _y(e, l, t);
					r.push(...u);
				} else _y(c, l, t), r.push(c);
				a.remember(c.raw), s += 3;
				break;
			}
			case "bullet_list_open":
			case "ordered_list_open": {
				let [i, c] = Nv(e, s, a.options(), n);
				o && Y(i, l, t), _y(i, l, t), r.push(i), a.remember(i.raw), s = c;
				break;
			}
			case "blockquote_open": {
				let [i, c] = Vv(e, s, a.options(), n);
				o && Y(i, l, t), _y(i, l, t), r.push(i), a.remember(i.raw), s = c;
				break;
			}
			case "footnote_anchor": {
				let e = l.meta ?? {}, n = {
					type: "footnote_anchor",
					id: String(e.label ?? l.content ?? ""),
					raw: String(l.content ?? "")
				};
				o && Y(n, l, t), _y(n, l, t), r.push(n), a.remember(String(l.content ?? "")), s++;
				break;
			}
			case "hardbreak":
				r.push(hy()), a.reset(), s++;
				break;
			case "text": {
				let e = String(l.content ?? ""), n = {
					type: "paragraph",
					raw: e,
					children: e ? [{
						type: "text",
						content: e,
						raw: e
					}] : []
				};
				o && Y(n, l, t), _y(n, l, t), r.push(n), a.remember(e), s++;
				break;
			}
			case "inline":
				{
					let e = String(l.content ?? ""), i = n(l.children || [], e, void 0, a.options(e));
					if (i.length !== 0) {
						if (i.every((e) => e.type === "html_block")) {
							if (o) for (let e of i) Y(e, l, t);
							for (let e of i) _y(e, l, t);
							r.push(...i);
						} else {
							let n = {
								type: "paragraph",
								raw: e,
								children: i
							};
							o && Y(n, l, t);
							let a = Ty(n, t);
							if (a) {
								o && wy(a, n);
								for (let e of a) _y(e, l, t);
								r.push(...a);
							} else _y(n, l, t), r.push(n);
						}
					}
					a.remember(e);
				}
				s += 1;
				break;
			default: s += 1;
		}
		let u = a.snapshot();
		for (; i.length < r.length;) i.push(u);
	}
	return t.linkifyDemotionResultContexts = i, r;
}
function Dy(e, t) {
	let n = e.sourceLineOffsets;
	if (n?.source === t) return n.offsets;
	if (n && t.length > n.source.length && e.sourceExtends(n.source, t)) {
		let e = n.offsets;
		for (let r = n.source.length; r < t.length; r++) t.charCodeAt(r) === 10 && e.push(r + 1);
		return n.source = t, e;
	}
	let r = Oy(t);
	return e.sourceLineOffsets = {
		source: t,
		offsets: r
	}, r;
}
function Oy(e) {
	let t = [0];
	for (let n = 0; n < e.length; n++) e.charCodeAt(n) === 10 && t.push(n + 1);
	return t;
}
var ky = /* @__PURE__ */ new WeakMap(), Ay = /* @__PURE__ */ new WeakSet(), jy = /* @__PURE__ */ new WeakSet();
function My(e, t) {
	return e.customHtmlTags === t.customHtmlTags && e.hasCustomParserExtensions === t.hasCustomParserExtensions && e.includeSourceMap === t.includeSourceMap && e.postTransformNodes === t.postTransformNodes && e.postTransformTokens === t.postTransformTokens && e.preTransformTokens === t.preTransformTokens && e.requireClosingStrong === t.requireClosingStrong && e.reuseStableTopLevelNodes === t.reuseStableTopLevelNodes && e.streamParse === t.streamParse && e.validateLink === t.validateLink;
}
var Ny = class {
	constructor(e) {
		this.streamParseEnvs = /* @__PURE__ */ new Map(), this.htmlPassIdentityPreserving = !1, this.detailsStitchCache = /* @__PURE__ */ new WeakMap(), this.nodeSourceRanges = /* @__PURE__ */ new WeakMap(), this.finalized = !1, this.resettingStream = !1, this.streamStateActive = !1, this.streamResetInCurrentRootParse = !1, this.markdownIt = e;
	}
	sourceExtends(e, t) {
		return this.sourceRelationPrevious === e && this.sourceRelationCurrent === t ? !0 : t.startsWith(e) ? (this.sourceRelationPrevious = e, this.sourceRelationCurrent = t, !0) : !1;
	}
	beginRootParse(e, t) {
		this.streamResetInCurrentRootParse = !1;
		let n = this.documentSource !== void 0 && e !== this.documentSource && !this.sourceExtends(this.documentSource, e), r = this.semantics !== void 0 && !My(this.semantics, t);
		(this.finalized || n || r) && this.resetDocument(this.streamStateActive), this.finalized = !1, this.documentSource = e, this.semantics = t;
	}
	finishRootParse(e) {
		this.sourceRelationPrevious = void 0, this.sourceRelationCurrent = void 0, e && (this.clearDocumentCaches(), this.documentSource = void 0, this.semantics = void 0, this.finalized = !0);
	}
	resetForFinalAutoParse() {
		this.streamResetInCurrentRootParse || this.resetStreamOnly(), this.clearDocumentCaches();
	}
	markStreamParseStarted() {
		this.streamStateActive = !0;
	}
	resetDocument(e) {
		e && this.resetStreamOnly(), this.clearDocumentCaches(), this.documentSource = void 0, this.semantics = void 0, this.finalized = !1;
	}
	resetStreamOnly() {
		let e = this.markdownIt.stream, t = e?.reset;
		if (e && typeof t == "function") {
			this.resettingStream = !0;
			try {
				t.call(e), this.streamStateActive = !1, this.streamResetInCurrentRootParse = !0;
			} finally {
				this.resettingStream = !1;
			}
		}
	}
	isResettingStream() {
		return this.resettingStream;
	}
	handleExternalStreamReset() {
		this.streamStateActive = !1, this.streamResetInCurrentRootParse = !0, this.clearDocumentCaches(), this.documentSource = void 0, this.semantics = void 0, this.finalized = !1;
	}
	invalidateConfiguration() {
		this.resetDocument(!0);
	}
	dispose() {
		this.resetDocument(!0), ky.delete(this.markdownIt);
	}
	clearDocumentCaches() {
		this.safeMarkdown = void 0, this.tolerantMathBoundary = void 0, this.pendingExplicitMathTail = void 0, this.streamParseEnvs.clear(), this.topLevelStreamParseMode = void 0, this.structuredStream = void 0, this.htmlPassIdentityPreserving = !1, this.siblingHtmlChildren = void 0, this.detailsStitchCache = /* @__PURE__ */ new WeakMap(), this.nodeSourceRanges = /* @__PURE__ */ new WeakMap(), this.sourceLineOffsets = void 0, this.sourceRelationPrevious = void 0, this.sourceRelationCurrent = void 0;
	}
};
function Py(e) {
	let t = e, n = e;
	if (!Ay.has(t)) {
		Ay.add(t);
		let r = e.use;
		e.use = function(...e) {
			try {
				return n.__markstreamHasCustomParserExtensions = !0, Reflect.apply(r, this, e);
			} finally {
				ky.get(t)?.invalidateConfiguration();
			}
		};
		let i = e.set;
		e.set = function(...e) {
			try {
				return Reflect.apply(i, this, e);
			} finally {
				ky.get(t)?.invalidateConfiguration();
			}
		};
	}
	let r = e.stream;
	if (!r || typeof r.reset != "function") return;
	let i = r;
	if (jy.has(i)) return;
	jy.add(i);
	let a = r.reset;
	r.reset = function(...e) {
		let n = ky.get(t);
		try {
			return Reflect.apply(a, this, e);
		} finally {
			n?.isResettingStream() || n?.handleExternalStreamReset();
		}
	};
}
function Fy(e) {
	let t = e, n = ky.get(t);
	return n || (n = new Ny(e), ky.set(t, n)), Py(e), n;
}
function Iy(e, t) {
	if (e === t) return;
	let n = e.split(/\r?\n/), r = t.split(/\r?\n/), i = [], a = 0;
	for (let e = 0; e < r.length; e++) {
		let t = r[e] ?? "";
		if (n[a] === t) {
			i[e] = {
				startLine: a,
				endLine: a + 1
			}, a++;
			continue;
		}
		let o = n[a] ?? "";
		if (t !== "" && o !== t && o.startsWith(t)) {
			let n = t, s = -1;
			for (let t = e + 1; t < r.length; t++) {
				if (n += r[t] ?? "", n === o) {
					s = t;
					break;
				}
				if (!o.startsWith(n)) break;
			}
			if (s !== -1) {
				for (let t = e; t <= s; t++) i[t] = {
					startLine: a,
					endLine: a + 1
				};
				a++, e = s;
				continue;
			}
			i[e] = {
				startLine: a,
				endLine: a + 1
			};
			continue;
		}
		let s = n[a] ?? "", c = -1;
		for (let e = a + 1; e < n.length; e++) {
			if (s += `\\n${n[e] ?? ""}`, s === t) {
				c = e + 1;
				break;
			}
			if (!t.startsWith(s)) break;
		}
		if (c !== -1) {
			i[e] = {
				startLine: a,
				endLine: c
			}, a = c;
			continue;
		}
		let l = -1;
		if (t !== "") {
			let e = Math.min(n.length, a + 80);
			for (let r = a; r < e; r++) if (n[r] === t) {
				l = r;
				break;
			}
		}
		if (l !== -1) {
			i[e] = {
				startLine: l,
				endLine: l + 1
			}, a = l + 1;
			continue;
		}
		let u = Math.min(Math.max(0, n.length - 1), Math.max(0, a - 1));
		i[e] = {
			startLine: u,
			endLine: u + 1
		};
	}
	return (e) => {
		let t = Number.isFinite(e) ? Math.max(0, Math.trunc(e)) : 0;
		if (t < i.length) return i[t] ?? {
			startLine: 0,
			endLine: 0
		};
		let r = i[i.length - 1] ?? {
			startLine: Math.max(0, n.length - 1),
			endLine: n.length
		}, a = Math.min(n.length, r.endLine + t - i.length);
		return {
			startLine: a,
			endLine: Math.min(n.length, a + 1)
		};
	};
}
var Ly = /* @__PURE__ */ new Map();
function Ry(e) {
	let t = Ly.get(e);
	return t || (t = new RegExp(String.raw`(^[\t ]*<\s*\/\s*${e}\s*>[\t ]*)(\r?\n)(?![\t ]*\r?\n|$)`, "gim"), Ly.size >= 64 && Ly.clear(), Ly.set(e, t)), t;
}
function zy(e) {
	let t = (e) => e === " " || e === "	" || e === "\n" || e === "\r", n = (e) => {
		if (!e || e[0] !== "<" || e.includes(">")) return !1;
		let n = 1;
		if (n < e.length && t(e[n]) || e.startsWith("<!--") || e.startsWith("<?") || e.startsWith("<!") || e[n] === "/" && (n++, n < e.length && t(e[n]))) return !1;
		let r = (e) => {
			let t = e.charCodeAt(0);
			return t >= 65 && t <= 90 || t >= 97 && t <= 122;
		}, i = (e) => {
			let t = e.charCodeAt(0);
			return t >= 48 && t <= 57;
		}, a = (e) => e === "!" || r(e), o = (e) => r(e) || i(e) || e === ":" || e === "-", s = (e) => r(e) || i(e) || e === "_" || e === "." || e === ":" || e === "-", c = s;
		if (n >= e.length || !a(e[n])) return !1;
		for (n++; n < e.length && o(e[n]);) n++;
		for (; n < e.length;) {
			for (; n < e.length && t(e[n]);) n++;
			if (n >= e.length) return !0;
			if (e[n] === "/") {
				for (n++; n < e.length && t(e[n]);) n++;
				return n >= e.length;
			}
			if (!s(e[n])) return !1;
			for (n++; n < e.length && c(e[n]);) n++;
			for (; n < e.length && t(e[n]);) n++;
			if (n < e.length && e[n] === "=") {
				for (n++; n < e.length && t(e[n]);) n++;
				if (n >= e.length) return !0;
				let r = e[n];
				if (r === "\"" || r === "'") {
					for (n++; n < e.length && e[n] !== r;) n++;
					if (n >= e.length) return !0;
					n++;
				} else {
					for (; n < e.length;) {
						let r = e[n];
						if (t(r) || r === "<" || r === ">" || r === "\"" || r === "'" || r === "`") break;
						n++;
					}
					if (n >= e.length) return !0;
				}
			}
		}
		return !0;
	}, r = String(e ?? ""), i = r.lastIndexOf("<");
	if (i === -1) return r;
	if (i > 0) {
		let e = r[i - 1], t = e === " " || e === "	" || e === "\n" || e === "\r", n = r[i - 2];
		if (!t && (e !== "n" && e !== "r" || n !== "\\")) return r;
	}
	let a = r.slice(i);
	return a.includes(">") || a.length > 1 && (a[1] === " " || a[1] === "	" || a[1] === "\n" || a[1] === "\r") || !n(a) || Qm(r, i) ? r : r.slice(0, i);
}
function By(e, t) {
	if (!e || !t.length) return e;
	let n = new Set(t.map((e) => String(e ?? "").toLowerCase()).filter(Boolean));
	if (!n.size) return e;
	let r = (e) => e === " " || e === "	", i = (e) => {
		let t = e.charCodeAt(0);
		return t >= 65 && t <= 90 || t >= 97 && t <= 122 || t >= 48 && t <= 57 || e === "_" || e === "-" || e === ":";
	}, a = (e) => {
		if (!e) return !1;
		if (e[0] === "	") return !0;
		let t = 0;
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (r === " ") {
				if (t++, t >= 4) return !0;
			} else {
				if (r === "	") return !0;
				break;
			}
		}
		return !1;
	}, o = (e) => {
		let t = !1, n = !1;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (i === "\\") r++;
			else if (!n && i === "'") t = !t;
			else if (!t && i === "\"") n = !n;
			else if (!t && !n && i === ">") return r;
		}
		return -1;
	}, s = (e) => {
		let t = 0;
		for (; t < e.length && r(e[t]);) t++;
		let n = e[t];
		if (n !== "`" && n !== "~") return null;
		let i = t;
		for (; i < e.length && e[i] === n;) i++;
		let a = i - t;
		return a < 3 ? null : {
			markerChar: n,
			markerLen: a,
			rest: e.slice(i)
		};
	}, c = (t, s) => {
		if (a(t)) return -1;
		let c = t.replace(/^[ \t]+/, "");
		if (!c || c.startsWith(">") || c.startsWith("|") || /^(?:[*+-]|\d+[.)])[\t ]+/.test(c)) return -1;
		let l = !1, u = 0;
		for (; u < t.length;) {
			let a = t[u];
			if (a !== "<") {
				r(a) || (l = !0), u++;
				continue;
			}
			let c = o(t.slice(u));
			if (c === -1) {
				l = !0, u++;
				continue;
			}
			let d = t.slice(u, u + c + 1), f = 1;
			for (; f < d.length && r(d[f]);) f++;
			if (f >= d.length) {
				l = !0, u++;
				continue;
			}
			let p = d[f];
			if (p === "!" || p === "?" || p === "/") {
				l = !0, u += c + 1;
				continue;
			}
			let m = f;
			for (; f < d.length && i(d[f]);) f++;
			if (f === m) {
				l = !0, u++;
				continue;
			}
			let h = d.slice(m, f).toLowerCase(), g = d[f];
			if (g && g !== " " && g !== "	" && g !== ">" && g !== "/") {
				l = !0, u++;
				continue;
			}
			let _ = new RegExp(String.raw`<\s*\/\s*${h}\s*>`, "i"), v = /\/\s*>$/.test(d), y = _.test(t.slice(u + c + 1)), b = _.test(e.slice(s + u + c + 1)), x = /[\r\n]/.test(e.slice(s + u + c + 1));
			if (l && n.has(h) && !v && !y && (b || x)) return u;
			l = !0, u += c + 1;
		}
		return -1;
	}, l = !1, u = "", d = 0, f = "", p = 0;
	for (; p < e.length;) {
		let t = e.indexOf("\n", p), n = t !== -1, r = n && t > p && e[t - 1] === "\r", i = n ? r ? t - 1 : t : e.length, a = e.slice(p, i), o = n ? r ? "\r\n" : "\n" : "", m = s(a), h = a;
		if (!l && !m) {
			let e = c(a, p);
			if (e !== -1) {
				let t = o || "\n";
				h = `${a.slice(0, e).replace(/[ \t]+$/, "")}${t}${t}${a.slice(e).replace(/^[ \t]+/, "")}`;
			}
		}
		f += h, f += o, m && (l ? m.markerChar === u && m.markerLen >= d && /^\s*$/.test(m.rest) && (l = !1, u = "", d = 0) : (l = !0, u = m.markerChar, d = m.markerLen)), p = n ? t + 1 : e.length;
	}
	return f;
}
function Vy(e, t) {
	if (!e || !t.length) return e;
	let n = new Set(t.map((e) => String(e ?? "").toLowerCase()));
	if (!n.size) return e;
	let r = (e) => e === " " || e === "	", i = (e) => {
		let t = e.charCodeAt(0);
		return t >= 65 && t <= 90 || t >= 97 && t <= 122 || t >= 48 && t <= 57 || e === "_" || e === "-";
	}, a = (e) => {
		let t = 0;
		for (; t < e.length && r(e[t]);) t++;
		return e.slice(t);
	}, o = (e) => {
		let t = !1, n = !1;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (i === "\\") r++;
			else if (!n && i === "'") t = !t;
			else if (!t && i === "\"") n = !n;
			else if (!t && !n && i === ">") return r;
		}
		return -1;
	}, s = (e, t, n) => {
		let a = n.toLowerCase(), o = e.indexOf("<", t);
		for (; o !== -1;) {
			let t = o + 1;
			for (; t < e.length && r(e[t]);) t++;
			if (t >= e.length || e[t] !== "/") {
				o = e.indexOf("<", o + 1);
				continue;
			}
			for (t++; t < e.length && r(e[t]);) t++;
			if (t + a.length > e.length) {
				o = e.indexOf("<", o + 1);
				continue;
			}
			let n = !0;
			for (let r = 0; r < a.length; r++) {
				let i = e[t + r];
				if ((i >= "A" && i <= "Z" ? String.fromCharCode(i.charCodeAt(0) + 32) : i) !== a[r]) {
					n = !1;
					break;
				}
			}
			if (!n) {
				o = e.indexOf("<", o + 1);
				continue;
			}
			let s = t + a.length;
			if (s < e.length && i(e[s])) o = e.indexOf("<", o + 1);
			else {
				for (; s < e.length && r(e[s]);) s++;
				if (s < e.length && e[s] === ">") return !0;
				o = e.indexOf("<", o + 1);
			}
		}
		return !1;
	}, c = (e) => {
		let t = 0;
		for (; t < e.length && r(e[t]);) t++;
		if (t >= e.length || e[t] !== "<") return e;
		for (t++; t < e.length && r(e[t]);) t++;
		if (t >= e.length || e[t] === "/") return e;
		let c = t;
		for (; t < e.length && i(e[t]);) t++;
		if (t === c) return e;
		let l = e.slice(c, t).toLowerCase();
		if (!n.has(l)) return e;
		let u = o(e.slice(t));
		if (u === -1) return e;
		let d = t + u;
		if (s(e, d + 1, l)) return e;
		let f = a(e.slice(d + 1));
		return f ? `${e.slice(0, d + 1)}\n${f}` : e;
	}, l = "", u = 0;
	for (; u < e.length;) {
		let t = e.indexOf("\n", u);
		if (t === -1) {
			l += c(e.slice(u));
			break;
		}
		let n = t > u && e[t - 1] === "\r", r = n ? t - 1 : t, i = e.slice(u, r);
		l += c(i), l += n ? "\r\n" : "\n", u = t + 1;
	}
	return l;
}
function Hy(e, t) {
	if (!e || !t.length) return e;
	let n = new Set(t.map((e) => String(e ?? "").toLowerCase()));
	if (!n.size) return e;
	let r = (e) => e === " " || e === "	", i = (e) => {
		let t = 0, n = !1, i = 0;
		for (; t < e.length;) {
			for (; t < e.length && r(e[t]);) t++;
			if (t >= e.length || e[t] !== ">") break;
			for (n = !0, t++; t < e.length && r(e[t]);) t++;
			i = t;
		}
		return n ? {
			prefix: e.slice(0, i),
			content: e.slice(i)
		} : null;
	}, a = (e) => {
		let t = 0;
		for (; t < e.length && r(e[t]);) t++;
		let n = e[t];
		if (n !== "`" && n !== "~") return null;
		let i = t;
		for (; i < e.length && e[i] === n;) i++;
		let a = i - t;
		return a < 3 ? null : {
			markerChar: n,
			markerLen: a,
			rest: e.slice(i)
		};
	}, o = Array.from(n).map((e) => new RegExp(String.raw`(<\s*\/\s*${e}\s*>)${"(?=[\\t ]*(?:#{1,6}[\\t ]+|>|(?:[*+-]|\\d+[.)])[\\t ]+|(?:`{3,}|~{3,})|\\||\\$\\$|:{3,}|\\[\\^[^\\]]+\\]:|(?:-{3,}|\\*{3,}|_{3,})))"}`, "gi")), s = !1, c = "", l = 0, u = "", d = 0;
	for (; d < e.length;) {
		let t = e.indexOf("\n", d), n = t !== -1, r = n && t > d && e[t - 1] === "\r", f = n ? r ? t - 1 : t : e.length, p = e.slice(d, f), m = n ? r ? "\r\n" : "\n" : "", h = i(p), g = h?.prefix ?? "", _ = h?.content ?? p, v = a(_);
		v && (s ? v.markerChar === c && v.markerLen >= l && /^\s*$/.test(v.rest) && (s = !1, c = "", l = 0) : (s = !0, c = v.markerChar, l = v.markerLen));
		let y = _;
		if (!s && y.includes("</")) for (let e of o) y = y.replace(e, (e, t, n, r) => {
			if (r.replace(/^[\t ]+/, "").startsWith("|")) return e;
			let i = r.slice(0, n).replace(/^[\t ]+/, "");
			if (i.length > 0) {
				let n = t.match(/^<\s*\/\s*([A-Z][\w:-]*)/i)?.[1]?.toLowerCase() ?? "", r = i.match(/^<\s*([A-Z][\w:-]*)/i)?.[1]?.toLowerCase() ?? "";
				if (!n || !r || n !== r) return e;
			}
			return `${t}\n\n`;
		});
		if (g) {
			let e = g + y.split("\n").join(`\n${g}`);
			u += e;
		} else u += y;
		u += m, d = n ? t + 1 : e.length;
	}
	return u;
}
function Uy(e, t) {
	if (!e || !t.length) return e;
	let n = new Set(t.map((e) => String(e ?? "").toLowerCase()));
	if (!n.size) return e;
	let r = (e) => e === " " || e === "	", i = (e) => {
		if (!e) return !1;
		if (e[0] === "	") return !0;
		let t = 0;
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (r === " ") {
				if (t++, t >= 4) return !0;
			} else {
				if (r === "	") return !0;
				break;
			}
		}
		return !1;
	}, a = (e) => {
		let t = e.charCodeAt(0);
		return t >= 65 && t <= 90 || t >= 97 && t <= 122 || t >= 48 && t <= 57 || e === "_" || e === "-" || e === ":";
	}, o = (e) => {
		let t = 0;
		for (; t < e.length && r(e[t]);) t++;
		return e.slice(t);
	}, s = (e) => {
		let t = 0, n = !1, i = 0;
		for (; t < e.length;) {
			for (; t < e.length && r(e[t]);) t++;
			if (t >= e.length || e[t] !== ">") break;
			for (n = !0, t++; t < e.length && r(e[t]);) t++;
			i = t;
		}
		if (!n) return null;
		let a = e.slice(0, i);
		return {
			prefix: a,
			key: a.replace(/[ \t]+$/, ""),
			content: e.slice(i)
		};
	}, c = (e) => o(e).startsWith("<"), l = (e) => {
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			if (n !== " " && n !== "	") return !1;
		}
		return !0;
	}, u = (e) => {
		if (i(e)) return "";
		let t = o(e);
		if (!t.startsWith("<")) return "";
		let s = 1;
		for (; s < t.length && r(t[s]);) s++;
		if (s >= t.length || t[s] === "/" || t[s] === "!" || t[s] === "?") return "";
		let c = s;
		for (; s < t.length && a(t[s]);) s++;
		if (s === c) return "";
		let l = t.slice(c, s).toLowerCase();
		if (!n.has(l)) return "";
		let u = t[s];
		return u && u !== " " && u !== "	" && u !== ">" && u !== "/" ? "" : l;
	}, d = (e) => {
		if (i(e)) return null;
		let t = o(e);
		if (!t.startsWith("<")) return null;
		let s = 1;
		for (; s < t.length && r(t[s]);) s++;
		if (s >= t.length) return null;
		let c = t[s] === "/";
		if (c) for (s++; s < t.length && r(t[s]);) s++;
		let l = t[s];
		if (!l || l === "!" || l === "?") return null;
		let u = s;
		for (; s < t.length && a(t[s]);) s++;
		if (s === u) return null;
		let d = t.slice(u, s).toLowerCase();
		if (!n.has(d)) return null;
		let f = t[s];
		if (f && f !== " " && f !== "	" && f !== ">" && f !== "/") return null;
		if (c) return {
			type: "close",
			name: d
		};
		if (/\/\s*>\s*$/.test(t)) return {
			type: "open",
			name: d,
			complete: !0
		};
		let p = t.indexOf(">", s);
		if (p !== -1) {
			let e = t.slice(p + 1);
			if (RegExp(`<\\s*\\/\\s*${d}\\s*>`, "i").test(e)) return {
				type: "open",
				name: d,
				complete: !0
			};
		}
		return {
			type: "open",
			name: d,
			complete: !1
		};
	}, f = (e) => {
		if (i(e)) return null;
		let t = o(e).replace(/[ \t]+$/, "");
		if (!t.startsWith("<") || /^<\s*(?:!--|!doctype\b|\?)/i.test(t)) return null;
		let n = t.match(/^<\s*([A-Z][\w:-]*)\b[^>]*\/\s*>\s*$/i);
		if (n?.[1]) return n[1].toLowerCase();
		let r = t.match(/^<\s*([A-Z][\w:-]*)\b[^>]*>[\s\S]*<\s*\/\s*([A-Z][\w:-]*)\s*>\s*$/i);
		if (!r?.[1] || !r[2]) return null;
		let a = r[1].toLowerCase();
		return a === r[2].toLowerCase() ? a : null;
	}, p = !1, m = "", h = 0, g = (e) => {
		let t = 0;
		for (; t < e.length && r(e[t]);) t++;
		let n = e[t];
		if (n !== "`" && n !== "~") return null;
		let i = t;
		for (; i < e.length && e[i] === n;) i++;
		let a = i - t;
		return a < 3 ? null : {
			markerChar: n,
			markerLen: a,
			rest: e.slice(i)
		};
	}, _ = (e) => g(e), v = (e) => {
		let t = o(e);
		return t ? i(e) ? !0 : /^(?:#{1,6}[ \t]+|>|[*+-][ \t]+|\d+[.)][ \t]+|`{3,}|~{3,}|\||\$\$|:{3,}|\[\^[^\]]+\]:|-{3,}|\*{3,}|_{3,})/.test(t) : !1;
	}, y = (t, n, r) => {
		let i = t, a = 0;
		for (; i < e.length;) {
			let t = e.indexOf("\n", i), o = t !== -1, c = o && t > i && e[t - 1] === "\r", u = o ? c ? t - 1 : t : e.length, f = e.slice(i, u), p = s(f), m = p?.key ?? "";
			if (a > 0 && n && m !== n) break;
			let h = p?.content ?? f, g = d(h);
			if (g?.name === r) {
				if (g.type === "open") g.complete || a++;
				else if (a > 0 && (a--, a === 0)) return !1;
			} else if (a > 0 && (l(h) || v(h))) return !0;
			if (o) i = t + 1;
			else break;
		}
		return !1;
	}, b = "", x = 0, S = !0, C = !1, w = !1, T = "\n", E = [], D = "";
	for (; x < e.length;) {
		let t = e.indexOf("\n", x), n = t !== -1, r = n && t > x && e[t - 1] === "\r", i = n ? r ? t - 1 : t : e.length, a = e.slice(x, i), o = n ? r ? "\r\n" : "\n" : "", g = s(a), v = g?.key ?? "", O = g?.content ?? a, k = _(O);
		k && (p ? k.markerChar === m && k.markerLen >= h && /^\s*$/.test(k.rest) && (p = !1, m = "", h = 0) : (p = !0, m = k.markerChar, h = k.markerLen));
		let A = E.length > 0;
		if (!p && !A) {
			let e = u(O), t = !!e && !S && C && w && y(x, v, e);
			e && !S && (!C || t) && (v && D && v === D ? b += `${v}${T}` : v || (b += T));
		}
		if (b += a, b += o, o && (T = o), !p) {
			let e = d(O);
			if (e) {
				if (e.type === "open") e.complete || E.push(e.name);
				else for (let t = E.length - 1; t >= 0; t--) if (E[t] === e.name) {
					E.length = t;
					break;
				}
			}
		}
		let j = l(O);
		S = j, C = !j && c(O), w = !j && !!f(O), D = v, x = n ? t + 1 : e.length;
	}
	return b;
}
function Wy(e, t, n) {
	let r = e;
	if (t?.length && r.includes("<")) {
		let e = Zl(t);
		if (e.length && (r = By(r, e), r = Vy(r, e), r = Uy(r, e), r = Hy(r, e), r.includes("</"))) for (let t of e) r = r.replace(Ry(t), "$1$2$2");
	}
	return n || (r = zy(r)), r;
}
var Gy = 1024, Ky = 16;
function qy(e, t, n) {
	let r = e.replace(/([^\\])\r(ight|ho)/g, "$1\\r$2"), i = uh(r);
	return r = r.replace(/([^\\])\r?\n(abla|eq|ot|exists)/g, (e, t, n, r) => {
		i.scanTo(r + 1);
		let a = i.inMath();
		return i.scanTo(r + e.length), a ? `${t}\\n${n}` : e;
	}), t || (r.endsWith("- *") && (r = r.replace(/- \*$/, "- \\*")), /(?:^|\n)\s*-\s*$/.test(r) ? r = r.replace(/(?:^|\n)\s*-\s*$/, (e) => e.startsWith("\n") ? "\n" : "") : /(?:^|\n)\s*--\s*$/.test(r) ? r = r.replace(/(?:^|\n)\s*--\s*$/, (e) => e.startsWith("\n") ? "\n" : "") : /(?:^|\n)\s*>\s*$/.test(r) ? r = r.replace(/(?:^|\n)\s*>\s*$/, (e) => e.startsWith("\n") ? "\n" : "") : /\n\s*[*+]\s*$/.test(r) ? r = r.replace(/\n\s*[*+]\s*$/, "\n") : /(?:^|\n)\s*\d+\s*$/.test(r) ? /^\d+$/.test(r.trim()) || (r = r.replace(/(?:^|\n)\s*\d+\s*$/, (e) => e.startsWith("\n") ? "\n" : "")) : /(?:^|\n)\s*\d+[.)]\s+\*{1,3}\s*$/.test(r) ? r = r.replace(/((?:^|\n)\s*\d+[.)]\s+)(\*{1,3})\s*$/, (e, t, n) => `${t}${n.split("").map(() => "\\*").join("")}`) : /(?:^|\n)\s*\d+[.)]\s*$/.test(r) ? r = r.replace(/(?:^|\n)\s*\d+[.)]\s*$/, (e) => e.startsWith("\n") ? "\n" : "") : /\n[[(]\n*$/.test(r) && (r = r.replace(/(\n\[|\n\()+\n*$/g, "\n")), r = th(r, n.customHtmlTags) ?? r), r = Wy(r, n.customHtmlTags, t), r;
}
function Jy(e, t, n, r) {
	let i = `${n ? "final" : "stream"}:${(r.customHtmlTags ?? []).join(",")}`, a = r.isFragment ? void 0 : e.safeMarkdown, o;
	if (!n && !r.customHtmlTags?.length && a && a.mode === i && t.length >= a.source.length && e.sourceExtends(a.source, t)) {
		let e = Math.max(0, a.source.length - Gy - Ky), i = qy(t.slice(e), n, r), s = a.source.length - e;
		o = i.length >= s && i.slice(0, s) === a.safeMarkdown.slice(-s) ? a.safeMarkdown.slice(0, a.safeMarkdown.length - s) + i : qy(t, n, r);
	} else o = qy(t, n, r);
	return n || (o = ih(o, e, !r.isFragment)), r.isFragment || (e.safeMarkdown = {
		source: t,
		safeMarkdown: o,
		mode: i
	}), o;
}
function Yy() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
function Xy(e, t, n) {
	e && (e[t] = (e[t] ?? 0) + n);
}
function Zy(e) {
	return e.parserMetrics;
}
function Qy(e, t, n) {
	return t && Xy(t, "parseMarkdownToStructureTotalMs", Yy() - n), e;
}
function $y(e, t, n, r) {
	return Qy(kv(e, t), n, r);
}
function eb(e, t, n) {
	if (!n) return Ey(e, t, Dv);
	Xy(n, "processTokensInputTokens", e.length);
	let r = Yy(), i = Ey(e, t, Dv);
	return Xy(n, "processTokensMs", Yy() - r), i;
}
function tb(e, t) {
	let n = e, r = typeof n.validateLink == "function" && n.__markstreamOriginalValidateLink && n.validateLink !== n.__markstreamOriginalValidateLink ? n.validateLink : void 0;
	return t.validateLink ?? r ?? n.options?.validateLink ?? (typeof n.validateLink == "function" ? n.validateLink : void 0);
}
function nb(e, t) {
	let n = t.runtime, r = t.markdownIt, i = {
		...t,
		customHtmlBlockCursor: 0,
		sourceLineOffsets: void 0
	}, a = Zy(i), o = a ? { recordTokenCloneMs: (e) => Xy(a, "tokenCloneMs", e) } : void 0, s = a ? Yy() : 0, c = !!i.final, l = (e ?? "").toString();
	i.isFragment || hh(n, i);
	let u = Jy(n, l, c, i);
	a && Xy(a, "safeMarkdownMs", Yy() - s);
	let d = em(u);
	if (d) {
		if (i.includeSourceMap) {
			let e = {
				...i,
				sourceLineMapper: Iy(l, u)
			};
			d[0].sourceMap = bm(u, 0, u.length, e);
		}
		let e = i.preTransformTokens, t = i.postTransformTokens;
		if (ph(n, i) || typeof e == "function" || typeof t == "function") {
			let r = Ch(n, u, { __markstreamFinal: c }, i, o), a = typeof e == "function" && e(r) || r;
			typeof t == "function" && t(a);
		}
		return $y(d, i, a, s);
	}
	let f = a ? Yy() : 0, p = Ch(n, u, { __markstreamFinal: c }, i, o);
	if (a && Xy(a, "tokenizeMs", Yy() - f), !p || !Array.isArray(p)) return $y([], i, a, s);
	let m = i.preTransformTokens, h = i.postTransformTokens, g = p;
	m && typeof m == "function" && (g = m(g) || g);
	let _ = {
		...i,
		sourceLineMapper: i.includeSourceMap === !0 ? Iy(l, u) : void 0,
		sourceMarkdown: u,
		sourceLineOffsets: i.isFragment ? Oy(u) : Dy(n, u),
		customHtmlBlockCursor: 0
	}, v = Lh(n, u, g, _, {
		processTokens: (e, t) => eb(e, t, a),
		recordReusedTopLevelNodes: (e) => Xy(a, "processTokensReusedTopLevelNodes", e)
	});
	if (h && typeof h == "function") {
		let e = h(g);
		if (Array.isArray(e)) {
			let t = e[0], n = t?.type;
			v = t && typeof n == "string" ? eb(e, {
				..._,
				customHtmlBlockCursor: 0
			}, a) : e;
		}
	}
	let y = n.structuredReuseTailStart, b = y && y > 0 && y < v.length ? y : 0;
	if (Xh(v)) {
		let e = a ? Yy() : 0, t = {
			getInternalNodeSourceRange: (e) => vy(e, n),
			markdownIt: r,
			parseFragment: (e, t) => nb(e, t)
		}, i = b > 0 && n.htmlPassIdentityPreserving, o = i ? vy(v[b], n)?.start : void 0, s = !1;
		for (let e = i ? b : 0; e < v.length; e++) {
			let t = v[e];
			if (t.type === "html_block" && String(t.tag ?? "").toLowerCase() === "details") {
				s = !0;
				break;
			}
		}
		let l = i && !s && o != null, d = l ? v.slice(0, b) : [], f = l ? v.slice(b) : v, p = l ? o : 0, m = ng(f, c, u, t, _, p), h = m.length === f.length && m.every((e, t) => e === f[t]);
		s && (m = eg(m, u, t, _, c, p)[0]), m = Yh(m, t, _, c), v = l ? d.concat(m) : m, n.htmlPassIdentityPreserving = !s && h, a && Xy(a, "htmlBlockPassesMs", Yy() - e);
	} else n.htmlPassIdentityPreserving = !0;
	return c && Ov(v), v = kv(v, i), i.debug && console.log("Parsed Markdown Tree Structure:", v), Qy(v, a, s);
}
function rb(e, t, n = {}) {
	let r = (e ?? "").toString(), i = Fy(t), a = tb(t, n), o = Pu(n, {
		markdownIt: t,
		runtime: i,
		validateLink: a
	}), s = t;
	i.beginRootParse(r, {
		customHtmlTags: (n.customHtmlTags ?? []).join("\0"),
		hasCustomParserExtensions: s.__markstreamHasCustomParserExtensions === !0,
		includeSourceMap: n.includeSourceMap === !0,
		postTransformNodes: n.postTransformNodes,
		postTransformTokens: n.postTransformTokens,
		preTransformTokens: n.preTransformTokens,
		requireClosingStrong: n.requireClosingStrong,
		reuseStableTopLevelNodes: n.reuseStableTopLevelNodes === !0,
		streamParse: n.streamParse,
		validateLink: a
	});
	try {
		return nb(r, o);
	} finally {
		i.finishRootParse(n.final === !0);
	}
}
var ib = /\\([ \\!"#$%&'()*+,./:;<=>?@[\]^_`{|}~-])/g, ab = /\d/u, ob = /[,.!?;:，。；、！？：]/u, sb = /\d\p{Script=Han}{1,3}$/u;
function cb(e) {
	return e.pos > 0 && e.pos + 1 < e.posMax && ab.test(e.src[e.pos - 1]) && ab.test(e.src[e.pos + 1]);
}
function lb(e, t, n, r, i, a = {}) {
	let o = e.charCodeAt(0);
	return (e, s) => {
		let c = e, l = c.posMax, u = c.pos;
		if (c.src.charCodeAt(u) !== o || s || a.refuseDigitRange && cb(c)) return !1;
		c.pos = u + 1;
		let d = !1;
		for (; c.pos < l;) {
			if (c.src.charCodeAt(c.pos) === o) {
				d = !0;
				break;
			}
			c.md.inline.skipToken(c);
		}
		if (!d || u + 1 === c.pos) return c.pos = u, !1;
		let f = c.src.slice(u + 1, c.pos);
		if (!f || f.match(/(^|[^\\])(\\\\)*\s/)) return c.pos = u, !1;
		let p = c.src[c.pos + 1], m = ab.test(f[0]), h = p !== void 0 && ab.test(p);
		if (m && h && (sb.test(c.src.slice(0, u)) || ob.test(f) || ab.test(f[f.length - 1]))) return c.pos = u, !1;
		let g = c.push(n, i, 1);
		g.markup = t;
		let _ = c.push("text", "", 0);
		_.content = f.replace(ib, "$1");
		let v = c.push(r, i, -1);
		return v.markup = t, c.pos += 1, !0;
	};
}
function ub(e) {
	let t = lb("~", "~", "sub_open", "sub_close", "sub", { refuseDigitRange: !0 });
	e.inline.ruler.after("emphasis", "sub", t);
}
var db = /^([a-z][\w-]*)(?=[\t\n\f\r />]|$)/i, fb = /* @__PURE__ */ new Set([
	...Cl,
	"base",
	"button",
	"datalist",
	"dialog",
	"embed",
	"fieldset",
	"form",
	"iframe",
	"input",
	"legend",
	"link",
	"meta",
	"object",
	"optgroup",
	"option",
	"output",
	"param",
	"select",
	"style",
	"template",
	"textarea",
	"title"
]), pb = /* @__PURE__ */ new Set(/* @__PURE__ */ "a.abbr.b.blockquote.br.caption.code.col.colgroup.dd.details.div.dl.dt.em.h1.h2.h3.h4.h5.h6.hr.i.img.ins.kbd.li.mark.ol.p.picture.pre.s.small.source.span.strong.sub.summary.sup.table.tbody.td.tfoot.th.thead.tr.ul".split("."));
function mb(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
function hb(e) {
	return typeof e == "string" ? e : e == null ? "" : String(e);
}
function gb(e) {
	return /^[^\s"'<>`=]+$/.test(e) && !/^on/i.test(e);
}
function _b(e) {
	return hb(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function vb(e) {
	return _b(e).replace(/`/g, "&#96;");
}
function yb(e) {
	return String(e ?? "").trim().toLowerCase();
}
function bb(e, t = "safe") {
	let n = yb(e);
	return n ? t === "escape" ? !0 : t === "trusted" ? Cl.has(n) : !pb.has(n) : !1;
}
function xb(e, t = "safe") {
	let n = yb(e);
	return n ? t === "escape" ? !0 : t === "trusted" ? Cl.has(n) : fb.has(n) : !1;
}
function Sb(e) {
	let t = Object.entries(e);
	return t.length === 0 ? "" : t.map(([e, t]) => t === "" ? ` ${e}` : ` ${e}="${vb(t)}"`).join("");
}
function Cb(e) {
	let t = e.startsWith("/"), n = t ? e.slice(1) : e, r = n.match(db);
	return r ? {
		attrsStr: t ? "" : n.slice(r[0].length).trimStart(),
		isClosing: t,
		isSelfClosing: !t && e.trimEnd().endsWith("/"),
		tagName: r[1]
	} : null;
}
function wb(e, t) {
	let n = e.split(",").map((e) => e.trim()).filter(Boolean);
	return n.length !== 0 && n.some((e) => {
		let n = e.split(/\s+/, 1)[0] ?? "";
		return !n || Ll(n, {
			tagName: t,
			attrName: "srcset"
		});
	});
}
function Tb(e, t, n, r) {
	return xl.has(e) || n === "safe" && e === "style" ? !0 : e === "srcset" ? wb(t, r) : !!(Sl.has(e) && t && Ll(t, {
		tagName: r,
		attrName: e
	}));
}
function Eb(e, t) {
	let n = t.toLowerCase();
	return Object.keys(e).find((e) => e.toLowerCase() === n);
}
function Db(e, t, n, r = !1) {
	if (t !== "safe" || yb(n) !== "a") return e;
	let i = Eb(e, "href");
	if (r && (!i || !e[i])) {
		let t = Eb(e, "target"), n = Eb(e, "rel");
		return t && delete e[t], n && delete e[n], e;
	}
	let a = Eb(e, "target");
	if ((a ? String(e[a]).trim() : "").toLowerCase() !== "_blank") return e;
	let o = Eb(e, "rel"), s = new Set(String(o ? e[o] : "").split(/\s+/).map((e) => e.trim()).filter(Boolean).filter((e) => e.toLowerCase() !== "opener"));
	return s.add("noopener"), s.add("noreferrer"), o && o !== "rel" && delete e[o], e.rel = Array.from(s).join(" "), e;
}
function Ob(e, t = "safe", n) {
	let r = {};
	for (let [i, a] of Object.entries(e)) {
		let e = i.trim(), o = e.toLowerCase();
		e && gb(e) && (Tb(o, a, t, n) || (r[e] = a));
	}
	return Db(r, t, n, !!Eb(e, "href"));
}
function kb(e, t) {
	let n = e.toLowerCase();
	return bl.has(n) ? !1 : mb(t, n) || mb(t, e);
}
function Ab(e, t = "safe", n) {
	let r = {};
	for (let [i, a] of Object.entries(e)) {
		let e = i.trim(), o = e.toLowerCase();
		e && gb(e) && (Tb(o, a, t, n) || (r[e] = a));
	}
	return Db(r, t, n, !!Eb(e, "href"));
}
function jb(e) {
	let t = {};
	if (!Array.isArray(e) || e.length === 0) return t;
	for (let [n, r] of e) n && (t[String(n)] = r == null ? "" : String(r));
	return t;
}
function Mb(e, t = "safe", n) {
	let r = Ab(jb(e), t, n), i = Object.entries(r).map(([e, t]) => [e, t]);
	return i.length > 0 ? i : void 0;
}
function Nb(e, t) {
	let n = t.toLowerCase();
	if ([
		"checked",
		"disabled",
		"readonly",
		"required",
		"autofocus",
		"multiple",
		"hidden"
	].includes(n)) return e === "true" || e === "" || e === t;
	if ([
		"value",
		"min",
		"max",
		"step",
		"width",
		"height",
		"size",
		"maxlength"
	].includes(n)) {
		let t = Number(e);
		if (e !== "" && !Number.isNaN(t)) return t;
	}
	return e;
}
function Pb(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) t[n] = Nb(r, n);
	return t;
}
function Fb(e) {
	return e.trim().length > 0;
}
function Ib(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		if (e.startsWith("<!--", n)) {
			let t = e.indexOf("-->", n);
			if (t !== -1) {
				n = t + 3;
				continue;
			}
			break;
		}
		let r = e.indexOf("<", n);
		if (r === -1) {
			if (n < e.length) {
				let r = e.slice(n);
				Fb(r) && t.push({
					type: "text",
					content: r
				});
			}
			break;
		}
		if (r > n) {
			let i = e.slice(n, r);
			Fb(i) && t.push({
				type: "text",
				content: i
			});
		}
		if (e.startsWith("![CDATA[", r + 1)) {
			let i = e.indexOf("]]>", r);
			if (i !== -1) {
				t.push({
					type: "text",
					content: e.slice(r, i + 3)
				}), n = i + 3;
				continue;
			}
			break;
		}
		if (e.startsWith("!", r + 1)) {
			let t = e.indexOf(">", r);
			if (t !== -1) {
				n = t + 1;
				continue;
			}
			break;
		}
		let i = e.indexOf(">", r);
		if (i === -1) break;
		let a = Cb(e.slice(r + 1, i));
		if (a) {
			if (a.isClosing) t.push({
				type: "tag_close",
				tagName: a.tagName
			});
			else {
				let e = {};
				if (a.attrsStr) {
					let t = /([^\s=]+)(?:=(?:"([^"]*)"|'([^']*)'|(\S*)))?/g, n;
					for (; (n = t.exec(a.attrsStr)) !== null;) {
						let t = n[1], r = n[2] ?? n[3] ?? n[4] ?? "";
						t && !t.endsWith("/") && (e[t] = r);
					}
				}
				t.push({
					type: a.isSelfClosing || _l.has(a.tagName.toLowerCase()) ? "self_closing" : "tag_open",
					tagName: a.tagName,
					attrs: e
				});
			}
			n = i + 1;
		} else {
			let a = e.slice(r, i + 1);
			Fb(a) && t.push({
				type: "text",
				content: a
			}), n = i + 1;
		}
	}
	return t;
}
function Lb(e) {
	let t = [], n = 0;
	for (; n < e.length;) {
		if (e.startsWith("<!--", n)) {
			let t = e.indexOf("-->", n);
			if (t !== -1) {
				n = t + 3;
				continue;
			}
			break;
		}
		let r = e.indexOf("<", n);
		if (r === -1) {
			n < e.length && t.push({
				type: "text",
				content: e.slice(n)
			});
			break;
		}
		if (r > n && t.push({
			type: "text",
			content: e.slice(n, r)
		}), e.startsWith("![CDATA[", r + 1)) {
			let i = e.indexOf("]]>", r);
			if (i !== -1) {
				t.push({
					type: "text",
					content: e.slice(r, i + 3)
				}), n = i + 3;
				continue;
			}
			break;
		}
		if (e.startsWith("!", r + 1)) {
			let t = e.indexOf(">", r);
			if (t !== -1) {
				n = t + 1;
				continue;
			}
			break;
		}
		let i = e.indexOf(">", r);
		if (i === -1) break;
		let a = Cb(e.slice(r + 1, i));
		if (!a) {
			t.push({
				type: "text",
				content: e.slice(r, i + 1)
			}), n = i + 1;
			continue;
		}
		if (a.isClosing) {
			t.push({
				type: "tag_close",
				tagName: a.tagName
			}), n = i + 1;
			continue;
		}
		let o = {};
		if (a.attrsStr) {
			let e = /([^\s=]+)(?:=(?:"([^"]*)"|'([^']*)'|(\S*)))?/g, t;
			for (; (t = e.exec(a.attrsStr)) !== null;) {
				let e = t[1], n = t[2] ?? t[3] ?? t[4] ?? "";
				e && !e.endsWith("/") && (o[e] = n);
			}
		}
		t.push({
			type: a.isSelfClosing || _l.has(a.tagName.toLowerCase()) ? "self_closing" : "tag_open",
			tagName: a.tagName,
			attrs: o
		}), n = i + 1;
	}
	return t;
}
function Rb(e) {
	let t = String(e.tagName ?? "").trim();
	if (!t) return "";
	if (e.type === "tag_close") return `&lt;/${_b(t)}&gt;`;
	let n = Object.entries(e.attrs ?? {}).map(([e, t]) => t === "" ? ` ${_b(e)}` : ` ${_b(e)}="${vb(t)}"`).join("");
	return e.type === "self_closing" ? `&lt;${_b(t)}${n} /&gt;` : `&lt;${_b(t)}${n}&gt;`;
}
function zb(e, t = "safe") {
	if (!e) return "";
	if (t === "escape") return _b(e);
	let n = Lb(e), r = [], i = [], a = [];
	for (let e of n) {
		if (e.type === "text") {
			a.length === 0 && i.push(_b(e.content ?? ""));
			continue;
		}
		let n = yb(e.tagName);
		if (!n) continue;
		if (xb(n, t)) {
			e.type === "tag_open" ? a.push(n) : e.type === "tag_close" && a[a.length - 1] === n && a.pop();
			continue;
		}
		if (a.length > 0) continue;
		if (t === "safe" && bb(n, t)) {
			i.push(Rb(e));
			continue;
		}
		if (e.type === "self_closing") {
			i.push(`<${n}${Sb(Ob(e.attrs ?? {}, t, n))}>`);
			continue;
		}
		if (e.type === "tag_open") {
			i.push(`<${n}${Sb(Ob(e.attrs ?? {}, t, n))}>`), _l.has(n) || r.push(n);
			continue;
		}
		let o = r.lastIndexOf(n);
		if (o === -1) continue;
		for (; r.length > o + 1;) {
			let e = r.pop();
			e && i.push(`</${e}>`);
		}
		let s = r.pop();
		s && i.push(`</${s}>`);
	}
	for (; r.length > 0;) {
		let e = r.pop();
		e && i.push(`</${e}>`);
	}
	return i.join("");
}
var Bb = [
	/javascript:/i,
	/vbscript:/i,
	/data:text\/html/i,
	/expression\s*\(/i,
	/@import/i
], Vb = "http://www.w3.org/2000/svg", Hb = /* @__PURE__ */ new Set([
	"script",
	"style",
	"iframe",
	"object",
	"embed",
	"link",
	"meta"
]), Ub = /* @__PURE__ */ new Set([
	"svg",
	"style",
	"g",
	"a",
	"defs",
	"marker",
	"path",
	"rect",
	"circle",
	"ellipse",
	"line",
	"polyline",
	"polygon",
	"text",
	"tspan",
	"title",
	"desc",
	"use",
	"image",
	"lineargradient",
	"radialgradient",
	"stop",
	"clippath",
	"mask",
	"pattern"
]), Wb = /* @__PURE__ */ new Set([
	"href",
	"xlink:href",
	"src",
	"srcdoc",
	"action",
	"data",
	"formaction",
	"poster"
]), Gb = /* @__PURE__ */ new Set([
	"clip-path",
	"fill",
	"filter",
	"marker-end",
	"marker-mid",
	"marker-start",
	"mask",
	"stroke"
]), Kb = /* @__PURE__ */ new Set([
	"circle",
	"ellipse",
	"image",
	"line",
	"path",
	"polygon",
	"polyline",
	"rect",
	"text",
	"tspan",
	"use"
]);
function qb(e) {
	return (e.getAttribute("href") || e.getAttribute("xlink:href"))?.startsWith("#") === !0;
}
function Jb(e) {
	return !!(e.getAttribute("href") || e.getAttribute("xlink:href") || e.getAttribute("src"));
}
function Yb(e) {
	let t = e.nodeName.toLowerCase();
	return t === "use" ? qb(e) : t === "image" ? Jb(e) : t === "text" || t === "tspan" ? !!e.textContent?.trim() : Kb.has(t);
}
function Xb(e) {
	return e.replace(/(["'])\s*javascript:/gi, "$1#").replace(/\bjavascript:/gi, "#").replace(/(["'])\s*vbscript:/gi, "$1#").replace(/\bvbscript:/gi, "#").replace(/\bdata:text\/html/gi, "#");
}
function Zb(e, t, n) {
	let r = e.toLowerCase(), i = t.toLowerCase(), a = String(n ?? "").trim();
	return a ? (r === "use" || r === "marker" || r === "clippath" || r === "mask") && (i === "href" || i === "xlink:href") ? a.startsWith("#") ? a : "" : r === "a" && (i === "href" || i === "xlink:href") ? Ll(a, {
		tagName: "a",
		attrName: "href"
	}) ? "" : a : r === "image" && (i === "href" || i === "xlink:href" || i === "src") ? Ll(a, {
		tagName: "img",
		attrName: "src"
	}) ? "" : a : i === "href" || i === "xlink:href" ? a.startsWith("#") ? a : "" : Ll(a, {
		tagName: r,
		attrName: i
	}) ? "" : a : "";
}
function Qb(e, t) {
	let n = t + 4;
	for (; n < e.length && /\s/.test(e[n] ?? "");) n++;
	let r = e[n];
	if (r === "\"" || r === "'") {
		let t = n + 1, i = e.indexOf(r, t);
		if (i === -1) return {
			next: e.length,
			url: ""
		};
		for (n = i + 1; n < e.length && /\s/.test(e[n] ?? "");) n++;
		return {
			next: n < e.length && e[n] === ")" ? n + 1 : n,
			url: e.slice(t, i)
		};
	}
	let i = n;
	for (; n < e.length && e[n] !== ")";) n++;
	return {
		next: n < e.length ? n + 1 : n,
		url: e.slice(i, n)
	};
}
function $b(e) {
	return e.replace(/\\([0-9a-f]{1,6}\s?|.)/gi, (e, t) => {
		let n = t.trim();
		if (/^[0-9a-f]+$/i.test(n)) {
			let e = Number.parseInt(n, 16);
			try {
				return Number.isFinite(e) ? String.fromCodePoint(e) : "";
			} catch {
				return "";
			}
		}
		return String(t).trim();
	});
}
function ex(e) {
	let t = $b(e), n = t.toLowerCase(), r = 0;
	for (; r < n.length;) {
		let e = n.indexOf("url(", r);
		if (e === -1) return !1;
		let i = Qb(t, e);
		if (r = Math.max(i.next, e + 4), !i.url.trim().startsWith("#")) return !0;
	}
	return !1;
}
function tx(e) {
	let t = $b(e);
	return Bb.some((e) => e.test(t)) || ex(t);
}
function nx(e) {
	if (e.tagName.toLowerCase() !== "a" || e.getAttribute("target")?.trim().toLowerCase() !== "_blank") return;
	let t = new Set(String(e.getAttribute("rel") ?? "").split(/\s+/).map((e) => e.trim()).filter(Boolean).filter((e) => e.toLowerCase() !== "opener"));
	t.add("noopener"), t.add("noreferrer"), e.setAttribute("rel", Array.from(t).join(" "));
}
function rx(e) {
	let t = Number.parseFloat(String(e ?? ""));
	return Number.isFinite(t) ? t : 0;
}
function ix(e, t) {
	if (e.nodeType === Node.TEXT_NODE) {
		let n = e.textContent ?? "";
		n && t.push(n);
		return;
	}
	if (e.nodeType !== Node.ELEMENT_NODE) return;
	let n = e, r = n.tagName.toLowerCase();
	if (!Hb.has(r)) {
		if (r === "br") t.push("\n");
		else for (let e of Array.from(n.childNodes)) ix(e, t);
	}
}
function ax(e) {
	for (let t of Array.from(e.querySelectorAll("foreignObject"))) {
		let n = [];
		ix(t, n);
		let r = n.join("").split(/\r?\n/).map((e) => e.trim()).filter(Boolean);
		if (!r.length) {
			t.remove();
			continue;
		}
		let i = rx(t.getAttribute("width")), a = rx(t.getAttribute("height")), o = rx(t.getAttribute("x")), s = rx(t.getAttribute("y")), c = e.ownerDocument.createElementNS(Vb, "text");
		c.setAttribute("x", String(o + i / 2)), c.setAttribute("y", String(s + a / 2)), c.setAttribute("text-anchor", "middle"), c.setAttribute("dominant-baseline", "central");
		let l = t.querySelector(".nodeLabel");
		if (l?.getAttribute("class") && c.setAttribute("class", l.getAttribute("class")), r.length === 1) c.textContent = r[0];
		else {
			let t = -.6 * (r.length - 1);
			for (let [n, a] of r.entries()) {
				let r = e.ownerDocument.createElementNS(Vb, "tspan");
				r.setAttribute("x", String(o + i / 2)), r.setAttribute("dy", n === 0 ? `${t}em` : "1.2em"), r.textContent = a, c.appendChild(r);
			}
		}
		t.parentNode?.replaceChild(c, t);
	}
}
function ox(e) {
	ax(e);
	let t = [e, ...Array.from(e.querySelectorAll("*"))];
	for (let e of t) {
		let t = e.tagName.toLowerCase();
		if (!Ub.has(t) || t === "style" && tx(e.textContent ?? "")) {
			e.remove();
			continue;
		}
		let n = Array.from(e.attributes);
		for (let r of n) {
			let n = r.name.toLowerCase();
			if (/^on/i.test(n)) e.removeAttribute(r.name);
			else if (n === "style" && r.value && tx(r.value)) e.removeAttribute(r.name);
			else if (n === "srcdoc") e.removeAttribute(r.name);
			else if (Wb.has(n) && r.value) {
				let i = Zb(t, n, r.value);
				if (!i) {
					e.removeAttribute(r.name);
					continue;
				}
				i !== r.value && e.setAttribute(r.name, i);
			} else if (Gb.has(n) && r.value && ex(r.value)) e.removeAttribute(r.name);
			else if (r.value) {
				let t = Xb(r.value);
				t !== r.value && e.setAttribute(r.name, t);
			}
		}
		nx(e);
	}
}
function sx(e) {
	if (typeof DOMParser > "u" || !e) return null;
	try {
		let t = new DOMParser().parseFromString(e, "image/svg+xml").documentElement;
		if (!t || t.nodeName.toLowerCase() !== "svg") return null;
		let n = t;
		return ox(n), cx(n) ? null : n;
	} catch {
		return null;
	}
}
function cx(e) {
	let t = e.getAttribute("viewBox");
	if (t) {
		let e = t.trim().split(/[\s,]+/);
		if (e.length === 4) {
			let t = Number.parseFloat(e[2] || ""), n = Number.parseFloat(e[3] || "");
			if (!Number.isFinite(t) || !Number.isFinite(n) || t <= 0 || n <= 0) return !0;
		}
	}
	let n = [e, ...Array.from(e.querySelectorAll("*"))], r = !1;
	for (let e of n) {
		Yb(e) && (r = !0);
		for (let t of Array.from(e.attributes)) if (/\bNaN\b/i.test(t.value) || t.name === "style" && /max-width:\s*0(?:px)?/i.test(t.value)) return !0;
	}
	return !r;
}
var lx = [];
function ux(e) {
	return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function dx(e) {
	return (String(e || "text").trim().split(/\s+/)[0] || "text").replace(/[^\w+.#:-]/g, "-").replace(/-+/g, "-") || "text";
}
function fx(e) {
	return e.replace(/[^\w:.+-]/g, "-").replace(/-+/g, "-");
}
function px(e = `editor-${Date.now()}`, t = {}) {
	let n = Gp(t), r = n;
	r.__markstreamRegisteredPluginCount = lx.length, r.__markstreamHasCustomParserExtensions = !!(t.plugin?.length || t.apply?.length || lx.length);
	let i = { "common.copy": "Copy" }, a;
	if (typeof t.i18n == "function") a = t.i18n;
	else if (t.i18n && typeof t.i18n == "object") {
		let e = t.i18n;
		a = (t) => e[t] ?? i[t] ?? t;
	} else a = (e) => i[e] ?? e;
	if (Array.isArray(t.plugin)) for (let e of t.plugin) {
		let t = e;
		if (Array.isArray(t)) {
			let [e, ...r] = t;
			typeof e == "function" && n.use(e, ...r);
		} else typeof t == "function" && n.use(t);
	}
	if (Array.isArray(t.apply)) for (let e of t.apply) try {
		e(n);
	} catch (e) {
		console.error("[getMarkdown] apply function threw an error", e);
	}
	if (lx.length) for (let e of lx) if (Array.isArray(e)) {
		let [t, ...r] = e;
		typeof t == "function" && n.use(t, ...r);
	} else typeof e == "function" && n.use(e);
	n.use(ub), n.use(De), n.use(Te);
	let o = Oe, s = o.default ?? o;
	n.use(s), n.use(we), n.use(Ce), n.core.ruler.after("block", "mark_fence_closed", (e) => {
		let t = e, n = t.src, r = !!t.env?.__markstreamFinal, i;
		for (let e of t.tokens) {
			if (e.type !== "fence" || !e.map || !e.markup) continue;
			let t = e.map[0], a = e.map[1], o = e.markup, s = o[0], c = o.length, l = Math.max(0, a - 1);
			i ??= n.split(/\r?\n/);
			let u = i[l] ?? "", d = 0;
			for (; d < u.length && (u[d] === " " || u[d] === "	");) d++;
			let f = 0;
			for (; d + f < u.length && u[d + f] === s;) f++;
			let p = d + f;
			for (; p < u.length && (u[p] === " " || u[p] === "	");) p++;
			let m = r ? !0 : a > t + 1 && f >= c && p === u.length, h = e;
			h.meta = h.meta ?? {}, h.meta.unclosed = !m, h.meta.closed = !!m;
		}
	}), n.renderer.rules.fence = (t, n) => {
		let r = t[n], i = String(r.info ?? "").trim(), o = String(r.content ?? ""), s = btoa(unescape(encodeURIComponent(o))), c = dx(i), l = ux(c), u = fx(`editor-${e}-${n}-${c}`), d = ux(a("common.copy"));
		return `<div class="code-block" data-code="${s}" data-lang="${l}" id="${u}">
      <div class="code-header">
        <span class="code-lang">${ux(c.toUpperCase())}</span>
        <button class="copy-button" data-code="${s}">${d}</button>
      </div>
      <div class="code-editor"></div>
    </div>`;
	};
	let c = /^\[(\d+)\]/, l = /^\[([^\]\n]+)\]/, u = (e) => {
		if (!e.startsWith("[")) return !1;
		let t = l.exec(e);
		if (!t) return e !== "[" && !/^\[\d+$/.test(e);
		let n = String(t[1] ?? "");
		return !e.slice(t[0].length).startsWith("(") && !/^\d+$/.test(n);
	};
	n.inline.ruler.before("escape", "reference", (e, t) => {
		let n = e;
		if (n.src[n.pos] !== "[") return !1;
		let r = c.exec(n.src.slice(n.pos));
		if (!r) return !1;
		let i = n.src.slice(Math.max(0, n.pos - 120), n.pos);
		if (/"[^"\n]{1,80}"\s*:\s*$/.test(i)) return !1;
		let a = n.src.slice(n.pos + r[0].length);
		if (a.startsWith("](") || a.startsWith("(") || u(a)) return !1;
		if (!t) {
			let e = r[1], t = n.push("reference", "span", 0);
			t.content = e, t.markup = r[0], t.raw = r[0];
		}
		return n.pos += r[0].length, !0;
	}), n.renderer.rules.reference = (e, t) => {
		let n = String(e[t].content ?? "");
		return `<span class="reference-link" data-reference-id="${n}" role="button" tabindex="0" title="Click to view reference">${n}</span>`;
	};
	let d = n.use.bind(n);
	return n.use = ((...e) => (r.__markstreamHasCustomParserExtensions = !0, d(...e))), n;
}
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/index2.js
var mx = (e, t, n) => new Promise((r, i) => {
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
}), hx = /* @__PURE__ */ Symbol.for("markstream-vue:node-lifecycle"), gx = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#0288d1\" d=\"M30 14v-2h-2V8h-2v4h-2V8h-2v4h-2v2h2v2h-2v2h2v4h2v-4h2v4h2v-4h2v-2h-2v-2Zm-4 2h-2v-2h2Zm-12.437 6A5.57 5.57 0 0 1 8 16.437v-2.873A5.57 5.57 0 0 1 13.563 8H18V2h-4.437A11.563 11.563 0 0 0 2 13.563v2.873A11.564 11.564 0 0 0 13.563 28H18v-6Z\"/></svg>", _x = "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\"><path d=\"M0 0h24v24H0z\"/><path fill=\"#42a5f5\" d=\"M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zm4 18H6V4h7v5h5z\"/></svg>", vx = {
	id: "material",
	core: {
		"": _x,
		plain: "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\"><path d=\"M0 0h24v24H0z\"/><path fill=\"#42a5f5\" d=\"M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zm4 18H6V4h7v5h5z\"/></svg>",
		text: _x,
		javascript: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\"><path fill=\"#ffca28\" d=\"M2 2v12h12V2zm6 6h1v4a1.003 1.003 0 0 1-1 1H7a1.003 1.003 0 0 1-1-1v-1h1v1h1zm3 0h2v1h-2v1h1a1.003 1.003 0 0 1 1 1v1a1.003 1.003 0 0 1-1 1h-2v-1h2v-1h-1a1.003 1.003 0 0 1-1-1V9a1.003 1.003 0 0 1 1-1\"/></svg>",
		typescript: "<svg xmlns=\"http://www.w3.org/2000/svg\" xml:space=\"preserve\" viewBox=\"0 0 16 16\"><path fill=\"#0288d1\" d=\"M2 2v12h12V2zm4 6h3v1H8v4H7V9H6zm5 0h2v1h-2v1h1a1.003 1.003 0 0 1 1 1v1a1.003 1.003 0 0 1-1 1h-2v-1h2v-1h-1a1.003 1.003 0 0 1-1-1V9a1.003 1.003 0 0 1 1-1\"/></svg>",
		jsx: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#00bcd4\" d=\"M16 12c7.444 0 12 2.59 12 4s-4.556 4-12 4-12-2.59-12-4 4.556-4 12-4m0-2c-7.732 0-14 2.686-14 6s6.268 6 14 6 14-2.686 14-6-6.268-6-14-6\"/><path fill=\"#00bcd4\" d=\"M16 14a2 2 0 1 0 2 2 2 2 0 0 0-2-2\"/><path fill=\"#00bcd4\" d=\"M10.458 5.507c2.017 0 5.937 3.177 9.006 8.493 3.722 6.447 3.757 11.687 2.536 12.392a.9.9 0 0 1-.457.1c-2.017 0-5.938-3.176-9.007-8.492C8.814 11.553 8.779 6.313 10 5.608a.9.9 0 0 1 .458-.1m-.001-2A2.87 2.87 0 0 0 9 3.875C6.13 5.532 6.938 12.304 10.804 19c3.284 5.69 7.72 9.493 10.74 9.493A2.87 2.87 0 0 0 23 28.124c2.87-1.656 2.062-8.428-1.804-15.124-3.284-5.69-7.72-9.493-10.74-9.493Z\"/><path fill=\"#00bcd4\" d=\"M21.543 5.507a.9.9 0 0 1 .457.1c1.221.706 1.186 5.946-2.536 12.393-3.07 5.316-6.99 8.493-9.007 8.493a.9.9 0 0 1-.457-.1C8.779 25.686 8.814 20.446 12.536 14c3.07-5.316 6.99-8.493 9.007-8.493m0-2c-3.02 0-7.455 3.804-10.74 9.493C6.939 19.696 6.13 26.468 9 28.124a2.87 2.87 0 0 0 1.457.369c3.02 0 7.455-3.804 10.74-9.493C25.061 12.304 25.87 5.532 23 3.876a2.87 2.87 0 0 0-1.457-.369\"/></svg>",
		tsx: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#0288d1\" d=\"M16 12c7.444 0 12 2.59 12 4s-4.556 4-12 4-12-2.59-12-4 4.556-4 12-4m0-2c-7.732 0-14 2.686-14 6s6.268 6 14 6 14-2.686 14-6-6.268-6-14-6\"/><path fill=\"#0288d1\" d=\"M16 14a2 2 0 1 0 2 2 2 2 0 0 0-2-2\"/><path fill=\"#0288d1\" d=\"M10.458 5.507c2.017 0 5.937 3.177 9.006 8.493 3.722 6.447 3.757 11.687 2.536 12.392a.9.9 0 0 1-.457.1c-2.017 0-5.938-3.176-9.007-8.492C8.814 11.553 8.779 6.313 10 5.608a.9.9 0 0 1 .458-.1m-.001-2A2.87 2.87 0 0 0 9 3.875C6.13 5.532 6.938 12.304 10.804 19c3.284 5.69 7.72 9.493 10.74 9.493A2.87 2.87 0 0 0 23 28.124c2.87-1.656 2.062-8.428-1.804-15.124-3.284-5.69-7.72-9.493-10.74-9.493Z\"/><path fill=\"#0288d1\" d=\"M21.543 5.507a.9.9 0 0 1 .457.1c1.221.706 1.186 5.946-2.536 12.393-3.07 5.316-6.99 8.493-9.007 8.493a.9.9 0 0 1-.457-.1C8.779 25.686 8.814 20.446 12.536 14c3.07-5.316 6.99-8.493 9.007-8.493m0-2c-3.02 0-7.455 3.804-10.74 9.493C6.939 19.696 6.13 26.468 9 28.124a2.87 2.87 0 0 0 1.457.369c3.02 0 7.455-3.804 10.74-9.493C25.061 12.304 25.87 5.532 23 3.876a2.87 2.87 0 0 0-1.457-.369\"/></svg>",
		html: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#e65100\" d=\"m4 4 2 22 10 2 10-2 2-22Zm19.72 7H11.28l.29 3h11.86l-.802 9.335L15.99 25l-6.635-1.646L8.93 19h3.02l.19 2 3.86.77 3.84-.77.29-4H8.84L8 8h16Z\"/></svg>",
		css: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#7e57c2\" d=\"M20 18h-2v-2h-2v2c0 .193 0 .703 1.254 1.033A3.345 3.345 0 0 1 20 22h2v2h2v-2c0-.388-.562-.851-1.254-1.034C20.356 20.34 20 18.84 20 18m-3.254 2.966C14.356 20.34 14 18.84 14 18h-2v-2h-2v8h2v-2h4v2h2v-2c0-.388-.562-.851-1.254-1.034\"/><path fill=\"#7e57c2\" d=\"M24 4H4v20a4 4 0 0 0 4 4h16.16A3.84 3.84 0 0 0 28 24.16V8a4 4 0 0 0-4-4m2 14h-2v-2h-2v2c0 .193 0 .703 1.254 1.033A3.345 3.345 0 0 1 26 22v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2 2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2 2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2 2 2 0 0 1 2-2h2a2 2 0 0 1 2 2 2 2 0 0 1 2-2h2a2 2 0 0 1 2 2Z\"/></svg>",
		scss: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#ec407a\" d=\"M27.837 5.673a4.33 4.33 0 0 0-2.293-2.701c-2.362-1.261-6.11-1.298-9.548-.092a26.3 26.3 0 0 0-8.76 4.966c-2.752 2.542-3.438 4.925-3.189 6.194.523 2.668 3.274 4.539 5.485 6.042.418.284.822.559 1.175.816-1.429.76-4.261 2.444-5.088 4.248a3.88 3.88 0 0 0-.118 3.332A2.37 2.37 0 0 0 6.869 29.8a5.6 5.6 0 0 0 1.49.2 6.35 6.35 0 0 0 5.19-2.856 6.74 6.74 0 0 0 .864-5.382 7.3 7.3 0 0 1 2.044-.03 3.92 3.92 0 0 1 2.816 1.311 1.82 1.82 0 0 1 .423 1.262 1.55 1.55 0 0 1-.772 1.05c-.234.14-.586.355-.504.803.036.194.198.633.894.512a2.93 2.93 0 0 0 2.145-2.651 4 4 0 0 0-1.197-2.904 5.94 5.94 0 0 0-4.396-1.626 10.6 10.6 0 0 0-2.672.304 20 20 0 0 0-2.203-1.846c-1.712-1.3-3.33-2.529-3.235-4.26.125-2.263 2.468-4.532 6.964-6.744 4.016-1.976 7.254-2.037 8.944-1.438a2 2 0 0 1 1.204.883 2.77 2.77 0 0 1-.36 2.47 9.71 9.71 0 0 1-7.425 4.304 3.86 3.86 0 0 1-3.238-.757c-.278-.302-.593-.645-1.074-.383q-.565.31-.225 1.189a3.9 3.9 0 0 0 2.407 1.92 11.7 11.7 0 0 0 7.128-.671c3.527-1.35 6.681-5.202 5.756-8.787M11.895 24.475a4 4 0 0 1-.192.468 4.5 4.5 0 0 1-.753 1.081 2.83 2.83 0 0 1-2.533 1.107c-.056-.032-.078-.146-.085-.193a3.28 3.28 0 0 1 1.076-2.284 11.3 11.3 0 0 1 2.644-1.933 3.85 3.85 0 0 1-.157 1.754\"/></svg>",
		json: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 -960 960 960\"><path fill=\"#f9a825\" d=\"M560-160v-80h120q17 0 28.5-11.5T720-280v-80q0-38 22-69t58-44v-14q-36-13-58-44t-22-69v-80q0-17-11.5-28.5T680-720H560v-80h120q50 0 85 35t35 85v80q0 17 11.5 28.5T840-560h40v160h-40q-17 0-28.5 11.5T800-360v80q0 50-35 85t-85 35zm-280 0q-50 0-85-35t-35-85v-80q0-17-11.5-28.5T120-400H80v-160h40q17 0 28.5-11.5T160-600v-80q0-50 35-85t85-35h120v80H280q-17 0-28.5 11.5T240-680v80q0 38-22 69t-58 44v14q36 13 58 44t22 69v80q0 17 11.5 28.5T280-240h120v80z\"/></svg>",
		python: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#0288d1\" d=\"M9.86 2A2.86 2.86 0 0 0 7 4.86v1.68h4.29c.39 0 .71.57.71.96H4.86A2.86 2.86 0 0 0 2 10.36v3.781a2.86 2.86 0 0 0 2.86 2.86h1.18v-2.68a2.85 2.85 0 0 1 2.85-2.86h5.25c1.58 0 2.86-1.271 2.86-2.851V4.86A2.86 2.86 0 0 0 14.14 2zm-.72 1.61c.4 0 .72.12.72.71s-.32.891-.72.891c-.39 0-.71-.3-.71-.89s.32-.711.71-.711\"/><path fill=\"#fdd835\" d=\"M17.959 7v2.68a2.85 2.85 0 0 1-2.85 2.859H9.86A2.85 2.85 0 0 0 7 15.389v3.75a2.86 2.86 0 0 0 2.86 2.86h4.28A2.86 2.86 0 0 0 17 19.14v-1.68h-4.291c-.39 0-.709-.57-.709-.96h7.14A2.86 2.86 0 0 0 22 13.64V9.86A2.86 2.86 0 0 0 19.14 7zM8.32 11.513l-.004.004.038-.004zm6.54 7.276c.39 0 .71.3.71.89a.71.71 0 0 1-.71.71c-.4 0-.72-.12-.72-.71s.32-.89.72-.89\"/></svg>",
		ruby: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#f44336\" d=\"M18.041 3.177c2.24.382 2.879 1.919 2.843 3.527V6.67l-1.013 13.266-13.132.897h.008c-1.093-.044-3.518-.151-3.634-3.545l1.217-2.222 2.462 5.74 2.097-6.77-.045.009.018-.018 6.85 2.186L13.945 9.3l6.53-.409-5.144-4.212 2.71-1.51v.009M3.113 17.252v.017zM6.916 6.874c2.63-2.622 6.033-4.168 7.34-2.844 1.297 1.306-.072 4.523-2.702 7.135-2.666 2.613-6.015 4.248-7.322 2.933-1.306-1.324.036-4.612 2.675-7.224z\"/></svg>",
		go: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#00acc1\" d=\"M2 12h4v2H2zm-2 4h6v2H0zm4 4h2v2H4zm16.954-5H14v3h3.239a4.42 4.42 0 0 1-3.531 2 2.65 2.65 0 0 1-2.053-.858 2.86 2.86 0 0 1-.628-2.28A4.515 4.515 0 0 1 15.292 13a2.73 2.73 0 0 1 1.749.584l2.962-1.185A5.6 5.6 0 0 0 15.292 10a7.526 7.526 0 0 0-7.243 6.5 5.614 5.614 0 0 0 5.659 6.5 7.526 7.526 0 0 0 7.243-6.5 6.4 6.4 0 0 0 .003-1.5\"/><path fill=\"#00acc1\" d=\"M26.292 10a7.526 7.526 0 0 0-7.243 6.5 5.614 5.614 0 0 0 5.659 6.5 7.526 7.526 0 0 0 7.243-6.5 5.614 5.614 0 0 0-5.659-6.5m2.681 6.137A4.515 4.515 0 0 1 24.708 20a2.65 2.65 0 0 1-2.053-.858 2.86 2.86 0 0 1-.628-2.28A4.515 4.515 0 0 1 26.292 13a2.65 2.65 0 0 1 2.053.858 2.86 2.86 0 0 1 .628 2.28Z\"/></svg>",
		java: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#f44336\" d=\"M4 26h24v2H4zM28 4H7a1 1 0 0 0-1 1v13a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-4h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 8h-4V6h4Z\"/></svg>",
		kotlin: "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 24 24\"><defs><linearGradient id=\"a\" x1=\"1.725\" x2=\"22.185\" y1=\"22.67\" y2=\"1.982\" gradientTransform=\"translate(1.306 1.129)scale(.89324)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#7c4dff\"/><stop offset=\".5\" stop-color=\"#d500f9\"/><stop offset=\"1\" stop-color=\"#ef5350\"/></linearGradient></defs><path fill=\"url(#a)\" d=\"M2.975 2.976v18.048h18.05v-.03l-4.478-4.511-4.48-4.515 4.48-4.515 4.443-4.477z\"/></svg>",
		c: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#0288d1\" d=\"M19.563 22A5.57 5.57 0 0 1 14 16.437v-2.873A5.57 5.57 0 0 1 19.563 8H24V2h-4.437A11.563 11.563 0 0 0 8 13.563v2.873A11.564 11.564 0 0 0 19.563 28H24v-6Z\"/></svg>",
		cpp: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#0288d1\" d=\"M28 14v-4h-2v4h-6v-4h-2v4h-4v2h4v4h2v-4h6v4h2v-4h4v-2z\"/><path fill=\"#0288d1\" d=\"M13.563 22A5.57 5.57 0 0 1 8 16.437v-2.873A5.57 5.57 0 0 1 13.563 8H18V2h-4.437A11.563 11.563 0 0 0 2 13.563v2.873A11.564 11.564 0 0 0 13.563 28H18v-6Z\"/></svg>",
		cs: gx,
		csharp: gx,
		php: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#1e88e5\" d=\"M12 18.08c-6.63 0-12-2.72-12-6.08s5.37-6.08 12-6.08S24 8.64 24 12s-5.37 6.08-12 6.08m-5.19-7.95c.54 0 .91.1 1.09.31.18.2.22.56.13 1.03-.1.53-.29.87-.58 1.09q-.42.33-1.29.33h-.87l.53-2.76zm-3.5 5.55h1.44l.34-1.75h1.23c.54 0 .98-.06 1.33-.17.35-.12.67-.31.96-.58.24-.22.43-.46.58-.73.15-.26.26-.56.31-.88.16-.78.05-1.39-.33-1.82-.39-.44-.99-.65-1.82-.65H4.59zm7.25-8.33-1.28 6.58h1.42l.74-3.77h1.14c.36 0 .6.06.71.18s.13.34.07.66l-.57 2.93h1.45l.59-3.07c.13-.62.03-1.07-.27-1.36-.3-.27-.85-.4-1.65-.4h-1.27L12 7.35zM18 10.13c.55 0 .91.1 1.09.31.18.2.22.56.13 1.03-.1.53-.29.87-.57 1.09-.29.22-.72.33-1.3.33h-.85l.5-2.76zm-3.5 5.55h1.44l.34-1.75h1.22c.55 0 1-.06 1.35-.17.35-.12.65-.31.95-.58.24-.22.44-.46.58-.73.15-.26.26-.56.32-.88.15-.78.04-1.39-.34-1.82-.36-.44-.99-.65-1.82-.65h-2.75z\"/></svg>",
		shell: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\"><path fill=\"#ff7043\" d=\"M2 2a1 1 0 0 0-1 1v10c0 .554.446 1 1 1h12c.554 0 1-.446 1-1V3a1 1 0 0 0-1-1zm0 3h12v8H2zm1 2 2 2-2 2 1 1 3-3-3-3zm5 3.5V12h5v-1.5z\"/></svg>",
		powershell: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#03a9f4\" d=\"M29.07 6H7.677A1.535 1.535 0 0 0 6.24 7.113l-4.2 17.774A.852.852 0 0 0 2.93 26h21.393a1.535 1.535 0 0 0 1.436-1.113L29.96 7.112A.852.852 0 0 0 29.07 6M8.626 23.797a1.4 1.4 0 0 1-1.814-.31l-.007-.009a1.075 1.075 0 0 1 .315-1.599l9.6-6.061-6.102-5.852-.01-.01a1.068 1.068 0 0 1 .084-1.625l.037-.03a1.38 1.38 0 0 1 1.8.07l7.233 6.957a1.1 1.1 0 0 1 .236.739 1.08 1.08 0 0 1-.412.79c-.074.04-.146.119-10.951 6.935ZM24 22.94A1.135 1.135 0 0 1 22.803 24h-5.634a1.061 1.061 0 1 1 .001-2.112h5.633A1.134 1.134 0 0 1 24 22.938Z\"/></svg>",
		sql: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#ffca28\" d=\"M16 24c-5.525 0-10-.9-10-2v4c0 1.1 4.475 2 10 2s10-.9 10-2v-4c0 1.1-4.475 2-10 2m0-8c-5.525 0-10-.9-10-2v4c0 1.1 4.475 2 10 2s10-.9 10-2v-4c0 1.1-4.475 2-10 2m0-12C10.477 4 6 4.895 6 6v4c0 1.1 4.475 2 10 2s10-.9 10-2V6c0-1.105-4.477-2-10-2\"/></svg>",
		yaml: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#ff5252\" d=\"M13 9h5.5L13 3.5zM6 2h8l6 6v12c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2m12 16v-2H9v2zm-4-4v-2H6v2z\"/></svg>",
		markdown: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#42a5f5\" d=\"m14 10-4 3.5L6 10H4v12h4v-6l2 2 2-2v6h4V10zm12 6v-6h-4v6h-4l6 8 6-8z\"/></svg>",
		xml: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#8bc34a\" d=\"M13 9h5.5L13 3.5zM6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4c0-1.11.89-2 2-2m.12 13.5 3.74 3.74 1.42-1.41-2.33-2.33 2.33-2.33-1.42-1.41zm11.16 0-3.74-3.74-1.42 1.41 2.33 2.33-2.33 2.33 1.42 1.41z\"/></svg>",
		rust: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#ff7043\" d=\"m30 12-4-2V6h-4l-2-4-4 2-4-2-2 4H6v4l-4 2 2 4-2 4 4 2v4h4l2 4 4-2 4 2 2-4h4v-4l4-2-2-4ZM6 16a9.9 9.9 0 0 1 .842-4H10v8H6.842A9.9 9.9 0 0 1 6 16m10 10a9.98 9.98 0 0 1-7.978-4H16v-2h-2v-2h4c.819.819.297 2.308 1.179 3.37a1.89 1.89 0 0 0 1.46.63h3.34A9.98 9.98 0 0 1 16 26m-2-12v-2h4a1 1 0 0 1 0 2Zm11.158 6H24a2.006 2.006 0 0 1-2-2 2 2 0 0 0-2-2 3 3 0 0 0 3-3q0-.08-.004-.161A3.115 3.115 0 0 0 19.83 10H8.022a9.986 9.986 0 0 1 17.136 10\"/></svg>",
		vue: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#41b883\" d=\"M1.791 3.851 12 21.471 22.209 3.936V3.85H18.24l-6.18 10.616L5.906 3.851z\"/><path fill=\"#35495e\" d=\"m5.907 3.851 6.152 10.617L18.24 3.851h-3.723L12.084 8.03 9.66 3.85z\"/></svg>",
		mermaid: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><path fill=\"#42a5f5\" d=\"m14 10-4 3.5L6 10H4v12h4v-6l2 2 2-2v6h4V10zm12 6v-6h-4v6h-4l6 8 6-8z\"/></svg>"
	},
	fallback: "<svg width=\"16\" height=\"16\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\"><path fill=\"#ff7043\" d=\"M2 2a1 1 0 0 0-1 1v10c0 .554.446 1 1 1h12c.554 0 1-.446 1-1V3a1 1 0 0 0-1-1zm0 3h12v8H2zm1 2 2 2-2 2 1 1 3-3-3-3zm5 3.5V12h5v-1.5z\"/></svg>",
	loadExtended: () => import("./extended-Cc5dJuaA.js").then((e) => e.materialExtendedMap)
}, yx = /* @__PURE__ */ new Map(), bx = "material", xx = /* @__PURE__ */ new Map(), Sx = /* @__PURE__ */ new Map(), Cx = null;
function wx(e) {
	yx.set(e.id, e);
}
function Tx(e) {
	let t = yx.get(bx);
	if (!t) return;
	let n = t.core[e];
	if (n) return n;
	let r = xx.get(t.id);
	if (r) {
		let t = r[e];
		if (t) return t;
	}
	t.loadExtended && !xx.has(t.id) && Dx(t);
}
function Ex() {
	return yx.get(bx)?.fallback ?? "";
}
function Dx(e) {
	return mx(this, null, function* () {
		if (xx.has(e.id)) return xx.get(e.id) ?? null;
		let t = Sx.get(e.id);
		return t || (t = (e.loadExtended?.call(e) ?? Promise.resolve(null)).then((t) => (xx.set(e.id, t), Cx?.(), t)).catch(() => (xx.set(e.id, null), null)), Sx.set(e.id, t)), t;
	});
}
var Ox = ee(0);
Cx = () => {
	Ox.value++;
}, wx(vx);
var kx = {
	"": "",
	javascript: "javascript",
	js: "javascript",
	mjs: "javascript",
	cjs: "javascript",
	typescript: "typescript",
	ts: "typescript",
	jsx: "jsx",
	tsx: "tsx",
	golang: "go",
	py: "python",
	rb: "ruby",
	sh: "shell",
	bash: "shell",
	zsh: "shell",
	shellscript: "shell",
	bat: "shell",
	batch: "shell",
	ps1: "powershell",
	plaintext: "plain",
	text: "plain",
	txt: "plain",
	"c++": "cpp",
	"c#": "csharp",
	cs: "csharp",
	"objective-c": "objectivec",
	"objective-c++": "objectivecpp",
	yml: "yaml",
	md: "markdown",
	rs: "rust",
	kt: "kotlin"
};
function Ax(e) {
	let t = function(e) {
		if (!e) return "";
		let t = e.trim();
		if (!t) return "";
		let [n] = t.split(/\s+/), [r] = n.split(":");
		return r.toLowerCase();
	}(e);
	return kx[t] ?? t;
}
function jx(e) {
	let t = Ax(e);
	if (!t) return "plaintext";
	switch (t) {
		case "plain": return "plaintext";
		case "shell": return "zsh";
		case "objectivec": return "objective-c";
		case "objectivecpp": return "objective-cpp";
		default: return t;
	}
}
function Mx(e) {
	return Tx(Ax(e)) || Ex();
}
var Nx = {
	js: "JavaScript",
	javascript: "JavaScript",
	ts: "TypeScript",
	typescript: "TypeScript",
	jsx: "JSX",
	tsx: "TSX",
	html: "HTML",
	css: "CSS",
	scss: "SCSS",
	json: "JSON",
	py: "Python",
	python: "Python",
	rb: "Ruby",
	go: "Go",
	java: "Java",
	c: "C",
	cpp: "C++",
	cs: "C#",
	csharp: "C#",
	php: "PHP",
	sh: "Shell",
	bash: "Bash",
	sql: "SQL",
	yaml: "YAML",
	md: "Markdown",
	d2: "D2",
	d2lang: "D2",
	"": "Plain Text",
	plain: "Plain Text"
};
function Px() {}
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/workers-katexWorkerClient.js
var Fx = (e, t, n) => new Promise((r, i) => {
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
}), Ix = null, Lx = !1, Rx = null, zx = Hx;
function Bx(e) {
	let t = e?.default ?? e;
	return t && typeof t.renderToString == "function" ? t : null;
}
function Vx() {
	try {
		return Bx(globalThis?.katex);
	} catch {
		return null;
	}
}
function Hx() {
	return Fx(null, null, function* () {
		let e = Vx();
		if (e) return e;
		let t = yield import("./__vite-optional-peer-dep_katex_markstream-vue-CD3b7-6i.js");
		try {
			yield import("./mhchem_markstream-vue-CJJhkJZD.js");
		} catch {}
		return Bx(t);
	});
}
function Ux(e) {
	let t = Promise.resolve(e).then((e) => Rx === t && e ? (Ix = Bx(e) ?? e, Ix) : null).catch(() => null).finally(() => {
		Rx === t && (Rx = null);
	});
	return Rx = t, Lx = !0, t;
}
function Wx() {
	return typeof zx == "function";
}
function Gx() {
	let e = zx;
	if (!e || e === Hx) return null;
	if (Ix) return Ix;
	let t = Vx();
	if (t) return Ix = t, Ix;
	if (Lx) return null;
	try {
		let t = e();
		return t ? typeof t?.then == "function" ? (Ux(t), null) : (Ix = Bx(t) ?? t, Ix) : null;
	} catch {
		return null;
	}
}
function Kx() {
	return Fx(this, null, function* () {
		let e = Vx();
		if (e) return Ix = e, Ix;
		if (Ix) return Ix;
		if (Rx) return Rx;
		if (Lx) return null;
		let t = zx;
		if (!t) return Lx = !0, null;
		try {
			let e = t();
			if (typeof e?.then == "function") return Ux(e);
			if (e) return Ix = Bx(e) ?? e, Lx = !0, Ix;
		} catch {}
		return Lx = !0, null;
	});
}
function qx(e) {
	return e ? e.replace(/·/g, "⋅").replace(/℃/g, "°C") : "";
}
var Jx = null, Yx = null, Xx = /* @__PURE__ */ new Map(), Zx = /* @__PURE__ */ new Map(), Qx = 5, $x = /* @__PURE__ */ new Set();
function eS() {
	if (Xx.size < Qx && $x.size) {
		let e = Qx - Xx.size;
		for (let t of Array.from($x)) {
			if (e <= 0) break;
			$x.delete(t), e--;
			try {
				t();
			} catch {}
		}
	}
}
function tS(e, t = !0, n = 2e3, r) {
	return Fx(this, null, function* () {
		performance.now();
		let i = qx(e);
		if (!Wx()) {
			let e = /* @__PURE__ */ Error("KaTeX rendering disabled");
			return e.name = "KaTeXDisabled", e.code = "KATEX_DISABLED", Promise.reject(e);
		}
		if (Yx) return Promise.reject(Yx);
		let a = `${t ? "d" : "i"}:${i}`, o = Zx.get(a);
		if (o) return eS(), Promise.resolve(o);
		let s = Jx || (Yx = /* @__PURE__ */ Error("[katexWorkerClient] No worker instance set. Please inject a Worker via setKaTeXWorker()."), Yx.name = "WorkerInitError", Yx.code = "WORKER_INIT_ERROR", null);
		if (!s) return Promise.reject(Yx);
		if (Xx.size >= Qx) {
			let e = /* @__PURE__ */ Error("Worker busy");
			return e.name = "WorkerBusy", e.code = "WORKER_BUSY", e.busy = !0, e.inFlight = Xx.size, e.max = Qx, Promise.reject(e);
		}
		return new Promise((e, a) => {
			if (r?.aborted) {
				let e = /* @__PURE__ */ Error("Aborted");
				e.name = "AbortError", a(e);
				return;
			}
			let o = Math.random().toString(36).slice(2), c = null, l = globalThis.setTimeout(() => {
				let e = Xx.get(o);
				if (!e) return;
				Xx.delete(o), e.cleanup();
				let t = /* @__PURE__ */ Error("Worker render timed out");
				t.name = "WorkerTimeout", t.code = "WORKER_TIMEOUT", e.aborted || e.reject(t), eS();
			}, n);
			c = () => {
				let e = Xx.get(o);
				if (!e || e.aborted) return;
				e.aborted = !0, e.cleanup();
				let t = /* @__PURE__ */ Error("Aborted");
				t.name = "AbortError", a(t);
			}, r && r.addEventListener("abort", c, { once: !0 });
			let u = e, d = a;
			Xx.set(o, {
				resolve: (e) => {
					u(e);
				},
				reject: (e) => {
					d(e);
				},
				timeoutId: l,
				aborted: !1,
				cleanup: () => {
					r && c && r.removeEventListener("abort", c), c = null;
				}
			});
			try {
				s.postMessage({
					id: o,
					content: i,
					displayMode: t
				});
			} catch (e) {
				let t = Xx.get(o);
				Xx.delete(o), clearTimeout(l), t?.cleanup(), t?.reject(e), eS();
			}
		});
	});
}
function nS(e, t = !0, n) {
	let r = `${t ? "d" : "i"}:${qx(e)}`;
	if (Zx.set(r, n), Zx.size > 200) {
		let e = Zx.keys().next().value;
		Zx.delete(e);
	}
}
var rS = "WORKER_BUSY";
function iS(e = 2e3, t) {
	return Xx.size < Qx ? Promise.resolve() : new Promise((n, r) => {
		let i, a = !1, o = null, s = () => {}, c = () => {
			i && globalThis.clearTimeout(i), $x.delete(s), t && o && t.removeEventListener("abort", o), o = null;
		};
		s = () => {
			a || (a = !0, c(), n());
		}, $x.add(s), i = globalThis.setTimeout(() => {
			if (a) return;
			a = !0, c();
			let e = /* @__PURE__ */ Error("Wait for worker slot timed out");
			e.name = "WorkerBusyTimeout", e.code = "WORKER_BUSY_TIMEOUT", r(e);
		}, e), queueMicrotask(() => eS()), t && (o = () => {
			if (a) return;
			a = !0, c();
			let e = /* @__PURE__ */ Error("Aborted");
			e.name = "AbortError", r(e);
		}, t.aborted ? o() : t.addEventListener("abort", o, { once: !0 }));
	});
}
var aS = {
	timeout: 2e3,
	waitTimeout: 1500,
	backoffMs: 30,
	maxRetries: 1
};
function oS(e) {
	return Fx(this, arguments, function* (e, t = !0, n = {}) {
		if (!Wx()) {
			let e = /* @__PURE__ */ Error("KaTeX rendering disabled");
			throw e.name = "KaTeXDisabled", e.code = "KATEX_DISABLED", e;
		}
		let r = n.timeout ?? aS.timeout, i = n.waitTimeout ?? aS.waitTimeout, a = n.backoffMs ?? aS.backoffMs, o = n.maxRetries ?? aS.maxRetries, s = Number.isFinite(o) ? Math.max(0, Math.min(Math.floor(o), 8)) : aS.maxRetries, c = n.signal, l = 0;
		for (;;) {
			if (c?.aborted) {
				let e = /* @__PURE__ */ Error("Aborted");
				throw e.name = "AbortError", e;
			}
			try {
				return yield tS(e, t, r, c);
			} catch (e) {
				if (e?.code !== "WORKER_BUSY" || l >= s) throw e;
				if (l++, yield iS(i, c).catch(() => {}), c?.aborted) {
					let e = /* @__PURE__ */ Error("Aborted");
					throw e.name = "AbortError", e;
				}
				a > 0 && (yield new Promise((e) => globalThis.setTimeout(e, a * l)));
			}
		}
	});
}
// node_modules/.pnpm/markstream-core@2.0.20/node_modules/markstream-core/dist/index.js
function sS(e) {
	"@babel/helpers - typeof";
	return sS = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, sS(e);
}
function cS(e, t) {
	if (sS(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (sS(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function lS(e) {
	var t = cS(e, "string");
	return sS(t) == "symbol" ? t : t + "";
}
function uS(e, t, n) {
	return (t = lS(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function dS(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function fS(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? dS(Object(n), !0).forEach(function(t) {
			uS(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : dS(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function pS() {
	return {
		original: [],
		modified: [],
		matches: [],
		originalLines: /* @__PURE__ */ new Set(),
		modifiedLines: /* @__PURE__ */ new Set()
	};
}
function mS(e, t) {
	if (e.length === 0 || e.length > t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function hS(e, t, n, r) {
	e.original = t, e.modified = n, e.matches = r, e.originalLines = new Set(t), e.modifiedLines = new Set(n);
}
var gS = [
	"diff ",
	"index ",
	"--- ",
	"+++ ",
	"@@ "
], _S = "\\ No newline at end of file", vS = /\r\n$|\n$|\r$/, yS = /\r\n|\n|\r/, bS = /(?:\r\n|\n|\r)$/;
function xS(e, t) {
	let n = String(e ?? "");
	return t ? n : n.replace(vS, "");
}
function SS(e, t) {
	let n = xS(e, t);
	return n ? n.split(yS) : [];
}
function CS(e, t, n, r) {
	let i = xS(e, t), a = r === "original" ? "originalSplit" : "modifiedSplit", o = n[a];
	if (o && t === o.loading && i.startsWith(o.source)) {
		if (i === "") return n[a] = {
			source: "",
			loading: t,
			lines: []
		}, [];
		let e = i.slice(o.source.length);
		if (e === "") return o.lines;
		let r = o.source.endsWith("\r"), s = (r ? o.source.slice(-1) + e : (o.lines.at(-1) ?? "") + e).split(yS), c = r ? o.lines.slice(0, -1).concat(s.slice(1)) : o.lines.slice(0, -1).concat(s);
		return n[a] = {
			source: i,
			loading: t,
			lines: c
		}, c;
	}
	let s = i ? i.split(yS) : [];
	return n[a] = {
		source: i,
		loading: t,
		lines: s
	}, s;
}
function wS(e) {
	var t;
	return ((t = String(e ?? "").split(/\s+/g)[0]) == null || (t = t.split(":")[0]) == null ? void 0 : t.toLowerCase().replace(/[^\w-]/g, "")) || "plaintext";
}
function TS(e) {
	return String(e ?? "").trim().length === 0;
}
function X(e, t, n, r, i = !1) {
	let a = TS(e);
	return {
		code: e,
		empty: a,
		key: n,
		kind: a && t !== "hunk" && t !== "spacer" && !i ? "context" : t,
		number: r
	};
}
function ES(e, t) {
	return !TS(e[t]) || t < e.length - 1;
}
function DS(e) {
	return e.startsWith("-") && !e.startsWith("---");
}
function OS(e) {
	return e.startsWith("+") && !e.startsWith("+++");
}
function kS(e) {
	return e.some((e) => gS.some((t) => e.startsWith(t)));
}
function AS(e, t) {
	return !t && e.startsWith(" ") && !e.startsWith("  ") ? ` ${e}` : e;
}
function jS(e) {
	return bS.test(String(e ?? ""));
}
function MS(e, t) {
	return fS(fS({}, X("No newline at end of file", "metadata", e, "")), {}, { metadataKind: t });
}
function NS(e, t, n) {
	let r = String(t ?? "").length > 0 && !jS(t), i = String(n ?? "").length > 0 && !jS(n);
	return !r && !i || (r && e.push(MS("inline-no-newline-original", "removed")), i && e.push(MS("inline-no-newline-modified", "added"))), e;
}
function PS(e, t) {
	if (wS(e) === "diff") return !0;
	let n = String(t ?? "").split(/\r?\n/, 1)[0]?.trim() ?? "";
	return /^`{3,}\s*diff(?:\s|$)|^~{3,}\s*diff(?:\s|$)/.test(n);
}
function FS(e, t, n) {
	let r = e.some((e) => DS(e)), i = e.some((e) => OS(e));
	return r && i || PS(t, n) && (r || i);
}
function IS(e, t, n) {
	if (n && mS(n.original, e) && mS(n.modified, t)) {
		let r = e.slice(n.original.length), i = t.slice(n.modified.length);
		if (r.every((e) => !n.modifiedLines.has(e)) && i.every((e) => !n.originalLines.has(e))) {
			let a = n.matches.concat(LS(r, i).map((e) => ({
				originalIndex: e.originalIndex + n.original.length,
				modifiedIndex: e.modifiedIndex + n.modified.length
			})));
			for (let e of r) n.originalLines.add(e);
			for (let e of i) n.modifiedLines.add(e);
			return n.original = e, n.modified = t, n.matches = a, a;
		}
	}
	let r = LS(e, t);
	return n && hS(n, e, t, r), r;
}
function LS(e, t) {
	let n = [], r = 0;
	for (; r < e.length && r < t.length && e[r] === t[r];) n.push({
		originalIndex: r,
		modifiedIndex: r
	}), r++;
	let i = [], a = e.length - 1, o = t.length - 1;
	for (; a >= r && o >= r && e[a] === t[o];) i.push({
		originalIndex: a,
		modifiedIndex: o
	}), a--, o--;
	i.reverse();
	let s = a - r + 1, c = o - r + 1;
	if (s <= 0 || c <= 0 || (s + 1) * (c + 1) > 15e5) return n.concat(i);
	let l = /* @__PURE__ */ new Map(), u = new Uint32Array(c);
	for (let e = 0; e < c; e++) {
		let n = t[r + e], i = l.get(n);
		i === void 0 && (i = l.size + 1, l.set(n, i)), u[e] = i;
	}
	let d = new Uint32Array(s);
	for (let t = 0; t < s; t++) d[t] = l.get(e[r + t]) ?? 0;
	let f = c + 1, p = new Uint32Array((s + 1) * (c + 1));
	for (let e = s - 1; e >= 0; e--) for (let t = c - 1; t >= 0; t--) {
		let n = e * f + t;
		p[n] = d[e] === u[t] ? p[(e + 1) * f + t + 1] + 1 : Math.max(p[(e + 1) * f + t], p[e * f + t + 1]);
	}
	let m = [], h = 0, g = 0;
	for (; h < s && g < c;) e[r + h] === t[r + g] ? (m.push({
		originalIndex: r + h,
		modifiedIndex: r + g
	}), h++, g++) : p[(h + 1) * f + g] >= p[h * f + g + 1] ? h++ : g++;
	return n.concat(m, i);
}
var RS = [
	"diff ",
	"index ",
	"--- ",
	"+++ "
];
function zS(e, t) {
	return t && RS.some((t) => e.startsWith(t));
}
function BS(e) {
	let t = [], n = 1, r = 1, i = kS(e);
	for (let [a, o] of e.entries()) if (o === _S) {
		let e = t.at(-1)?.kind, n = e === "removed" || e === "added" ? e : "context";
		t.push(MS(`inline-no-newline-${a}`, n));
	} else if (zS(o, i)) continue;
	else if (o.startsWith("@@")) {
		let e = o.match(/^@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)(?:,\d+)?\s+@@/);
		e && (n = Number(e[1]), r = Number(e[2])), t.push(X(o, "hunk", `inline-hunk-${a}`, ""));
	} else if (DS(o)) t.push(X(AS(o.slice(1), i), "removed", `inline-removed-${a}`, n++, !0));
	else if (OS(o)) t.push(X(AS(o.slice(1), i), "added", `inline-added-${a}`, r++, !0));
	else {
		let e = i && o.startsWith(" ") ? o.slice(1) : o;
		t.push(X(e, "context", `inline-context-${a}`, r)), n++, r++;
	}
	return t;
}
function VS(e, t, n, r) {
	let i = r ? CS(e, n, r, "original") : SS(e, n), a = r ? CS(t, n, r, "modified") : SS(t, n), o = IS(i, a, r);
	if (o.length > 0) {
		let e = [], t = 0, n = 0;
		for (let r of o) {
			for (; t < r.originalIndex;) e.push(X(i[t], "removed", `inline-removed-source-${t}`, t + 1, ES(i, t))), t++;
			for (; n < r.modifiedIndex;) e.push(X(a[n], "added", `inline-added-source-${n}`, n + 1, ES(a, n))), n++;
			e.push(X(a[r.modifiedIndex], "context", `inline-context-source-${r.originalIndex}-${r.modifiedIndex}`, r.modifiedIndex + 1)), t = r.originalIndex + 1, n = r.modifiedIndex + 1;
		}
		for (; t < i.length;) e.push(X(i[t], "removed", `inline-removed-source-${t}`, t + 1, ES(i, t))), t++;
		for (; n < a.length;) e.push(X(a[n], "added", `inline-added-source-${n}`, n + 1, ES(a, n))), n++;
		return e;
	}
	let s = [], c = 0, l = i.length - 1, u = a.length - 1;
	for (; c <= l && c <= u && i[c] === a[c];) s.push(X(a[c], "context", `inline-prefix-${c}`, c + 1)), c++;
	let d = [];
	for (; l >= c && u >= c && i[l] === a[u];) d.unshift(X(a[u], "context", `inline-suffix-${u}`, u + 1)), l--, u--;
	for (let e = c; e <= l; e++) s.push(X(i[e], "removed", `inline-removed-source-${e}`, e + 1, ES(i, e)));
	for (let e = c; e <= u; e++) s.push(X(a[e], "added", `inline-added-source-${e}`, e + 1, ES(a, e)));
	return s.concat(d);
}
function HS(e, t, n, r, i) {
	let a = i ? CS(e, n, i, "original") : SS(e, n), o = i ? CS(t, n, i, "modified") : SS(t, n), s = IS(a, o, i), c = [], l = [], u = 0, d = 0, f = 0, p = (e, t) => {
		let n = Math.max(e - u, t - d);
		for (let r = 0; r < n; r++) {
			let n = u + r, i = d + r;
			c.push(n < e ? X(a[n], "removed", `original-changed-${f}-${n}`, n + 1, ES(a, n)) : X("", "spacer", `original-spacer-${f}-${r}`, "")), l.push(i < t ? X(o[i], "added", `modified-changed-${f}-${i}`, i + 1, ES(o, i)) : X("", "spacer", `modified-spacer-${f}-${r}`, ""));
		}
		u = e, d = t, f++;
	};
	for (let e of s) p(e.originalIndex, e.modifiedIndex), c.push(X(a[e.originalIndex], "context", `original-context-${e.originalIndex}-${e.modifiedIndex}`, e.originalIndex + 1)), l.push(X(o[e.modifiedIndex], "context", `modified-context-${e.originalIndex}-${e.modifiedIndex}`, e.modifiedIndex + 1)), u = e.originalIndex + 1, d = e.modifiedIndex + 1;
	p(a.length, o.length);
	let m = String(e ?? "").length > 0 && !jS(e), h = String(t ?? "").length > 0 && !jS(t);
	return (m || h) && (c.push(m ? MS("original-no-newline", "removed") : X("", "spacer", "original-no-newline-spacer", "")), l.push(h ? MS("modified-no-newline", "added") : X("", "spacer", "modified-no-newline-spacer", ""))), WS([{
		key: "original",
		className: "markstream-pre__diff-pane--original",
		lines: c
	}, {
		key: "modified",
		className: "markstream-pre__diff-pane--modified",
		lines: l
	}], r);
}
function US(e) {
	if (e == null || e === !1) return null;
	let t = e === !0 ? {} : e;
	return t.enabled === !1 ? null : {
		contextLineCount: Math.max(0, Math.floor(t.contextLineCount ?? 2)),
		minimumLineCount: Math.max(1, Math.floor(t.minimumLineCount ?? 4))
	};
}
function WS(e, t) {
	let n = US(t);
	if (!n || e.length < 1 || e.length > 2 || e.length === 2 && e[0].lines.length !== e[1].lines.length) return e;
	let r = e[0].lines, i = e[1]?.lines, a = r.length;
	for (; a > 0 && e.every((e) => e.lines[a - 1].kind === "metadata");) a--;
	let o = (e) => r[e].kind === "context" && (i === void 0 || i[e].kind === "context" && r[e].code === i[e].code), s = [], c = 0;
	for (; c < a;) {
		let e = c;
		for (; c < a && o(c);) c++;
		let t = c;
		if (t - e >= n.minimumLineCount) {
			let i = e + (e === 0 ? 0 : n.contextLineCount), o = t === a, c = t - (o ? 0 : n.contextLineCount);
			c - i >= n.minimumLineCount && s.push({
				start: i,
				end: o ? r.length : c,
				count: o ? a - i : c - i,
				first: i === 0,
				last: o
			});
		}
		c === e && c++;
	}
	return s.length ? e.map((e, t) => {
		let n = [], r = 0;
		for (let i of s) n.push(...e.lines.slice(r, i.start)), n.push({
			code: t === 0 ? `${i.count} unmodified lines` : "",
			kind: "collapsed",
			empty: !1,
			key: `${e.key}-collapsed-${i.start}-${i.end}`,
			number: "",
			collapsedFirst: i.first,
			collapsedLast: i.last
		}), r = i.end;
		return n.push(...e.lines.slice(r)), fS(fS({}, e), {}, { lines: n });
	}) : e;
}
function GS(e) {
	let t = e.loading === !0, n = e.inline === !0, r = SS(e.code, t), i = e.originalCode, a = e.updatedCode, o = i != null || a != null;
	if (n) return WS([{
		key: "inline",
		className: "markstream-pre__diff-pane--inline",
		lines: o ? NS(VS(i, a, t, e.matchCache), i, a) : BS(r)
	}], e.hideUnchangedRegions);
	if (!FS(r, e.language, e.raw) && o) return HS(i, a, t, e.hideUnchangedRegions, e.matchCache);
	let { original: s, modified: c } = qS(r);
	return WS([{
		key: "original",
		className: "markstream-pre__diff-pane--original",
		lines: s.map((e, t) => fS(fS({}, e), {}, {
			key: `original-${t}`,
			number: e.kind === "metadata" || e.kind === "spacer" ? "" : e.number
		}))
	}, {
		key: "modified",
		className: "markstream-pre__diff-pane--modified",
		lines: c.map((e, t) => fS(fS({}, e), {}, {
			key: `modified-${t}`,
			number: e.kind === "metadata" || e.kind === "spacer" ? "" : e.number
		}))
	}], e.hideUnchangedRegions);
}
function KS(e) {
	let t = e.match(/^@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)(?:,\d+)?\s+@@/);
	return t ? {
		original: Number(t[1]),
		modified: Number(t[2])
	} : void 0;
}
function qS(e) {
	let t = [], n = [], r = kS(e), i = 1, a = 1, o = "context", s = 0;
	for (; s < e.length;) {
		let c = e[s];
		if (c === _S) {
			o === "removed" ? (t.push(MS("original-patch-no-newline", "removed")), n.push(X("", "spacer", "", ""))) : o === "added" ? (t.push(X("", "spacer", "", "")), n.push(MS("modified-patch-no-newline", "added"))) : (t.push(MS("original-patch-no-newline", "context")), n.push(MS("modified-patch-no-newline", "context"))), s++;
			continue;
		}
		if (zS(c, r)) {
			s++;
			continue;
		}
		if (c.startsWith("@@")) {
			let e = KS(c);
			e && (i = e.original, a = e.modified), t.push(X(c, "hunk", "", "")), n.push(X(c, "hunk", "", "")), o = "context", s++;
			continue;
		}
		if (DS(c) || OS(c)) {
			let c = [], l = [];
			for (; s < e.length && (DS(e[s]) || OS(e[s]));) DS(e[s]) ? (c.push(AS(e[s].slice(1), r)), o = "removed") : (l.push(AS(e[s].slice(1), r)), o = "added"), s++;
			let u = Math.max(c.length, l.length);
			for (let e = 0; e < u; e++) t.push(e < c.length ? X(c[e], "removed", "", i++, !0) : X("", "spacer", "", "")), n.push(e < l.length ? X(l[e], "added", "", a++, !0) : X("", "spacer", "", ""));
			continue;
		}
		let l = r && c.startsWith(" ") ? c.slice(1) : c;
		t.push(X(l, "context", "", i++)), n.push(X(l, "context", "", a++)), o = "context", s++;
	}
	return {
		original: t,
		modified: n
	};
}
function JS(e, t) {
	let n = e.match(/^---[^\S\r\n]*(?:\r\n?|\n)[\s\S]*?(?:\r\n?|\n)---[^\S\r\n]*(?:\r\n?|\n)/)?.[0] ?? "", r = e.slice(n.length);
	return r.trimStart().startsWith("%%{") ? e : n + t + r;
}
function YS(e) {
	let { getTranslate: t, setTranslate: n, canStart: r, onActiveChange: i } = e, a = null, o = {
		x: 0,
		y: 0
	}, s = {
		x: 0,
		y: 0
	};
	function c(e) {
		let t = e?.pointerId;
		(t == null || t === a) && a != null && (a = null, typeof window < "u" && (window.removeEventListener("pointermove", l), window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), window.removeEventListener("blur", c)), i?.(!1));
	}
	function l(e) {
		a != null && e.pointerId === a && (e.buttons === 0 ? c() : n({
			x: s.x + (e.clientX - o.x),
			y: s.y + (e.clientY - o.y)
		}));
	}
	function u(e) {
		e.button === 0 && a == null && (!r || r(e)) && (e.preventDefault(), a = e.pointerId, o = {
			x: e.clientX,
			y: e.clientY
		}, s = t(), typeof window > "u" ? a = null : (window.addEventListener("pointermove", l), window.addEventListener("pointerup", c), window.addEventListener("pointercancel", c), window.addEventListener("blur", c), i?.(!0)));
	}
	return {
		start: u,
		stop: c,
		isActive: () => a != null
	};
}
var XS = {
	plain: "plaintext",
	text: "plaintext",
	txt: "plaintext",
	js: "javascript",
	mjs: "javascript",
	cjs: "javascript",
	ts: "typescript",
	mts: "typescript",
	cts: "typescript",
	golang: "go",
	py: "python",
	rb: "ruby",
	rs: "rust",
	kt: "kotlin",
	kts: "kotlin",
	md: "markdown",
	yml: "yaml",
	sh: "shellscript",
	bash: "shellscript",
	zsh: "shellscript",
	shell: "shellscript",
	shellscript: "shellscript",
	ps: "powershell",
	ps1: "powershell",
	pwsh: "powershell",
	"c++": "cpp",
	"c#": "csharp",
	cs: "csharp",
	objc: "objective-c",
	objectivec: "objective-c",
	"objective-c": "objective-c",
	objectivecpp: "objective-cpp",
	"objective-c++": "objective-cpp",
	"objective-cpp": "objective-cpp"
};
function ZS(e) {
	let t = String(e ?? "").trim();
	if (!t) return "";
	let [n = ""] = t.split(/\s+/);
	return n.split(":")[0]?.trim().toLowerCase() ?? "";
}
function QS(e) {
	let t = ZS(e);
	return XS[t] ?? t;
}
function $S(e, t, n = 1) {
	let r = Number(e);
	return Number.isFinite(r) ? Math.max(n, r) : t;
}
function eC(e, t) {
	let n = Number(e);
	return Number.isFinite(n) ? Math.max(0, n) : t;
}
var tC = 2048, nC = 200;
function rC() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
var iC = class {
	constructor(e = {}, t) {
		this.source = "", this.visible = "", this.done = !1, this.paused = !1, this.listeners = /* @__PURE__ */ new Set(), this.rafId = 0, this.timerId = null, this.visibilityListener = null, this.startedAt = 0, this.lastTick = 0, this.charBudget = 0, this.hasStarted = !1, this.destroyed = !1, this.fenceScanOffset = 0, this.fenceLineStart = 0, this.fenceLineState = "candidate", this.fenceIndent = 0, this.fenceMarker = "", this.fenceMarkerLength = 0, this.activeFenceMarker = "", this.activeFenceLength = 0, this.blockedRevealEnd = 0, this.atomicRevealRanges = [], this.atomicRevealRangeIndex = 0, this.getSnapshot = () => ({
			source: this.source,
			visible: this.visible,
			done: this.done,
			paused: this.paused,
			pendingChars: this.pendingChars,
			caughtUp: this.caughtUp,
			final: this.final
		}), this.subscribe = (e) => this.destroyed ? () => {} : (this.listeners.add(e), () => {
			this.listeners.delete(e);
		}), this.enqueue = (e) => {
			if (this.destroyed || !e) return;
			this.done &&= !1;
			let t = this.source.length > 0, n = this.pendingChars <= 0, r = this.isRevealBlocked();
			if (this.source += e, this.scanAppendedSource(), n || r && !this.isRevealBlocked()) {
				let e = rC();
				this.startedAt = t && this.hasStarted ? e - this.normalizedStartDelayMs : e, this.lastTick = e, this.charBudget = 0;
			}
			this.hasStarted = !0, this.emit(), this.ensureLoop();
		}, this.finish = (e = {}) => {
			this.destroyed || (this.done = !0, this.releaseTrailingFenceCandidate(), e.flush ?? this.flushOnFinish ? (this.visible = this.source, this.discardConsumedAtomicRanges(), this.charBudget = 0, this.currentCps = this.minCharsPerSecond, this.cancelLoop(), this.emit()) : (this.emit(), this.ensureLoop()));
		}, this.flush = () => {
			this.destroyed || (this.releaseTrailingFenceCandidate(), this.visible = this.source, this.discardConsumedAtomicRanges(), this.charBudget = 0, this.currentCps = this.minCharsPerSecond, this.cancelLoop(), this.emit());
		}, this.reset = (e = "", t) => {
			if (this.destroyed) return;
			this.cancelLoop(), t?.prefixKnown || e.startsWith(this.source) ? (this.source = e, this.scanAppendedSource()) : (this.resetFenceScanner(), this.source = e, this.scanAppendedSource());
			let n = this.getRevealableEnd();
			this.visible = n >= this.source.length ? this.source : this.source.slice(0, n), this.discardConsumedAtomicRanges(), this.done = !1, this.paused = !1, this.hasStarted = !1, this.startedAt = 0, this.lastTick = 0, this.charBudget = 0, this.currentCps = this.minCharsPerSecond, this.emit();
		}, this.pause = () => {
			this.destroyed || this.paused || (this.paused = !0, this.cancelLoop(), this.emit());
		}, this.resume = () => {
			if (this.destroyed || !this.paused) return;
			this.paused = !1;
			let e = rC();
			this.lastTick = e, this.startedAt ||= e, this.emit(), this.ensureLoop();
		}, this.destroy = () => {
			this.destroyed || (this.destroyed = !0, this.cancelLoop(), this.detachVisibilityListener(), this.listeners.clear());
		}, this.dispose = () => {
			this.destroy();
		}, this.tick = (e) => {
			if (this.rafId = 0, this.timerId = null, this.destroyed || this.paused) return;
			if (!this.hasRevealableChars()) {
				this.startedAt = 0, this.lastTick = 0, this.charBudget = 0, this.currentCps = this.minCharsPerSecond;
				return;
			}
			if (e - this.startedAt < this.normalizedStartDelayMs) {
				this.ensureLoop();
				return;
			}
			let t = this.pendingChars;
			if (this.burstInitialContent && t >= this.burstRevealThresholdChars) {
				let e = this.getRevealableEnd();
				this.visible.length < e && (this.visible = e >= this.source.length ? this.source : this.source.slice(0, e), this.charBudget = 0, this.currentCps = this.minCharsPerSecond, this.emit()), this.ensureLoop();
				return;
			}
			let n = 1e3 / Math.max(1, this.maxCommitFps), r = Math.min(100, Math.max(0, e - this.lastTick));
			if (r < n) {
				this.ensureLoop();
				return;
			}
			this.lastTick = e;
			let i = this.pendingChars, a = i > this.normalizedCatchUpThreshold ? this.normalizedCatchUpLatencyMs : this.normalizedTargetLatencyMs, o = cC(i / Math.max(.001, a / 1e3), this.minCharsPerSecond, this.maxCharsPerSecond);
			if (this.currentCps += (o - this.currentCps) * .2, this.charBudget += this.currentCps * (r / 1e3), this.charBudget < 1) {
				this.ensureLoop();
				return;
			}
			let s = Math.min(Math.floor(this.charBudget), this.maxCharsPerCommit), c = this.takeNextRevealSlice(s);
			c.text && (this.visible += c.text, this.charBudget = Math.max(0, this.charBudget - c.graphemeCount), this.emit()), this.ensureLoop();
		}, this.handleVisibilityChange = () => {
			this.destroyed || (this.isDocumentHidden() ? (this.cancelLoop(), this.ensureLoop()) : this.timerId == null && this.rafId || (this.cancelLoop(), this.ensureLoop()));
		};
		let { minCharsPerSecond: n = 40, maxCharsPerSecond: r = 1e3, targetLatencyMs: i = 900, catchUpLatencyMs: a = 350, catchUpThreshold: o = 600, maxCommitFps: s = 30, startDelayMs: c = 80, maxCharsPerCommit: l = 80, flushOnFinish: u = !1, burstInitialContent: d = !1, burstRevealThresholdChars: f = tC } = e;
		this.minCharsPerSecond = $S(n, 40, 1), this.maxCharsPerSecond = Math.max(this.minCharsPerSecond, $S(r, 1e3, 1)), this.normalizedTargetLatencyMs = $S(i, 900, 1), this.normalizedCatchUpLatencyMs = $S(a, 350, 1), this.normalizedCatchUpThreshold = eC(o, 600), this.normalizedStartDelayMs = eC(c, 80), this.maxCommitFps = Math.trunc($S(s, 30, 1)), this.maxCharsPerCommit = Math.trunc($S(l, 80, 1)), this.flushOnFinish = u, this.burstInitialContent = d === !0, this.burstRevealThresholdChars = Math.max(1, Math.trunc($S(f, tC, 1))), this.segmenter = oC(), t && this.listeners.add(t), this.currentCps = this.minCharsPerSecond;
	}
	attachVisibilityListener() {
		this.visibilityListener || typeof document > "u" || typeof document.addEventListener != "function" || (this.visibilityListener = this.handleVisibilityChange, document.addEventListener("visibilitychange", this.visibilityListener));
	}
	detachVisibilityListener() {
		this.visibilityListener && typeof document < "u" && typeof document.removeEventListener == "function" && (document.removeEventListener("visibilitychange", this.visibilityListener), this.visibilityListener = null);
	}
	get pendingChars() {
		return Math.max(0, this.source.length - this.visible.length);
	}
	get caughtUp() {
		return this.pendingChars === 0;
	}
	get final() {
		return this.done && this.caughtUp;
	}
	resetFenceScanner() {
		this.fenceScanOffset = 0, this.fenceLineStart = 0, this.fenceLineState = "candidate", this.fenceIndent = 0, this.fenceMarker = "", this.fenceMarkerLength = 0, this.activeFenceMarker = "", this.activeFenceLength = 0, this.blockedRevealEnd = 0, this.atomicRevealRanges.length = 0, this.atomicRevealRangeIndex = 0;
	}
	scanAppendedSource(e = !1) {
		for (; this.fenceScanOffset < this.source.length;) {
			let t = this.source[this.fenceScanOffset];
			if (t === "\r") {
				if (this.fenceScanOffset + 1 >= this.source.length && !e) break;
				if (this.source[this.fenceScanOffset + 1] === "\n") {
					let e = this.fenceScanOffset + 2;
					this.completeFenceLine(e), this.fenceScanOffset = e;
					continue;
				}
			}
			if (t === "\n") {
				let e = this.fenceScanOffset + 1;
				this.completeFenceLine(e), this.fenceScanOffset = e;
			} else this.consumeFenceCharacter(t), this.fenceScanOffset++;
		}
		this.updateFenceRevealBlock();
	}
	consumeFenceCharacter(e) {
		if (this.fenceLineState !== "normal") {
			if (this.fenceLineState === "opening") this.fenceMarker === "`" && e === "`" && (this.fenceLineState = "normal");
			else if (this.fenceLineState === "closing") e !== " " && e !== "	" && (this.fenceLineState = "normal");
			else if (this.fenceMarker) e === this.fenceMarker ? this.fenceMarkerLength++ : this.fenceLineState = this.activeFenceMarker ? this.fenceMarker === this.activeFenceMarker && this.fenceMarkerLength >= this.activeFenceLength && (e === " " || e === "	") ? "closing" : "normal" : this.fenceMarkerLength >= 3 ? "opening" : "normal";
			else {
				if (e === " " && this.fenceIndent < 3) {
					this.fenceIndent++;
					return;
				}
				if (e === "`" || e === "~") {
					this.fenceMarker = e, this.fenceMarkerLength = 1;
					return;
				}
				this.fenceLineState = "normal";
			}
		}
	}
	completeFenceLine(e) {
		let t = this.fenceLineState === "candidate" && this.fenceMarkerLength >= 3;
		!this.activeFenceMarker && (this.fenceLineState === "opening" || t) ? (this.atomicRevealRanges.push({
			start: this.fenceLineStart,
			end: e
		}), this.activeFenceMarker = this.fenceMarker, this.activeFenceLength = this.fenceMarkerLength) : this.activeFenceMarker && this.fenceMarker === this.activeFenceMarker && this.fenceMarkerLength >= this.activeFenceLength && (this.fenceLineState === "closing" || t) && (this.activeFenceMarker = "", this.activeFenceLength = 0), this.fenceLineStart = e, this.fenceLineState = "candidate", this.fenceIndent = 0, this.fenceMarker = "", this.fenceMarkerLength = 0, this.blockedRevealEnd = 0;
	}
	updateFenceRevealBlock() {
		this.blockedRevealEnd = !this.activeFenceMarker && (this.fenceLineState === "opening" || this.fenceLineState === "candidate" && (this.fenceIndent > 0 || this.fenceMarkerLength > 0)) ? this.fenceLineStart + 1 : 0;
	}
	releaseTrailingFenceCandidate() {
		this.scanAppendedSource(!0), this.blockedRevealEnd &&= ((this.fenceLineState === "opening" || this.fenceLineState === "candidate" && this.fenceMarkerLength >= 3) && this.source.length > this.fenceLineStart && this.atomicRevealRanges.push({
			start: this.fenceLineStart,
			end: this.source.length
		}), this.fenceLineState = "normal", 0);
	}
	isRevealBlocked() {
		return this.blockedRevealEnd !== 0;
	}
	getRevealableEnd() {
		return this.blockedRevealEnd ? Math.min(this.source.length, this.blockedRevealEnd - 1) : this.source.length;
	}
	hasRevealableChars() {
		return this.visible.length < this.getRevealableEnd();
	}
	takeNextRevealSlice(e) {
		this.discardConsumedAtomicRanges();
		let t = this.getRevealableEnd();
		if (this.visible.length >= t) return {
			text: "",
			graphemeCount: 0
		};
		let n = this.atomicRevealRanges[this.atomicRevealRangeIndex];
		if (n && this.visible.length >= n.start && this.visible.length < n.end) return sC(this.source, this.visible.length, n.end - this.visible.length, this.segmenter, Math.min(n.end, t));
		let r = n && n.start > this.visible.length ? Math.min(n.start, t) : t;
		return sC(this.source, this.visible.length, e, this.segmenter, r);
	}
	discardConsumedAtomicRanges() {
		for (; this.atomicRevealRangeIndex < this.atomicRevealRanges.length && this.atomicRevealRanges[this.atomicRevealRangeIndex].end <= this.visible.length;) this.atomicRevealRangeIndex++;
		this.atomicRevealRangeIndex >= 64 && this.atomicRevealRangeIndex * 2 >= this.atomicRevealRanges.length && (this.atomicRevealRanges.splice(0, this.atomicRevealRangeIndex), this.atomicRevealRangeIndex = 0);
	}
	isDocumentHidden() {
		return typeof document < "u" && document.visibilityState === "hidden";
	}
	ensureLoop() {
		this.destroyed || this.rafId || this.timerId != null || this.paused || !this.hasRevealableChars() || (typeof requestAnimationFrame == "function" ? (this.attachVisibilityListener(), this.isDocumentHidden() && typeof setTimeout == "function" ? this.timerId = setTimeout(() => {
			this.timerId = null, this.tick(rC());
		}, nC) : this.rafId = requestAnimationFrame(this.tick)) : this.flush());
	}
	cancelLoop() {
		this.rafId &&= (typeof cancelAnimationFrame == "function" && cancelAnimationFrame(this.rafId), 0), this.timerId != null && (clearTimeout(this.timerId), this.timerId = null), this.detachVisibilityListener();
	}
	emit() {
		if (!this.destroyed) for (let e of this.listeners) e();
	}
};
function aC(e = {}, t) {
	let n = new iC(e, t);
	return {
		getSnapshot: n.getSnapshot,
		subscribe: n.subscribe,
		enqueue: n.enqueue,
		finish: n.finish,
		flush: n.flush,
		reset: n.reset,
		pause: n.pause,
		resume: n.resume,
		destroy: n.destroy,
		dispose: n.dispose
	};
}
function oC() {
	if (typeof Intl > "u") return null;
	let e = Intl.Segmenter;
	return e ? new e(void 0, { granularity: "grapheme" }) : null;
}
function sC(e, t, n, r, i = e.length) {
	let a = Math.min(e.length, Math.max(t, i));
	if (t >= a || n <= 0) return {
		text: "",
		graphemeCount: 0
	};
	if (!r) {
		let r = t, i = 0;
		for (; r < a && i < n;) {
			let t = e.charCodeAt(r), n = e.charCodeAt(r + 1);
			r = Math.min(a, r + (t >= 55296 && t <= 56319 && n >= 56320 && n <= 57343 ? 2 : 1)), i++;
		}
		return {
			text: e.slice(t, r),
			graphemeCount: i
		};
	}
	let o = t, s = 0, c = !0;
	for (; s < n && o < a;) {
		let t = e.codePointAt(o), n = t > 65535 ? 2 : 1;
		if (o + n > a || !uC(t)) {
			c = !1;
			break;
		}
		o += n, s++;
	}
	if (c && o > t && !(o < a && e.charCodeAt(o - 1) === 13 && e.charCodeAt(o) === 10)) {
		let n = e.codePointAt(o), r = n != null && o + (n != null && n > 65535 ? 2 : 1) <= a && uC(n);
		if (o >= a || r) return {
			text: e.slice(t, o),
			graphemeCount: s
		};
	}
	let l = a - t, u = Math.min(l, Math.max(64, n * 2));
	for (;;) {
		let i = u >= l, a = e.slice(t, t + u), o = 0, s = 0;
		for (let i of r.segment(a)) {
			if (s >= n) return {
				text: e.slice(t, t + o),
				graphemeCount: s
			};
			o += i.segment.length, s++;
		}
		if (i) return {
			text: e.slice(t, t + o),
			graphemeCount: s
		};
		u = Math.min(l, u * 2);
	}
}
function cC(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function lC(e) {
	return e >= 11904 && e <= 12329 || e >= 12336 && e <= 12351 || e >= 12352 && e <= 12440 || e >= 12443 && e <= 12543 || e >= 12544 && e <= 12799 || e >= 12800 && e <= 13311 || e >= 13312 && e <= 19903 || e >= 19968 && e <= 40959 || e >= 44032 && e <= 55203 || e >= 63744 && e <= 64255 || e >= 65072 && e <= 65103 || e >= 65280 && e <= 65437 || e >= 65440 && e <= 65519 || e >= 127488 && e <= 127743 || e >= 131072 && e <= 196607;
}
function uC(e) {
	return e <= 127 || lC(e);
}
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/diagramHeight.js
function dC(e) {
	let t = typeof e == "number" ? e : Number.parseFloat(String(e ?? ""));
	return Number.isFinite(t) && t > 0 ? t : null;
}
function fC(e) {
	for (let t of e.split(/\r?\n/)) {
		let e = t.trim();
		if (e && !e.startsWith("%%")) return (e.match(/^([A-Z][\w-]*)\b/i)?.[1])?.toLowerCase() || "";
	}
	return "";
}
function pC(e) {
	let t = e.split(/\r?\n/).map((e) => e.trim()).filter((e) => e && !e.startsWith("%%")), n = Math.max(1, t.length), r = fC(e);
	return r === "gantt" ? 220 + 28 * n : r === "sequencediagram" ? 180 + 26 * n : r === "classdiagram" || r === "statediagram" || r === "erdiagram" ? 180 + 24 * n : r === "flowchart" || r === "graph" ? 170 + 28 * n : 200 + 22 * n;
}
function mC(e) {
	let t = e.split(/\r?\n/).filter((e) => /^\s*-\s+/.test(e)).length;
	return t >= 3 ? 500 : t > 0 ? 280 + 60 * t : 360;
}
function hC(e, t = 360, n = 500) {
	return n == null ? Math.max(t, e) : Math.min(Math.max(t, e), n);
}
function gC(e, t = 360, n = 500) {
	return hC(e, t, n);
}
function _C(e, t = 120, n = 500) {
	return hC(e, t, n);
}
function vC(e, t = 360, n = 500) {
	return hC(e, t, n);
}
function yC(e, t = 240, n = 500) {
	return hC(e, t, n);
}
var bC = /* @__PURE__ */ new Set([
	"direction",
	"label",
	"shape",
	"icon",
	"near",
	"link",
	"tooltip",
	"width",
	"height",
	"grid-rows",
	"grid-columns",
	"grid-gap",
	"vertical-gap",
	"horizontal-gap",
	"class",
	"constraint",
	"source-arrowhead",
	"target-arrowhead"
]), xC = /* @__PURE__ */ new Set([
	"vars",
	"classes",
	"style",
	"layers",
	"scenarios",
	"steps"
]);
function SC(e) {
	let t = 0, n = !1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		i !== "\"" && i !== "'" ? n || (i === "{" ? t += 1 : i === "}" && --t) : n = !n;
	}
	return t;
}
function CC(e) {
	let t = 0, n = 0, r = 0;
	for (let i of e.split(/\r?\n/)) {
		let e = i.trim();
		if (r > 0) {
			r = Math.max(0, r + SC(e));
			continue;
		}
		if (!e || e.startsWith("#") || e.startsWith("...") || /^[}\]]+$/.test(e)) continue;
		let a = e.match(/^([A-Z_][\w-]*)\s*:(.*)$/i);
		if (a) {
			let e = a[1].toLowerCase();
			if (xC.has(e)) {
				t += 1, r = Math.max(0, SC(a[2]));
				continue;
			}
			if (bC.has(e)) {
				t += 1;
				continue;
			}
		}
		n += 1, t += 1;
	}
	return hC(120 + 46 * Math.max(1, n) + 8 * Math.max(0, t - n), 240, 500);
}
// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/exports.js
var wC = Object.defineProperty, TC = Object.defineProperties, EC = Object.getOwnPropertyDescriptors, DC = Object.getOwnPropertySymbols, OC = Object.prototype.hasOwnProperty, kC = Object.prototype.propertyIsEnumerable, AC = (e, t, n) => t in e ? wC(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Z = (e, t) => {
	for (var n in t ||= {}) OC.call(t, n) && AC(e, n, t[n]);
	if (DC) for (var n of DC(t)) kC.call(t, n) && AC(e, n, t[n]);
	return e;
}, Q = (e, t) => TC(e, EC(t)), jC = (e, t, n) => new Promise((r, i) => {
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
}), MC = "__global__", NC = "__MARKSTREAM_VUE_CUSTOM_COMPONENTS_STORE__", PC = (() => {
	let e = globalThis;
	if (e[NC]) return e[NC];
	let t = {
		scopedCustomComponents: {},
		revision: ee(0)
	};
	return e[NC] = t, t;
})(), FC = PC.revision, IC = /* @__PURE__ */ Symbol("markstreamCustomComponents"), LC = /* @__PURE__ */ new Set(/* @__PURE__ */ "text.paragraph.heading.code_block.list.list_item.blockquote.table.table_row.table_cell.definition_list.definition_item.footnote.footnote_reference.footnote_anchor.admonition.hardbreak.link.image.thematic_break.math_inline.math_block.strong.emphasis.strikethrough.highlight.insert.subscript.superscript.emoji.checkbox.checkbox_input.inline_code.html_inline.html_block.reference.mermaid.infographic.d2.vmr_container".split("."));
function RC(e) {
	return LC.has(String(e).trim().toLowerCase());
}
function zC(e) {
	return e.trim().replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[_\s]+/g, "-").toLowerCase();
}
function BC(e = {}) {
	let t = {};
	for (let [n, r] of Object.entries(e)) if (r != null) {
		t[n] = r;
		for (let e of /* @__PURE__ */ new Set([Xl(n), Xl(zC(n))])) !e || RC(e) || Object.prototype.hasOwnProperty.call(t, e) || (t[e] = r);
	}
	return t;
}
function VC(e, t) {
	typeof e == "string" ? PC.scopedCustomComponents[e] = BC(t || {}) : PC.scopedCustomComponents[MC] = BC(e || {}), FC.value++;
}
function HC(e) {
	let t = h(IC, null);
	return n(() => (FC.value, function(e, t = {}) {
		return FC.value, Z(Z(Z({}, BC(PC.scopedCustomComponents[MC] || {})), BC(t)), BC(function(e) {
			return e && PC.scopedCustomComponents[e] || {};
		}(e)));
	}(e?.(), t?.value ?? {})));
}
var UC = ["aria-label"], WC = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	width: "16",
	height: "16",
	viewBox: "0 0 24 24",
	fill: "none",
	class: "checkbox-icon checkbox-unchecked"
}, GC = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	width: "16",
	height: "16",
	viewBox: "0 0 24 24",
	fill: "none",
	class: "checkbox-icon checkbox-checked"
}, $ = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, KC = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "CheckboxNode",
	props: { node: {} },
	setup: (e) => (t, n) => (T(), a("span", {
		class: "checkbox-node",
		role: "img",
		"aria-label": e.node.checked ? "checked" : "unchecked"
	}, [e.node.checked ? (T(), a("svg", GC, [...n[1] ||= [o("rect", {
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "4",
		fill: "currentColor"
	}, null, -1), o("path", {
		d: "M9 12l2 2 4-4",
		stroke: "hsl(var(--ms-background))",
		"stroke-width": "2.5",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	}, null, -1)]])) : (T(), a("svg", WC, [...n[0] ||= [o("rect", {
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "4",
		stroke: "currentColor",
		"stroke-width": "2"
	}, null, -1)]]))], 8, UC))
}), [["__scopeId", "data-v-be21ab83"]]);
KC.install = (e) => {
	e.component(KC.__name, KC);
};
var qC = { class: "emoji-node" }, JC = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "EmojiNode",
	props: { node: {} },
	setup: (e) => (t, n) => (T(), a("span", qC, N(e.node.name), 1))
}), [["__scopeId", "data-v-de55dc97"]]);
JC.install = (e) => {
	e.component(JC.__name, JC);
};
var YC = ".markdown-renderer";
function XC(e, t) {
	if (typeof document > "u" || typeof Element > "u") return null;
	let n = function(e) {
		return `[id="${e.replace(/["\\]/g, "\\$&")}"]`;
	}(t), r = e instanceof Element ? e.closest(YC) : null;
	for (; r;) {
		let e = r.querySelector(n);
		if (e) return e;
		r = r.parentElement?.closest(YC) ?? null;
	}
	return document.querySelector(n);
}
var ZC = ["id"], QC = ["title"], $C = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "FootnoteReferenceNode",
	props: { node: {} },
	setup(e) {
		let t = e, n = `#fnref--${t.node.id}`;
		function r(e) {
			if (typeof document > "u") return;
			let r = XC(e.currentTarget, `fnref--${t.node.id}`);
			r ? r.scrollIntoView({ behavior: "smooth" }) : console.warn(`Element with href: ${n} not found`);
		}
		return (t, i) => (T(), a("sup", {
			id: `fnref-${e.node.id}`,
			class: "footnote-reference",
			onClick: r
		}, [o("span", {
			href: n,
			title: `查看脚注 ${e.node.id}`,
			class: "footnote-link cursor-pointer"
		}, "[" + N(e.node.id) + "]", 9, QC)], 8, ZC));
	}
}), [["__scopeId", "data-v-d1baf613"]]);
$C.install = (e) => {
	e.component($C.__name, $C);
};
var ew = (() => {
	try {
		return !1;
	} catch {}
	return !1;
})();
function tw(e) {
	ew && console.warn(e);
}
function nw(e, t) {
	return kb(e, t);
}
function rw(e, t = "safe", n) {
	return Ab(e, t, n);
}
function iw(e) {
	return Pb(e);
}
function aw(e) {
	return !0 === e ? "" : !1 === e ? "false" : e == null ? null : String(e);
}
function ow(e, t = "safe") {
	let n = String(e.tag || e.type || "").trim(), r = Mb((i = e.attrs) ? Array.isArray(i) ? i.every(Array.isArray) ? i.map(([e, t]) => [String(e), aw(t)]) : i.filter((e) => e && typeof e == "object" && !Array.isArray(e) && "name" in e).map((e) => [String(e.name), aw(e.value)]) : Object.entries(i).map(([e, t]) => [e, aw(t)]) : null, t, n);
	var i;
	if (!r) return;
	let a = iw(jb(r));
	return Object.keys(a).length > 0 ? a : void 0;
}
function sw(e, t, n = !1) {
	let r = Object.entries(t ?? {}), i = r.length > 0 ? r.map(([e, t]) => t === "" ? ` ${e}` : ` ${e}="${t}"`).join("") : "";
	return n ? `<${e}${i} />` : `<${e}${i}>`;
}
function cw(e, t) {
	Array.isArray(t) ? e.push(...t) : t != null && e.push(t);
}
function lw(e, t, n, r, i, a, o = !1) {
	let s = nw(e, r);
	if (Cl.has(e.toLowerCase()) || !s && xb(e, a)) return null;
	if (!s && bb(e, a)) return o ? [sw(e, t, !0)] : [
		sw(e, t),
		...n,
		`</${e}>`
	];
	let c = Ab(t, a, e), l = c.key, u = l != null && l !== "" ? l : i;
	if (s) {
		let t = r[e] || r[e.toLowerCase()], i = iw(c);
		return m(t, Q(Z({}, i), { key: u }), n.length > 0 ? n : void 0);
	}
	return m(e, Q(Z({}, c), {
		innerHTML: void 0,
		key: u
	}), n.length > 0 ? n : void 0);
}
function uw(e, t, n = "safe", r = !1) {
	var i;
	try {
		if (!r && Object.keys(t).length === 0) return {
			ok: !0,
			hasCustomComponents: !1,
			nodes: null
		};
		let i = Ib(e), a = !1;
		for (let e of i) if ((e.type === "tag_open" || e.type === "self_closing") && nw(e.tagName ?? "", t)) {
			a = !0;
			break;
		}
		let o = r || a ? function(e, t, n = "safe") {
			let r = 0, i = [], a = [];
			for (let o of e) if (o.type === "text") (i.length > 0 ? i[i.length - 1].children : a).push(o.content);
			else if (o.type === "self_closing") {
				let e = lw(o.tagName, o.attrs || {}, [], t, "ms-html-" + r++, n, !0);
				cw(i.length > 0 ? i[i.length - 1].children : a, e);
			} else if (o.type === "tag_open") i.push({
				tagName: o.tagName,
				children: [],
				attrs: o.attrs,
				autoKey: "ms-html-" + r++
			});
			else if (o.type === "tag_close") {
				let e = o.tagName.toLowerCase(), r = -1;
				for (let t = i.length - 1; t >= 0; t--) if (i[t].tagName.toLowerCase() === e) {
					r = t;
					break;
				}
				if (r !== -1) for (; i.length > r;) {
					let o = i.pop(), s = lw(o.tagName, o.attrs || {}, o.children, t, o.autoKey, n);
					i.length > 0 ? cw(i[i.length - 1].children, s) : cw(a, s), o.tagName.toLowerCase() !== e && i.length > r && tw(`Auto-closing unclosed tag: <${o.tagName}>`);
				}
				else tw(`Ignoring closing tag with no matching opening tag: </${o.tagName}>`);
			}
			for (; i.length > 0;) {
				let e = i.pop(), r = lw(e.tagName, e.attrs || {}, e.children, t, e.autoKey, n);
				i.length > 0 ? cw(i[i.length - 1].children, r) : cw(a, r), tw(`Auto-closing unclosed tag: <${e.tagName}>`);
			}
			return a;
		}(i, t, n) : null;
		return {
			ok: !0,
			hasCustomComponents: a,
			nodes: o
		};
	} catch (e) {
		return i = e, ew && console.error("Failed to parse HTML to VNodes:", i), {
			ok: !1,
			hasCustomComponents: !1,
			nodes: null
		};
	}
}
var dw = ["innerHTML"], fw = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "HtmlInlineNode",
	props: {
		node: {},
		customId: {},
		htmlPolicy: {}
	},
	setup(e) {
		let t = e, r = h("markstreamHtmlPolicy", void 0), i = n(() => t.htmlPolicy ?? r?.value ?? "safe"), o = HC(() => t.customId), s = u({
			name: "DynamicRenderer",
			props: { nodes: {
				type: Array,
				required: !0
			} },
			render() {
				return this.nodes;
			}
		}), l = n(() => {
			let e = t.node.content;
			if (!e) return {
				mode: "html",
				content: ""
			};
			if (i.value === "escape") return {
				mode: "html",
				content: zb(e, i.value)
			};
			if (t.node.loading && !t.node.autoClosed) return {
				mode: "text",
				content: e
			};
			let n = !0 === t.node.loading && !0 === t.node.autoClosed, r = uw(e, o.value, i.value, n);
			return r.ok && (n || r.hasCustomComponents) ? {
				mode: "dynamic",
				nodes: r.nodes
			} : {
				mode: "html",
				content: zb(e, i.value)
			};
		});
		return (e, n) => l.value.mode === "dynamic" ? (T(), a("span", {
			key: 0,
			class: y(["html-inline-node", { "html-inline-node--loading": t.node.loading }])
		}, [c(P(s), { nodes: l.value.nodes }, null, 8, ["nodes"])], 2)) : l.value.mode === "text" ? (T(), a("span", {
			key: 1,
			class: y(["html-inline-node", { "html-inline-node--loading": t.node.loading }])
		}, N(l.value.content), 3)) : (T(), a("span", {
			key: 2,
			class: y(["html-inline-node", { "html-inline-node--loading": t.node.loading }]),
			innerHTML: l.value.content
		}, null, 10, dw));
	}
}), [["__scopeId", "data-v-fbbbc497"]]);
function pw(e) {
	let t = O(e), n = ee([]), r = e, i = 0;
	function a() {
		let e = 0, r = "";
		for (let t of n.value) {
			if (!t.finished) break;
			r += t.content, e++;
		}
		e && (t.value += r, n.value = n.value.slice(e));
	}
	return {
		settledContent: t,
		segments: n,
		update: function(e, a, o) {
			if (o && e === r && (!a || a === e || n.value.length > 0)) return;
			let s = a ?? r;
			if (o && s && e.length > s.length && e.startsWith(s)) {
				s !== r && (t.value = s, n.value = []);
				let a = e.slice(s.length), o = performance.now(), c = n.value.at(-1);
				c && (o - c.startedAt < 50 || n.value.length >= 4) ? n.value = [...n.value.slice(0, -1), Q(Z({}, c), { content: c.content + a })] : n.value = [...n.value, {
					id: i++,
					content: a,
					startedAt: o,
					finished: !1
				}];
			} else t.value = e, n.value = [];
			r = e;
		},
		finish: function(e, t = !1) {
			let r = n.value.find((t) => t.id === e);
			r && (r.finished = !0, t || a());
		},
		settleFinished: a
	};
}
fw.install = (e) => {
	e.component(fw.__name, fw);
};
var mw = { class: "inline-code" }, hw = { key: 0 }, gw = ["onAnimationend"], _w = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "InlineCodeNode",
	props: { node: {} },
	setup(t) {
		let r = t, o = ne(), c = h("markstreamFade", void 0), l = h("markstreamTextStreamState", void 0), u = n(() => {
			let e = o.fade;
			return e === "" || !0 === e || e === "true" || !1 !== e && e !== "false" && void 0;
		}), d = n(() => typeof u.value == "boolean" ? u.value : typeof c?.value != "boolean" || c.value), f = n(() => String(r.node.code ?? "")), p = n(() => !d.value), m = n(() => {
			let e = o["index-key"] ?? o.indexKey;
			return e == null || e === "" ? "" : String(e);
		}), { settledContent: g, segments: _, update: v, finish: y } = pw(r.node.code);
		return I([
			() => r.node.code,
			m,
			d
		], ([e]) => {
			let t = String(e ?? ""), n = m.value;
			v(t, n ? l?.get(n) : void 0, d.value), n && l?.set(n, t);
		}, { immediate: !0 }), (t, n) => (T(), a("code", mw, [p.value ? (T(), a(e, { key: 0 }, [s(N(f.value), 1)], 64)) : (T(), a(e, { key: 1 }, [P(g) ? (T(), a("span", hw, N(P(g)), 1)) : i("", !0), (T(!0), a(e, null, k(P(_), (e) => (T(), a("span", {
			key: e.id,
			class: "inline-code-stream-delta",
			onAnimationend: (t) => P(y)(e.id)
		}, N(e.content), 41, gw))), 128))], 64))]));
	}
}), [["__scopeId", "data-v-557cf4dd"]]);
_w.install = (e) => {
	e.component(_w.__name, _w);
};
var vw = O(!1), yw = O(""), bw = O("top"), xw = O(null), Sw = O(null), Cw = O(null), ww = O(null), Tw = O(null), Ew = null, Dw = null, Ow = 0;
function kw() {
	Ew &&= (clearTimeout(Ew), null), Dw &&= (clearTimeout(Dw), null);
}
var Aw = !1, jw = null, Mw = !1;
function Nw(e, t, n = "top", r = !1, i, a) {
	if (!e) return;
	let o = ++Ow;
	kw();
	let s = () => jC(null, null, function* () {
		if (yield function() {
			return jC(this, null, function* () {
				if (!Aw && !Mw && typeof document < "u") {
					jw ??= jC(null, null, function* () {
						let [{ createApp: e, h: t }, { default: n }] = yield Promise.all([import("vue"), import("./Tooltip-DHiPJnIr.js")]), r = document.createElement("div");
						r.setAttribute("data-singleton-tooltip", "1"), document.body.appendChild(r), e({ setup: () => () => t(n, {
							visible: vw.value,
							"anchor-el": xw.value,
							content: yw.value,
							placement: bw.value,
							id: Sw.value,
							originX: Cw.value,
							originY: ww.value,
							isDark: Tw.value ?? void 0
						}) }).mount(r), Aw = !0;
					});
					try {
						yield jw;
					} catch (e) {
						Aw = !1, jw = null, Mw = !0, console.warn("[markstream-vue] Failed to mount Tooltip component. Tooltips will be disabled.", e);
					}
				}
			});
		}(), Aw && o === Ow) {
			Sw.value = `tooltip-${Date.now()}-${Math.floor(1e3 * Math.random())}`, xw.value = e, yw.value = t, bw.value = n, Cw.value = i?.x ?? null, ww.value = i?.y ?? null, Tw.value = typeof a == "boolean" ? a : null, vw.value = !0;
			try {
				e.setAttribute("aria-describedby", Sw.value);
			} catch {}
		}
	});
	r ? s() : Ew = setTimeout(s, 80);
}
function Pw(e = !1) {
	Ow += 1, kw();
	let t = () => {
		if (xw.value && Sw.value) try {
			xw.value.removeAttribute("aria-describedby");
		} catch {}
		vw.value = !1, xw.value = null, Sw.value = null, Cw.value = null, ww.value = null;
	};
	e ? t() : Dw = setTimeout(t, 120);
}
var Fw = {
	"common.copy": "Copy",
	"common.selectCopy": "全选（复制）",
	"common.copied": "Copied",
	"common.decrease": "Decrease",
	"common.reset": "Reset",
	"common.increase": "Increase",
	"common.expand": "Expand",
	"common.collapse": "Collapse",
	"common.preview": "Preview",
	"common.source": "Source",
	"common.export": "Export",
	"common.open": "Open",
	"common.minimize": "Minimize",
	"common.zoomIn": "Zoom in",
	"common.zoomOut": "Zoom out",
	"common.resetZoom": "Reset zoom",
	"image.loadError": "Image failed to load",
	"image.loading": "Loading image..."
}, Iw = /* @__PURE__ */ Symbol("markstreamI18nFallback");
function Lw(e, t) {
	return t?.[e] ?? Fw[e];
}
var Rw = (e, t) => Lw(e, t) ?? function(e) {
	return (e.split(".").pop() || e).replace(/[_-]/g, " ").replace(/([A-Z])/g, " $1").replace(/\s+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase()).trim();
}(e);
function zw(e, t) {
	return { t(n) {
		let r = Lw(n, t);
		if (e.te && r != null && !e.te(n)) return Rw(n, t);
		let i = e.t(n);
		return i === n && r != null ? Rw(n, t) : i;
	} };
}
function Bw() {
	let e = function() {
		try {
			let e = d(), t = Iw, n = e?.provides, r = e?.appContext?.provides;
			return n?.[t] ?? r?.[t] ?? null;
		} catch {}
		return null;
	}(), t = function() {
		try {
			let e = d(), t = e?.proxy, n = t?.$t;
			if (typeof n == "function") {
				let e = t?.$te;
				return {
					t: n.bind(t),
					te: typeof e == "function" ? e.bind(t) : void 0
				};
			}
			let r = e?.appContext?.config?.globalProperties, i = r?.$t;
			if (typeof i == "function") {
				let e = r?.$te;
				return {
					t: i.bind(r),
					te: typeof e == "function" ? e.bind(r) : void 0
				};
			}
		} catch {}
		return null;
	}();
	if (t) return zw(t, e);
	try {
		let t = globalThis.$vueI18nUse || null;
		if (t && typeof t == "function") try {
			let n = t();
			if (n && typeof n.t == "function") return zw({
				t: n.t.bind(n),
				te: typeof n.te == "function" ? n.te.bind(n) : void 0
			}, e);
		} catch {}
	} catch {}
	return { t: (t) => Rw(t, e) };
}
var Vw = /* @__PURE__ */ Symbol("ViewportPriority"), Hw = /* @__PURE__ */ Symbol("ViewportPriorityOptions"), Uw = /* @__PURE__ */ Symbol("OffscreenHeavyNodeDeferral"), Ww = n(() => !1), Gw = "400px";
function Kw() {
	return h(Hw, void 0);
}
function qw() {
	return h(Uw, Ww);
}
function Jw(e, t) {
	let n = typeof window < "u" && typeof document < "u", r = typeof t == "boolean" ? O(t) : t, i = n ? window.requestIdleCallback ?? ((e) => window.setTimeout(() => e({
		didTimeout: !0,
		timeRemaining: () => 0
	}), 16)) : null, a = n ? window.cancelIdleCallback ?? ((e) => window.clearTimeout(e)) : null, o = /* @__PURE__ */ new WeakMap(), s = 1, c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), d = null, f = null;
	function p(e) {
		if (!e) return "viewport";
		let t = o.get(e);
		return t || (t = s++, o.set(e, t)), String(t);
	}
	function m() {
		if (d != null) {
			try {
				a?.(d);
			} catch {}
			d = null;
		}
	}
	function h(e) {
		if (e) {
			let t = c.get(e);
			if (t && !t.targets.size) {
				try {
					t.io.disconnect();
				} catch {}
				c.delete(e);
			}
		}
		l.size || u.size || m();
	}
	function g(e) {
		let t = l.get(e);
		if (!t) return;
		let n = c.get(t.bucketKey);
		if (!t.visible.value) {
			t.visible.value = !0;
			try {
				t.resolve();
			} catch {}
		}
		try {
			n?.io.unobserve(e);
		} catch {}
		n?.targets.delete(e), l.delete(e), u.delete(e), h(t.bucketKey);
	}
	function _() {
		!0 !== window.__MARKSTREAM_DISABLE_VIEWPORT_PRIORITY_IDLE_DRAIN__ && i && d == null && u.size && (d = i(() => {
			d = null;
			let e = u.values().next().value;
			e && (u.delete(e), g(e), u.size && _());
		}, { timeout: 1200 }));
	}
	function v(t, r) {
		if (!n || typeof IntersectionObserver > "u") return null;
		let i = function(t, n) {
			return {
				root: e?.(t ?? null) ?? null,
				rootMargin: n?.rootMargin ?? Gw,
				threshold: n?.threshold ?? 0
			};
		}(t, r), a = [
			p((o = i).root),
			o.rootMargin,
			o.threshold
		].join("\0");
		var o;
		let s = c.get(a);
		if (s) return {
			key: a,
			bucket: s
		};
		let l;
		try {
			l = new IntersectionObserver((e) => {
				for (let t of e) (t.isIntersecting || t.intersectionRatio > 0) && g(t.target);
			}, {
				root: i.root,
				rootMargin: i.rootMargin,
				threshold: i.threshold
			});
		} catch {
			return null;
		}
		let u = {
			io: l,
			targets: /* @__PURE__ */ new Map()
		};
		return c.set(a, u), {
			key: a,
			bucket: u
		};
	}
	function y() {
		if (n && r.value) for (let [e, t] of Array.from(l.entries())) {
			let n = v(e, t.opts);
			if (!n) {
				g(e);
				continue;
			}
			if (n.key === t.bucketKey) continue;
			let r = t.bucketKey, i = c.get(r);
			try {
				i?.io.unobserve(e);
			} catch {}
			i?.targets.delete(e), t.bucketKey = n.key, n.bucket.targets.set(e, t), n.bucket.io.observe(e), h(r);
		}
	}
	I(r, (e) => {
		if (!e) {
			for (let e of Array.from(l.keys())) g(e);
			m();
		}
	}, { flush: "sync" });
	let b = (e, t) => {
		let i = O(!1), a, o = !1, s = new Promise((e) => {
			a = () => {
				o || (o = !0, e());
			};
		}), d = () => {
			let t = l.get(e);
			if (!t) return u.delete(e), void h();
			let n = c.get(t.bucketKey);
			try {
				n?.io.unobserve(e);
			} catch {}
			n?.targets.delete(e), l.delete(e), u.delete(e), h(t.bucketKey);
		};
		if (!n || !r.value) return i.value = !0, a(), {
			isVisible: i,
			whenVisible: s,
			destroy: d
		};
		let p = v(e, t);
		if (!p) return i.value = !0, a(), {
			isVisible: i,
			whenVisible: s,
			destroy: d
		};
		let m = {
			resolve: a,
			visible: i,
			bucketKey: p.key,
			opts: t
		};
		return l.set(e, m), p.bucket.targets.set(e, m), p.bucket.io.observe(e), n && f == null && (f = window.requestAnimationFrame(() => {
			f = null, y();
		})), !1 !== t?.allowIdle && (u.add(e), _()), {
			isVisible: i,
			whenVisible: s,
			destroy: d
		};
	};
	return b.refresh = y, E(Vw, b), b;
}
function Yw() {
	let e = h(Vw, void 0);
	if (e) return e;
	let t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = null, a = typeof window < "u" ? window.requestIdleCallback ?? ((e) => window.setTimeout(() => e({
		didTimeout: !0,
		timeRemaining: () => 0
	}), 16)) : null, o = typeof window < "u" ? window.cancelIdleCallback ?? ((e) => window.clearTimeout(e)) : null, s = () => {
		if (i != null) {
			try {
				o?.(i);
			} catch {}
			i = null;
		}
	}, c = (e) => {
		if (!e) return;
		let t = n.get(e);
		if (t && !t.targets.size) {
			try {
				t.io.disconnect();
			} catch {}
			n.delete(e);
		}
	}, l = (e) => {
		let i = t.get(e);
		if (!i) return;
		let a = n.get(i.bucketKey);
		if (!i.visible.value) {
			i.visible.value = !0;
			try {
				i.resolve();
			} catch {}
		}
		try {
			a?.io.unobserve(e);
		} catch {}
		t.delete(e), a?.targets.delete(e), r.delete(e), c(i.bucketKey), r.size || s();
	}, u = () => {
		!0 !== window.__MARKSTREAM_DISABLE_VIEWPORT_PRIORITY_IDLE_DRAIN__ && a && i == null && r.size && (i = a(() => {
			i = null;
			let e = r.values().next().value;
			e && (r.delete(e), l(e), r.size && u());
		}, { timeout: 1200 }));
	};
	return (e, i) => {
		let a = O(!1), o, d = !1, f = new Promise((e) => {
			o = () => {
				d || (d = !0, e());
			};
		}), p = () => {
			let i = t.get(e);
			if (!i) return r.delete(e), void (r.size || s());
			let a = n.get(i.bucketKey);
			try {
				a?.io.unobserve(e);
			} catch {}
			t.delete(e), a?.targets.delete(e), r.delete(e), c(i.bucketKey), r.size || s();
		}, m = ((e) => {
			if (typeof window > "u" || typeof IntersectionObserver > "u") return null;
			let t = ((e) => [e?.rootMargin ?? Gw, e?.threshold ?? 0].join("\0"))(e), r = n.get(t);
			if (r) return {
				key: t,
				bucket: r
			};
			let i = e?.rootMargin ?? Gw, a;
			try {
				a = new IntersectionObserver((e) => {
					for (let t of e) (t.isIntersecting || t.intersectionRatio > 0) && l(t.target);
				}, {
					root: null,
					rootMargin: i,
					threshold: e?.threshold ?? 0
				});
			} catch {
				return null;
			}
			let o = {
				io: a,
				targets: /* @__PURE__ */ new Set()
			};
			return n.set(t, o), {
				key: t,
				bucket: o
			};
		})(i);
		return m ? (t.set(e, {
			resolve: o,
			visible: a,
			bucketKey: m.key
		}), m.bucket.targets.add(e), m.bucket.io.observe(e), !1 !== i?.allowIdle && (r.add(e), u()), {
			isVisible: a,
			whenVisible: f,
			destroy: p
		}) : (a.value = !0, o(), {
			isVisible: a,
			whenVisible: f,
			destroy: p
		});
	};
}
function Xw(e, t) {
	let n = e.indexKey ?? t["index-key"] ?? t.indexKey;
	return n == null || n === "" ? "" : String(n);
}
var Zw = ["data-markstream-viewport-pending"], Qw = [
	"src",
	"alt",
	"title",
	"loading",
	"fetchpriority",
	"decoding",
	"tabindex",
	"aria-label"
], $w = {
	key: 1,
	class: "image-placeholder"
}, eT = {
	key: 1,
	class: "image-node__raw-text"
}, tT = {
	key: 2,
	class: "image-error"
}, nT = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "ImageNode",
	props: {
		node: {},
		fallbackSrc: { default: "" },
		lazy: {
			type: Boolean,
			default: !1
		},
		usePlaceholder: {
			type: Boolean,
			default: !0
		}
	},
	emits: [
		"load",
		"error",
		"click"
	],
	setup(e, { emit: t }) {
		var r;
		let s = e, c = t, l = O(!1), u = O(!1), f = O(!1), p = O(""), m = O("primary"), g = O(null), _ = ne(), b = h(hx, null), x = Yw(), C = Kw(), w = qw(), E = n(() => Bl(s.node.src)), D = n(() => Bl(s.fallbackSrc)), k = ((r = d()?.vnode.el)?.querySelector)?.call(r, "img"), j = typeof window < "u" && k?.getAttribute("src") === (E.value || D.value), M = O(typeof window > "u" || j || !w.value), te = ee(null), F = "", re = null, ie = n(() => p.value), ae = n(() => !s.lazy), oe = n(() => typeof window < "u" && w.value && !j), se = n(() => !oe.value || M.value), ce = n(() => se.value ? ie.value : ""), le = n(() => C?.value.heavyBlockMargin ?? C?.value.rootMargin ?? Gw), ue = n(() => !s.node.loading && m.value !== "failed" && p.value.length > 0), de = n(() => m.value === "failed"), fe = n(() => (u.value || !ae.value || oe.value) && !l.value && !f.value && m.value !== "failed" && p.value.length > 0), pe = n(() => Xw(s, _));
		function me(e = pe.value) {
			e && g.value && b?.reportHeight(e, g.value.offsetHeight);
		}
		function he(e = pe.value) {
			e && v(() => {
				me(e);
			});
		}
		function ge() {
			re &&= (clearTimeout(re), null);
		}
		function _e() {
			let e = pe.value;
			e && F !== e && (F && b?.markSettled(F), ge(), F = e, b?.markPending(e), typeof window < "u" && (re = window.setTimeout(() => {
				F === e && (he(e), ve());
			}, 8e3)));
		}
		function ve() {
			return jC(this, null, function* () {
				let e = F;
				e && (ge(), F = "", yield v(), me(e), b?.markSettled(e));
			});
		}
		function ye() {
			if (m.value === "primary" && D.value && D.value !== p.value) return m.value = "fallback", p.value = D.value, l.value = !1, f.value = !1, void he();
			m.value = "failed", f.value = !0, c("error", p.value), he();
		}
		function be() {
			l.value = !0, u.value = !1, f.value = !1, c("load", ie.value), he();
		}
		function xe(e) {
			e.preventDefault(), l.value && !f.value && c("click", [e, ie.value]);
		}
		let { t: Se } = Bw();
		return I([
			E,
			D,
			() => s.node.loading
		], () => (l.value = !1, f.value = !1, s.node.loading ? (u.value = !0, p.value = E.value, void (m.value = "primary")) : E.value ? (p.value = E.value, void (m.value = "primary")) : D.value ? (p.value = D.value, void (m.value = "fallback")) : (p.value = "", m.value = "failed", void (f.value = !0))), { immediate: !0 }), typeof window < "u" && I([g, oe], ([e, t], n, r) => {
			var i;
			if ((i = te.value) == null || i.destroy(), te.value = null, !t || M.value) return void (M.value = !0);
			if (!e) return void (M.value = !1);
			let a = !0, o = x(e, {
				rootMargin: le.value,
				allowIdle: !1
			});
			te.value = o, M.value = o.isVisible.value, o.whenVisible.then(() => {
				a && te.value === o && (M.value = !0);
			}), r(() => {
				a = !1, o.destroy(), te.value === o && (te.value = null);
			});
		}, { immediate: !0 }), I([
			ue,
			l,
			f,
			ie,
			() => s.lazy,
			se
		], ([e, t, n, r, i, a]) => e && r && !n && a ? t ? (ve(), void he()) : i ? (_e(), void he()) : void (t || n || _e()) : (ve(), void he()), {
			flush: "post",
			immediate: !0
		}), S(() => {
			var e;
			(e = te.value) == null || e.destroy(), te.value = null, function() {
				let e = F;
				e && (ge(), F = "", b?.markSettled(e));
			}();
		}), (t, n) => (T(), a("span", {
			ref_key: "rootRef",
			ref: g,
			class: "image-node-container",
			"data-markstream-viewport-pending": oe.value && !M.value ? "true" : void 0
		}, [
			ue.value ? (T(), a("img", {
				key: 0,
				src: ce.value || void 0,
				alt: String(s.node.alt ?? s.node.title ?? ""),
				title: String(s.node.title ?? s.node.alt ?? ""),
				class: y(["image-node__img", {
					"has-placeholder": e.node.loading || fe.value,
					"is-loading": !ae.value && !l.value,
					"is-loaded": ae.value || l.value,
					"has-natural-size": l.value,
					"cursor-pointer": l.value
				}]),
				loading: s.lazy ? "lazy" : void 0,
				fetchpriority: ae.value ? "high" : void 0,
				decoding: ae.value ? "sync" : "async",
				tabindex: l.value ? 0 : -1,
				"aria-label": s.node.alt ?? P(Se)("image.preview"),
				onError: ye,
				onLoad: be,
				onClick: xe
			}, null, 42, Qw)) : i("", !0),
			!e.node.loading && !fe.value || f.value ? i("", !0) : (T(), a("span", $w, [s.usePlaceholder ? A(t.$slots, "placeholder", {
				key: 0,
				node: s.node,
				displaySrc: ie.value,
				imageLoaded: l.value,
				hasError: f.value,
				fallbackSrc: s.fallbackSrc,
				lazy: s.lazy
			}, () => [n[0] ||= o("span", { class: "image-shimmer" }, null, -1)], !0) : (T(), a("span", eT, N(e.node.raw), 1))])),
			de.value ? (T(), a("span", tT, [A(t.$slots, "error", {
				node: s.node,
				displaySrc: ie.value,
				imageLoaded: l.value,
				hasError: f.value,
				fallbackSrc: s.fallbackSrc,
				lazy: s.lazy
			}, () => [n[1] ||= o("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "16",
				height: "16",
				viewBox: "0 0 24 24"
			}, [o("path", {
				fill: "currentColor",
				d: "M2 2h20v10h-2V4H4v9.586l5-5L14.414 14L13 15.414l-4-4l-5 5V20h8v2H2zm13.547 5a1 1 0 1 0 0 2a1 1 0 0 0 0-2m-3 1a3 3 0 1 1 6 0a3 3 0 0 1-6 0m3.625 6.757L19 17.586l2.828-2.829l1.415 1.415L20.414 19l2.829 2.828l-1.415 1.415L19 20.414l-2.828 2.829l-1.415-1.415L17.586 19l-2.829-2.828z"
			})], -1), o("span", null, N(P(Se)("image.loadError")), 1)], !0)])) : i("", !0)
		], 8, Zw));
	}
}), [["__scopeId", "data-v-e4e45fcb"]]);
nT.install = (e) => {
	e.component(nT.__name, nT);
};
var rT = l({
	loader: () => Promise.resolve().then(() => qO),
	suspensible: !1
}), iT = { key: 2 }, aT = /* @__PURE__ */ u({
	__name: "NodeChildRenderer",
	props: {
		node: {},
		components: {},
		customId: {},
		indexKey: {},
		fallbackToText: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, o = HC(() => t.customId), s = h("markstreamHtmlPolicy", void 0), c = h("markstreamNestedRendererProps", void 0), l = n(() => s?.value ?? "safe"), u = n(() => {
			let e = c?.value ?? {};
			return Q(Z({}, e), {
				customId: t.customId ?? e.customId,
				htmlPolicy: l.value
			});
		}), d = n(() => t.components[String(t.node.type)]), f = n(() => !!(d.value && o.value[t.node.type] && !RC(String(t.node.type)))), p = n(() => f.value ? ow(t.node, l.value) : void 0), m = n(() => Array.isArray(t.node.children) && t.node.children.length > 0), g = n(() => String(t.node.content ?? "")), v = n(() => String(t.node.content ?? t.node.raw ?? ""));
		return (t, n) => d.value && f.value ? (T(), r(M(d.value), _({ key: 0 }, p.value, {
			node: e.node,
			loading: e.node.loading,
			"index-key": e.indexKey,
			"custom-id": e.customId,
			"is-dark": u.value.isDark,
			"data-markstream-reference-id": e.node.type === "reference" ? String(e.node.id) : void 0
		}), {
			default: ie(() => [m.value ? (T(), r(P(rT), _({ key: 0 }, u.value, {
				nodes: e.node.children,
				"index-key": e.indexKey,
				"batch-rendering": !1,
				"defer-nodes-until-visible": !1,
				"render-as-fragment": !0
			}), null, 16, ["nodes", "index-key"])) : g.value ? (T(), r(P(rT), _({ key: 1 }, u.value, {
				content: g.value,
				final: !e.node.loading,
				"index-key": `${e.indexKey || "child"}-content`,
				"smooth-streaming": !1,
				"batch-rendering": !1,
				"defer-nodes-until-visible": !1,
				"render-as-fragment": !0
			}), null, 16, [
				"content",
				"final",
				"index-key"
			])) : i("", !0)]),
			_: 1
		}, 16, [
			"node",
			"loading",
			"index-key",
			"custom-id",
			"is-dark",
			"data-markstream-reference-id"
		])) : d.value ? (T(), r(M(d.value), {
			key: 1,
			node: e.node,
			"custom-id": e.customId,
			"index-key": e.indexKey,
			"data-markstream-reference-id": e.node.type === "reference" ? String(e.node.id) : void 0
		}, null, 8, [
			"node",
			"custom-id",
			"index-key",
			"data-markstream-reference-id"
		])) : e.fallbackToText ? (T(), a("span", iT, N(v.value), 1)) : i("", !0);
	}
}), oT = [
	"aria-busy",
	"aria-label",
	"data-language",
	"data-markstream-line-numbers"
], sT = {
	key: 0,
	translate: "no",
	class: "markstream-pre__diff-code"
}, cT = { class: "markstream-pre__diff-pane-content" }, lT = {
	key: 0,
	class: "markstream-pre__diff-collapsed-icon",
	"aria-hidden": "true"
}, uT = {
	class: "markstream-pre__diff-number",
	"aria-hidden": "true"
}, dT = { class: "markstream-pre__diff-content" }, fT = { class: "markstream-pre__diff-content-inner" }, pT = {
	key: 0,
	translate: "no",
	class: "markstream-pre__code markstream-pre__code--wrapped"
}, mT = ["data-line-number", "textContent"], hT = {
	key: 0,
	class: "markstream-pre__line-numbers",
	"aria-hidden": "true"
}, gT = ["textContent"], _T = ["textContent"], vT = /* @__PURE__ */ u({
	__name: "PreCodeNode",
	props: {
		node: {},
		loading: { type: Boolean },
		showLineNumbers: { type: Boolean },
		diffInline: { type: Boolean },
		diffHideUnchangedRegions: { type: [Boolean, Object] },
		reservedHeightPx: {}
	},
	setup(t) {
		let r = t, s = ne(), c = pS();
		function l(e, t) {
			let n = String(e ?? "");
			return t ? n : n.replace(/\r\n$|\n$|\r$/, "");
		}
		let u = n(() => {
			let e = String(r.node?.language ?? "");
			return String(String(e).split(/\s+/g)[0] ?? "").toLowerCase().replace(/[^\w-]/g, "") || "plaintext";
		}), d = n(() => `language-${u.value}`), f = n(() => !0 === r.loading || !0 === r.node?.loading), p = n(() => l(r.node?.code, f.value)), m = "", h = 1, g = n(() => function(e) {
			let t = 0, n = 1;
			e.startsWith(m) && (t = m.length, n = h, t > 0 && e[t - 1] === "\r" && e[t] === "\n" && t++);
			for (let r = t; r < e.length; r++) e[r] === "\n" ? n++ : e[r] === "\r" && (n++, e[r + 1] === "\n" && r++);
			return m = e, h = n, n;
		}(p.value)), _ = "", v = [], b = 0, C = 0, w = /* @__PURE__ */ RegExp("(?<=\\n)|(?<=\\r)(?!\\n)"), E = n(() => function(e) {
			let t = e.length > _.length && e.startsWith(_), n = t ? v : [], r = t ? C : 0;
			t && (n.length = b);
			for (let t of e.slice(r).split(w)) n.push(t);
			let i = e[e.length - 1];
			return i === "\n" ? (b = n.length, C = e.length, n.push("")) : (b = n.length - 1, C = e.length - n[n.length - 1].length, i === "\r" && n.push("")), _ = e, v = n, n;
		}(p.value)), D = n(() => !0 === r.showLineNumbers && !0 === r.node?.diff), A = n(() => {
			if (y(s.class).split(/\s+/).includes("is-wrap")) return !0;
			let e = x(s.style);
			return typeof e == "string" ? /(?:^|;)\s*white-space\s*:\s*(?:pre-wrap|break-spaces)(?:\s*!important)?\s*(?:;|$)/i.test(e) : ["pre-wrap", "break-spaces"].includes(String(e?.whiteSpace ?? e?.["white-space"]));
		}), j = n(() => D.value && A.value), M = 0, ee = "", te = n(() => {
			let e = g.value;
			e < M && (M = 0, ee = "");
			for (let t = M + 1; t <= e; t++) ee += `${ee ? "\n" : ""}${t}`;
			return M = e, ee;
		}), P = n(() => D.value && !0 === r.diffInline), F = n(() => {
			let e = Number(r.reservedHeightPx);
			if (!Number.isFinite(e) || e <= 0) return;
			let t = `${Math.ceil(e)}px`;
			return f.value ? {
				maxHeight: t,
				overflow: "auto"
			} : {
				height: t,
				minHeight: t,
				maxHeight: t,
				overflow: "auto"
			};
		});
		function re(e, t) {
			let n = l(e, t);
			if (!n) return 0;
			let r = 1;
			for (let e = 0; e < n.length; e++) n[e] === "\n" ? r++ : n[e] === "\r" && (r++, n[e + 1] === "\n" && e++);
			return r;
		}
		let ie = n(() => D.value ? GS({
			code: r.node?.code,
			hideUnchangedRegions: r.diffHideUnchangedRegions,
			inline: P.value,
			language: r.node?.language,
			loading: f.value,
			matchCache: c,
			originalCode: r.node?.originalCode,
			raw: r.node?.raw,
			updatedCode: r.node?.updatedCode
		}) : []), ae = n(() => {
			let e = ie.value, t = 1, n = !1;
			for (let r of e) for (let e of r.lines) e.kind === "collapsed" && (n = !0), typeof e.number == "number" && e.number > t && (t = e.number);
			return {
				maxNumberedLine: t,
				hasCollapsed: n
			};
		}), oe = n(() => {
			if (!0 !== r.showLineNumbers) return;
			let e = D.value ? 1 : g.value;
			D.value && (e = Math.max(e, re(r.node?.originalCode, f.value), re(r.node?.updatedCode, f.value), ae.value.maxNumberedLine));
			let t = `${Math.max(2, String(e).length)}ch`;
			return {
				"--markstream-pre-line-number-width": t,
				"--markstream-pre-diff-line-number-width": t,
				"--markstream-code-padding-left": "calc(var(--markstream-pre-line-number-padding-left, 2ch) + var(--markstream-pre-line-number-width, 2ch) + var(--markstream-pre-line-number-padding-right, 1ch) + var(--markstream-pre-line-number-separator-width, 2px) + var(--markstream-pre-line-number-gap-to-code, 1ch))"
			};
		}), se = n(() => D.value && ae.value.hasCollapsed), ce = n(() => {
			let e = u.value;
			return e ? `Code block: ${e}` : "Code block";
		}), le = O(null), ue = O([]), de = null, fe = null, pe = !1, me = null;
		function he() {
			if (pe || typeof window > "u" || !D.value || P.value || !j.value || de != null) return;
			let e = fe ??= import("./preCodeDiffMetrics-sXaEBbGE.js");
			de = window.requestAnimationFrame(() => {
				e.then(({ measurePreCodeDiffLines: e }) => {
					!pe && le.value && (ue.value = e(le.value, ue.value));
				}, () => {
					fe = null;
				}).finally(() => {
					de = null;
				});
			});
		}
		function ge(e) {
			me?.disconnect(), me = null, e && D.value && !P.value && j.value && typeof ResizeObserver < "u" && (me = new ResizeObserver(() => {
				he();
			}), me.observe(e));
		}
		function _e(e, t) {
			if (!j.value) return;
			let n = ue.value[e];
			if (!n) return;
			let r = t === "original" ? n.originalHeight : n.modifiedHeight;
			return {
				"--markstream-pre-diff-synced-row-height": `${Math.ceil(n.rowHeight)}px`,
				"--markstream-pre-diff-content-height": `${Math.ceil(r)}px`
			};
		}
		return I(le, (e) => {
			ge(e), he();
		}, { flush: "post" }), I([
			D,
			P,
			ie,
			j
		], () => {
			ge(le.value), D.value && !P.value && j.value ? he() : ue.value.length && (ue.value = []);
		}, {
			flush: "post",
			immediate: !0
		}), S(() => {
			pe = !0, de != null && (window.cancelAnimationFrame(de), de = null), me?.disconnect(), me = null;
		}), (t, n) => {
			return T(), a("pre", {
				ref_key: "preRef",
				ref: le,
				style: x([F.value, oe.value]),
				class: y([d.value, {
					"markstream-pre--line-numbers": r.showLineNumbers,
					"markstream-pre--diff-preview": D.value,
					"markstream-pre--diff-inline": P.value,
					"markstream-pre--diff-collapsed": se.value
				}]),
				"aria-busy": f.value,
				"aria-label": ce.value,
				"data-language": u.value,
				"data-markstream-line-numbers": r.showLineNumbers ? "1" : void 0,
				"data-markstream-pre": "1",
				tabindex: "0"
			}, [D.value ? (T(), a("code", sT, [(T(!0), a(e, null, k(ie.value, (t) => (T(), a("span", {
				key: t.key,
				class: y(["markstream-pre__diff-pane", t.className])
			}, [o("span", cT, [(T(!0), a(e, null, k(t.lines, (e, r) => (T(), a("span", {
				key: e.key,
				class: y(["markstream-pre__diff-line", [
					`markstream-pre__diff-line--${e.kind}`,
					e.metadataKind ? `markstream-pre__diff-line--metadata-${e.metadataKind}` : "",
					{
						"markstream-pre__diff-line--empty": e.empty,
						"markstream-pre__diff-line--collapsed-first": !0 === e.collapsedFirst,
						"markstream-pre__diff-line--collapsed-last": !0 === e.collapsedLast
					}
				]]),
				style: x(_e(r, t.key))
			}, [
				n[1] ||= o("span", {
					class: "markstream-pre__diff-rail",
					"aria-hidden": "true"
				}, null, -1),
				e.kind === "collapsed" ? (T(), a("span", lT, [...n[0] ||= [o("svg", {
					viewBox: "0 0 16 16",
					width: "16",
					height: "16",
					"aria-hidden": "true"
				}, [o("path", { d: "M3.47 5.47a.75.75 0 0 1 1.06 0L8 8.94l3.47-3.47a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 0 1 0-1.06" })], -1)]])) : i("", !0),
				o("span", uT, N(e.number), 1),
				o("span", dT, [o("span", fT, N(e.code), 1)])
			], 6))), 128))])], 2))), 128))])) : (T(), a(e, { key: 1 }, [!0 === r.showLineNumbers && !0 !== (s = r.node)?.diff && A.value ? (T(), a("code", pT, [(T(!0), a(e, null, k(E.value, (e, t) => (T(), a("span", {
				key: t,
				class: "markstream-pre__logical-line",
				"data-line-number": t + 1,
				textContent: N(e)
			}, null, 8, mT))), 128))])) : (T(), a(e, { key: 1 }, [r.showLineNumbers ? (T(), a("span", hT, [o("span", {
				class: "markstream-pre__line-numbers-text",
				textContent: N(te.value)
			}, null, 8, gT)])) : i("", !0), o("code", {
				translate: "no",
				class: "markstream-pre__code",
				textContent: N(p.value)
			}, null, 8, _T)], 64))], 64))], 14, oT);
			var s;
		};
	}
});
vT.install = (e) => {
	e.component(vT.__name, vT);
};
var yT = ["onAnimationend"], bT = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "TextNode",
	props: { node: {} },
	emits: ["copy"],
	setup(t) {
		let r = t, i = ne(), s = h("markstreamFade", void 0), c = h("markstreamTextStreamState", void 0), l = n(() => {
			let e = i.fade;
			return e === "" || !0 === e || e === "true" || !1 !== e && e !== "false" && void 0;
		}), u = n(() => typeof l.value == "boolean" ? l.value : typeof s?.value != "boolean" || s.value), d = n(() => {
			let e = i["index-key"] ?? i.indexKey;
			return e == null || e === "" ? "" : String(e);
		}), { settledContent: f, segments: p, update: m, finish: g, settleFinished: _ } = pw(r.node.content), v = O(null), b = O(null), x = O([]), S, C = "", E = null, D = null, A = !1;
		function j() {
			if (!x.value.length) return !1;
			let e = document.getSelection?.call(document);
			if (!e || e.isCollapsed) return !1;
			for (let t = 0; t < e.rangeCount; t++) {
				let n = e.getRangeAt(t);
				if (x.value.some((e) => n.intersectsNode(e))) return !0;
			}
			return !1;
		}
		function M(e) {
			let t = d.value;
			m(e, t ? c?.get(t) : void 0, u.value), t && c?.set(t, e);
		}
		I([
			f,
			v,
			b
		], function() {
			let e = v.value;
			if (!e) return;
			let t = String(f.value ?? ""), n = b.value;
			E || (E = e.firstChild, C = E?.data ?? ""), t.startsWith(C) ? !E && t ? (e.textContent = t, E = e.firstChild, C = t) : t.length > C.length && n && (n.appendChild(document.createTextNode(t.slice(C.length))), C = t, function(e) {
				if (e.childNodes.length <= 4 || function(e) {
					let t = document.getSelection?.call(document);
					if (!t || t.rangeCount === 0) return !1;
					let { anchorNode: n, focusNode: r } = t;
					return n != null && e.contains(n) || r != null && e.contains(r);
				}(e)) return;
				let t = "";
				for (let n = 0; n < e.childNodes.length; n++) t += e.childNodes[n]?.textContent ?? "";
				e.textContent = t;
			}(n)) : (e.textContent = t, E = e.firstChild, n && (n.textContent = ""), C = t);
		}, { immediate: !0 }), I([
			() => r.node.content,
			d,
			u
		], ([e]) => {
			let t = String(e ?? "");
			if (j()) return D = t, void re();
			D = null, A = !1, M(t);
		}, { immediate: !0 });
		let ee = O(f.value);
		function te() {
			if (!j()) {
				if (ie(), D != null) {
					let e = D;
					D = null, A = !1, M(e), _();
				} else A && (A = !1, _());
			}
		}
		function re() {
			S || (S = document, S.addEventListener("selectionchange", te));
		}
		function ie() {
			S?.removeEventListener("selectionchange", te), S = void 0;
		}
		return w(ie), (n, r) => (T(), a("span", { class: y([[t.node.center ? "text-node-center" : ""], "text-node"]) }, [
			ae(o("span", {
				ref_key: "settledTextEl",
				ref: v
			}, N(ee.value), 513), [[F, P(f) !== ""]]),
			ae(o("span", {
				ref_key: "settledAppendsEl",
				ref: b
			}, null, 512), [[F, P(f) !== ""]]),
			(T(!0), a(e, null, k(P(p), (e) => (T(), a("span", {
				key: e.id,
				ref_for: !0,
				ref_key: "streamedDeltaEls",
				ref: x,
				class: "text-node-stream-delta",
				onAnimationend: (t) => function(e) {
					let t = j();
					g(e, t), t && (A = !0, re());
				}(e.id)
			}, N(e.content), 41, yT))), 128))
		], 2));
	}
}), [["__scopeId", "data-v-3be01052"]]);
function xT(e) {
	if (typeof e == "boolean") return e;
	let t = e;
	if (!0 === t?.expandUnchanged) return !1;
	let n = Number(t?.parseDiffOptions?.context), r = Number(t?.collapsedContextThreshold);
	return {
		enabled: !0,
		contextLineCount: isFinite(n) && n >= 0 ? Math.floor(n) : 2,
		minimumLineCount: isFinite(r) && r >= 0 ? Math.floor(r) + 1 : 6,
		revealLineCount: 5
	};
}
function ST(e) {
	return e.diffStyle === "unified";
}
function CT(e) {
	let t = String(e ?? "").split(/\r?\n/, 1)[0]?.trim() ?? "";
	if (t.length < 3) return "";
	let n = t[0];
	if (n !== "`" && n !== "~" || t[1] !== n || t[2] !== n) return "";
	let r = 3;
	for (; t[r] === n;) r += 1;
	return t.slice(r).trim();
}
function wT(e) {
	return (String(e ?? "").trim().split(/\s+/, 1)[0] ?? "") === "diff";
}
function TT(e) {
	return !0 === e.diff || wT(e.language) || wT(CT(String(e.raw ?? "")));
}
function ET(e, t, n) {
	let r = function(e) {
		let t = CT(e);
		if (!t) return "";
		let n = t.split(/\s+/).filter(Boolean);
		if (!n.length) return "";
		let r = n[0] === "diff" ? n.slice(1) : n;
		for (let e of r) {
			let t = e.includes(":") ? e.slice(e.indexOf(":") + 1) : e;
			if (t && /[./\\-]/.test(t)) return t;
		}
		return "";
	}(e);
	return {
		title: r || t,
		caption: r ? n ? `Diff / ${t}` : t : ""
	};
}
function DT(e) {
	let t = String(e ?? "").replace(/\r\n$|\n$|\r$/, "");
	return t ? t.split(/\r\n|\n|\r/) : [];
}
bT.install = (e) => {
	e.component(bT.__name, bT);
};
var OT = "", kT = "", AT = null;
function jT(e, t) {
	if (AT && OT === e && kT === t) return AT;
	let n = DT(e), r = DT(t), i = 0, a = n.length - 1, o = r.length - 1;
	for (; i <= a && i <= o && n[i] === r[i];) i++;
	for (; a >= i && o >= i && n[a] === r[o];) a--, o--;
	let s = Math.max(0, a - i + 1), c = Math.max(0, o - i + 1), l;
	if (s === 0 || c === 0) l = {
		removed: s,
		added: c
	};
	else if ((s + 1) * (c + 1) <= 15e5) {
		let e = /* @__PURE__ */ new Map(), t = new Uint32Array(c);
		for (let n = 0; n < c; n++) {
			let a = r[i + n], o = e.get(a);
			o === void 0 && (o = e.size + 1, e.set(a, o)), t[n] = o;
		}
		let a = new Uint32Array(s);
		for (let t = 0; t < s; t++) a[t] = e.get(n[i + t]) ?? 0;
		let o = c + 1, u = new Uint32Array(o), d = new Uint32Array(o);
		for (let e = s - 1; e >= 0; e--) {
			d[c] = 0;
			for (let n = c - 1; n >= 0; n--) d[n] = a[e] === t[n] ? u[n + 1] + 1 : Math.max(u[n], d[n + 1]);
			let n = u;
			u = d, d = n;
		}
		let f = u[0];
		l = {
			removed: s - f,
			added: c - f
		};
	} else l = {
		removed: s,
		added: c
	};
	return OT = e, kT = t, AT = l, l;
}
function MT(e) {
	let t = e.isDark ? "dark" : "light";
	return e.theme === void 0 ? (e.isDark ? e.darkTheme ?? e.themes?.[0] : e.lightTheme ?? e.themes?.[1]) ?? `vitesse-${t}` : typeof e.theme == "string" ? e.theme : e.theme[t];
}
function NT(e, t = !1) {
	let n = e.toLowerCase();
	return n ? /dark|night|moon|black|dracula|mocha|frappe|macchiato|ocean|poimandres|monokai|laserwave|tokyo|rose-pine|material-theme/.test(n) && !/light|latte|dawn|lotus/.test(n) : t;
}
function PT(e) {
	let t = MT(e), n = t === "vitesse-dark" || t !== "vitesse-light" && NT(t, !0 === e.isDark);
	if (t !== "vitesse-dark" && t !== "vitesse-light") {
		let e = n ? "var(--markstream-code-theme-bg, #121212)" : "var(--markstream-code-theme-bg, #ffffff)";
		return {
			builtin: !1,
			dark: n,
			name: t,
			background: e,
			diffAddedLine: `color-mix(in lab, ${e} ${n ? "80%" : "88%"}, ${n ? "#4d9375" : "#1e754f"})`,
			diffAddedNumber: `color-mix(in lab, ${e} ${n ? "85%" : "91%"}, ${n ? "#4d9375" : "#1e754f"})`,
			diffRemovedLine: `color-mix(in lab, ${e} ${n ? "80%" : "88%"}, ${n ? "#cb7676" : "#ab5959"})`,
			diffRemovedNumber: `color-mix(in lab, ${e} ${n ? "85%" : "91%"}, ${n ? "#cb7676" : "#ab5959"})`,
			foreground: n ? "var(--markstream-code-theme-fg, #dbd7caee)" : "var(--markstream-code-theme-fg, #393a34)",
			lineNumber: n ? "var(--markstream-code-theme-line-number, #dedcd550)" : "var(--markstream-code-theme-line-number, #393a3450)"
		};
	}
	return n ? {
		builtin: !0,
		dark: !0,
		name: t,
		background: "#121212",
		diffAddedLine: "color-mix(in lab, #121212 80%, #4d9375)",
		diffAddedNumber: "color-mix(in lab, #121212 85%, #4d9375)",
		diffRemovedLine: "color-mix(in lab, #121212 80%, #cb7676)",
		diffRemovedNumber: "color-mix(in lab, #121212 85%, #cb7676)",
		foreground: "#dbd7caee",
		lineNumber: "#dedcd550"
	} : {
		builtin: !0,
		dark: !1,
		name: t,
		background: "#ffffff",
		diffAddedLine: "color-mix(in lab, #ffffff 88%, #1e754f)",
		diffAddedNumber: "color-mix(in lab, #ffffff 91%, #1e754f)",
		diffRemovedLine: "color-mix(in lab, #ffffff 88%, #ab5959)",
		diffRemovedNumber: "color-mix(in lab, #ffffff 91%, #ab5959)",
		foreground: "#393a34",
		lineNumber: "#393a3450"
	};
}
function FT(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : void 0;
}
function IT(e) {
	let t = FT(e?.fontSize) ?? 12, n = FT(e?.lineHeight) ?? (t === 12 ? 18 : Math.max(12, Math.round(1.5 * t))), r = typeof e?.fontFamily == "string" && e.fontFamily.trim() ? e.fontFamily.trim() : "\"SF Mono\", Monaco, Consolas, \"Ubuntu Mono\", \"Liberation Mono\", \"Courier New\", monospace", i = (typeof (a = e?.padding) == "number" && Number.isFinite(a) && a >= 0 ? a : void 0) ?? 8;
	var a;
	return {
		fontFamily: r,
		fontSize: t,
		lineHeight: n,
		maxHeight: FT(e?.maxHeight) ?? 500,
		overflow: e?.overflow ?? "wrap",
		padding: i,
		paddingBottom: i,
		scrollbarGutter: 6,
		tabSize: FT(e?.tabSize) ?? 4
	};
}
function LT(e, t, n) {
	return u({
		name: e,
		inheritAttrs: !1,
		setup(e, { attrs: r, slots: i }) {
			let a = Yw(), o = Kw(), s = qw(), c = typeof window < "u" && d()?.vnode.el?.nodeType === 1, l = O(typeof window > "u" || c || !s.value), u = ee(null), f = null;
			function p(e) {
				let t = e && "$el" in e ? e.$el : e;
				u.value = t instanceof HTMLElement ? t : null;
			}
			return typeof window < "u" && I([u, s], ([e, t], n, r) => {
				if (f?.destroy(), f = null, !t || l.value) return void (l.value = !0);
				if (!e) return;
				let i = !0, s = a(e, {
					rootMargin: o?.value.heavyBlockMargin,
					allowIdle: !1
				});
				f = s, l.value = s.isVisible.value, s.whenVisible.then(() => {
					i && f === s && (l.value = !0);
				}), r(() => {
					i = !1, s.destroy(), f === s && (f = null);
				});
			}, { immediate: !0 }), S(() => {
				f?.destroy(), f = null;
			}), () => m(l.value ? t : n, Q(Z({}, r), { ref: p }), i);
		}
	});
}
var RT = u({
	name: "CodeBlockNodeLoadingShell",
	inheritAttrs: !1,
	props: /* @__PURE__ */ "node.isDark.loading.stream.codeBlockOptions.showLineNumbers.theme.darkTheme.lightTheme.isShowPreview.showHeader.showCopyButton.showExpandButton.showPreviewButton.showCollapseButton.showFontSizeButtons.enableFontSizeControl.minWidth.maxWidth.themes.showTooltips.htmlPreviewAllowScripts.htmlPreviewSandbox.customId.indexKey.estimatedHeightPx.estimatedContentHeightPx.estimatedDiffInline.diffInline.diffHideUnchangedRegions.reservedHeightPx".split("."),
	emits: [
		"click",
		"mouseover",
		"mouseout",
		"copy",
		"previewCode",
		"handleArtifactClick"
	],
	setup(e, { attrs: t }) {
		let n = e, r = pS();
		return () => {
			let e = n.codeBlockOptions ?? {}, i = IT(e), a = PT({
				darkTheme: n.darkTheme,
				isDark: n.isDark,
				lightTheme: n.lightTheme,
				theme: n.theme,
				themes: n.themes
			}), o = Ax(String(n.node?.language ?? "")), s = TT(n.node), c = ET(String(n.node?.raw ?? ""), Nx[o] || (o === "typescript" ? "TypeScript" : o ? o.charAt(0).toUpperCase() + o.slice(1) : Nx[""]), s), l = s ? GS({
				originalCode: n.node?.originalCode,
				updatedCode: n.node?.updatedCode,
				loading: !0,
				matchCache: r
			}).flatMap((e) => e.lines) : [], u = s ? {
				removed: l.filter((e) => e.kind === "removed").length,
				added: l.filter((e) => e.kind === "added").length
			} : null, d = Number(n.estimatedContentHeightPx ?? n.reservedHeightPx), f = !s && Number.isFinite(d) && d > 0 ? Math.min(i.maxHeight, Math.ceil(d)) : void 0, p = (e) => m("button", {
				class: `code-action-btn code-loading-action code-loading-action--${e} inline-flex items-center justify-center p-[var(--ms-action-btn-padding)] rounded leading-none shrink-0`,
				"aria-hidden": "true",
				disabled: !0,
				tabindex: -1,
				type: "button"
			}), h = !1 !== n.showExpandButton || !1 !== n.showPreviewButton && !1 !== n.isShowPreview && (o === "html" || o === "svg") || !1 !== n.showFontSizeButtons && !1 !== n.enableFontSizeControl, g = (e) => e == null ? void 0 : typeof e == "number" ? `${e}px` : String(e), _ = {
				"--code-bg": a.background,
				"--code-fg": a.foreground,
				"--code-line-number": a.lineNumber,
				"--markstream-code-fallback-bg": a.background,
				"--markstream-code-fallback-fg": a.foreground,
				"--markstream-diff-added-line-fill": a.diffAddedLine,
				"--markstream-diff-added-number-fill": a.diffAddedNumber,
				"--markstream-diff-editor-bg": a.background,
				"--markstream-diff-metadata-bg": a.background,
				"--markstream-diff-metadata-fg": a.lineNumber,
				"--markstream-diff-removed-line-fill": a.diffRemovedLine,
				"--markstream-diff-removed-number-fill": a.diffRemovedNumber,
				"--markstream-diff-shell-bg": a.background,
				"--markstream-pre-resolved-theme-bg": a.background,
				"--markstream-pre-resolved-theme-fg": a.foreground,
				"--markstream-pre-resolved-theme-line-number": a.lineNumber
			};
			return m("div", Q(Z({}, t), {
				class: [
					"code-block-container rounded-lg border",
					{
						dark: !0 === n.isDark,
						"is-dark": a.dark,
						"is-rendering": !1 !== n.loading,
						"is-diff": s
					},
					t.class
				],
				style: [Z(Q(Z({}, _), {
					backgroundColor: a.background,
					color: a.foreground,
					minWidth: g(n.minWidth),
					maxWidth: g(n.maxWidth)
				}), s ? {} : { borderColor: "var(--markstream-code-border-color, var(--code-border))" }), t.style],
				"data-markstream-code-block": "1",
				"data-markstream-enhanced": "false",
				"data-markstream-code-block-state": n.loading ? "streaming" : "settled",
				"data-markstream-code-loading": "1"
			}), [
				!1 === n.showHeader ? null : m("div", { class: "code-block-header flex justify-between items-center border-b px-[var(--ms-inset-panel-x)] py-[var(--ms-inset-panel-y)] border-[var(--code-border)] bg-[var(--code-header-bg)] text-[var(--code-fg)]" }, [m("div", { class: "code-header-main" }, [m("span", {
					class: "icon-slot h-4 w-4 flex-shrink-0",
					"aria-hidden": "true",
					innerHTML: Mx(o)
				}), m("div", { class: "code-header-copy" }, [m("div", { class: "code-header-title" }, c.title), c.caption ? m("div", { class: "code-header-caption" }, c.caption) : null])]), m("div", { class: "flex items-center gap-0.5" }, [
					u ? m("div", {
						class: "code-diff-stats",
						"aria-label": `-${u.removed} +${u.added}`
					}, [m("span", { class: "code-diff-stat removed" }, `-${u.removed}`), m("span", { class: "code-diff-stat added" }, `+${u.added}`)]) : null,
					!1 === n.showCopyButton ? null : p("copy"),
					!1 === n.showCollapseButton ? null : p("collapse"),
					h ? m("div", { class: "relative" }, [p("more")]) : null
				])]),
				m("div", {
					class: "code-block-shell-content",
					style: !1 !== n.stream || !1 === n.loading ? void 0 : { display: "none" }
				}, [m(vT, {
					node: n.node,
					loading: n.loading,
					showLineNumbers: n.showLineNumbers ?? !0 !== e.disableLineNumbers,
					diffInline: s && !!(n.diffInline ?? n.estimatedDiffInline ?? e.diffStyle === "unified"),
					diffHideUnchangedRegions: s ? n.diffHideUnchangedRegions ?? xT(e) : void 0,
					reservedHeightPx: f,
					class: ["code-pre-fallback", { "is-wrap": i.overflow === "wrap" }],
					style: Q(Z({}, _), {
						"--markstream-code-padding-x": `${i.padding}px`,
						"--markstream-code-padding-y": `${i.padding}px`,
						"--markstream-code-tab-size": i.tabSize,
						"--markstream-pre-diff-line-height": `${i.lineHeight}px`,
						backgroundColor: a.background,
						color: a.foreground,
						fontFamily: i.fontFamily,
						fontSize: `${i.fontSize}px`,
						lineHeight: `${i.lineHeight}px`,
						maxHeight: `${f ?? i.maxHeight}px`,
						overflow: "auto",
						paddingTop: `${i.padding}px`,
						paddingBottom: `${i.paddingBottom}px`,
						tabSize: i.tabSize,
						whiteSpace: i.overflow === "wrap" ? "pre-wrap" : "pre",
						overflowWrap: i.overflow === "wrap" ? "anywhere" : "normal"
					}),
					"data-markstream-code-loading": "1"
				})]),
				m("div", {
					class: "code-loading-placeholder",
					style: !1 === n.stream && !1 !== n.loading ? void 0 : { display: "none" }
				}, [m("div", { class: "loading-skeleton" }, [
					m("div", { class: "skeleton-line" }),
					m("div", { class: "skeleton-line" }),
					m("div", { class: "skeleton-line short" })
				])])
			]);
		};
	}
}), zT = l({
	loader: () => import("./PreCodeBlock-zqoEPIv-.js"),
	loadingComponent: RT,
	delay: 0,
	suspensible: !0
}), BT = LT("ViewportDeferredCodeBlockNode", l({
	loader: () => jC(null, null, function* () {
		try {
			return (yield import("./CodeBlockNode-wJQiPQYf.js")).default;
		} catch (e) {
			return console.warn("[markstream-vue] Failed to load the enhanced CodeBlockNode chunk; falling back to preformatted code rendering. Enhanced code blocks require the optional \"stream-diffs\" peer.", e), vT;
		}
	}),
	loadingComponent: RT,
	delay: 0,
	suspensible: !1
}), RT), VT = l(() => jC(null, null, function* () {
	if (function() {
		return Reflect.get(globalThis, "process")?.env;
	}()?.NODE_ENV === "test" && typeof window < "u") return (e) => m(bT, Q(Z({}, e), { node: {
		type: "text",
		content: e.node.raw ?? `$${e.node.content ?? ""}$`,
		raw: e.node.raw ?? `$${e.node.content ?? ""}$`
	} }));
	try {
		return yield Kx(), (yield import("./index6-DGo-vLve.js")).default;
	} catch (e) {
		console.warn("[markstream-vue] Optional peer dependencies for MathInlineNode are missing. Falling back to text rendering. To enable full math rendering features, please install \"katex\".", e);
	}
	return (e) => m(bT, Q(Z({}, e), { node: {
		type: "text",
		content: e.node.raw ?? `$${e.node.content ?? ""}$`,
		raw: e.node.raw ?? `$${e.node.content ?? ""}$`
	} }));
})), HT = l(() => jC(null, null, function* () {
	try {
		return yield Kx(), (yield import("./index5-BabwaCNT.js")).default;
	} catch (e) {
		console.warn("[markstream-vue] Optional peer dependencies for MathBlockNode are missing. Falling back to text rendering. To enable full math rendering features, please install \"katex\".", e);
	}
	return (e) => m(bT, Q(Z({}, e), { node: {
		type: "text",
		content: e.node.raw ?? `$$${e.node.content ?? ""}$$`,
		raw: e.node.raw ?? `$$${e.node.content ?? ""}$$`
	} }));
})), UT = ["data-reference-id", "data-markstream-reference-id"], WT = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "ReferenceNode",
	props: {
		node: {},
		messageId: {},
		threadId: {}
	},
	emits: [
		"click",
		"mouseEnter",
		"mouseLeave"
	],
	setup: (e) => (t, n) => (T(), a("span", {
		class: "reference-node cursor-pointer text-xs rounded-md px-1.5 mx-0.5",
		role: "button",
		tabindex: "0",
		"data-reference-id": e.node.id,
		"data-markstream-reference-id": e.node.id,
		onClick: n[0] ||= (n) => t.$emit("click", n, e.node.id, e.messageId, e.threadId),
		onMouseenter: n[1] ||= (n) => t.$emit("mouseEnter", n, e.node.id, e.messageId, e.threadId),
		onMouseleave: n[2] ||= (n) => t.$emit("mouseLeave", n, e.node.id, e.messageId, e.threadId)
	}, N(e.node.id), 41, UT))
}), [["__scopeId", "data-v-b96c91c3"]]);
WT.install = (e) => {
	e.component(WT.__name, WT);
};
var GT = { class: "superscript-node" }, KT = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "SuperscriptNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			html_inline: fw,
			strong: XT,
			emphasis: lE,
			footnote_reference: $C,
			strikethrough: QT,
			highlight: sE,
			insert: aE,
			subscript: JT,
			emoji: JC,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), a("sup", GT, [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "superscript"}-${n}`,
			components: s.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "superscript"}-${n}`,
			"fallback-to-text": ""
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128))]));
	}
}), [["__scopeId", "data-v-24160b22"]]);
KT.install = (e) => {
	e.component(KT.__name, KT);
};
var qT = { class: "subscript-node" }, JT = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "SubscriptNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			html_inline: fw,
			strong: XT,
			emphasis: lE,
			footnote_reference: $C,
			strikethrough: QT,
			highlight: sE,
			insert: aE,
			superscript: KT,
			emoji: JC,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), a("sub", qT, [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "subscript"}-${n}`,
			components: s.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "subscript"}-${n}`,
			"fallback-to-text": ""
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128))]));
	}
}), [["__scopeId", "data-v-197fa13b"]]);
JT.install = (e) => {
	e.component(JT.__name, JT);
};
var YT = { class: "strong-node" }, XT = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "StrongNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			html_inline: fw,
			emphasis: lE,
			strikethrough: QT,
			highlight: sE,
			insert: aE,
			subscript: JT,
			superscript: KT,
			emoji: JC,
			footnote_reference: $C,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), a("strong", YT, [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "strong"}-${n}`,
			components: s.value,
			node: e,
			"index-key": `${t.indexKey || "strong"}-${n}`,
			"custom-id": i.customId
		}, null, 8, [
			"components",
			"node",
			"index-key",
			"custom-id"
		]))), 128))]));
	}
}), [["__scopeId", "data-v-a8647104"]]);
XT.install = (e) => {
	e.component(XT.__name, XT);
};
var ZT = { class: "strikethrough-node" }, QT = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "StrikethroughNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			html_inline: fw,
			strong: XT,
			emphasis: lE,
			highlight: sE,
			insert: aE,
			subscript: JT,
			superscript: KT,
			emoji: JC,
			footnote_reference: $C,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), a("del", ZT, [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "strikethrough"}-${n}`,
			components: s.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "strikethrough"}-${n}`
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128))]));
	}
}), [["__scopeId", "data-v-b7a531fa"]]);
QT.install = (e) => {
	e.component(QT.__name, QT);
};
var $T = [
	"href",
	"title",
	"aria-label",
	"aria-hidden",
	"target",
	"rel"
], eE = ["aria-hidden"], tE = { class: "link-text-wrapper relative inline-flex" }, nE = { class: "leading-[normal] link-text" }, rE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "LinkNode",
	props: {
		node: {},
		indexKey: {},
		customId: {},
		showTooltip: {
			type: Boolean,
			default: !0
		},
		color: {},
		underlineHeight: {},
		underlineBottom: {},
		animationDuration: {},
		animationOpacity: {},
		animationTiming: {},
		animationIteration: {}
	},
	setup(t) {
		let i = t, s = h("markstreamShowTooltips", void 0), l = n(() => {
			let e = s?.value;
			return typeof e == "boolean" ? e : i.showTooltip;
		}), u = n(() => {
			let e = i.underlineBottom === void 0 ? "-3px" : typeof i.underlineBottom == "number" ? `${i.underlineBottom}px` : String(i.underlineBottom), t = i.animationOpacity ?? .35, n = Math.max(.12, Math.min(.5 * t, t)), r = {
				"--underline-height": `${i.underlineHeight ?? 2}px`,
				"--underline-bottom": e,
				"--underline-opacity": String(t),
				"--underline-rest-opacity": String(n),
				"--underline-duration": `${i.animationDuration ?? 1.6}s`,
				"--underline-timing": i.animationTiming ?? "ease-in-out",
				"--underline-iteration": typeof i.animationIteration == "number" ? String(i.animationIteration) : i.animationIteration ?? "infinite"
			};
			return i.color && (r["--link-color"] = i.color), r;
		}), d = HC(() => i.customId), f = n(() => Z({
			text: bT,
			strong: XT,
			strikethrough: QT,
			emphasis: lE,
			image: nT,
			html_inline: fw,
			inline_code: _w
		}, d.value)), p = ne(), m = n(() => {
			let e = i.node?.attrs;
			if (!e || typeof e != "object") return {};
			let t = {};
			if (Array.isArray(e)) for (let n of e) Array.isArray(n) && n[0] && (t[String(n[0])] = String(n[1] ?? ""));
			else for (let [n, r] of Object.entries(e)) n && r != null && !1 !== r && (t[n] = !0 === r ? "" : String(r));
			return rw(t, "safe", "a");
		}), g = n(() => Z(Z({}, p), m.value)), v = n(() => rw({ href: String(i.node?.href ?? "") }, "safe", "a").href), y = n(() => {
			if (!v.value) return;
			let e = g.value.target;
			return (typeof e == "string" ? e.trim() : String(e ?? "").trim()) || (Rl(v.value) ? "_blank" : void 0);
		}), b = n(() => String(y.value ?? "").trim().toLowerCase() === "_blank"), x = n(() => {
			if (!v.value) return;
			let e = g.value.rel, t = new Set((typeof e == "string" ? e : String(e ?? "")).split(/\s+/).filter(Boolean)), n = new Set(Array.from(t).filter((e) => e.toLowerCase() !== "opener"));
			return b.value && (n.add("noopener"), n.add("noreferrer")), n.size > 0 ? Array.from(n).join(" ") : void 0;
		}), S = n(() => {
			let e = Z({}, g.value);
			return delete e.title, delete e.href, delete e.target, delete e.rel, e;
		});
		function C() {
			l.value && Pw();
		}
		let w = n(() => {
			let e = i.node?.title;
			return typeof e == "string" && e.trim().length > 0 ? e : String(v.value ?? "");
		});
		return (n, s) => t.node.loading ? (T(), a("span", _({
			key: 1,
			class: "link-loading inline-flex items-baseline gap-1.5",
			"aria-hidden": t.node.loading ? "false" : "true"
		}, P(p), { style: u.value }), [o("span", tE, [o("span", nE, [c(P(bT), {
			class: "leading-[normal] link-text",
			node: {
				type: "text",
				content: String(t.node.text ?? ""),
				raw: String(t.node.text ?? "")
			},
			"index-key": `${t.indexKey || "link-text"}-loading`
		}, null, 8, ["node", "index-key"])]), s[1] ||= o("span", {
			class: "link-loading-indicator",
			"aria-hidden": "true"
		}, null, -1)])], 16, eE)) : (T(), a("a", _({
			key: 0,
			class: "link-node",
			href: v.value,
			title: l.value ? "" : w.value,
			"aria-label": `Link: ${w.value}`,
			"aria-hidden": t.node.loading ? "true" : "false",
			target: y.value,
			rel: x.value
		}, S.value, {
			style: u.value,
			onMouseenter: s[0] ||= (e) => function(e) {
				if (!l.value) return;
				let t = e, n = t?.clientX != null && t?.clientY != null ? {
					x: t.clientX,
					y: t.clientY
				} : void 0, r = i.node?.title || (v.value?.includes("xn--") && (i.node?.text)?.includes("://") ? i.node.text : v.value) || "";
				Nw(e.currentTarget, r, "top", !1, n);
			}(e),
			onMouseleave: C
		}), [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "emphasis"}-${n}`,
			components: f.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "link-text"}-${n}`
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128))], 16, $T));
	}
}), [["__scopeId", "data-v-a414d325"]]);
rE.install = (e) => {
	e.component(rE.__name, rE);
};
var iE = { class: "insert-node" }, aE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "InsertNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			html_inline: fw,
			strong: XT,
			emphasis: lE,
			strikethrough: QT,
			highlight: sE,
			subscript: JT,
			superscript: KT,
			emoji: JC,
			footnote_reference: $C,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), a("ins", iE, [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "insert"}-${n}`,
			components: s.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "insert"}-${n}`
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128))]));
	}
}), [["__scopeId", "data-v-1e2c29d4"]]);
aE.install = (e) => {
	e.component(aE.__name, aE);
};
var oE = { class: "highlight-node" }, sE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "HighlightNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			html_inline: fw,
			strong: XT,
			emphasis: lE,
			strikethrough: QT,
			insert: aE,
			subscript: JT,
			superscript: KT,
			emoji: JC,
			footnote_reference: $C,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), a("mark", oE, [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "highlight"}-${n}`,
			components: s.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "highlight"}-${n}`
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128))]));
	}
}), [["__scopeId", "data-v-7a62982a"]]);
sE.install = (e) => {
	e.component(sE.__name, sE);
};
var cE = { class: "emphasis-node" }, lE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "EmphasisNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			html_inline: fw,
			strong: XT,
			strikethrough: QT,
			highlight: sE,
			insert: aE,
			subscript: JT,
			superscript: KT,
			emoji: JC,
			footnote_reference: $C,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), a("em", cE, [(T(!0), a(e, null, k(t.node.children, (e, n) => (T(), r(P(aT), {
			key: `${t.indexKey || "emphasis"}-${n}`,
			components: s.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "emphasis"}-${n}`
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128))]));
	}
}), [["__scopeId", "data-v-2a5aafbf"]]);
lE.install = (e) => {
	e.component(lE.__name, lE);
};
var uE = { class: "hard-break" }, dE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "HardBreakNode",
	props: { node: {} },
	setup: (e) => (e, t) => (T(), a("br", uE))
}), [["__scopeId", "data-v-50c58f70"]]);
dE.install = (e) => {
	e.component(dE.__name, dE);
};
var fE = /* @__PURE__ */ u({
	__name: "SimpleInlineRenderer",
	props: {
		nodes: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = g({
			checkbox: KC,
			checkbox_input: KC,
			emoji: JC,
			emphasis: lE,
			hardbreak: dE,
			highlight: sE,
			inline_code: _w,
			insert: aE,
			link: rE,
			reference: WT,
			strikethrough: QT,
			strong: XT,
			subscript: JT,
			superscript: KT,
			text: bT
		}), s = HC(() => i.customId), c = n(() => {
			let e = s.value;
			return Object.keys(e).length > 0 ? Z(Z({}, o), e) : o;
		});
		return (n, o) => (T(!0), a(e, null, k(t.nodes, (e, n) => (T(), r(P(aT), {
			key: n,
			components: c.value,
			node: e,
			"custom-id": i.customId,
			"index-key": `${t.indexKey || "inline"}-${n}`
		}, null, 8, [
			"components",
			"node",
			"custom-id",
			"index-key"
		]))), 128));
	}
});
function pE(e) {
	if (!e || typeof e != "object") return !1;
	let t = `|${e.type}|`;
	if (!"|checkbox|checkbox_input|emoji|emphasis|hardbreak|highlight|inline_code|insert|link|reference|strikethrough|strong|subscript|superscript|text|".includes(t)) return !1;
	if (!"|emphasis|highlight|insert|link|strikethrough|strong|subscript|superscript|".includes(t)) return !0;
	let n = e.children;
	return Array.isArray(n) && n.every(pE);
}
function mE(e, t = !0, n = !1) {
	if (!e || !n && e.length === 0) return null;
	if (e.every(pE)) return e;
	if (!t || e.length !== 1) return null;
	let r = e[0];
	if (r?.type !== "paragraph" || !Array.isArray(r.children)) return null;
	let i = r.children;
	return (n || i.length > 0) && i.every(pE) ? i : null;
}
function hE(e) {
	if (!e?.length) return null;
	let t = "";
	for (let n of e) {
		if (n?.type !== "text" || !0 === n.center) return null;
		t += String(n.content ?? n.raw ?? "");
	}
	return t;
}
var gE = ["cite"], _E = {
	key: 0,
	dir: "auto",
	class: "paragraph-node"
}, vE = ["custom-id"], yE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "BlockquoteNode",
	props: {
		node: {},
		indexKey: {},
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		customId: {},
		showTooltips: { type: Boolean }
	},
	emits: ["copy"],
	setup(e) {
		let t = e, i = HC(() => t.customId), o = n(() => !!i.value.paragraph), s = n(() => !!i.value.text), c = n(() => mE(t.node.children, !o.value)), l = n(() => !1 !== t.fade || s.value ? null : hE(c.value));
		return E("markstreamShowTooltips", n(() => t.showTooltips)), E("markstreamFade", n(() => t.fade)), (n, i) => (T(), a("blockquote", {
			class: "blockquote blockquote-node",
			dir: "auto",
			cite: e.node.cite
		}, [c.value ? (T(), a("p", _E, [l.value === null ? (T(), r(P(fE), {
			key: 1,
			nodes: c.value,
			"custom-id": t.customId,
			"index-key": `blockquote-${t.indexKey}-paragraph`
		}, null, 8, [
			"nodes",
			"custom-id",
			"index-key"
		])) : (T(), a("span", {
			key: 0,
			class: "text-node",
			"custom-id": t.customId
		}, N(l.value), 9, vE))])) : (T(), r(P(KO), {
			key: 1,
			"show-tooltips": t.showTooltips,
			"index-key": `blockquote-${t.indexKey}`,
			nodes: t.node.children || [],
			"custom-id": t.customId,
			typewriter: t.typewriter,
			fade: t.fade,
			onCopy: i[0] ||= (e) => n.$emit("copy", e)
		}, null, 8, [
			"show-tooltips",
			"index-key",
			"nodes",
			"custom-id",
			"typewriter",
			"fade"
		]))], 8, gE));
	}
}), [["__scopeId", "data-v-abfecebc"]]);
yE.install = (e) => {
	e.component(yE.__name, yE);
};
var bE = { class: "definition-list" }, xE = { class: "definition-term" }, SE = { class: "definition-desc" }, CE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "DefinitionListNode",
	props: {
		node: {},
		indexKey: {},
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		customId: {}
	},
	emits: ["copy"],
	setup(t) {
		let n = t;
		return (t, r) => (T(), a("dl", bE, [(T(!0), a(e, null, k(n.node.items, (i, s) => (T(), a(e, { key: s }, [o("dt", xE, [c(P(KO), {
			"index-key": `definition-term-${n.indexKey}-${s}`,
			nodes: i.term,
			"custom-id": n.customId,
			typewriter: n.typewriter,
			fade: n.fade,
			onCopy: r[0] ||= (e) => t.$emit("copy", e)
		}, null, 8, [
			"index-key",
			"nodes",
			"custom-id",
			"typewriter",
			"fade"
		])]), o("dd", SE, [c(P(KO), {
			"index-key": `definition-desc-${n.indexKey}-${s}`,
			nodes: i.definition,
			"custom-id": n.customId,
			typewriter: n.typewriter,
			fade: n.fade,
			onCopy: r[1] ||= (e) => t.$emit("copy", e)
		}, null, 8, [
			"index-key",
			"nodes",
			"custom-id",
			"typewriter",
			"fade"
		])])], 64))), 128))]));
	}
}), [["__scopeId", "data-v-4e103b30"]]);
CE.install = (e) => {
	e.component(CE.__name, CE);
};
var wE = ["href", "title"], TE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "FootnoteAnchorNode",
	props: { node: {} },
	setup(e) {
		let t = e;
		function n(e) {
			if (e.preventDefault(), typeof document > "u") return;
			let n = XC(e.currentTarget, `fnref-${String(t.node.id ?? "")}`);
			n && n.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		return (t, r) => (T(), a("a", {
			class: "footnote-anchor text-sm hover:underline cursor-pointer",
			href: `#fnref-${e.node.id}`,
			title: `返回引用 ${e.node.id}`,
			onClick: n
		}, " ↩︎ ", 8, wE));
	}
}), [["__scopeId", "data-v-0dbaa45e"]]);
TE.install = (e) => {
	e.component(TE.__name, TE);
};
var EE = ["id"], DE = { class: "flex-1" }, OE = /* @__PURE__ */ u({
	__name: "FootnoteNode",
	props: {
		node: {},
		indexKey: {},
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		customId: {}
	},
	emits: ["copy"],
	setup(e) {
		let t = e;
		return (n, r) => (T(), a("div", {
			id: `fnref--${e.node.id}`,
			class: "footnote-node flex text-sm leading-relaxed border-t border-[var(--footnote-border)] pt-2"
		}, [o("div", DE, [c(P(KO), {
			"index-key": `footnote-${t.indexKey}`,
			nodes: t.node.children,
			"custom-id": t.customId,
			typewriter: t.typewriter,
			fade: t.fade,
			onCopy: r[0] ||= (e) => n.$emit("copy", e)
		}, null, 8, [
			"index-key",
			"nodes",
			"custom-id",
			"typewriter",
			"fade"
		])])], 8, EE));
	}
});
OE.install = (e) => {
	e.component(OE.__name, OE);
};
var kE = ["custom-id"], AE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "HeadingNode",
	props: {
		node: {},
		customId: {},
		indexKey: {}
	},
	setup(t) {
		let i = t, o = HC(() => i.customId), s = h("markstreamFade", void 0), c = n(() => !1 !== s?.value || o.value.text ? null : hE(i.node.children)), l = n(() => Z({
			text: bT,
			inline_code: _w,
			link: rE,
			image: nT,
			strong: XT,
			emphasis: lE,
			strikethrough: QT,
			highlight: sE,
			insert: aE,
			subscript: JT,
			superscript: KT,
			emoji: JC,
			checkbox: KC,
			checkbox_input: KC,
			footnote_reference: $C,
			hardbreak: dE,
			math_inline: VT,
			reference: WT
		}, o.value));
		return (n, o) => (T(), r(M(`h${t.node.level}`), _({
			class: ["heading-node", [`heading-${t.node.level}`]],
			dir: "auto"
		}, t.node.attrs), {
			default: ie(() => [c.value === null ? (T(!0), a(e, { key: 1 }, k(t.node.children, (e, n) => (T(), r(P(aT), {
				key: n,
				components: l.value,
				"custom-id": i.customId,
				node: e,
				"index-key": `${t.indexKey || "heading"}-${n}`
			}, null, 8, [
				"components",
				"custom-id",
				"node",
				"index-key"
			]))), 128)) : (T(), a("span", {
				key: 0,
				class: "text-node",
				"custom-id": i.customId
			}, N(c.value), 9, kE))]),
			_: 1
		}, 16, ["class"]));
	}
}), [["__scopeId", "data-v-7122dbe1"]]), jE = AE;
jE.install = (e) => {
	e.component(AE.__name, AE);
};
var ME = {
	key: 0,
	dir: "auto",
	class: "paragraph-node"
}, NE = ["custom-id"], PE = {
	dir: "auto",
	class: "paragraph-node"
}, FE = ["custom-id"], IE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "ListItemNode",
	props: {
		node: {},
		item: {},
		indexKey: {},
		customId: {},
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		showTooltips: { type: Boolean },
		value: {},
		isDark: { type: Boolean }
	},
	emits: ["copy"],
	setup(t) {
		let i = t, s = n(() => i.node ?? i.item), c = HC(() => i.customId), l = n(() => !!c.value.paragraph), u = n(() => !!c.value.text), d = n(() => mE(s.value?.children, !l.value)), f = n(() => {
			if (l.value) return null;
			let e = s.value?.children;
			if (!Array.isArray(e) || e.length < 2) return null;
			let t = e[0];
			if (t?.type !== "paragraph" || !Array.isArray(t.children)) return null;
			let n = e.slice(1);
			if (!n.every((e) => e?.type === "list")) return null;
			let r = mE([t]);
			return r ? {
				paragraphChildren: r,
				nestedLists: n
			} : null;
		});
		function p() {
			return !1 === i.fade && !u.value;
		}
		let m = n(() => p() ? hE(d.value) : null), h = n(() => p() ? hE(f.value?.paragraphChildren) : null), g = Object.freeze({}), v = n(() => {
			let { value: e } = i;
			return typeof e == "number" && Number.isFinite(e) ? { value: e } : g;
		});
		return E("markstreamShowTooltips", n(() => i.showTooltips)), E("markstreamFade", n(() => i.fade)), (t, n) => (T(), a("li", _({
			class: "list-item",
			dir: "auto"
		}, v.value), [d.value ? (T(), a("p", ME, [m.value === null ? (T(), r(P(fE), {
			key: 1,
			nodes: d.value,
			"custom-id": i.customId,
			"index-key": `list-item-${i.indexKey}-paragraph`
		}, null, 8, [
			"nodes",
			"custom-id",
			"index-key"
		])) : (T(), a("span", {
			key: 0,
			class: "text-node",
			"custom-id": i.customId
		}, N(m.value), 9, NE))])) : f.value ? (T(), a(e, { key: 1 }, [o("p", PE, [h.value === null ? (T(), r(P(fE), {
			key: 1,
			nodes: f.value.paragraphChildren,
			"custom-id": i.customId,
			"index-key": `list-item-${i.indexKey}-paragraph`
		}, null, 8, [
			"nodes",
			"custom-id",
			"index-key"
		])) : (T(), a("span", {
			key: 0,
			class: "text-node",
			"custom-id": i.customId
		}, N(h.value), 9, FE))]), (T(!0), a(e, null, k(f.value.nestedLists, (e, a) => (T(), r(P(KO), {
			key: a,
			nodes: [e],
			"custom-id": i.customId,
			"index-key": `list-item-${i.indexKey}-nested-${a}`,
			"show-tooltips": i.showTooltips,
			typewriter: i.typewriter,
			fade: i.fade,
			"is-dark": i.isDark,
			"batch-rendering": !1,
			"defer-nodes-until-visible": !1,
			"render-as-fragment": !0,
			onCopy: n[0] ||= (e) => t.$emit("copy", e)
		}, null, 8, [
			"nodes",
			"custom-id",
			"index-key",
			"show-tooltips",
			"typewriter",
			"fade",
			"is-dark"
		]))), 128))], 64)) : (T(), r(P(KO), {
			key: 2,
			"show-tooltips": i.showTooltips,
			"index-key": `list-item-${i.indexKey}`,
			nodes: s.value?.children ?? [],
			"custom-id": i.customId,
			typewriter: i.typewriter,
			fade: i.fade,
			"is-dark": i.isDark,
			"batch-rendering": !1,
			onCopy: n[1] ||= (e) => t.$emit("copy", e)
		}, null, 8, [
			"show-tooltips",
			"index-key",
			"nodes",
			"custom-id",
			"typewriter",
			"fade",
			"is-dark"
		]))], 16));
	}
}), [["__scopeId", "data-v-617214f9"]]);
IE.install = (e) => {
	e.component(IE.__name, IE);
};
var LE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "ListNode",
	props: {
		node: {},
		customId: {},
		indexKey: {},
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		showTooltips: { type: Boolean },
		isDark: { type: Boolean }
	},
	emits: ["copy"],
	setup(t) {
		let i = HC(() => t.customId), o = n(() => i.value.list_item || IE);
		return (n, i) => (T(), r(M(t.node.ordered ? "ol" : "ul"), { class: y(["list-node", {
			"list-decimal": t.node.ordered,
			"list-disc": !t.node.ordered
		}]) }, {
			default: ie(() => [(T(!0), a(e, null, k(t.node.items, (e, a) => (T(), r(M(o.value), _({ key: `${t.indexKey || "list"}-${a}` }, { ref_for: !0 }, { showTooltips: t.showTooltips }, {
				node: e,
				"custom-id": t.customId,
				"index-key": `${t.indexKey || "list"}-${a}`,
				typewriter: t.typewriter,
				fade: t.fade,
				"is-dark": t.isDark,
				value: t.node.ordered ? (t.node.start ?? 1) + a : void 0,
				onCopy: i[0] ||= (e) => n.$emit("copy", e)
			}), null, 16, [
				"node",
				"custom-id",
				"index-key",
				"typewriter",
				"fade",
				"is-dark",
				"value"
			]))), 128))]),
			_: 1
		}, 8, ["class"]));
	}
}), [["__scopeId", "data-v-99cb95e0"]]);
LE.install = (e) => {
	e.component(LE.__name, LE);
};
var RE = {
	key: 2,
	class: "html-block-node__raw"
}, zE = ["innerHTML"], BE = {
	key: 1,
	class: "html-block-node__placeholder"
}, VE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "HtmlBlockNode",
	props: {
		node: {},
		customId: {},
		htmlPolicy: {}
	},
	setup(t) {
		let s = t, c = h("markstreamHtmlPolicy", void 0), d = h("markstreamNestedRendererProps", void 0), f = n(() => s.htmlPolicy ?? c?.value ?? "safe"), m = n(() => {
			let e = d?.value ?? {};
			return Q(Z({}, e), {
				customId: s.customId ?? e.customId,
				htmlPolicy: f.value
			});
		}), g = l({
			loader: () => Promise.resolve().then(() => qO),
			suspensible: !1
		}), y = n(() => {
			let e = Mb(s.node.attrs, f.value);
			if (!e) return;
			let t = jb(e);
			return Object.keys(t).length > 0 ? t : void 0;
		}), x = n(() => {
			let e = String(s.node.tag || "").trim(), t = Mb(s.node.attrs, f.value, e);
			if (!t) return;
			let n = jb(t);
			return Object.keys(n).length > 0 ? n : void 0;
		}), C = HC(() => s.customId), w = u({
			name: "DynamicRenderer",
			props: { nodes: {
				type: Array,
				required: !0
			} },
			render() {
				return this.nodes;
			}
		}), E = O(null);
		function D(e, t, n, r) {
			if (!0 !== e) return !1;
			let i = String(t ?? "");
			if (!i) return !1;
			if (i !== String(n ?? "")) return !0;
			let a = String(r ?? "").trim();
			return !!a && !1 === i.toLowerCase().includes(`</${a.toLowerCase()}`);
		}
		let k = O(D(s.node.loading, s.node.raw, s.node.content, s.node.tag)), j = O(typeof window > "u" || k.value), te = O(s.node.content), ne = O(0), F = O(String(s.node.raw ?? "")), re = n(() => Array.isArray(s.node.children) ? s.node.children : []);
		I(() => [
			s.node.loading,
			s.node.raw,
			s.node.content,
			s.node.tag
		], ([e, t, n, r]) => {
			let i = String(t ?? ""), a = !F.value || i.startsWith(F.value), o = D(e, t, n, r);
			a ? o && (k.value = !0) : (k.value = o, ne.value = 0), o && (j.value = !0), F.value = i;
		}, { flush: "sync" });
		let ae = n(() => String(s.node.tag || "div")), oe = n(() => {
			if (ae.value.trim().toLowerCase() !== "details" || s.node.attrs?.some(([e]) => String(e).toLowerCase() === "open")) return null;
			let e = re.value[0];
			return e?.type === "html_block" && String(e.tag || "").toLowerCase() === "summary" ? e : null;
		}), se = n(() => hE(oe.value?.children)), ce = n(() => {
			let e = oe.value;
			if (!e) return;
			let t = Mb(e.attrs, f.value, "summary");
			if (!t) return;
			let n = jb(t);
			return Object.keys(n).length > 0 ? n : void 0;
		}), le = n(() => se.value == null ? re.value : re.value.slice(1)), ue = n(() => {
			let e = ae.value.trim().toLowerCase();
			return wl.has(e) || bb(e, f.value);
		}), de = n(() => re.value.length > 0 && !!s.node.tag && !ue.value), fe = n(() => {
			if (de.value) return { mode: "structured" };
			if (!j.value) return {
				mode: "html",
				content: te.value ?? ""
			};
			let e = te.value ?? s.node.content;
			if (!e) return {
				mode: "html",
				content: ""
			};
			if (f.value === "escape") return {
				mode: "html",
				content: zb(e, f.value)
			};
			let t = k.value || !0 === s.node.loading, n = uw(e, C.value, f.value, t);
			return n.ok && (t || n.hasCustomComponents) ? {
				mode: "dynamic",
				nodes: n.nodes
			} : t ? {
				mode: "text",
				content: s.node.raw ?? e
			} : {
				mode: "html",
				content: zb(e, f.value)
			};
		}), pe = Yw(), me = Kw(), he = qw(), ge = ee(null), _e = !!s.node.loading, ve = null;
		return typeof window < "u" ? (I([
			() => E.value,
			() => s.node.loading,
			k
		], ([e, t, n], r, i) => {
			if (ve?.disconnect(), ve = null, !e || !n || !1 === t || typeof ResizeObserver > "u") return;
			let a = new ResizeObserver((e) => {
				if (!k.value || !1 === s.node.loading) return;
				let t = e[0], n = (Array.isArray(t?.borderBoxSize) ? t.borderBoxSize[0] : t?.borderBoxSize)?.blockSize ?? t?.contentRect.height ?? 0;
				n > ne.value && (ne.value = n);
			});
			ve = a, a.observe(e), i(() => a.disconnect());
		}, { immediate: !0 }), I(() => s.node.loading, (e) => jC(null, null, function* () {
			!1 !== e || !k.value || ne.value <= 0 || (yield v(), requestAnimationFrame(() => {
				!1 === s.node.loading && (ne.value = 0);
			}));
		})), I([
			() => E.value,
			() => me?.value.heavyBlockMargin,
			() => me?.value.rootMargin
		], ([e], t, n) => {
			var r, i;
			if ((i = (r = ge.value)?.destroy) == null || i.call(r), ge.value = null, !_e) return j.value = !0, void (te.value = s.node.content);
			if (!e) return void (k.value || (j.value = !1));
			let a = !0, o = me?.value.heavyBlockMargin ?? me?.value.rootMargin ?? Gw, c = pe(e, {
				rootMargin: o,
				allowIdle: !he.value
			});
			ge.value = c, j.value = j.value || c.isVisible.value, c.whenVisible.then(() => {
				a && ge.value === c && (j.value = !0);
			}), n(() => {
				a = !1, c.destroy(), ge.value === c && (ge.value = null);
			});
		}, { immediate: !0 }), I(() => s.node.content, (e) => {
			_e && !j.value || (te.value = e);
		})) : j.value = !0, S(() => {
			var e, t;
			ve?.disconnect(), ve = null, (t = (e = ge.value)?.destroy) == null || t.call(e), ge.value = null;
		}), (n, s) => (T(), r(M(de.value ? ae.value : "div"), _({
			ref_key: "htmlRef",
			ref: E,
			class: "html-block-node",
			style: ne.value > 0 ? {
				boxSizing: "border-box",
				minHeight: `${ne.value}px`
			} : void 0,
			"data-markstream-viewport-pending": P(he) && !j.value ? "true" : void 0
		}, de.value ? x.value : void 0), {
			default: ie(() => [j.value ? (T(), a(e, { key: 0 }, [fe.value.mode === "structured" ? (T(), a(e, { key: 0 }, [se.value === null ? (T(), r(P(g), _({ key: 1 }, m.value, {
				nodes: re.value,
				"batch-rendering": !1,
				"defer-nodes-until-visible": !1,
				"render-as-fragment": !0
			}), null, 16, ["nodes"])) : (T(), a(e, { key: 0 }, [o("summary", b(p(ce.value)), N(se.value), 17), le.value.length ? (T(), r(P(g), _({ key: 0 }, m.value, {
				nodes: le.value,
				"batch-rendering": !1,
				"defer-nodes-until-visible": !1,
				"render-as-fragment": !0
			}), null, 16, ["nodes"])) : i("", !0)], 64))], 64)) : fe.value.mode === "dynamic" ? (T(), r(P(w), {
				key: 1,
				nodes: fe.value.nodes
			}, null, 8, ["nodes"])) : fe.value.mode === "text" ? (T(), a("pre", RE, N(fe.value.content), 1)) : (T(), a("div", _({ key: 3 }, y.value, { innerHTML: fe.value.content }), null, 16, zE))], 64)) : (T(), a("div", BE, [A(n.$slots, "placeholder", { node: t.node }, () => [
				s[0] ||= o("span", { class: "html-block-node__placeholder-bar" }, null, -1),
				s[1] ||= o("span", { class: "html-block-node__placeholder-bar w-4/5" }, null, -1),
				s[2] ||= o("span", { class: "html-block-node__placeholder-bar w-2/3" }, null, -1)
			], !0)]))]),
			_: 3
		}, 16, ["style", "data-markstream-viewport-pending"]));
	}
}), [["__scopeId", "data-v-08559f85"]]);
VE.install = (e) => {
	e.component(VE.__name, VE);
};
var HE = {
	dir: "auto",
	class: "paragraph-node"
}, UE = ["custom-id"], WE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "ParagraphNode",
	props: {
		node: {},
		customId: {},
		indexKey: {},
		customHtmlTags: {},
		parseOptions: {},
		customMarkdownIt: { type: Function }
	},
	setup(t) {
		let o = t, c = HC(() => o.customId), l = h("markstreamHtmlPolicy", void 0), u = h("markstreamFade", void 0), d = h("markstreamParseOptions", void 0), f = h("markstreamCustomMarkdownIt", void 0), p = h("markstreamNestedRendererProps", void 0), m = n(() => l?.value ?? "safe"), g = n(() => o.parseOptions ?? d?.value), v = n(() => o.customMarkdownIt ?? f?.value), y = n(() => o.customHtmlTags ?? p?.value?.customHtmlTags), b = n(() => {
			let e = p?.value ?? {};
			return Q(Z({}, e), {
				customId: o.customId ?? e.customId,
				customHtmlTags: y.value,
				parseOptions: g.value,
				customMarkdownIt: v.value,
				htmlPolicy: m.value
			});
		});
		function x(e) {
			return e.type === "text" && String(e.content ?? "").trim() === "";
		}
		let S = n(() => o.node.children.filter((e) => !x(e))), C = n(() => S.value.length > 0 && S.value.every((e) => e.type === "image" || function(e) {
			let t = function(e) {
				return e.type === "link" && Array.isArray(e.children) ? e.children.filter((e) => !x(e)) : [];
			}(e);
			return t.length === 1 && t[0]?.type === "image";
		}(e))), w = n(() => new Set(Zl(y.value))), E = n(() => {
			if (!C.value || S.value.length <= 1) return o.node.children;
			let e = [];
			for (let t = 0; t < o.node.children.length; t++) {
				let n = o.node.children[t];
				if (!x(n)) {
					e.push(n);
					continue;
				}
				let r = e.length > 0, i = o.node.children.slice(t + 1).some((e) => !x(e));
				r && i && e.push(Q(Z({}, n), {
					content: " ",
					raw: " "
				}));
			}
			return e;
		}), D = n(() => !1 === u?.value && !c.value.text), O = n(() => D.value ? hE(E.value) : null);
		function A(e, t) {
			return Z({
				node: e,
				"index-key": `${o.indexKey}-${t}`,
				"custom-id": o.customId,
				"custom-html-tags": y.value
			}, e.type === "reference" ? { "data-markstream-reference-id": String(e.id) } : {});
		}
		function j(e) {
			let t = e, n = String(t.type);
			if (c.value[n]) return null;
			let r = function(e) {
				if (!Array.isArray(e)) return "";
				let t = [];
				for (let n of e) {
					if (!n || typeof n != "object") return null;
					let e = j(n);
					if (e == null) return null;
					t.push(e);
				}
				return t.join("");
			}(t.children);
			if (r == null) return null;
			let i = [
				n,
				t.loading,
				r
			];
			switch (n) {
				case "text": return [
					...i,
					t.content,
					t.center
				].join("");
				case "inline_code": return [...i, t.code].join("");
				case "image": return [
					...i,
					t.src,
					t.alt,
					t.title
				].join("");
				case "link": return [
					...i,
					t.href,
					t.title,
					t.text,
					JSON.stringify(t.attrs ?? null)
				].join("");
				case "html_inline":
				case "html_block": return [
					...i,
					t.tag,
					t.content,
					t.autoClosed,
					JSON.stringify(t.attrs ?? null)
				].join("");
				case "emoji": return [
					...i,
					t.name,
					t.markup
				].join("");
				case "checkbox":
				case "checkbox_input": return [...i, t.checked].join("");
				case "math_inline": return [
					...i,
					t.content,
					t.markup
				].join("");
				case "reference":
				case "footnote_anchor":
				case "footnote_reference": return [...i, t.id].join("");
				case "hardbreak":
				case "emphasis":
				case "strong":
				case "strikethrough":
				case "highlight":
				case "insert":
				case "subscript":
				case "superscript": return i.join("");
				default: return null;
			}
		}
		let ee = /* @__PURE__ */ new Map(), te = n(() => Z({
			inline_code: _w,
			image: nT,
			link: rE,
			hardbreak: dE,
			emphasis: lE,
			strong: XT,
			strikethrough: QT,
			highlight: sE,
			insert: aE,
			subscript: JT,
			superscript: KT,
			html_inline: fw,
			html_block: VE,
			emoji: JC,
			checkbox: KC,
			math_inline: VT,
			checkbox_input: KC,
			reference: WT,
			footnote_anchor: TE,
			footnote_reference: $C,
			text: bT
		}, c.value)), ne = n(() => {
			let e = E.value;
			if (ee.size > e.length) for (let t of ee.keys()) t >= e.length && ee.delete(t);
			return e.map((e, t) => {
				let n = j(e), r = ee.get(t), i = n != null && r?.sig === n ? r.child : e;
				n == null ? ee.delete(t) : ee.set(t, {
					child: i,
					sig: n
				});
				let a = function(e) {
					if (e.type === "html_block" || e.type === "html_inline") {
						let t = String(e.tag ?? "").trim().toLowerCase() || eu(e.content);
						if (t && !w.value.has(t) && nu(e.content ?? e.raw, t)) {
							let t = String(e.content ?? e.raw ?? "");
							return {
								child: {
									type: "text",
									content: t,
									raw: t
								},
								component: bT,
								isCustomComponent: !1
							};
						}
					}
					return {
						child: e,
						component: te.value[e.type],
						isCustomComponent: !(!c.value[e.type] || RC(String(e.type)))
					};
				}(i);
				return Q(Z({}, a), {
					index: t,
					key: `${o.indexKey || "paragraph"}-${t}`,
					customAttrs: a.isCustomComponent ? ow(a.child, m.value) : void 0,
					hasSlotChildren: Array.isArray(a.child.children) && a.child.children.length > 0,
					slotContent: String(a.child.content ?? ""),
					originalChild: i
				});
			});
		});
		return (t, n) => (T(), a("p", HE, [O.value === null ? (T(!0), a(e, { key: 1 }, k(ne.value, (t) => {
			return T(), a(e, { key: t.key }, [C.value && x(t.originalChild) ? (T(), a(e, { key: 0 }, [s(N((n = t.originalChild, String((c = n.content) ?? ""))), 1)], 64)) : t.isCustomComponent ? (T(), r(M(t.component), _({
				key: 1,
				ref_for: !0
			}, t.customAttrs, {
				node: t.child,
				loading: t.child.loading,
				"index-key": t.key,
				"custom-id": o.customId,
				"custom-html-tags": y.value,
				"is-dark": b.value.isDark
			}), {
				default: ie(() => [t.hasSlotChildren ? (T(), r(P(rT), _({
					key: 0,
					ref_for: !0
				}, b.value, {
					nodes: t.child.children,
					"index-key": t.key,
					"batch-rendering": !1,
					"defer-nodes-until-visible": !1,
					"render-as-fragment": !0
				}), null, 16, ["nodes", "index-key"])) : t.slotContent ? (T(), r(P(rT), _({
					key: 1,
					ref_for: !0
				}, b.value, {
					content: t.slotContent,
					final: !t.child.loading,
					"index-key": `${t.key}-content`,
					"smooth-streaming": !1,
					"batch-rendering": !1,
					"defer-nodes-until-visible": !1,
					"render-as-fragment": !0
				}), null, 16, [
					"content",
					"final",
					"index-key"
				])) : i("", !0)]),
				_: 2
			}, 1040, [
				"node",
				"loading",
				"index-key",
				"custom-id",
				"custom-html-tags",
				"is-dark"
			])) : (T(), r(M(t.component), _({
				key: 2,
				ref_for: !0
			}, A(t.child, t.index)), null, 16))], 64);
			var n, c;
		}), 128)) : (T(), a("span", {
			key: 0,
			class: "text-node",
			"custom-id": o.customId
		}, N(O.value), 9, UE))]));
	}
}), [["__scopeId", "data-v-0498f5d7"]]);
WE.install = (e) => {
	e.component(WE.__name, WE);
};
var GE = { class: "table-node-wrapper" }, KE = ["aria-busy"], qE = { key: 0 }, JE = ["custom-id"], YE = ["aria-label", "onPointerdown"], XE = ["custom-id"], ZE = {
	key: 0,
	class: "table-node__loading",
	role: "status",
	"aria-live": "polite"
}, QE = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "TableNode",
	props: {
		node: {},
		indexKey: {},
		isDark: { type: Boolean },
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		customId: {},
		showTooltips: { type: Boolean }
	},
	emits: ["copy"],
	setup(s) {
		let l = s, u = n(() => {
			var e;
			return (e = l.node.loading) != null && e;
		}), d = n(() => l.node.rows ?? []), f = O(null), p = O([]), m = null, h = n(() => l.node.header.cells.length), g = n(() => p.value.some((e) => Number.isFinite(e) && e > 0)), _ = n(() => g.value ? p.value.map((e) => e > 0 ? { width: `${e}px` } : void 0) : []);
		E("markstreamShowTooltips", n(() => l.showTooltips)), E("markstreamFade", n(() => l.fade));
		let v = HC(() => l.customId), b = n(() => !!v.value.text), C = n(() => !!v.value.paragraph), w = /* @__PURE__ */ new WeakMap();
		function D(e) {
			let t = !1 === l.fade && !b.value, n = !C.value, r = w.get(e);
			if (r?.children === e.children && r.textFastPath === t && r.paragraphFastPath === n) return r.info;
			let i = mE(e.children, n, !0), a = {
				simpleChildren: i,
				plainText: i && t ? hE(i) : null
			};
			return w.set(e, {
				children: e.children,
				textFastPath: t,
				paragraphFastPath: n,
				info: a
			}), a;
		}
		function j(e) {
			if (!m) return;
			e.preventDefault();
			let t = m.startWidth + m.nextStartWidth, n = Math.min(48, Math.floor(t / 2)), r = Math.max(n, Math.min(t - n, Math.round(m.startWidth + e.clientX - m.startX))), i = [...m.widths];
			i[m.index] = r, i[m.index + 1] = t - r, p.value = i;
		}
		function M() {
			m &&= (window.removeEventListener("pointermove", j), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), null);
		}
		return I(h, () => {
			M(), p.value = [];
		}), S(M), (n, h) => (T(), a("div", GE, [o("table", {
			ref_key: "tableRef",
			ref: f,
			class: y(["table-node", { "table-node--loading": u.value }]),
			"aria-busy": u.value
		}, [
			g.value ? (T(), a("colgroup", qE, [(T(!0), a(e, null, k(s.node.header.cells, (e, t) => (T(), a("col", {
				key: t,
				style: x(_.value[t])
			}, null, 4))), 128))])) : i("", !0),
			o("thead", null, [o("tr", null, [(T(!0), a(e, null, k(s.node.header.cells, (e, t) => (T(), a("th", {
				key: t,
				dir: "auto",
				class: y([e.align === "right" ? "text-right" : e.align === "center" ? "text-center" : "text-left"])
			}, [D(e).plainText === null ? D(e).simpleChildren ? (T(), r(P(fE), {
				key: 1,
				nodes: D(e).simpleChildren,
				"custom-id": l.customId,
				"index-key": `table-th-${l.indexKey}-${t}`
			}, null, 8, [
				"nodes",
				"custom-id",
				"index-key"
			])) : (T(), r(P(KO), {
				key: 2,
				nodes: e.children,
				"index-key": `table-th-${l.indexKey}`,
				"custom-id": l.customId,
				typewriter: l.typewriter,
				fade: l.fade,
				"show-tooltips": l.showTooltips,
				onCopy: h[0] ||= (e) => n.$emit("copy", e)
			}, null, 8, [
				"nodes",
				"index-key",
				"custom-id",
				"typewriter",
				"fade",
				"show-tooltips"
			])) : (T(), a("span", {
				key: 0,
				class: "text-node",
				"custom-id": l.customId
			}, N(D(e).plainText), 9, JE)), t < s.node.header.cells.length - 1 ? (T(), a("button", {
				key: 3,
				type: "button",
				class: "table-node__resize-handle",
				"aria-label": `Resize columns ${t + 1} and ${t + 2}`,
				onPointerdown: (e) => function(e, t) {
					if (t.button !== 0) return;
					let n = function() {
						let e = f.value?.querySelectorAll("thead th");
						return Array.from(e ?? [], (e) => Math.round(e.getBoundingClientRect().width));
					}(), r = n[e], i = n[e + 1];
					r && i && (t.preventDefault(), m = {
						index: e,
						startX: t.clientX,
						startWidth: r,
						nextStartWidth: i,
						widths: n
					}, p.value = n, window.addEventListener("pointermove", j), window.addEventListener("pointerup", M), window.addEventListener("pointercancel", M));
				}(t, e)
			}, null, 40, YE)) : i("", !0)], 2))), 128))])]),
			o("tbody", null, [(T(!0), a(e, null, k(d.value, (t, i) => (T(), a("tr", { key: i }, [(T(!0), a(e, null, k(t.cells, (e, t) => (T(), a("td", {
				key: t,
				class: y([e.align === "right" ? "text-right" : e.align === "center" ? "text-center" : "text-left"]),
				dir: "auto"
			}, [D(e).plainText === null ? D(e).simpleChildren ? (T(), r(P(fE), {
				key: 1,
				nodes: D(e).simpleChildren,
				"custom-id": l.customId,
				"index-key": `table-td-${l.indexKey}-${i}-${t}`
			}, null, 8, [
				"nodes",
				"custom-id",
				"index-key"
			])) : (T(), r(P(KO), {
				key: 2,
				nodes: e.children,
				"index-key": `table-td-${l.indexKey}`,
				"custom-id": l.customId,
				typewriter: l.typewriter,
				fade: l.fade,
				"show-tooltips": l.showTooltips,
				onCopy: h[1] ||= (e) => n.$emit("copy", e)
			}, null, 8, [
				"nodes",
				"index-key",
				"custom-id",
				"typewriter",
				"fade",
				"show-tooltips"
			])) : (T(), a("span", {
				key: 0,
				class: "text-node",
				"custom-id": l.customId
			}, N(D(e).plainText), 9, XE))], 2))), 128))]))), 128))])
		], 10, KE), c(t, { name: "table-node-fade" }, {
			default: ie(() => [u.value ? (T(), a("div", ZE, [A(n.$slots, "loading", { isLoading: u.value }, () => [h[2] ||= o("span", {
				class: "table-node__spinner animate-spin",
				"aria-hidden": "true"
			}, null, -1), h[3] ||= o("span", { class: "sr-only" }, "Loading", -1)], !0)])) : i("", !0)]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-cd7fd3ec"]]);
QE.install = (e) => {
	e.component(QE.__name, QE);
};
var $E = { class: "hr-node" }, eD = /* @__PURE__ */ $({}, [["render", function(e, t) {
	return T(), a("hr", $E);
}], ["__scopeId", "data-v-39b2349c"]]);
eD.install = (e) => {
	e.component(eD.__name, eD);
};
var tD = { class: "unknown-node" }, nD = /* @__PURE__ */ u({
	__name: "FallbackComponent",
	props: { node: {} },
	setup: (e) => (t, n) => (T(), a("div", tD, N(e.node.raw), 1))
}), rD = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "VmrContainerNode",
	props: {
		node: {},
		indexKey: {},
		isDark: { type: Boolean },
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		customId: {}
	},
	setup(t) {
		let i = t, o = n(() => `vmr-container vmr-container-${i.node.name}`), s = HC(() => i.customId), c = n(() => Z({
			text: bT,
			paragraph: WE,
			heading: jE,
			inline_code: _w,
			link: rE,
			image: nT,
			strong: XT,
			emphasis: lE,
			strikethrough: QT,
			insert: aE,
			subscript: JT,
			superscript: KT,
			checkbox: KC,
			checkbox_input: KC,
			hardbreak: dE,
			math_inline: VT,
			reference: WT,
			list: LE,
			math_block: HT,
			table: QE
		}, s.value));
		return (n, s) => (T(), a("div", _({ class: o.value }, t.node.attrs), [(T(!0), a(e, null, k(t.node.children, (e, n) => {
			return T(), r(M((a = e.type, c.value[a] || nD)), {
				key: `${t.indexKey || "vmr-container"}-${n}`,
				"custom-id": i.customId,
				node: e,
				"index-key": `${t.indexKey || "vmr-container"}-${n}`,
				typewriter: i.typewriter,
				fade: i.fade,
				"data-markstream-reference-id": e.type === "reference" ? String(e.id) : void 0
			}, null, 8, [
				"custom-id",
				"node",
				"index-key",
				"typewriter",
				"fade",
				"data-markstream-reference-id"
			]);
			var a;
		}), 128))], 16));
	}
}), [["__scopeId", "data-v-672fe0a7"]]);
rD.install = (e) => {
	e.component(rD.__name, rD);
};
var iD = "__MARKSTREAM_VUE_HEIGHT_ESTIMATION_EXPERIMENT__", aD = [
	"diff ",
	"index ",
	"--- ",
	"+++ ",
	"@@ "
], oD = (() => {
	let e = globalThis;
	if (e[iD]) return e[iD];
	let t = {
		configs: {},
		controllers: {},
		revision: ee(0),
		preparedCache: /* @__PURE__ */ new Map(),
		blockEstimateCache: /* @__PURE__ */ new Map()
	};
	return e[iD] = t, t;
})(), sD = null, cD = null, lD = null;
function uD() {
	return cD || typeof window > "u" ? null : (lD ||= import("./layout-DQD0MzUW.js").then((e) => (cD = e, oD.revision.value++, e)).catch(() => null), lD.then(() => {}));
}
var dD = oD.revision;
function fD(e) {
	var t;
	return e && (t = oD.configs[e]) != null ? t : null;
}
function pD(e, t) {
	let n = Number.parseFloat(String(e ?? ""));
	return Number.isFinite(n) && n > 0 ? n : t;
}
function mD(e) {
	return e?.type === "text" || e?.type === "emoji" || e?.type === "hardbreak";
}
function hD(e) {
	if (!Array.isArray(e) || e.length === 0) return null;
	let t = "";
	for (let n of e) {
		if (!mD(n)) return null;
		n.type === "text" ? t += String(n.content ?? "") : n.type === "emoji" ? t += String(n.name ?? n.raw ?? "") : n.type === "hardbreak" && (t += "\n");
	}
	return t.length > 0 ? t : null;
}
function gD(e, t, n) {
	if (!e || !Number.isFinite(t) || t <= 0 || !function() {
		if (sD != null) return sD;
		if (typeof document > "u") return !1;
		try {
			let e = document.createElement("canvas");
			return sD = !!e.getContext?.call(e, "2d"), sD;
		} catch {
			return sD = !1, !1;
		}
	}()) return null;
	let r = cD;
	if (!r) return uD(), null;
	try {
		let i = Math.round(100 * t) / 100, a = [
			n.whiteSpace ?? "pre-wrap",
			n.font,
			n.lineHeight,
			n.wrapperOverhead,
			n.widthAdjustment,
			i,
			e
		].join("\0"), o = oD.blockEstimateCache.get(a);
		if (o) return oD.blockEstimateCache.delete(a), oD.blockEstimateCache.set(a, o), {
			kind: "simple-text",
			height: o.height,
			contentHeight: o.contentHeight
		};
		let s = n.whiteSpace ?? "pre-wrap", c = function(e, t, n, r) {
			let i = `${r}\0${n}\0${t}`, a = oD.preparedCache.get(i);
			if (a) return oD.preparedCache.delete(i), oD.preparedCache.set(i, a), a.prepared;
			let o = e.prepare(t, n, { whiteSpace: r });
			for (oD.preparedCache.set(i, { prepared: o }); oD.preparedCache.size > 240;) {
				let e = oD.preparedCache.keys().next().value;
				if (!e) break;
				oD.preparedCache.delete(e);
			}
			return o;
		}(r, e, n.font, s), l = Math.max(24, i - n.widthAdjustment), u = r.layout(c, l, n.lineHeight), d = Math.max(n.lineHeight, u.height), f = Math.max(n.lineHeight, Math.round(d + n.wrapperOverhead));
		for (oD.blockEstimateCache.set(a, {
			height: f,
			contentHeight: Math.round(d)
		}); oD.blockEstimateCache.size > 4e3;) {
			let e = oD.blockEstimateCache.keys().next().value;
			if (!e) break;
			oD.blockEstimateCache.delete(e);
		}
		return {
			kind: "simple-text",
			height: f,
			contentHeight: Math.round(d)
		};
	} catch {
		return null;
	}
}
function _D(e, t, n) {
	if (!n || !e || !Number.isFinite(t) || t <= 0) return null;
	if (e.type === "paragraph") {
		let r = hD(e.children);
		return r && n.paragraph ? gD(r, t, n.paragraph) : null;
	}
	if (e.type === "heading") {
		let r = Number(e.level || 0), i = hD(e.children), a = n.headings[r];
		return i && a ? gD(i, t, a) : null;
	}
	if (e.type === "list_item") {
		let r = Array.isArray(e.children) ? e.children : [];
		if (r.length !== 1 || r[0]?.type !== "paragraph" || !n.listItem) return null;
		let i = hD(r[0]?.children);
		return i ? gD(i, t, n.listItem) : null;
	}
	if (e.type === "list") {
		let r = Array.isArray(e.items) ? e.items : [];
		if (!r.length) return null;
		let i = Math.max(0, n.listWrapperOverhead);
		for (let e of r) {
			let r = _D(e, t, n);
			if (!r) return null;
			i += r.height;
		}
		return {
			kind: "simple-text",
			height: Math.max(1, Math.round(i)),
			contentHeight: Math.max(1, Math.round(i))
		};
	}
	return null;
}
function vD(e) {
	if (!e) return 1;
	let t = String(e).split(/\r\n|\n|\r/);
	return Math.max(1, t.length);
}
function yD(e, t) {
	let n = String(e ?? "");
	return t ? n : n.replace(/\r\n$|\n$|\r$/, "");
}
function bD(e, t) {
	return e.diff ? ST({ diffStyle: t }) ? function(e) {
		let t = yD(e.raw);
		if (t) {
			let n = t.split(/\r?\n/);
			return e.originalCode != null || e.updatedCode != null ? Math.max(1, n.filter((e) => !aD.some((t) => e.startsWith(t))).length) : Math.max(1, n.length);
		}
		return vD(yD(e.originalCode)) + vD(yD(e.updatedCode));
	}(e) : function(e) {
		let t = e.originalCode, n = e.updatedCode;
		if (t != null || n != null) return Math.max(vD(yD(t)), vD(yD(n)));
		let r = yD(e.code).split(/\r?\n/), i = 0, a = 0;
		for (let e of r) e.startsWith("+") && !e.startsWith("+++") ? a++ : e.startsWith("-") && !e.startsWith("---") ? i++ : (i++, a++);
		return Math.max(1, i, a);
	}(e) : vD(yD(e.code, !0 === e.loading));
}
function xD(e, t, n) {
	return Math.max(1, Math.ceil(function(e, t) {
		let n = 0;
		for (let r of e) n += r === "	" ? t - n % t : r >= "ᄀ" ? 2 : 1;
		return n;
	}(e, n) / t));
}
function SD(e, t, n, r, i, a) {
	let o = e / (a ? 2 : 1), s = i.codeBlockOptions?.padding == null ? t : r.padding, c = i.showLineNumbers ?? !0 !== i.codeBlockOptions?.disableLineNumbers, l = Math.max(2, String(Math.max(1, n)).length) * t, u = c ? 3 * t + l + 2 : 0;
	return Math.max(1, Math.floor((o - u - 2 * s) / t));
}
function CD(e) {
	return e ? `${e.fontStyle || "normal"} ${e.fontWeight || "400"} ${e.fontSize || "16px"} ${e.fontFamily || "sans-serif"}` : "";
}
function wD(e, t, n = "pre-wrap") {
	if (!e || !t || typeof window > "u") return null;
	let r = window.getComputedStyle(t), i = e.offsetHeight, a = pD(r.lineHeight, 1.5 * pD(r.fontSize, 16)), o = e.getBoundingClientRect().width, s = t.getBoundingClientRect().width;
	return {
		font: CD(r),
		lineHeight: a,
		wrapperOverhead: Math.max(0, i - a),
		widthAdjustment: Math.max(0, o - s),
		whiteSpace: n
	};
}
var TD = /* @__PURE__ */ new Set([
	"node",
	"key",
	"ref",
	"ctx",
	"renderNode",
	"indexKey",
	"__proto__",
	"prototype",
	"constructor"
]);
function ED(e, t = {}) {
	let n = {}, r = new Set(t.omit ?? []);
	if (!e || typeof e != "object") return n;
	let i = Object.getOwnPropertyDescriptors(e);
	for (let [e, t] of Object.entries(i)) TD.has(e) || r.has(e) || t.enumerable && "value" in t && (n[e] = t.value);
	return n;
}
function DD(e, t) {
	let n = t.trim().toLowerCase();
	if (n) for (let t of [
		n,
		Ax(n),
		QS(n),
		n === "d2lang" ? "d2" : ""
	]) {
		let n = t && e[t];
		if (n) return n;
	}
}
function OD(e, t, n, r) {
	let i = function(e) {
		return Math.max(0, Math.ceil(e.scrollHeight || 0) - Math.ceil(e.clientHeight || 0));
	}(e), a = function(e, t) {
		return Number.isFinite(e) ? Math.min(Math.max(0, e), t) : 0;
	}(n, i);
	if (!r.isReverseFlexScrollRoot(e)) return void (e.scrollTop = a);
	let o = Math.max(0, i - a), s = [-o, o], c = s[0], l = Infinity;
	for (let n of s) {
		e.scrollTop = n;
		let i = r.getNormalizedScrollTop(e, t, !1), o = Math.abs(i - a);
		o < l && (l = o, c = n);
	}
	e.scrollTop = c;
	let u = r.epsilonPx ?? 2;
	Math.abs(r.getNormalizedScrollTop(e, t, !1) - a) > u && (e.scrollTop = c);
}
function kD(e, t) {
	let n = 0, r = null, i = null, a = () => {
		let t = i;
		i = null, r = null, t && (n = Date.now(), e(...t));
	};
	return function(...o) {
		let s = Date.now(), c = t - (s - n);
		i = o, c <= 0 ? (r &&= (clearTimeout(r), null), n = s, i = null, e(...o)) : r ||= setTimeout(a, c);
	};
}
function AD(e) {
	return e === "simple" ? "simple" : !0 === e || e === "true" || e === "precise" ? "precise" : "off";
}
function jD(e) {
	return AD(e) !== "off";
}
var MD = /* @__PURE__ */ Symbol("MarkstreamMathBlockMinHeightCache");
function ND() {
	return h(MD, null);
}
var PD = /* @__PURE__ */ new Set([
	"text",
	"inline_code",
	"emoji",
	"footnote_reference"
]), FD = /* @__PURE__ */ new Set([
	"strong",
	"emphasis",
	"strikethrough",
	"highlight",
	"insert",
	"subscript",
	"superscript",
	"link"
]);
function ID(e) {
	let t = Number(e);
	return !Number.isFinite(t) || t <= 0 ? -1 : Math.round(t / 32);
}
function LD(e, t, n, r = 22) {
	let i = String(e ?? "");
	if (!i) return n;
	let a = Math.max(18, Math.floor(Math.max(320, t) / 8)), o = i.split(/\r?\n/).length, s = Math.ceil(i.length / a);
	return Math.max(n, Math.ceil(Math.max(1, o, s) * r + 12));
}
function RD(e) {
	if (!e || typeof e != "object") return !1;
	let t = e, n = String(t.type ?? "");
	if (PD.has(n)) return !0;
	if (!FD.has(n)) return !1;
	let r = t.children;
	return !Array.isArray(r) || !r.length || r.every(RD);
}
function zD(e) {
	if (!e || typeof e != "object") return "";
	let t = e, n = String(t.type ?? "");
	if (n === "text") return String(t.content ?? t.raw ?? "");
	if (n === "inline_code") return String(t.code ?? t.content ?? t.raw ?? "");
	if (n === "emoji") return String(t.name ?? t.raw ?? "");
	if (typeof t.text == "string") return t.text;
	let r = [];
	for (let e of [
		"children",
		"items",
		"cells",
		"rows"
	]) {
		let n = t[e];
		if (Array.isArray(n)) {
			let e = n.map(zD).filter(Boolean).join(" ");
			e && r.push(e);
		}
	}
	return r.join(" ").replace(/\s+/g, " ").trim();
}
function BD(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return t.type === "inline_code" || [
		"children",
		"items",
		"cells",
		"rows"
	].some((e) => {
		let n = t[e];
		return Array.isArray(n) && n.some(BD);
	});
}
function VD(e, t) {
	if (!e) return 30;
	let n = Math.max(18, Math.floor(Math.max(320, t) / 8)), r = e.split(/\r?\n/).length, i = Math.ceil(e.length / n);
	return 30 + 26 * Math.max(0, Math.max(1, r, i) - 1);
}
function HD(e, t) {
	if (!e || typeof e != "object") return 32;
	let n = e, r = String(n.type ?? ""), i = Number.isFinite(t) && t > 0 ? t : 640;
	switch (r) {
		case "heading": return function(e) {
			let t = Number(e.level ?? e.depth);
			return t >= 4 ? 20 : t === 3 ? 30 : t === 2 ? 32 : 44;
		}(n);
		case "paragraph": return function(e, t) {
			let n = String(e ?? "");
			if (!n) return 28;
			let r = Math.max(18, Math.floor(Math.max(320, t) / 8)), i = n.split(/\r?\n/).length, a = Math.ceil(n.length / r);
			return Math.max(1, i, a) <= 1 ? 28 : LD(n, t, 34);
		}(String(n.raw ?? n.content ?? ""), i);
		case "list": return function(e, t) {
			let n = Array.isArray(e.items) ? e.items : [];
			if (!n.length) return 48;
			let r = Math.max(48, 30 * n.length + 12), i = 12;
			for (let e of n) i += VD(zD(e) || String(e.raw ?? ""), t);
			let a = Math.max(0, i - r);
			if (n.length > 20) {
				let e = Math.round(2.4 * n.length);
				return Math.round(r + Math.max(e, Math.min(a, 3 * n.length)));
			}
			if (a <= 0) return r;
			let o = n.length > 8 ? 8 * n.length : a;
			return Math.round(r + Math.min(a, o));
		}(n, i);
		case "list_item": return LD(String(n.raw ?? n.content ?? ""), i, 34);
		case "blockquote": return LD(String(n.raw ?? n.content ?? ""), i, 56);
		case "table": return function(e, t) {
			let n = [...e.header ? [e.header] : [], ...Array.isArray(e.rows) ? e.rows : []];
			if (!n.length) {
				let t = Array.isArray(e.children) ? e.children.length : 3;
				return Math.max(120, 38 * t + 48);
			}
			return Math.max(120, Math.round(4 + n.reduce((e, n) => e + function(e, t) {
				let n = Math.max(1, e.length), r = Math.max(80, (t - 32) / n), i = Math.max(10, Math.floor(r / 8)), a = Math.max(1, ...e.map((e) => {
					let t = zD(e) || String(e?.raw ?? "");
					return Math.ceil(t.length / i) || 1;
				}));
				return 54 + 34 * Math.max(0, a - 1) + (n <= 3 && e.some(BD) ? 14 : 0);
			}(function(e) {
				var t;
				return Array.isArray(e?.cells) && (t = e.cells) != null ? t : [];
			}(n), t), 0)));
		}(n, i);
		case "code_block": {
			let e = String(n.language ?? "").trim().toLowerCase(), t = String(n.code ?? n.raw ?? "");
			return e === "mermaid" ? gC(pC(t)) : e === "infographic" ? vC(mC(t)) : LD(t, i, 96, 20);
		}
		case "math_block": return 72;
		case "image": return 220;
		case "admonition":
		case "vmr_container":
		case "html_block": return function(e, t) {
			let n = e.match(/^\s*<details\b([^>]*)>/i);
			return n && !/(?:^|\s)open(?:\s|=|$)/i.test(n[1] ?? "") ? LD((e.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i)?.[1])?.replace(/<[^>]*>/g, "").trim() || "Details", t, 28, 28) : LD(e, t, 96);
		}(String(n.raw ?? n.content ?? ""), i);
		case "thematic_break": return 24;
		default: return LD(String(n.raw ?? n.content ?? ""), i, 40);
	}
}
function UD(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
var WD = /* @__PURE__ */ new WeakMap();
function GD(e, t, n) {
	let r = e;
	if (n.has(r)) return n.get(r);
	let i = String(e.type).trim().toLowerCase();
	if (t[i]) return n.set(r, !0), !0;
	if (i === "code_block") {
		let i = String(e.language ?? "").trim().toLowerCase();
		if (i && DD(t, i)) return n.set(r, !0), !0;
	}
	let a = e;
	n.set(r, !1);
	let o = Object.values(a).some((e) => Array.isArray(e) ? e.some((e) => sO(e) && GD(e, t, n)) : sO(e) && GD(e, t, n));
	return n.set(r, o), o;
}
var KD = [
	"total",
	"cacheHits",
	"appendHits",
	"tailHits",
	"fullParses",
	"chunkedParses"
], qD = [
	"tokenCloneMs",
	"processTokensInputTokens",
	"processTokensReusedTopLevelNodes",
	"processTokensMs",
	"safeMarkdownMs",
	"tokenizeMs",
	"htmlBlockPassesMs",
	"parseMarkdownToStructureTotalMs"
], JD = /* @__PURE__ */ new Set([
	"attrs",
	"data",
	"items",
	"header",
	"payload",
	"props",
	"rows",
	"cells",
	"term",
	"definition",
	"sourceMap"
]), YD = [
	"raw",
	"content",
	"code",
	"originalCode",
	"updatedCode"
], XD = /* @__PURE__ */ new WeakMap(), ZD = /* @__PURE__ */ new WeakMap(), QD = 1;
function $D() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
function eO(e) {
	let t = e.stream;
	return t && typeof t.stats == "function" ? t.stats() : null;
}
function tO(e) {
	if (typeof e != "object" && typeof e != "function" || e === null) return "";
	let t = e, n = XD.get(t);
	return n || (n = QD++, XD.set(t, n)), String(n);
}
function nO(e, t, n, r = {}) {
	let i = !1 !== r.includeFinal, a = {
		md: tO(t),
		customMarkdownIt: tO(n),
		requireClosingStrong: !0 === e.requireClosingStrong,
		customHtmlTags: e.customHtmlTags ?? [],
		includeSourceMap: !0 === e.includeSourceMap,
		streamParse: e.streamParse ?? "auto",
		validateLink: tO(e.validateLink),
		preTransformTokens: tO(e.preTransformTokens),
		postTransformTokens: tO(e.postTransformTokens),
		postTransformNodes: tO(e.postTransformNodes)
	};
	return i && (a.final = !0 === e.final), JSON.stringify(a);
}
function rO(e) {
	let t = e.length;
	for (; t > 0 && e.charCodeAt(t - 1) === 10;) --t;
	let n = e.lastIndexOf("\n", t - 1) + 1;
	return e.slice(n, t).trim();
}
function iO(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0).toString(36);
}
function aO(e) {
	let t = String(e ?? "");
	return `${t.length}:${iO(t)}`;
}
function oO(e, t = /* @__PURE__ */ new WeakMap(), n = 0) {
	if (e == null || typeof e == "number" || typeof e == "boolean") return String(e);
	if (typeof e == "string") return `s:${function(e) {
		return e.length <= 8192 ? aO(e) : `${e.length}:${iO(e.slice(0, 8192))}:truncated`;
	}(e)}`;
	if (typeof e == "function") return `fn:${tO(e)}`;
	if (typeof e != "object") return typeof e;
	let r = e, i = t.get(r);
	if (i) return `cycle:${i}`;
	if (n >= 6) return `object:${tO(r)}`;
	let a = tO(r);
	if (t.set(r, a), Array.isArray(e)) {
		let r = e.slice(0, 200);
		return `a:${e.length}:${r.map((e) => oO(e, t, n + 1)).join(",")}`;
	}
	if (typeof e == "object") {
		let r = e, i = Object.keys(r).sort(), a = i.slice(0, 80);
		return `o:${i.length}:${a.map((e) => `${e}:${oO(r[e], t, n + 1)}`).join(";")}`;
	}
	return typeof e;
}
function sO(e) {
	return typeof e == "object" && !!e && typeof e.type == "string" && typeof e.raw == "string";
}
function cO(e, t = /* @__PURE__ */ new WeakMap(), n = 0) {
	return Array.isArray(e) ? `a:${e.length}:${e.slice(0, 200).map((e) => sO(e) ? dO(e, t, n + 1) : cO(e, t, n + 1)).join(",")}` : sO(e) ? dO(e, t, n) : oO(e, t, n);
}
function lO(e, t, n) {
	return Object.keys(e).sort().filter((e) => e !== "children" && !YD.includes(e)).map((r) => {
		let i = e[r];
		return typeof i == "string" ? `${r}=s:${aO(i)}` : typeof i == "number" || typeof i == "boolean" || i == null ? `${r}=${String(i)}` : typeof i == "function" ? `${r}=fn:${tO(i)}` : JD.has(r) && (Array.isArray(i) || typeof i == "object") ? `${r}=${cO(i, t, n + 1)}` : i && typeof i == "object" ? `${r}=object:${tO(i)}` : "";
	}).filter(Boolean).join(";");
}
function uO(e) {
	return YD.map((t) => {
		let n = e[t];
		return typeof n == "string" ? `${t}=s:${aO(n)}` : "";
	}).filter(Boolean).join(";");
}
function dO(e, t = /* @__PURE__ */ new WeakMap(), n = 0) {
	let r = ZD.get(e);
	if (r) return r;
	let i = e, a = t.get(i);
	if (a) return `node-cycle:${a}`;
	if (n >= 6) return `node:${e.type}:${tO(i)}`;
	let o = tO(i);
	t.set(i, o);
	let s = function(e, t, n) {
		let r = e, i = Array.isArray(r.children) ? r.children : [], a = i.length ? i.slice(0, 200).map((e) => dO(e, t, n + 1)).join("|") : "";
		return [
			e.type,
			uO(r),
			lO(r, t, n),
			i.length,
			a
		].join(":");
	}(e, t, n);
	return ZD.set(i, s), s;
}
function fO(e, t) {
	return dO(e) === dO(t);
}
function pO(e, t, n) {
	let r = $D(), i = t === "stabilizeSignatureMs" ? "stabilizeSignatureCallCount" : "primeSignatureCallCount";
	try {
		return n();
	} finally {
		e[t] += $D() - r, e[i] += 1, e.signatureMs = e.stabilizeSignatureMs + e.primeSignatureMs, e.signatureCallCount = e.stabilizeSignatureCallCount + e.primeSignatureCallCount;
	}
}
function mO(e, t, n) {
	return pO(t, n, () => dO(e));
}
function hO(e, t, n) {
	return mO(e, n, "stabilizeSignatureMs") === mO(t, n, "stabilizeSignatureMs");
}
function gO(e) {
	return {
		reusedNodeCount: 0,
		dirtyStartIndex: e > 0 ? 0 : -1,
		stablePrefixNodeCount: 0,
		dirtyTailNodeCount: e
	};
}
function _O(e, t, n) {
	return e < 0 ? 0 : Math.max(t.length, n.length) - e;
}
function vO(e) {
	return !0 === e.__markstreamHasCustomParserExtensions || function(e) {
		return Number(e.__markstreamRegisteredPluginCount ?? 0) > 0;
	}(e);
}
function yO(e, t) {
	return e.length === t.length && e === t;
}
function bO(e, t, n = 0) {
	if (n >= 4) return null;
	if (e.type !== t.type) return !1;
	let r = e, i = t, a = Object.keys(r).filter((e) => e !== "type" && e !== "children").sort(), o = Object.keys(i).filter((e) => e !== "type" && e !== "children").sort();
	if (a.length !== o.length) return !1;
	for (let e = 0; e < a.length; e++) {
		let t = a[e];
		if (t !== o[e]) return !1;
		let n = r[t], s = i[t];
		if (typeof n != typeof s) return !1;
		if (typeof n != "string") {
			if (typeof n != "number" && typeof n != "boolean" && n != null) return null;
			if (!Object.is(n, s)) return !1;
		} else if (typeof s != "string" || !yO(n, s)) return !1;
	}
	let s = Object.prototype.hasOwnProperty.call(r, "children");
	if (s !== Object.prototype.hasOwnProperty.call(i, "children")) return !1;
	if (!s) return !0;
	let c = r.children, l = i.children;
	if (!Array.isArray(c) || !Array.isArray(l)) return null;
	if (c.length !== l.length) return !1;
	for (let e = 0; e < c.length; e++) {
		let t = c[e], r = l[e];
		if (!sO(t) || !sO(r)) return null;
		let i = bO(t, r, n + 1);
		if (i == null) return null;
		if (!i) return !1;
	}
	return !0;
}
function xO(e, t, n = 0) {
	if (e === t || e.type !== t.type || n >= 6) return;
	let r = e, i = t;
	for (let e of [
		"children",
		"items",
		"rows",
		"cells"
	]) {
		let t = r[e], a = i[e];
		if (!Array.isArray(t) || !Array.isArray(a)) continue;
		let o = Math.min(t.length, a.length);
		for (let e = 0; e < o; e++) {
			let r = t[e], i = a[e];
			r !== i && sO(r) && sO(i) && (!0 === bO(r, i) ? a[e] = r : xO(r, i, n + 1));
		}
	}
}
function SO(e, t) {
	return !e || !t ? !1 : e === t ? !0 : e.type === t.type ? bO(e, t) ?? fO(e, t) : !1;
}
function CO(e, t, n) {
	if (!e || !t) return !1;
	if (e === t) return !0;
	if (e.type !== t.type) return !1;
	let r = null;
	return pO(n, "stabilizeSignatureMs", () => {
		r = bO(e, t);
	}), r ?? hO(e, t, n);
}
function wO(e, t) {
	let n = {};
	for (let r of KD) {
		let i = e[r], a = t?.[r];
		typeof i == "number" && (n[r] = i - (typeof a == "number" ? a : 0));
	}
	return n;
}
function TO(e, t) {
	let r = px(t.instanceMsgId), i = /* @__PURE__ */ new Map(), a = t.smoothStreamingEnabled ?? n(() => !1), o = O(t.renderContent.value), s = [], c = "", l = "", u = "", d = !1, f = "", p = /* @__PURE__ */ new WeakMap(), m = function() {
		let e = "", t = 0, n = !1, r = !1, i = !1, a = !1;
		function o() {
			e = "", t = 0, n = !1, r = !1, i = !1, a = !1;
		}
		function s(e) {
			let o = !1;
			for (let s = 0; s < e.length; s++) {
				let c = e.charCodeAt(s);
				if (c === 10 || c === 13) {
					let e = c === 10 && a;
					a = c === 13, n = !1, e || (i || (r = !1, t = 0), i = !1);
					continue;
				}
				a = !1;
				let l = c === 9 || c === 32;
				if (l || (i = !0, r && (o = !0)), t) {
					if (t !== 1) l || (c === 58 ? (o = !0, r = !0) : t = +(c === 91));
					else {
						if (n) {
							n = !1;
							continue;
						}
						if (c === 92) {
							n = !0;
							continue;
						}
						c === 93 && (t = 2);
					}
				} else c === 91 && (t = 1);
			}
			return o;
		}
		return (t, n) => {
			if (!t || !n.startsWith(t) || n.length <= t.length) return o(), [!0, 0];
			let r = 0;
			e !== t && (o(), s(t), r = t.length);
			let i = n.slice(t.length), a = s(i);
			return e = n, [a, r + i.length];
		};
	}(), h, _ = 0, v = 0, y = $D(), b = -1, x = 0;
	function S(e) {
		b = Number.isInteger(e) ? e : 0, x += 1;
	}
	function C() {
		h &&= (clearTimeout(h), void 0);
	}
	function T() {
		C();
		let e = t.renderContent.value;
		o.value !== e && (o.value = e), y = $D();
	}
	I([
		t.renderContent,
		t.effectiveFinal,
		a
	], ([t, n, r]) => {
		o.value !== t && (!r || n || function(e, t) {
			if (!e && t || t.length <= 80 || t.length < e.length || !t.startsWith(e)) return !0;
			let n = t.slice(e.length);
			return !(!n || !function(e) {
				let t = function(e) {
					return e.includes("|") ? e.replace(/^\|/, "").replace(/\|$/, "").split("|") : [];
				}(e);
				return t.length >= 2 && t.every((e) => {
					let t = e.trim();
					return t.length >= 1 && t.replace(/^:/, "").replace(/:$/, "").split("").every((e) => e === "-");
				});
			}(rO(t)) && (r = t, i = rO(r), !(/^={3,}$/.test(i) || /^-{3,}$/.test(i) || n.includes("\n\n") || /(?:^|\n)(?:#{1,6}\s|[-+*]\s+|\d+[.)]\s+|>\s*|`{3,}|~{3,})/.test(n))));
			var r, i;
		}(o.value, t) ? T() : function() {
			if (v += 1, h) return;
			let t = Math.max(0, function(e) {
				let t = e.parseCoalesceMs;
				return typeof t == "number" && Number.isFinite(t) && t >= 0 ? t : 80;
			}(e) - ($D() - y));
			t <= 0 ? T() : h = setTimeout(T, t);
		}());
	}, {
		flush: "sync",
		immediate: !0
	}), w(C);
	let E = n(() => {
		var n;
		return Ql(e.customHtmlTags, e.parseOptions?.customHtmlTags, (n = t.customComponentsMap?.value ?? {}, Object.entries(n).map(([e, t]) => {
			let n = Xl(e);
			return t == null || !n || RC(n) || bl.has(n) || Cl.has(n) ? "" : n;
		}).filter(Boolean)));
	}), D = n(() => {
		let { key: e, tags: n } = $l(E.value);
		if (!e) return r;
		let a = i.get(e);
		if (a) return a;
		let o = px(t.instanceMsgId, { customHtmlTags: n });
		return i.set(e, o), o;
	}), k = n(() => {
		let t = D.value;
		if (!e.customMarkdownIt) return t;
		let n = e.customMarkdownIt(t);
		return t.__markstreamHasCustomParserExtensions = !0, n.__markstreamHasCustomParserExtensions = !0, n;
	}), A = n(() => {
		var n;
		let r = e.parseOptions ?? {}, i = t.effectiveFinal.value, a = E.value, o = i != null, s = a.length > 0;
		return o || s || r.streamParse == null ? Z(Z(Q(Z({}, r), { streamParse: (n = r.streamParse) == null || n }), o ? { final: i } : {}), s ? { customHtmlTags: a } : {}) : r;
	}), j = n(() => new Set((A.value.customHtmlTags ?? []).map((e) => String(e).trim().toLowerCase()).filter(Boolean))), M = n(() => nO(A.value, k.value, e.customMarkdownIt, { includeFinal: !0 })), ee = n(() => nO(A.value, k.value, e.customMarkdownIt, { includeFinal: !1 }));
	return I([M, ee], ([e, t], [n, r]) => {
		n && (e === n && t === r || (T(), t !== r && (s = [], u = "")));
	}, { flush: "sync" }), {
		effectiveCustomHtmlTags: E,
		effectiveCustomHtmlTagsSet: j,
		mdBase: D,
		mdInstance: k,
		mergedParseOptions: A,
		getParsedNodesDirtyStartIndex: () => b,
		getParsedNodesRevision: () => x,
		parsedNodes: n(() => {
			if (e.nodes?.length) return s = [], u = "", S(0), g(e.nodes.slice());
			let n = o.value;
			if (!n) return s = [], u = "", S(-1), [];
			let r = t.debugPerformanceEnabled.value, i = r ? $D() : 0, a = k.value, h = M.value, y = ee.value;
			c && h !== c && function(e) {
				var t, n;
				(n = (t = e.stream)?.reset) == null || n.call(t);
			}(a), l && y !== l && (s = [], u = "");
			let x = t.customComponentsMap?.value ?? {}, C = function(e) {
				let t = e, n = WD.get(t);
				if (n !== void 0) return n;
				let r = function(e) {
					return JSON.stringify(Object.entries(e).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => [e, tO(t)]));
				}(e);
				return WD.set(t, r), r;
			}(x);
			f && C !== f && (s = [], u = "", p = /* @__PURE__ */ new WeakMap());
			let w = Object.keys(x).length > 0, T = typeof A.value.postTransformNodes == "function";
			T !== d && (s = [], u = "");
			let E = !T && s.length > 0 && n.startsWith(u) && y === l, D = r ? eO(a) : null, O = r ? {} : void 0, j = vO(a), N = w && s.some((e) => GD(e, x, p)), te = !j && !T && (!w || s.length > 0 && !N), P = rb(n, a, Z(Q(Z({}, A.value), { reuseStableTopLevelNodes: te }), O ? { parserMetrics: O } : {})), ne = r ? $D() : 0;
			if (E && !j && !w && !A.value.preTransformTokens && !A.value.postTransformTokens) {
				let e = Math.min(s.length, P.length);
				for (let t = 0; t < e; t++) xO(s[t], P[t]);
			}
			let F = r ? {
				signatureMs: 0,
				stabilizeSignatureMs: 0,
				primeSignatureMs: 0,
				signatureCallCount: 0,
				stabilizeSignatureCallCount: 0,
				primeSignatureCallCount: 0
			} : void 0, I, re = r ? gO(P.length) : void 0, ie = 0, ae = 0, oe = 0;
			if (E) {
				let t = r ? $D() : 0, [i, o] = w ? [0, 0] : function(e) {
					let [t, n] = e.scanGlobalReferenceAppend(e.previousContent, e.content), r = e.parseOptions;
					return [e.previousDirtyStartIndex > 0 && !0 !== r.final && !e.customMarkdownIt && !vO(e.md) && !t && typeof r.preTransformTokens != "function" && typeof r.postTransformTokens != "function" && typeof r.postTransformNodes != "function" && (r.customHtmlTags?.length ?? 0) === 0 ? e.previousDirtyStartIndex : 0, n];
				}({
					content: n,
					previousContent: u,
					previousDirtyStartIndex: b,
					parseOptions: A.value,
					customMarkdownIt: e.customMarkdownIt,
					md: a,
					scanGlobalReferenceAppend: m
				});
				oe = o;
				let c = i <= 0, l = w ? (e) => !GD(e, x, p) : void 0;
				if (F) {
					let e = function(e, t, n, r = {}) {
						if (!t.length) return {
							nodes: e,
							metrics: gO(e.length)
						};
						let i = !1 !== r.reuseDirtyTail, a = function(e, t, n, r) {
							let i = Math.min(e.length, t.length);
							for (let a = Math.min(i, Math.max(0, r.scanStartIndex ?? 0)); a < i; a++) {
								let i = t[a], o = e[a];
								if (r.canReuseNode && (!r.canReuseNode(i) || !r.canReuseNode(o)) || !CO(i, o, n)) return a;
							}
							return e.length === t.length ? -1 : i;
						}(e, t, n, r);
						if (a < 0) return {
							nodes: t,
							metrics: {
								reusedNodeCount: e.length,
								dirtyStartIndex: a,
								stablePrefixNodeCount: e.length,
								dirtyTailNodeCount: 0
							}
						};
						let o = e.slice(), s = a;
						for (let e = 0; e < a; e++) o[e] = t[e];
						if (i) for (let i = a; i < e.length; i++) {
							let a = t[i], c = e[i];
							a && (!r.canReuseNode || r.canReuseNode(a) && r.canReuseNode(c)) && hO(a, c, n) && (o[i] = a, s += 1);
						}
						return {
							nodes: o,
							metrics: {
								reusedNodeCount: s,
								dirtyStartIndex: a,
								stablePrefixNodeCount: a,
								dirtyTailNodeCount: _O(a, e, t)
							}
						};
					}(P, s, F, {
						canReuseNode: l,
						reuseDirtyTail: c,
						scanStartIndex: i
					});
					I = e.nodes, re = e.metrics;
				} else {
					let e = function(e, t, n = {}) {
						if (!t.length) return {
							nodes: e,
							metrics: gO(e.length)
						};
						let r = !1 !== n.reuseDirtyTail, i = function(e, t, n) {
							let r = Math.min(e.length, t.length);
							for (let i = Math.min(r, Math.max(0, n.scanStartIndex ?? 0)); i < r; i++) {
								let r = t[i], a = e[i];
								if (n.canReuseNode && (!n.canReuseNode(r) || !n.canReuseNode(a)) || !SO(r, a)) return i;
							}
							return e.length === t.length ? -1 : r;
						}(e, t, n);
						if (i < 0) return {
							nodes: t,
							metrics: {
								reusedNodeCount: e.length,
								dirtyStartIndex: i,
								stablePrefixNodeCount: e.length,
								dirtyTailNodeCount: 0
							}
						};
						let a = e.slice(), o = i;
						for (let e = 0; e < i; e++) a[e] = t[e];
						if (r) for (let r = i; r < e.length; r++) {
							let i = t[r], s = e[r];
							i && (!n.canReuseNode || n.canReuseNode(i) && n.canReuseNode(s)) && fO(i, s) && (a[r] = i, o += 1);
						}
						return {
							nodes: a,
							metrics: {
								reusedNodeCount: o,
								dirtyStartIndex: i,
								stablePrefixNodeCount: i,
								dirtyTailNodeCount: _O(i, e, t)
							}
						};
					}(P, s, {
						canReuseNode: l,
						reuseDirtyTail: c,
						scanStartIndex: i
					});
					I = e.nodes, re = e.metrics;
				}
				ie = r ? $D() - t : 0, ae = c ? re?.dirtyStartIndex == null || re.dirtyStartIndex < 0 ? I.length : re.dirtyStartIndex : I.length;
			} else I = P, re = gO(I.length);
			if (!0 !== t.effectiveFinal.value && (F ? function(e, t, n = 0) {
				for (let r = Math.max(0, n); r < e.length; r++) pO(t, "primeSignatureMs", () => dO(e[r]));
			}(I, F, ae) : function(e, t = 0) {
				for (let n = Math.max(0, t); n < e.length; n++) dO(e[n]);
			}(I, ae)), w) for (let e = re?.dirtyStartIndex != null && re.dirtyStartIndex >= 0 ? re.dirtyStartIndex : I.length; e < I.length; e++) GD(I[e], x, p);
			let se = r ? $D() - ne : 0;
			if (_ += 1, u = n, c = h, l = y, d = T, f = C, s = I, S(re?.dirtyStartIndex ?? 0), r) {
				let e = eO(a), r = typeof e?.total == "number" && e.total > (D?.total ?? 0);
				t.logPerf(r ? "parse(stream)" : "parse(sync)", Z(Z(Z({
					rendererId: t.instanceMsgId,
					ms: Math.round($D() - i),
					nodes: I.length,
					contentLength: n.length,
					parseCommitCount: _,
					parseCoalescedCount: v,
					nodeReuseMs: se,
					referenceDefinitionScanChars: oe,
					signatureMs: F?.signatureMs ?? 0,
					stabilizeSignatureMs: F?.stabilizeSignatureMs ?? 0,
					primeSignatureMs: F?.primeSignatureMs ?? 0,
					signatureCallCount: F?.signatureCallCount ?? 0,
					stabilizeSignatureCallCount: F?.stabilizeSignatureCallCount ?? 0,
					primeSignatureCallCount: F?.primeSignatureCallCount ?? 0,
					stabilizeMs: ie
				}, re ?? {}), O ? Object.fromEntries(qD.map((e) => [e, O[e] ?? 0])) : {}), e ? {
					streamMode: e.lastMode,
					streamDelta: wO(e, D),
					streamStats: e
				} : {}));
			}
			return g(I);
		})
	};
}
function EO(e) {
	let { isClient: t } = e, n = O(/* @__PURE__ */ new Set()), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	function o(e) {
		if (!t) return;
		let n = a.get(e);
		n != null && (window.clearTimeout(n), a.delete(e));
	}
	function s() {
		if (t) for (let e of a.values()) window.clearTimeout(e);
		a.clear();
	}
	function c() {
		n.value = /* @__PURE__ */ new Set();
	}
	return {
		visibleNodeIndices: n,
		nodeVisibilityHandles: r,
		nodeVisibilityWatchStops: i,
		nodeVisibilityFallbackTimers: a,
		clearVisibilityFallback: o,
		clearAllVisibilityFallbacks: s,
		markNodeVisible: function(t, r = !0) {
			var i;
			r && o(t), function(t, r) {
				if ((a = (i = e.shouldTrackVisibleNodeIndices)?.call(e)) != null && !a) return;
				var i, a;
				let o = n.value, s = o.has(t);
				if (r) {
					if (s) return;
					let e = new Set(o);
					e.add(t), n.value = e;
					return;
				}
				if (!s) return;
				let c = new Set(o);
				c.delete(t), n.value = c;
			}(t, r), r && ((i = e.onNodeMarkedVisible) == null || i.call(e, t));
		},
		resetNodeVisibleState: c,
		cleanupNodeVisibility: function(t) {
			var s;
			if (e.shouldCleanupNodeVisibility && !e.shouldCleanupNodeVisibility()) return;
			for (let [e, n] of i.entries()) e < t || (n(), i.delete(e));
			for (let [n, i] of r.entries()) n < t || (i.destroy(), r.delete(n), o(n), (s = e.onNodeVisibilityCleaned) == null || s.call(e, n));
			for (let e of Array.from(a.keys())) e < t || o(e);
			if (!n.value.size) return;
			let c = /* @__PURE__ */ new Set();
			for (let e of n.value) e < t && c.add(e);
			n.value = c;
		},
		destroyNodeVisibilityState: function() {
			c();
			for (let e of i.values()) e();
			i.clear();
			for (let e of r.values()) e.destroy();
			r.clear(), s();
		}
	};
}
function DO(e) {
	let { isClient: t, virtualizationEnabled: n, listenerEnabled: r, scrollRootElement: i, resolveScrollContainer: a, scheduleFocusSync: o, onScroll: s } = e, c = null, l = null, u = !1, d = null, f = e.requestFrame === void 0 ? typeof requestAnimationFrame == "function" ? requestAnimationFrame : null : e.requestFrame, p = e.cancelFrame === void 0 ? typeof cancelAnimationFrame == "function" ? cancelAnimationFrame : null : e.cancelFrame;
	function m() {
		d != null && (p?.(d), d = null), u = !1, c &&= (c(), null), l = null, i.value = null;
	}
	function h(t) {
		let n = e.getScrollTop ? e.getScrollTop(t) : t.scrollTop;
		return Math.max(0, Number.isFinite(n) ? Math.abs(n) : 0);
	}
	return {
		cleanupScrollListener: m,
		setupScrollListener: function() {
			if (!t) return;
			if (!((e = r?.value) ?? n.value)) return void m();
			var e;
			let p = a();
			if (!p) return void m();
			if (i.value === p && c) return;
			m(), l = h(p);
			let g = () => {
				s?.(), n.value && (() => {
					if (u) return;
					u = !0;
					let e = () => {
						if (u = !1, d = null, n.value) {
							let e = function(e) {
								let t = h(e), n = l;
								l = t;
								let r = Math.max(480, .75 * (e.clientHeight || 0));
								return n == null ? t > r ? { immediate: !0 } : void 0 : Math.abs(t - n) > r ? { immediate: !0 } : void 0;
							}(p);
							e ? o(e) : o();
						}
					};
					f ? d = f(e) : e();
				})();
			};
			p.addEventListener("scroll", g, { passive: !0 }), i.value = p, c = () => {
				p.removeEventListener("scroll", g);
			};
		}
	};
}
function OO(e = {}) {
	let t = O(""), r = O(""), i = O(!1), a = aC(e), o = () => {
		let e = a.getSnapshot();
		t.value = e.source, r.value = e.visible, i.value = e.done;
	}, s = a.subscribe(o);
	o();
	let c = n(() => Math.max(0, t.value.length - r.value.length)), l = n(() => c.value === 0), u = n(() => i.value && l.value);
	return f() && w(() => {
		s(), a.destroy();
	}), {
		source: t,
		visible: r,
		done: i,
		final: u,
		caughtUp: l,
		pendingChars: c,
		enqueue: (e) => a.enqueue(e),
		finish: (e) => a.finish(e),
		flush: () => a.flush(),
		reset: (e, t) => a.reset(e, t),
		pause: () => a.pause(),
		resume: () => a.resume()
	};
}
var kO = {
	maxCharsPerSecond: 3e3,
	maxCommitFps: 20,
	maxCharsPerCommit: 160,
	catchUpLatencyMs: 220,
	catchUpThreshold: 400
}, AO = /auto|scroll|overlay/i;
function jO(e) {
	if (!e) return !1;
	let t = (e.overflowY || "").toLowerCase(), n = (e.overflow || "").toLowerCase();
	return AO.test(t) || AO.test(n);
}
function MO(e) {
	let t = Math.ceil(e.scrollHeight) > Math.ceil(e.clientHeight) + 1, n = Math.ceil(e.scrollWidth) > Math.ceil(e.clientWidth) + 1;
	return t || n;
}
var NO = u({
	name: "D2BlockNodeLoading",
	props: {
		node: {
			type: Object,
			required: !0
		},
		showHeader: {
			type: Boolean,
			default: !0
		},
		estimatedPreviewHeightPx: {
			type: Number,
			default: void 0
		}
	},
	setup(e) {
		let t = n(() => yC(dC(e.estimatedPreviewHeightPx) ?? CC(String(e.node.code ?? ""))));
		return () => m("div", {
			class: "d2-block-container rounded-lg border overflow-hidden",
			style: {
				margin: "var(--ms-flow-diagram-y) 0",
				background: "var(--diagram-bg)",
				borderColor: "var(--diagram-border)",
				color: "hsl(var(--ms-foreground))",
				boxShadow: "var(--ms-shadow-subtle)"
			},
			"data-markstream-d2": "1",
			"data-markstream-mode": "pending"
		}, [e.showHeader ? m("div", {
			class: "d2-block-header flex justify-between items-center border-b",
			style: {
				padding: "var(--ms-inset-panel-y) var(--ms-inset-panel-x)",
				background: "var(--diagram-header-bg)",
				borderColor: "var(--diagram-border)"
			}
		}, [m("div", { class: "flex items-center gap-x-2" }, [m("span", {
			class: "d2-label font-medium font-mono",
			style: {
				fontSize: "var(--ms-text-label)",
				color: "var(--code-action-fg)"
			}
		}, "D2")]), m("div", {
			class: "d2-header-actions flex items-center",
			"aria-hidden": "true"
		})]) : null, m("div", {
			class: "d2-block-body",
			style: { minHeight: `${t.value}px` }
		})]);
	}
}), PO = { class: "m-0 p-0" }, FO = ["data-probe"], IO = /* @__PURE__ */ $(/* @__PURE__ */ u(Q(Z({}, { name: "HeightEstimationProbes" }), {
	__name: "HeightEstimationProbes",
	props: {
		width: {},
		flowRoot: { type: Boolean },
		paragraphNode: {},
		listItemNode: {},
		listNode: {},
		headingNodes: {},
		setParagraphWrapper: { type: Function },
		setListItemWrapper: { type: Function },
		setListWrapper: { type: Function },
		setHeadingWrapper: { type: Function }
	},
	setup(t) {
		let n = t;
		function r(e) {
			return n.headingNodes?.[e] ?? null;
		}
		return (n, i) => (T(), a("div", {
			class: "height-estimation-probes",
			style: x({ width: `${t.width}px` }),
			"aria-hidden": "true"
		}, [
			o("div", {
				ref: (e) => t.setParagraphWrapper(e),
				class: y(["node-content", { "node-content-flow-root": t.flowRoot }]),
				"data-probe": "paragraph"
			}, [c(P(WE), {
				node: t.paragraphNode,
				"index-key": "probe-paragraph"
			}, null, 8, ["node"])], 2),
			o("div", {
				ref: (e) => t.setListItemWrapper(e),
				class: y(["node-content", { "node-content-flow-root": t.flowRoot }]),
				"data-probe": "list-item"
			}, [o("ul", PO, [c(P(IE), {
				node: t.listItemNode,
				"index-key": "probe-list-item"
			}, null, 8, ["node"])])], 2),
			o("div", {
				ref: (e) => t.setListWrapper(e),
				class: y(["node-content", { "node-content-flow-root": t.flowRoot }]),
				"data-probe": "list"
			}, [c(P(LE), {
				node: t.listNode,
				"index-key": "probe-list"
			}, null, 8, ["node"])], 2),
			(T(), a(e, null, k(6, (e) => o("div", {
				key: `probe-heading-${e}`,
				ref_for: !0,
				ref: (n) => t.setHeadingWrapper(e, n),
				class: y(["node-content", { "node-content-flow-root": t.flowRoot }]),
				"data-probe": `heading-${e}`
			}, [c(P(jE), {
				node: r(e),
				"index-key": `probe-heading-${e}`
			}, null, 8, ["node", "index-key"])], 10, FO)), 64))
		], 4));
	}
})), [["__scopeId", "data-v-3e0766e2"]]), LO = u({
	name: "InfographicBlockNodeLoading",
	props: {
		node: {
			type: Object,
			required: !0
		},
		showHeader: {
			type: Boolean,
			default: !0
		},
		estimatedPreviewHeightPx: {
			type: Number,
			default: void 0
		}
	},
	setup(e) {
		let t = n(() => vC(dC(e.estimatedPreviewHeightPx) ?? mC(String(e.node.code ?? ""))));
		return () => m("div", {
			class: "infographic-block-container rounded-lg border overflow-hidden",
			style: {
				margin: "var(--ms-flow-diagram-y) 0",
				background: "var(--diagram-bg)",
				borderColor: "var(--diagram-border)",
				color: "hsl(var(--ms-foreground))"
			},
			"data-markstream-infographic": "1",
			"data-markstream-mode": "pending"
		}, [e.showHeader ? m("div", {
			class: "infographic-block-header flex justify-between items-center border-b",
			style: {
				padding: "var(--ms-inset-panel-y) var(--ms-inset-panel-x)",
				background: "var(--diagram-header-bg)",
				borderColor: "var(--diagram-border)",
				minHeight: "calc(var(--ms-action-btn-icon) + var(--ms-action-btn-padding) + var(--ms-action-btn-padding) + var(--ms-inset-panel-y) + var(--ms-inset-panel-y) + 1px)"
			}
		}, [m("div", { class: "flex items-center gap-x-2 overflow-hidden" }, [m("span", {
			class: "icon-slot action-icon shrink-0",
			style: {
				display: "inline-flex",
				width: "var(--ms-action-btn-icon)",
				height: "var(--ms-action-btn-icon)"
			}
		}), m("span", {
			class: "infographic-label font-medium font-mono truncate",
			style: {
				fontSize: "var(--ms-text-label)",
				color: "hsl(var(--ms-muted-foreground))"
			}
		}, "Infographic")]), m("div", {
			class: "infographic-header-actions flex items-center opacity-0 pointer-events-none",
			style: { gap: "var(--ms-gap-header-actions)" },
			"aria-hidden": "true"
		}, Array.from({ length: 4 }, () => m("span", {
			class: "infographic-action-btn inline-flex items-center justify-center p-[var(--ms-action-btn-padding)] rounded",
			style: {
				width: "calc(var(--ms-action-btn-icon) + var(--ms-action-btn-padding) + var(--ms-action-btn-padding))",
				height: "calc(var(--ms-action-btn-icon) + var(--ms-action-btn-padding) + var(--ms-action-btn-padding))"
			}
		})))]) : null, m("div", {
			class: "infographic-preview relative overflow-hidden block",
			style: {
				height: `${t.value}px`,
				minHeight: "var(--ms-size-diagram-min-height)",
				background: "var(--diagram-bg)"
			}
		}, [m("pre", {
			class: "infographic-pending-source text-sm font-mono whitespace-pre-wrap",
			style: {
				position: "absolute",
				inset: "0",
				zIndex: "1",
				margin: "0",
				padding: "var(--ms-inset-panel-body)",
				overflow: "auto",
				textAlign: "left"
			}
		}, String(e.node.code ?? "")), m("div", { class: "absolute inset-0" }, [m("div", { class: "w-full text-center flex items-center justify-center min-h-full" })])])]);
	}
}), RO = u({
	name: "MermaidBlockNodeLoading",
	props: {
		node: {
			type: Object,
			required: !0
		},
		showHeader: {
			type: Boolean,
			default: !0
		},
		estimatedPreviewHeightPx: {
			type: Number,
			default: void 0
		}
	},
	setup(e) {
		let t = n(() => gC(dC(e.estimatedPreviewHeightPx) ?? pC(String(e.node.code ?? ""))));
		return () => m("div", {
			class: "mermaid-block-container rounded-lg border overflow-hidden",
			style: {
				margin: "var(--ms-flow-diagram-y) 0",
				borderColor: "var(--diagram-border)"
			},
			"data-markstream-mermaid": "1",
			"data-markstream-mode": "pending"
		}, [e.showHeader ? m("div", {
			class: "mermaid-block-header flex justify-between items-center border-b px-[var(--ms-inset-panel-x)] py-[var(--ms-inset-panel-y)]",
			style: {
				background: "var(--diagram-header-bg)",
				borderColor: "var(--diagram-border)"
			}
		}, [m("div", { class: "flex items-center gap-x-2 overflow-hidden" }, [m("span", {
			class: "mermaid-label-text text-[length:var(--ms-text-label)] font-medium font-mono truncate",
			style: { color: "var(--code-action-fg)" }
		}, "Mermaid")]), m("div", {
			class: "mermaid-header-actions flex items-center gap-[var(--ms-gap-header-actions)] opacity-0 pointer-events-none",
			"aria-hidden": "true"
		}, Array.from({ length: 4 }, () => m("span", { class: "mermaid-action-btn inline-flex items-center justify-center p-[var(--ms-action-btn-padding)] rounded" }, [m("span", { class: "action-icon block" })])))]) : null, m("div", {
			class: "mermaid-preview-area relative overflow-hidden block",
			style: {
				height: `${t.value}px`,
				minHeight: "var(--ms-size-diagram-min-height)",
				background: "var(--diagram-bg)"
			}
		}, [m("pre", {
			class: "mermaid-source-code text-sm font-mono whitespace-pre-wrap",
			style: {
				position: "absolute",
				inset: "0",
				margin: "0",
				padding: "var(--ms-inset-panel-body)",
				overflow: "auto",
				textAlign: "left"
			}
		}, String(e.node.code ?? "")), m("div", {
			class: "_mermaid w-full text-center flex items-center justify-center min-h-full",
			style: {
				fontFamily: "inherit",
				contentVisibility: "auto",
				contain: "content",
				containIntrinsicSize: "var(--ms-size-diagram-min-height) 240px"
			}
		})])]);
	}
}), zO = u({
	name: "NodeRendererContent",
	props: [
		"item",
		"sourceNodes",
		"fade",
		"final",
		"nestedRendererProps"
	],
	setup: (e) => () => m(t, {
		name: "fade",
		css: !1 !== e.fade,
		appear: !1 !== e.fade && !0 !== e.final
	}, { default: () => {
		let t = e.item;
		return t.rendersCustomNode ? m(t.component, Z({ key: 0 }, t.customNodeProps), { default: () => t.hasSlotChildren ? m(GO, Q(Z({ key: 0 }, e.nestedRendererProps), {
			nodes: t.node.children,
			indexKey: t.indexKey,
			batchRendering: !1,
			deferNodesUntilVisible: !1,
			renderAsFragment: !0
		})) : t.slotContent ? m(GO, Q(Z({ key: 1 }, e.nestedRendererProps), {
			content: t.slotContent,
			final: !t.node.loading,
			indexKey: `${t.indexKey}-content`,
			smoothStreaming: !1,
			batchRendering: !1,
			deferNodesUntilVisible: !1,
			renderAsFragment: !0
		})) : i("v-if", !0) }) : m(t.component, Z({ key: 1 }, t.nodeProps));
	} })
}), BO = {
	docs: {
		showTooltips: !0,
		fade: !0,
		batchRendering: !0,
		initialRenderBatchSize: 40,
		renderBatchSize: 80,
		renderBatchDelay: 16,
		renderBatchBudgetMs: 6,
		renderBatchIdleTimeoutMs: 120,
		deferNodesUntilVisible: !0,
		maxLiveNodes: 220,
		liveNodeBuffer: 60,
		nodeVirtual: "auto"
	},
	chat: {
		showTooltips: !1,
		fade: !1,
		batchRendering: !0,
		initialRenderBatchSize: 32,
		renderBatchSize: 48,
		renderBatchDelay: 6,
		renderBatchBudgetMs: 8,
		renderBatchIdleTimeoutMs: 60,
		deferNodesUntilVisible: !0,
		maxLiveNodes: 0,
		liveNodeBuffer: 0,
		nodeVirtual: "auto"
	},
	minimal: {
		showTooltips: !1,
		fade: !1,
		batchRendering: !0,
		initialRenderBatchSize: 32,
		renderBatchSize: 48,
		renderBatchDelay: 6,
		renderBatchBudgetMs: 8,
		renderBatchIdleTimeoutMs: 60,
		deferNodesUntilVisible: !0,
		maxLiveNodes: 0,
		liveNodeBuffer: 0,
		nodeVirtual: "auto"
	}
};
function VO(e) {
	if (e == null) return "";
	if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
var HO = ["data-custom-id"], UO = ["data-node-index", "data-node-type"], WO = "typewriter-simple-cursor-target", GO = /* @__PURE__ */ $(/* @__PURE__ */ u(Q(Z({}, { name: "NodeRenderer" }), {
	__name: "NodeRenderer",
	props: {
		content: {},
		nodes: {},
		final: { type: Boolean },
		parseOptions: {},
		customMarkdownIt: {},
		debugPerformance: {
			type: Boolean,
			default: !1
		},
		customHtmlTags: {},
		mode: {},
		domMode: {},
		htmlPolicy: {},
		viewportPriority: {
			type: Boolean,
			default: void 0
		},
		viewportPriorityOptions: {},
		codeBlockStream: {
			type: Boolean,
			default: !0
		},
		codeBlockDarkTheme: {},
		codeBlockLightTheme: {},
		renderCodeBlocksAsPre: {
			type: Boolean,
			default: void 0
		},
		codeBlockMinWidth: {},
		codeBlockMaxWidth: {},
		codeBlockOptions: {},
		codeBlockProps: {},
		mermaidProps: {},
		d2Props: {},
		infographicProps: {},
		showTooltips: {
			type: Boolean,
			default: void 0
		},
		themes: {},
		isDark: { type: Boolean },
		customId: {},
		indexKey: {},
		typewriter: {
			type: [Boolean, String],
			default: !1
		},
		smoothStreaming: {
			type: [Boolean, String],
			default: "auto"
		},
		smoothStreamingOptions: {},
		parseCoalesceMs: {},
		fade: {
			type: Boolean,
			default: void 0
		},
		batchRendering: {
			type: Boolean,
			default: void 0
		},
		initialRenderBatchSize: {},
		renderBatchSize: {},
		renderBatchDelay: {},
		renderBatchBudgetMs: {},
		renderBatchIdleTimeoutMs: {},
		deferNodesUntilVisible: {
			type: Boolean,
			default: void 0
		},
		maxLiveNodes: {},
		liveNodeBuffer: {},
		nodeVirtual: {
			type: [Boolean, String],
			default: void 0
		},
		virtualScroll: {},
		renderAsFragment: { type: Boolean }
	},
	emits: [
		"copy",
		"copy-code",
		"handleArtifactClick",
		"click",
		"mouseover",
		"mouseout",
		"virtual-state-change",
		"height-change",
		"render-settled",
		"render-final",
		"anchor-change"
	],
	setup(t, { expose: o, emit: s }) {
		let c = t, u = s;
		function f(e) {
			if (!(typeof Event < "u" && e instanceof Event)) return typeof e == "string" && u("copy-code", e), void u("copy", e);
		}
		function p(e) {
			u("handleArtifactClick", e);
		}
		function m(e) {
			u("mouseover", e);
		}
		function b(e) {
			u("mouseout", e);
		}
		let w = d(), A = h("markstreamNestedRendererProps", void 0);
		function N(e) {
			let t = w?.vnode.props;
			return !!t && (Object.prototype.hasOwnProperty.call(t, e) || Object.prototype.hasOwnProperty.call(t, String(e).replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)));
		}
		function F(e) {
			let t = c[e];
			return N(e) ? t : A?.value?.[e] ?? t;
		}
		let ae = n(() => {
			return (e = F("mode")) === "chat" || e === "minimal" || e === "docs" ? e : "docs";
			var e;
		}), oe = n(() => AD(F("typewriter"))), se = n(() => oe.value !== "off"), ce = n(() => F("domMode") === "minimal" ? "minimal" : "full"), le = n(() => !0 === F("renderCodeBlocksAsPre")), ue = n(() => BO[ae.value]), de = n(() => F("showTooltips") ?? ue.value.showTooltips), fe = n(() => F("fade") ?? ue.value.fade), pe = n(() => F("batchRendering") ?? ue.value.batchRendering), me = n(() => F("initialRenderBatchSize") ?? ue.value.initialRenderBatchSize), he = n(() => F("renderBatchSize") ?? ue.value.renderBatchSize), ge = n(() => F("renderBatchDelay") ?? ue.value.renderBatchDelay), _e = n(() => F("renderBatchBudgetMs") ?? ue.value.renderBatchBudgetMs), ve = n(() => F("renderBatchIdleTimeoutMs") ?? ue.value.renderBatchIdleTimeoutMs), ye = n(() => F("deferNodesUntilVisible") ?? ue.value.deferNodesUntilVisible), be = n(() => F("maxLiveNodes") ?? ue.value.maxLiveNodes), xe = n(() => F("liveNodeBuffer") ?? ue.value.liveNodeBuffer), Se = n(() => F("nodeVirtual") ?? ue.value.nodeVirtual), L = {
			get content() {
				return c.content;
			},
			get nodes() {
				return c.nodes;
			},
			get final() {
				return c.final;
			},
			get parseOptions() {
				return F("parseOptions");
			},
			get customMarkdownIt() {
				return F("customMarkdownIt");
			},
			get debugPerformance() {
				return c.debugPerformance;
			},
			get customHtmlTags() {
				return F("customHtmlTags");
			},
			get mode() {
				return F("mode");
			},
			get domMode() {
				return ce.value;
			},
			get htmlPolicy() {
				return F("htmlPolicy");
			},
			get viewportPriority() {
				return F("viewportPriority");
			},
			get viewportPriorityOptions() {
				return F("viewportPriorityOptions");
			},
			get codeBlockStream() {
				return F("codeBlockStream");
			},
			get codeBlockDarkTheme() {
				return F("codeBlockDarkTheme");
			},
			get codeBlockLightTheme() {
				return F("codeBlockLightTheme");
			},
			get codeBlockMinWidth() {
				return F("codeBlockMinWidth");
			},
			get codeBlockMaxWidth() {
				return F("codeBlockMaxWidth");
			},
			get codeBlockOptions() {
				return F("codeBlockOptions");
			},
			get codeBlockProps() {
				return F("codeBlockProps");
			},
			get mermaidProps() {
				return F("mermaidProps");
			},
			get d2Props() {
				return F("d2Props");
			},
			get infographicProps() {
				return F("infographicProps");
			},
			get showTooltips() {
				return de.value;
			},
			get themes() {
				return F("themes");
			},
			get isDark() {
				return F("isDark");
			},
			get customId() {
				return F("customId");
			},
			get indexKey() {
				return c.indexKey;
			},
			get typewriter() {
				return F("typewriter");
			},
			get smoothStreaming() {
				return c.smoothStreaming;
			},
			get smoothStreamingOptions() {
				return F("smoothStreamingOptions");
			},
			get parseCoalesceMs() {
				return F("parseCoalesceMs");
			},
			get fade() {
				return fe.value;
			},
			get batchRendering() {
				return pe.value;
			},
			get initialRenderBatchSize() {
				return me.value;
			},
			get renderBatchSize() {
				return he.value;
			},
			get renderBatchDelay() {
				return ge.value;
			},
			get renderBatchBudgetMs() {
				return _e.value;
			},
			get renderBatchIdleTimeoutMs() {
				return ve.value;
			},
			get deferNodesUntilVisible() {
				return ye.value;
			},
			get maxLiveNodes() {
				return be.value;
			},
			get liveNodeBuffer() {
				return xe.value;
			},
			get nodeVirtual() {
				return Se.value;
			},
			get virtualScroll() {
				return c.virtualScroll;
			},
			get renderAsFragment() {
				return c.renderAsFragment;
			}
		};
		function Ce(e) {
			u("height-change", e);
		}
		function we(e) {
			u("virtual-state-change", e);
		}
		function Te(e) {
			u("anchor-change", e);
		}
		let R = O(), Ee = O(null), De = O(null), Oe = O(null), ke = D({
			1: null,
			2: null,
			3: null,
			4: null,
			5: null,
			6: null
		}), Ae = O(!1), je = /* @__PURE__ */ new Map(), Me = O(0), Ne = !1, Pe = O(0), Fe = O({
			paragraph: null,
			listItem: null,
			listWrapperOverhead: 0,
			headings: {
				1: null,
				2: null,
				3: null,
				4: null,
				5: null,
				6: null
			}
		});
		function Ie(e, t) {
			return typeof e == "string" && e.trim() || t;
		}
		function Le(e) {
			let t = Number(e);
			return Number.isFinite(t) && t > 0 ? Math.max(1, Math.trunc(t)) : 640;
		}
		let Re = n(() => {
			let e = L.viewportPriorityOptions ?? {}, t = Ie(e.rootMargin, Gw);
			return {
				rootMargin: t,
				heavyBlockMargin: Ie(e.heavyBlockMargin, t),
				maxTargets: Le(e.maxTargets)
			};
		}), ze = n(() => Re.value.rootMargin ?? Gw), Be = n(() => Re.value.maxTargets ?? 640);
		function Ve() {
			if (!0 !== c.virtualScroll?.enabled) return null;
			let e = c.virtualScroll?.scrollRoot;
			return He(typeof e == "function" ? e() : e);
		}
		function He(e) {
			return e ? typeof HTMLElement < "u" && e instanceof HTMLElement ? e : typeof e == "object" && "value" in e ? He(e.value) : typeof e == "object" && "$el" in e ? He(e.$el) : null : null;
		}
		E(Hw, Re);
		let { isClient: z, renderAsFragment: Ue, debugPerformanceEnabled: We, resolvedShowTooltips: Ge, resolvedHtmlPolicy: Ke, inheritedSmoothStreaming: qe, ownsTypewriterCursor: Je } = function(e) {
			let t = typeof window < "u", r = ne(), i = h("markstreamHtmlPolicy", void 0), a = h("markstreamTypewriterCursor", void 0), o = h("markstreamSmoothStreaming", void 0);
			return {
				isClient: t,
				renderAsFragment: n(() => !0 === e.renderAsFragment),
				debugPerformanceEnabled: n(() => !!(e.debugPerformance && t && typeof console < "u")),
				resolvedShowTooltips: n(() => {
					if (typeof e.showTooltips == "boolean") return e.showTooltips;
					let t = r.showTooltips ?? r["show-tooltips"];
					return t === "" || !0 === t || t === "true" || !1 !== t && t !== "false" && void 0;
				}),
				resolvedHtmlPolicy: n(() => e.htmlPolicy ?? i?.value ?? "safe"),
				inheritedSmoothStreaming: o,
				inheritedTypewriterCursor: a,
				ownsTypewriterCursor: n(() => !0 !== a?.value)
			};
		}(L), { resolveViewportRoot: Ye, resolveScrollContainer: Xe, isReverseFlexScrollRoot: Ze, getNormalizedScrollTop: Qe, getOffsetTopWithinRoot: $e } = function(e, t) {
			function n() {
				return t.scrollRoot?.call(t) ?? null;
			}
			function r(t) {
				if (typeof window > "u") return null;
				let r = n();
				if (r) return r;
				let i = t ?? e.value;
				if (!i) return null;
				let a = i.ownerDocument || document, o = a.scrollingElement || a.documentElement, s = i;
				for (; s && s !== a.body && s !== o;) {
					if (jO(window.getComputedStyle(s)) && MO(s)) return s;
					s = s.parentElement;
				}
				return null;
			}
			function i(e) {
				if (!t.isClient) return !1;
				try {
					let t = window.getComputedStyle(e);
					return !!(t.display || "").toLowerCase().includes("flex") && (t.flexDirection || "").toLowerCase().endsWith("reverse");
				} catch {
					return !1;
				}
			}
			function a(e, t, n) {
				if (n) return o(t);
				let r = e.scrollTop;
				if (!i(e)) return r;
				let a = r < 0 ? -r : r;
				return Math.max(0, (e.scrollHeight ?? 0) - (e.clientHeight ?? 0)) - a;
			}
			function o(e) {
				let t = Number(e.scrollingElement?.scrollTop), n = Number(e.documentElement?.scrollTop ?? 0), r = Number(e.body?.scrollTop ?? 0);
				return Math.max(0, Number.isFinite(t) ? t : 0, Number.isFinite(n) ? n : 0, Number.isFinite(r) ? r : 0);
			}
			return {
				resolveViewportRoot: r,
				resolveScrollContainer: function(t) {
					let i = n();
					if (i) return i;
					let a = r(t ?? e.value ?? null);
					if (a) return a;
					let o = t?.ownerDocument ?? e.value?.ownerDocument ?? (typeof document < "u" ? document : null);
					return o?.scrollingElement || o?.documentElement || null;
				},
				isReverseFlexScrollRoot: i,
				getNormalizedScrollTop: a,
				getOffsetTopWithinRoot: function(e, t) {
					let n = t.ownerDocument || e.ownerDocument || document;
					if (function(e, t) {
						return e === t.documentElement || e === t.body || e === t.scrollingElement;
					}(t, n)) return e.getBoundingClientRect().top + o(n);
					let r = t.getBoundingClientRect(), i = e.getBoundingClientRect(), s = a(t, n, !1);
					return i.top - r.top + s;
				}
			};
		}(R, {
			isClient: z,
			scrollRoot: Ve
		});
		E("markstreamShowTooltips", Ge), E("markstreamHtmlPolicy", Ke), E("markstreamTypewriter", se), E("markstreamFade", n(() => !1 !== L.fade)), E("markstreamTypewriterCursor", n(() => !0)), E("markstreamTextStreamState", je), E("markstreamStreamVersion", Me), E("markstreamParseOptions", n(() => L.parseOptions)), E("markstreamCustomMarkdownIt", n(() => L.customMarkdownIt));
		let { smoothStreamingEnabled: et, renderContent: tt, requestedFinal: nt, effectiveFinal: rt } = function(e, t) {
			let r = OO(Q(Z(Z({}, kO), e.smoothStreamingOptions), { burstInitialContent: !jD(e.typewriter) })), i = n(() => !1 !== e.smoothStreaming && !e.nodes?.length && (!0 === e.smoothStreaming || !t.inheritedSmoothStreaming?.value) && (!0 === e.smoothStreaming || jD(e.typewriter) || (e.maxLiveNodes ?? 0) <= 0)), a = O(!t.isClient || !0 === e.smoothStreaming);
			C(() => {
				a.value = !0;
			});
			let o = n(() => a.value && i.value), s = n(() => o.value ? r.visible.value : e.content ?? ""), c = n(() => {
				let t = e.parseOptions ?? {};
				return e.final ?? t.final;
			}), l = n(() => {
				let e = c.value;
				return o.value && e != null ? !!e && r.caughtUp.value : e;
			}), u = 0, d = !1;
			function f() {
				u = 0, d = !1;
			}
			return I([
				() => e.content,
				() => e.nodes,
				o,
				c
			], ([e, t, n, i]) => {
				if (t?.length) return f(), void r.reset("");
				let a = e ?? "";
				if (!n) return f(), r.reset(a), void (i && r.finish({ flush: !0 }));
				let o = r.source.value;
				if (a) {
					if (a !== o) {
						if (a.startsWith(o)) {
							let e = a.slice(o.length), t = r.pendingChars.value;
							e.length <= 8 ? (u++, d || u >= 2 && t <= 8 ? (d = !0, r.reset(a, { prefixKnown: !0 })) : r.enqueue(e)) : (f(), r.enqueue(e));
						} else f(), r.reset(a);
					}
				} else f(), r.reset("");
				i && r.finish();
			}, { immediate: !0 }), {
				smoothStream: r,
				smoothStreamingEligible: i,
				smoothStreamingEnabled: o,
				renderContent: s,
				requestedFinal: c,
				effectiveFinal: l
			};
		}(L, {
			isClient: z,
			inheritedSmoothStreaming: qe
		}), it = !0 === nt.value;
		E("markstreamSmoothStreaming", et);
		let at = O(!1), ot = O(!1), st = O(!1), ct = "", lt = !1, ut = null;
		function dt() {
			z && ut != null && (window.clearTimeout(ut), ut = null);
		}
		function ft() {
			at.value = !1, dt();
		}
		function pt(e, t) {
			if (!We.value) return;
			let n = function() {
				if (!We.value) return null;
				let e = _t(B), t = _t(mt), n = Math.max(gt, t);
				if (e <= 0 && n <= 0) return null;
				let r = {
					total: e,
					maxPerFrame: n,
					byLabel: (i = B, Object.fromEntries(Array.from(i.entries()).sort((e, t) => t[1] - e[1] || e[0].localeCompare(t[0]))))
				};
				var i;
				return B.clear(), mt.clear(), gt = 0, r;
			}();
			console.info(`[markstream-vue][perf] ${e}`, n ? Q(Z({}, t), { layoutReads: n }) : t);
		}
		I([() => L.indexKey, () => L.customId], () => {
			ft(), ot.value = !1, st.value = !c.nodes?.length && !0 !== nt.value && !!c.content, ct = tt.value ?? "", lt = ct.length > 0;
		}, { flush: "sync" }), I([
			() => c.content,
			() => c.nodes,
			nt
		], ([e, t, n]) => {
			!(t != null && t.length) && !0 !== n && e && (st.value = !0);
		}, {
			flush: "sync",
			immediate: !0
		}), I([
			tt,
			() => c.nodes,
			rt
		], ([e, t, n]) => {
			let r = e ?? "";
			t?.length || !0 === n ? (ft(), ot.value = !1, ct = r, lt = !0) : (r.length > 0 && (st.value = !0), lt ? (ct && r.length > ct.length && r.startsWith(ct) ? (at.value = !0, ot.value = !0, z && (dt(), ut = window.setTimeout(() => {
				var e;
				ut = null, !0 === rt.value || (e = c.nodes) != null && e.length || (Ao(), at.value = !1, No());
			}, 1200))) : (r.length < ct.length || !r.startsWith(ct)) && (ft(), ot.value = !1), ct = r) : (ct = r, lt = !0));
		}, {
			flush: "sync",
			immediate: !0
		});
		let B = /* @__PURE__ */ new Map(), mt = /* @__PURE__ */ new Map(), ht = !1, gt = 0;
		function _t(e) {
			let t = 0;
			for (let n of e.values()) t += n;
			return t;
		}
		function vt() {
			gt = Math.max(gt, _t(mt)), mt.clear(), ht = !1;
		}
		function yt(e) {
			e.maxPerFrame = Math.max(Number(e.maxPerFrame || 0), Number(e.currentFrameTotal || 0)), e.currentFrameTotal = 0, e.frameScheduled = !1;
		}
		function bt(e) {
			We.value && (B.set(e, (B.get(e) ?? 0) + 1), mt.set(e, (mt.get(e) ?? 0) + 1), function(e) {
				let t = function() {
					if (!z || typeof window > "u") return null;
					let e = window;
					if (e.__markstreamLayoutReadPerformance) return e.__markstreamLayoutReadPerformance;
					let t = {
						total: 0,
						maxPerFrame: 0,
						byLabel: {}
					};
					return e.__markstreamLayoutReadPerformance = t, t;
				}();
				t && (t.total = Number(t.total || 0) + 1, t.byLabel[e] = Number(t.byLabel[e] || 0) + 1, t.currentFrameTotal = Number(t.currentFrameTotal || 0) + 1, t.frameScheduled || (t.frameScheduled = !0, typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame(() => yt(t)) : typeof queueMicrotask == "function" ? queueMicrotask(() => yt(t)) : setTimeout(() => yt(t), 0)));
			}(e), ht || (ht = !0, z && typeof window < "u" && typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame(vt) : typeof queueMicrotask == "function" ? queueMicrotask(vt) : setTimeout(vt, 0)));
		}
		function V(e, t) {
			return bt(e), t();
		}
		let xt = L.customId ? `renderer-${L.customId}` : `renderer-${Date.now()}-${Math.random().toString(36).slice(2)}`, St = function(e) {
			let t = /* @__PURE__ */ new Map();
			return {
				scope: e,
				cache: t,
				clear: () => t.clear()
			};
		}(xt), Ct = xt;
		E(MD, St);
		let wt = HC(() => L.customId), { effectiveCustomHtmlTagsSet: Tt, mdInstance: Et, mergedParseOptions: Dt, parsedNodes: H, getParsedNodesDirtyStartIndex: Ot, getParsedNodesRevision: kt } = TO(L, {
			instanceMsgId: xt,
			renderContent: tt,
			effectiveFinal: rt,
			smoothStreamingEnabled: et,
			debugPerformanceEnabled: We,
			customComponentsMap: wt,
			logPerf: pt
		});
		I(H, () => {
			at.value || St.clear(), Me.value += 1, Ne && Kn(wi(H.value.length));
		}, { immediate: !0 });
		let At = n(() => ({
			customId: L.customId,
			customHtmlTags: Dt.value.customHtmlTags,
			parseOptions: L.parseOptions,
			customMarkdownIt: L.customMarkdownIt,
			htmlPolicy: Ke.value,
			viewportPriority: L.viewportPriority,
			viewportPriorityOptions: Re.value,
			mode: ae.value,
			domMode: L.domMode,
			codeBlockStream: L.codeBlockStream,
			codeBlockDarkTheme: L.codeBlockDarkTheme,
			codeBlockLightTheme: L.codeBlockLightTheme,
			renderCodeBlocksAsPre: le.value,
			codeBlockMinWidth: L.codeBlockMinWidth,
			codeBlockMaxWidth: L.codeBlockMaxWidth,
			codeBlockOptions: L.codeBlockOptions,
			codeBlockProps: L.codeBlockProps,
			mermaidProps: L.mermaidProps,
			d2Props: L.d2Props,
			infographicProps: L.infographicProps,
			showTooltips: Ge.value,
			themes: L.themes,
			isDark: L.isDark,
			typewriter: se.value,
			smoothStreamingOptions: L.smoothStreamingOptions,
			parseCoalesceMs: L.parseCoalesceMs,
			fade: L.fade
		}));
		E("markstreamNestedRendererProps", At);
		let jt = n(() => H.value), Mt = n(() => H.value.length), Nt = O(null), Pt = O(null), Ft = O(null), It = O(null), Lt = c.indexKey != null && String(c.indexKey).startsWith("list-item-"), Rt = !Lt && L.customId ? fD(L.customId) : null, zt = n(() => Rt ? (dD.value, fD(L.customId)) : null), Bt = n(() => !(Ue.value || !L.customId || Lt || !zt.value?.enabled)), Vt = n(() => !!(z && Bt.value)), Ht = n(() => !(Ue.value || !c.virtualScroll?.enabled)), Ut = n(() => Ht.value), Wt = O(!1);
		C(() => {
			Wt.value = !0;
		});
		let U = n(() => !!(z && Ht.value));
		E("markstreamHostScrollManaged", U);
		let Gt = n(() => !!(Wt.value && U.value)), Kt = n(() => Vt.value || U.value);
		I(Kt, (e) => {
			e && uD();
		}, { immediate: !0 });
		let qt = n(() => Vt.value || Gt.value), Jt = n(() => Kt.value && !1 !== zt.value?.textEstimation);
		function Yt() {
			if (Pe.value > 0) return Pe.value;
			let e = V("getMeasuredContainerWidth.clientWidth", () => R.value?.clientWidth || 0);
			return Number.isFinite(e) && e > 0 ? e : 0;
		}
		let Xt = n(() => {
			let e = Yt();
			return e > 0 ? Math.max(1, Math.round(e)) : 640;
		}), Zt = n(() => !(!0 !== rt.value || Ht.value || ae.value !== "chat" && ae.value !== "minimal" || N("maxLiveNodes") || N("liveNodeBuffer") || c.nodes?.length || st.value || !((L.maxLiveNodes ?? 0) <= 0))), Qt = n(() => Zt.value ? 50 : Math.max(1, L.maxLiveNodes ?? 320)), $t = n(() => Zt.value ? 16 : Math.max(0, L.liveNodeBuffer ?? 60)), W = n(() => !Ue.value && !1 !== L.nodeVirtual && !((L.maxLiveNodes ?? 0) <= 0 && !Zt.value) && (!0 === L.nodeVirtual ? H.value.length > 0 : H.value.length > Qt.value)), en = n(() => W.value || Vt.value || U.value), tn = n(() => !1 !== L.viewportPriority), nn = n(() => !!tn.value && !Ae.value);
		var rn = n(() => tn.value);
		E(Uw, rn);
		let an = n(() => !(Ue.value || !1 === L.deferNodesUntilVisible || (L.maxLiveNodes ?? 0) <= 0 || W.value || H.value.length > 900 || !1 === L.viewportPriority)), on = Jw((e) => Ye(e?.parentElement ?? R.value ?? null), tn), { requestFrame: sn, cancelFrame: cn, hasIdleCallback: ln, isTestEnv: un } = function(e) {
			return {
				requestFrame: e.isClient && typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame.bind(window) : null,
				cancelFrame: e.isClient && typeof window.cancelAnimationFrame == "function" ? window.cancelAnimationFrame.bind(window) : null,
				hasIdleCallback: e.isClient && typeof window.requestIdleCallback == "function",
				isTestEnv: function() {
					return typeof globalThis > "u" || !("process" in globalThis) ? void 0 : Object.getOwnPropertyDescriptor(globalThis, "process")?.value?.env;
				}()?.NODE_ENV === "test"
			};
		}({ isClient: z }), dn = n(() => !0 === rt.value && !Ht.value), { resolvedBatchSize: fn, resolvedInitialBatch: pn, batchingEnabled: mn, incrementalRenderingActive: hn, renderedCount: gn, previousRenderContext: _n, adaptiveBatchSize: vn, previousBatchConfig: yn } = function(e, t) {
			let r = n(() => {
				let t = Math.trunc(e.renderBatchSize ?? 80);
				return Number.isFinite(t) ? Math.max(0, t) : 0;
			}), i = n(() => {
				let t = Math.trunc(e.initialRenderBatchSize ?? r.value);
				return Number.isFinite(t) ? Math.max(0, t) : r.value;
			}), a = n(() => !t.renderAsFragment.value && !1 !== e.batchRendering && r.value > 0 && t.isClient && !t.isTestEnv), o = O(0), s = O({
				key: e.indexKey,
				total: 0
			}), c = O(Math.max(1, r.value || 1)), l = n(() => a.value && !t.continuousStreaming?.value && !t.forceFullRenderFinalContent?.value && (e.maxLiveNodes ?? 0) <= 0);
			return {
				resolvedBatchSize: r,
				resolvedInitialBatch: i,
				batchingEnabled: a,
				incrementalRenderingActive: l,
				renderedCount: o,
				previousRenderContext: s,
				adaptiveBatchSize: c,
				previousBatchConfig: O({
					batchSize: r.value,
					initial: i.value,
					delay: e.renderBatchDelay ?? 16,
					enabled: l.value
				})
			};
		}(L, {
			isClient: z,
			isTestEnv: un,
			renderAsFragment: Ue,
			forceFullRenderFinalContent: dn,
			continuousStreaming: n(() => ot.value && !0 !== rt.value)
		}), bn = n(() => !Ue.value && !1 !== L.batchRendering && fn.value > 0 && !un && (L.maxLiveNodes ?? 0) <= 0 && !dn.value), xn = n(() => bn.value), Sn = n(() => Kt.value || xn.value), Cn = n(() => Sn.value && !1 !== zt.value?.codeBlockEstimation), wn = /* @__PURE__ */ new Map(), Tn = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Map(), En = /* @__PURE__ */ new WeakMap(), Dn = null, On = [];
		I(() => H.value.length, (e) => {
			On.length > e && (On.length = e);
		});
		let kn = [], An = [], jn = [], Mn = [], Nn = -1, Pn = ee(An), Fn = /* @__PURE__ */ new Set(), In = O(0), Ln = 0, Rn = O(0), zn = n(() => (Rn.value, Array.from(wn.entries()).sort((e, t) => e[0] - t[0]))), Bn = O(null), Vn = O(null), Hn, Un = null, Wn = 0, Gn = null;
		function Kn(e) {
			Hn.markFallbackHeightPrefixDirty(e);
		}
		function qn(e) {
			return Hn.getFallbackNodeHeight(e);
		}
		function Jn(e, t) {
			return Hn.estimateHeightRange(e, t);
		}
		function Yn(e) {
			return Hn.estimateIndexForOffset(e);
		}
		let { activeRestoreAnchor: Xn, getRelativeScrollTopWithinContainer: Zn, setRelativeScrollTopWithinContainer: Qn, resolveAnchorOffset: $n, clearRestoreReconcile: er, scheduleRestoreReconcile: tr, captureRestoreAnchor: nr, restoreAnchor: rr, getAnchorDrift: ir } = function(e) {
			let { isClient: t, containerRef: n, parsedNodeCount: r, requestFrame: i, cancelFrame: a, resolveScrollContainer: o, getNormalizedScrollTop: s, getOffsetTopWithinRoot: c, isReverseFlexScrollRoot: l, estimateIndexForOffset: u, estimateHeightRange: d, getFallbackNodeHeight: f, clamp: p } = e, m = O(null), h = null, g = [];
			function _() {
				let e = o(), t = n.value;
				if (!e || !t) return null;
				let r = e.ownerDocument || t.ownerDocument || document;
				if (e === r.documentElement || e === r.body || e === r.scrollingElement) {
					let e = t.getBoundingClientRect();
					return Math.max(0, -e.top);
				}
				return Math.max(0, s(e, r, !1) - c(t, e));
			}
			function v(e) {
				var t;
				let r = o(), i = n.value;
				if (!r || !i) return;
				let a = Math.max(0, e), u = r.ownerDocument || i.ownerDocument || document, d = u.defaultView || (typeof window < "u" ? window : null);
				if (r === u.documentElement || r === u.body || r === u.scrollingElement) {
					let e = s(r, u, !0) + i.getBoundingClientRect().top;
					(t = d?.scrollTo) == null || t.call(d, 0, Math.max(0, e + a));
				} else OD(r, u, c(i, r) + a, {
					isReverseFlexScrollRoot: (e) => {
						var t;
						return (t = l?.(e)) != null && t;
					},
					getNormalizedScrollTop: s
				});
			}
			function y(e) {
				let t = r.value, n = p(e.nodeIndex, 0, Math.max(0, t - 1));
				return d(0, n) + Math.max(0, e.offsetWithinNodePx);
			}
			function b() {
				if (h != null && (a?.(h), h = null), t) for (let e of g) window.clearTimeout(e);
				g = [];
			}
			function x(e) {
				let t = y(e), n = _();
				n != null && Math.abs(n - t) <= .5 || v(t);
			}
			return {
				activeRestoreAnchor: m,
				getRelativeScrollTopWithinContainer: _,
				setRelativeScrollTopWithinContainer: v,
				resolveAnchorOffset: y,
				clearRestoreReconcile: b,
				applyRestoreAnchor: x,
				scheduleRestoreReconcile: function() {
					m.value && t && h == null && (h = i ? i(() => {
						h = null, m.value && x(m.value);
					}) : null, h == null && m.value && x(m.value));
				},
				captureRestoreAnchor: function() {
					let e = _(), t = r.value;
					if (e == null || t <= 0) return null;
					let n = p(u(e + 1), 0, t - 1), i = d(0, n), a = f(n);
					return {
						nodeIndex: n,
						offsetWithinNodePx: p(e - i, 0, Math.max(0, a - 1))
					};
				},
				restoreAnchor: function(e) {
					let n = r.value;
					if (m.value = {
						nodeIndex: p(e.nodeIndex, 0, Math.max(0, n - 1)),
						offsetWithinNodePx: Math.max(0, e.offsetWithinNodePx)
					}, b(), x(m.value), t) for (let e of [
						0,
						120,
						280,
						480
					]) g.push(window.setTimeout(() => {
						m.value && x(m.value);
					}, e));
				},
				getAnchorDrift: function(e) {
					let t = _();
					return t == null ? null : t - y(e);
				}
			};
		}({
			isClient: z,
			containerRef: R,
			parsedNodeCount: Mt,
			requestFrame: sn,
			cancelFrame: cn,
			resolveScrollContainer: () => Bn.value || Xe(),
			getNormalizedScrollTop: Qe,
			getOffsetTopWithinRoot: $e,
			isReverseFlexScrollRoot: Ze,
			estimateIndexForOffset: Yn,
			estimateHeightRange: Jn,
			getFallbackNodeHeight: qn,
			clamp: Ci
		}), { nodeHeights: ar, heightStats: or, heightTreeSize: sr, heightSumTree: cr, heightKnownTree: lr, averageNodeHeight: ur, resetHeightMeasurements: dr, pruneHeightMeasurements: fr, rebuildHeightTrees: pr, syncHeightTreeSize: mr, recordNodeHeight: hr, removeNodeHeights: gr, exportHeightCache: _r, importHeightCache: vr, fenwickRangeSum: yr } = function(e = {}) {
			let t = D({}), r = D({
				total: 0,
				count: 0
			}), i = O(0), a = O([]), o = O([]);
			function s() {
				for (let e of Object.keys(t)) delete t[Number(e)];
				r.total = 0, r.count = 0, i.value = 0, a.value = [], o.value = [];
			}
			function c(e, t, n) {
				for (let r = t + 1; r < e.length; r += r & -r) e[r] += n;
			}
			function l(e, t) {
				let n = 0;
				for (let r = t + 1; r > 0; r -= r & -r) n += e[r];
				return n;
			}
			function u(e, t, n) {
				if (n <= t) return 0;
				let r = l(e, n - 1);
				return t <= 0 ? r : r - l(e, t - 1);
			}
			function d(e) {
				i.value = e;
				let n = Array(e + 1).fill(0), r = Array(e + 1).fill(0);
				for (let [i, a] of Object.entries(t)) {
					let t = Number(i), o = Number(a);
					!Number.isFinite(t) || t < 0 || t >= e || !Number.isFinite(o) || o <= 0 || (c(n, t, o), c(r, t, 1));
				}
				a.value = n, o.value = r;
			}
			function f(e) {
				if (!Number.isInteger(e) || e < 0) return !1;
				let n = t[e];
				if (!Number.isFinite(n) || n <= 0) return !1;
				if (delete t[e], r.total = Math.max(0, r.total - n), r.count = Math.max(0, r.count - 1), i.value > e) {
					let t = a.value, r = o.value;
					t.length && r.length && (c(t, e, -n), c(r, e, -1));
				}
				return !0;
			}
			return {
				nodeHeights: t,
				heightStats: r,
				heightTreeSize: i,
				heightSumTree: a,
				heightKnownTree: o,
				averageNodeHeight: n(() => r.count > 0 ? Math.max(12, r.total / r.count) : 32),
				resetHeightMeasurements: s,
				pruneHeightMeasurements: function(e) {
					if (e <= 0) return void s();
					let n = 0, i = 0;
					for (let [r, a] of Object.entries(t)) {
						let o = Number(r), s = Number(a);
						!Number.isFinite(o) || o < 0 || o >= e || !Number.isFinite(s) || s <= 0 ? delete t[o] : (n += s, i++);
					}
					r.total = n, r.count = i;
				},
				rebuildHeightTrees: d,
				syncHeightTreeSize: function(e) {
					let n = i.value;
					if (e === n) return;
					if (e < n || n === 0) return void d(e);
					let r = a.value, s = o.value;
					r.length = e + 1, s.length = e + 1;
					for (let t = n; t < e; t++) r[t + 1] = 0, s[t + 1] = 0;
					for (let i = n; i < e; i++) {
						let e = Number(t[i]);
						!Number.isFinite(e) || e <= 0 || (c(r, i, e), c(s, i, 1));
					}
					for (let t = n + 1; t <= e; t++) {
						let e = t - (t & -t);
						e >= n || (r[t] += u(r, e, n), s[t] += u(s, e, n));
					}
					i.value = e;
				},
				recordNodeHeight: function(n, s, l = {}) {
					(function(n, s, l = {}) {
						var u;
						if (!Number.isFinite(s) || s <= 0) return !1;
						let d = t[n];
						if (d && (!1 === l.allowShrink && s < d || Math.abs(s - d) <= 1)) return !1;
						if (t[n] = s, d ? r.total += s - d : (r.total += s, r.count++), i.value > n) {
							let e = a.value, t = o.value;
							if (e.length && t.length) {
								if (d) {
									let t = s - d;
									t !== 0 && c(e, n, t);
								} else c(e, n, s), c(t, n, 1);
							}
						}
						!1 !== l.notify && ((u = e.onHeightRecorded) == null || u.call(e, n));
					})(n, s, Q(Z({}, l), { notify: !0 }));
				},
				removeNodeHeight: function(t, n = {}) {
					var r;
					let i = f(t);
					return i && !1 !== n.notify && ((r = e.onHeightRecorded) == null || r.call(e, t)), i;
				},
				removeNodeHeights: function(t, n = {}) {
					var r;
					let i = 0, a = Infinity;
					for (let e of t) {
						let t = Number(e);
						f(t) && (i++, t < a && (a = t));
					}
					return i > 0 && !1 !== n.notify && ((r = e.onHeightRecorded) == null || r.call(e, Number.isFinite(a) ? a : void 0)), i;
				},
				exportHeightCache: function() {
					return Object.entries(t).map(([e, t]) => ({
						index: Number(e),
						height: Number(t)
					})).filter((e) => Number.isFinite(e.index) && e.index >= 0 && Number.isFinite(e.height) && e.height > 0).sort((e, t) => e.index - t.index);
				},
				importHeightCache: function(n, a = {}) {
					var o;
					if (!Array.isArray(n)) return;
					let s = i.value, c = !1;
					if (a.mode !== "merge") {
						let e = Object.keys(t);
						if (e.length > 0) {
							for (let n of e) delete t[Number(n)];
							c = !0;
						}
					}
					for (let e of n) {
						let n = Number(e.index), r = Number(e.height);
						if (!Number.isInteger(n) || n < 0 || s > 0 && n >= s || !Number.isFinite(r) || r <= 0) continue;
						let i = t[n];
						i && Math.abs(i - r) <= 1 || (t[n] = r, c = !0);
					}
					c && (function() {
						let e = 0, n = 0, a = i.value;
						for (let [r, i] of Object.entries(t)) {
							let o = Number(r), s = Number(i);
							!Number.isFinite(o) || o < 0 || a > 0 && o >= a || !Number.isFinite(s) || s <= 0 ? delete t[o] : (e += s, n++);
						}
						r.total = e, r.count = n;
					}(), s > 0 && d(s), (o = e.onHeightRecorded) == null || o.call(e));
				},
				fenwickRangeSum: u
			};
		}({ onHeightRecorded: (e) => {
			Kn(e ?? 0), U.value && Go(), Xn.value && tr(), Vn.value && Ia(), wo("node-resize");
		} });
		function br(e) {
			Number.isInteger(e) && e >= 0 && Fn.add(e);
		}
		function xr(e) {
			for (let t of e) br(Number(t));
		}
		function Sr(e) {
			Ln++;
			let t = !0;
			try {
				let n = e();
				return t = !1 !== n, n;
			} finally {
				Ln--, Ln === 0 && t && In.value++;
			}
		}
		function Cr() {
			jn = [], Mn = [], Nn = -1, Fn.clear(), Pn.value = An;
		}
		function wr() {
			Cr(), Sr(() => dr()), kn.length = 0;
		}
		function Tr(e) {
			!Number.isInteger(e) || e < 0 || e >= H.value.length || (kn[e] = Oa(e));
		}
		function Er(e, t, n = {}) {
			let r = ar[e];
			br(e), hr(e, t, n);
			let i = ar[e];
			return Object.is(r, i) ? (Fn.delete(e), !1) : (i && i > 0 ? Tr(e) : r && e < kn.length && (kn[e] = void 0), !0);
		}
		function Dr(e, t) {
			let n = V("getNodeLayoutHeight.content.offsetHeight", () => t.offsetHeight);
			return n > 0 ? n : V("getNodeLayoutHeight.slot.offsetHeight", () => wn.get(e)?.offsetHeight ?? 0);
		}
		function Or(e, t = {}) {
			t.mode === "merge" ? xr(e.map((e) => e.index)) : Cr(), Sr(() => vr(e, t)), eo();
		}
		let kr = n(() => an.value && nn.value), Ar = n(() => Kt.value || bn.value || kr.value && H.value.length > pn.value), jr = n(() => !Ue.value && !1 !== L.batchRendering && fn.value > 0 && (L.maxLiveNodes ?? 0) <= 0), Mr = n(() => !Ue.value && it && !0 === rt.value && !W.value && !Ht.value && !Bt.value && !kr.value && !jr.value), Nr = n(() => !!on && kr.value), Pr = n(() => [
			Nr.value,
			kr.value,
			W.value,
			Ae.value,
			Be.value,
			ze.value,
			pn.value,
			!!on
		].join("|")), Fr = n(() => W.value || U.value), { focusIndex: Ir, liveRange: Lr, updateLiveRange: Rr } = function(e, t) {
			let { parsedNodeCount: r, virtualizationEnabled: i, maxLiveNodesResolved: a, liveNodeBufferResolved: o, clamp: s } = t, c = o ?? n(() => Math.max(0, e.liveNodeBuffer ?? 60)), l = O(0), u = D({
				start: 0,
				end: 0
			});
			return {
				liveNodeBufferResolved: c,
				focusIndex: l,
				liveRange: u,
				updateLiveRange: function() {
					let e = r.value;
					if (!i.value || e === 0) return u.start = 0, void (u.end = e);
					let t = Math.min(a.value, e), n = c.value, o = s(l.value - n, 0, Math.max(0, e - t));
					u.start = o, u.end = Math.min(e, o + t);
				}
			};
		}(L, {
			parsedNodeCount: Mt,
			virtualizationEnabled: W,
			maxLiveNodesResolved: Qt,
			liveNodeBufferResolved: $t,
			clamp: Ci
		}), zr = /* @__PURE__ */ new Map(), Br = /* @__PURE__ */ new Map(), Vr = /* @__PURE__ */ new Map(), Hr = /* @__PURE__ */ new Map(), Ur = [], Wr = /* @__PURE__ */ new Map(), Gr = -1 / 0, Kr = /* @__PURE__ */ new Set(), qr = O(0), Jr = !1, Yr = n(() => (qr.value, Kr.size)), Xr = /* @__PURE__ */ new Map(), Zr = /* @__PURE__ */ new Map(), Qr = O(0), $r = 0, ei = n(() => (Qr.value, $r)), ti = null, ni = n(() => {
			if (!W.value) return H.value.length;
			let e = $t.value, t = Math.max(Lr.end + e, pn.value), n = Math.min(H.value.length, t);
			return Math.max(gn.value, n);
		});
		function ri() {
			Jr || (Jr = !0, queueMicrotask(() => {
				Jr = !1, qr.value += 1;
			}));
		}
		function ii(e, t, n = "node-resize") {
			if (!z || typeof window > "u") return null;
			let r = window.setTimeout(() => {
				Kr.delete(r) && ri();
				try {
					t();
				} finally {
					wo(n);
				}
			}, Math.max(0, e));
			return Kr.add(r), ri(), r;
		}
		function ai(e) {
			z && e != null && (Kr.delete(e) && ri(), window.clearTimeout(e));
		}
		function oi() {
			if (z && typeof window < "u") for (let e of Kr) window.clearTimeout(e);
			Kr.size && (Kr.clear(), ri()), Ur.length = 0, Hr.clear();
		}
		function si(e) {
			Ee.value = e;
		}
		function ci(e) {
			De.value = e;
		}
		function li(e) {
			Oe.value = e;
		}
		let { cancelScheduledFocusSync: ui, scheduleFocusSync: di } = function(e) {
			let { isClient: t, containerRef: n, virtualizationEnabled: r, requestFrame: i, cancelFrame: a, syncFocusToScroll: o } = e, s = null;
			function c() {
				return n.value?.ownerDocument?.defaultView ?? (typeof window < "u" ? window : null);
			}
			function l() {
				if (!s) return;
				let e = c();
				s.viaTimeout ? e ? e.clearTimeout(s.id) : clearTimeout(s.id) : a?.(s.id), s = null;
			}
			return {
				cancelScheduledFocusSync: l,
				scheduleFocusSync: function(e = {}) {
					if (!r.value) return;
					if (!t) return void o(!0);
					if (e.immediate) return l(), void o(!0);
					if (s) return;
					let n = () => {
						s = null, o();
					};
					if (i) return void (s = {
						id: i(n),
						viaTimeout: !1
					});
					let a = c();
					s = {
						id: a ? a.setTimeout(n, 16) : setTimeout(n, 16),
						viaTimeout: !0
					};
				}
			};
		}({
			isClient: z,
			containerRef: R,
			virtualizationEnabled: W,
			requestFrame: sn,
			cancelFrame: cn,
			syncFocusToScroll: function(e = !1) {
				if (!W.value) return;
				let t = Bn.value || Xe();
				if (!t) return;
				let n = t.ownerDocument || R.value?.ownerDocument || document, r = n?.defaultView || (typeof window < "u" ? window : null), i = t === n?.documentElement || t === n?.body, a = H.value.length;
				if (a <= 0) return;
				if (!i && a > 0 && Ze(t)) {
					let n = V("syncFocusToScroll.clientHeight", () => t.clientHeight || 0), r = V("syncFocusToScroll.scrollTop", () => t.scrollTop), i = r < 0 ? -r : r;
					Si(Ci((o = Math.max(0, i) + .5 * Math.max(0, n), Hn.estimateIndexForOffsetFromEnd(o)), 0, Math.max(0, a - 1)), e);
					return;
				}
				var o;
				let s = function(e, t, n, r) {
					let i = R.value;
					if (!i) return null;
					let a = r ? 0 : V("syncFocusToScroll.model.root.getBoundingClientRect", () => e.getBoundingClientRect().top), o = V("syncFocusToScroll.model.container.getBoundingClientRect", () => i.getBoundingClientRect().top), s = Math.max(0, a - o), c = r ? V("syncFocusToScroll.model.viewport.clientHeight", () => n?.innerHeight ?? t.documentElement?.clientHeight ?? e.clientHeight ?? 0) : V("syncFocusToScroll.model.root.clientHeight", () => e.clientHeight);
					return Ci(Yn(s + .5 * Math.max(0, c)), 0, Math.max(0, H.value.length - 1));
				}(t, n, r, i);
				if (s != null) return void Si(s, e);
				let c = i ? null : V("syncFocusToScroll.root.getBoundingClientRect", () => t.getBoundingClientRect()), l = i ? 0 : c.top, u = i ? V("syncFocusToScroll.viewport.clientHeight", () => r?.innerHeight ?? t.clientHeight ?? 0) : c.bottom, d = zn.value, f = null, p = null;
				for (let [e, t] of d) {
					if (!t) continue;
					let n = V("syncFocusToScroll.slot.getBoundingClientRect", () => t.getBoundingClientRect());
					n.bottom <= l || n.top >= u || (f ??= e, p = e);
				}
				if (f == null || p == null) {
					let e = R.value;
					if (!e) return;
					let a = i ? { top: 0 } : V("syncFocusToScroll.fallback.root.getBoundingClientRect", () => t.getBoundingClientRect()), o = V("syncFocusToScroll.fallback.scrollTop", () => Qe(t, n, i)), s = i ? (() => {
						let t = V("syncFocusToScroll.fallback.container.getBoundingClientRect", () => e.getBoundingClientRect()), n = (i ? 0 : a.top) - t.top;
						return Math.max(0, n);
					})() : (() => {
						let n = $e(e, t);
						return Math.max(0, o - n);
					})(), c = i ? V("syncFocusToScroll.fallback.viewport.clientHeight", () => r?.innerHeight ?? n?.documentElement?.clientHeight ?? t.clientHeight ?? 0) : V("syncFocusToScroll.fallback.root.clientHeight", () => t.clientHeight);
					Si(Ci(Yn(s + .5 * Math.max(0, c)), 0, Math.max(0, H.value.length - 1)), !0);
				} else Si(Math.round((f + p) / 2), e);
			}
		}), { visibleNodeIndices: fi, nodeVisibilityHandles: pi, nodeVisibilityWatchStops: mi, nodeVisibilityFallbackTimers: hi, clearVisibilityFallback: gi, markNodeVisible: _i, cleanupNodeVisibility: vi, destroyNodeVisibilityState: yi } = EO({
			isClient: z,
			shouldTrackVisibleNodeIndices: () => kr.value,
			shouldCleanupNodeVisibility: () => W.value,
			onNodeMarkedVisible: (e) => {
				W.value ? di() : Ir.value = Ci(e, 0, Math.max(0, H.value.length - 1));
			},
			onNodeVisibilityCleaned: (e) => {
				wn.delete(e) && To();
			}
		}), { cleanupScrollListener: bi, setupScrollListener: xi } = DO({
			isClient: z,
			virtualizationEnabled: W,
			listenerEnabled: Fr,
			scrollRootElement: Bn,
			resolveScrollContainer: Xe,
			scheduleFocusSync: di,
			onScroll: function() {
				let e = Vn.value;
				if (!e) return;
				let t = ha();
				if (!t || function(e) {
					if (mo() >= Wn) return Gn = null, !1;
					let t = Gn;
					if (t == null) return !0;
					let n = Math.abs(e.scrollTop - t) <= 2;
					return n || (Gn = null), n;
				}(t)) return;
				let n = _a(t);
				(n == null || n < -32 || Math.abs(Math.max(0, n) - Math.max(0, e.distanceFromBottomPx)) > 32) && Fa("restore");
			},
			requestFrame: sn,
			cancelFrame: cn,
			getScrollTop: (e) => {
				let t = e.ownerDocument || R.value?.ownerDocument || document, n = e === t.documentElement || e === t.body || e === t.scrollingElement;
				return V("scrollListener.getScrollTop", () => Qe(e, t, n));
			}
		});
		function Si(e, t = !1) {
			let n = Ci(e, 0, Math.max(0, H.value.length - 1));
			!t && Math.abs(n - Ir.value) <= 1 || (Ir.value = n, Rr());
		}
		function Ci(e, t, n) {
			return Math.min(Math.max(e, t), n);
		}
		function wi(e = H.value.length) {
			let t = Ot();
			return !Number.isInteger(t) || t < 0 ? e : Ci(t, 0, e);
		}
		function Ti(e) {
			return e?.firstElementChild;
		}
		function Ei(e, t) {
			return e ? e.matches?.call(e, t) ? e : e.querySelector(t) : null;
		}
		function Di(e, t) {
			e < 1 || e > 6 || (ke[e] = t);
		}
		function Oi() {
			if (!Ar.value || typeof ResizeObserver > "u") return void (Pe.value = 0);
			let e = V("updateMeasuredContainerWidth.clientWidth", () => R.value?.clientWidth ?? 0);
			Pe.value = e > 0 ? e : 0;
		}
		let ki = null;
		function Ai() {
			ki?.disconnect(), ki = null;
		}
		let ji = n(() => le.value ? zT : BT);
		function Mi() {
			return !1 !== L.codeBlockProps?.showHeader;
		}
		function Ni() {
			return !1 !== L.codeBlockProps?.showCopyButton;
		}
		function Pi() {
			let e = L.codeBlockProps?.showLineNumbers;
			return typeof e == "boolean" ? e : !0 !== L.codeBlockOptions?.disableLineNumbers;
		}
		function Fi(e, t, n) {
			let r = ar[t], i = typeof r == "number" && r > 0;
			if (Jt.value && !i && !function(e) {
				return !!wt.value.paragraph && (e.type === "paragraph" || e.type === "list_item" || e.type === "list");
			}(e)) {
				let t = _D(e, n, Fe.value);
				if (t) return t;
			}
			if (Cn.value && !i && e.type === "code_block") {
				let t = function(e) {
					if (e.type !== "code_block") return null;
					let t = js(e, Es(e));
					return t === zT ? "pre" : t === ji.value || t === BT ? "stream-diffs" : null;
				}(e);
				if (t === "stream-diffs" || t === "pre") return function(e, t) {
					if (!e || e.type !== "code_block") return null;
					let n = t.rendererKind, r = n !== "pre" && !1 !== t.showHeader, i = n === "pre" && !1 !== t.showHeader, a = !!e.diff, o = 0, s = 500;
					if (n === "stream-diffs") {
						let n = bD(e, t.diffStyle), r = function(e) {
							return e ? 0 : 16;
						}(a);
						s = 500, o = Math.round(n * 18 + r);
					} else {
						let n = IT(t.codeBlockOptions), r = function(e, t, n) {
							let r = bD(e, t.diffStyle), i = Number(t.width);
							if (n.overflow !== "wrap" || !Number.isFinite(i) || i <= 0) return r;
							let a = Math.max(1, .6 * n.fontSize), o = !!e.diff, s = o && ST({ diffStyle: t.diffStyle });
							if (!o || s) {
								let r = (o ? yD(e.raw) || [yD(e.originalCode), yD(e.updatedCode)].filter(Boolean).join("\n") : yD(e.code, !0 === e.loading)).split(/\r\n|\n|\r/), s = SD(i, a, r.length, n, t, !1);
								return r.reduce((e, t) => e + xD(t, s, n.tabSize), 0);
							}
							let c = yD(e.originalCode).split(/\r\n|\n|\r/), l = yD(e.updatedCode).split(/\r\n|\n|\r/);
							if (e.originalCode == null && e.updatedCode == null) return r;
							let u = Math.max(c.length, l.length), d = SD(i, a, u, n, t, !0), f = 0;
							for (let e = 0; e < u; e++) f += Math.max(xD(c[e] ?? "", d, n.tabSize), xD(l[e] ?? "", d, n.tabSize));
							return f;
						}(e, t, n);
						o = Math.round(r * n.lineHeight + n.padding + n.paddingBottom), s = n.maxHeight;
					}
					let c = Math.max(1, Math.min(o, s));
					return Z({
						kind: "code-block",
						height: Math.round(c + (n === "pre" ? i ? 37 : 0 : r ? 40 : 0)),
						contentHeight: c,
						rendererKind: n
					}, a && n === "stream-diffs" ? { diffInline: ST({ diffStyle: t.diffStyle }) } : {});
				}(e, {
					rendererKind: t,
					codeBlockOptions: L.codeBlockOptions,
					showHeader: Mi(),
					showLineNumbers: Pi(),
					width: n,
					diffStyle: L.codeBlockOptions?.diffStyle
				});
			}
			return null;
		}
		re(() => {
			if (In.value, Ln > 0) return;
			let e = H.value, t = kt();
			if (!e.length || !Sn.value) return jn = [], Mn = [], Nn = -1, Fn.clear(), void (Pn.value = An);
			let n = Pe.value || V("estimatedNodeHeights.clientWidth", () => R.value?.clientWidth || 0);
			if (!Number.isFinite(n) || n <= 0) return jn = [], Mn = [], Nn = -1, Fn.clear(), void (Pn.value = An);
			let r = function(e) {
				let t = IT(L.codeBlockOptions);
				return [
					Math.round(e),
					Jt.value,
					Cn.value,
					Fe.value,
					t.fontSize,
					t.lineHeight,
					t.fontFamily,
					t.padding,
					t.paddingBottom,
					t.maxHeight,
					t.tabSize,
					t.overflow,
					L.codeBlockOptions?.diffStyle ?? "split",
					Pi(),
					Mi(),
					Ni(),
					le.value,
					wt.value,
					dD.value
				];
			}(n), i = jn.length <= e.length && (o = r, (a = Mn).length === o.length && a.every((e, t) => Object.is(e, o[t])));
			var a, o;
			let s = i && Nn === t ? e.length : i ? wi(e.length) : 0, c = i ? Array.from(Fn) : [];
			jn.length = e.length;
			for (let t = s; t < e.length; t++) jn[t] = Fi(e[t], t, n);
			for (let t of c) t >= 0 && t < e.length && t < s && (jn[t] = Fi(e[t], t, n));
			Fn.clear(), Mn = r, Nn = t, Pn.value = jn, te(Pn);
		}, { flush: "sync" });
		let Ii = n(() => Pn.value);
		Hn = function(e) {
			let t = !0, n = -1, r = [0], i = "", a = -1, o = /* @__PURE__ */ new WeakMap();
			function s(e = 0) {
				t = !0, e <= 0 ? n = 0 : (n < 0 || e < n) && (n = e);
			}
			function c(t) {
				let n = e.nodeHeights[t];
				if (Number.isFinite(n) && n > 0) return n;
				let r = e.parsedNodes.value[t], i = r?.type, a = !!e.hasCustomParagraphComponent?.call(e), s = e.estimatedNodeHeights.value[t], c = s?.height;
				if (!function(e, t, n) {
					return !(!n || t?.kind !== "simple-text" || e !== "paragraph" && e !== "list_item" && e !== "list");
				}(i, s, a) && Number.isFinite(c) && c > 0) return c;
				let l = function(t, n) {
					if (!t || typeof t != "object" || !1 === e.shouldCacheStaticFallbackHeight?.call(e)) return HD(t, n);
					let r = t, i = o.get(r);
					if (i && i.width === n) return i.height;
					let a = HD(t, n);
					return o.set(r, {
						width: n,
						height: a
					}), a;
				}(r, e.getContainerWidth() || 640);
				return i === "heading" || i === "paragraph" && l <= 28 && function(e, t) {
					if (t) return !1;
					let n = e.children;
					return !Array.isArray(n) || !n.length || n.every(RD);
				}(r, a) ? l : Math.max(e.averageNodeHeight.value, l);
			}
			function l() {
				let o = e.parsedNodes.value.length, l = e.getPrefixCacheKeyParts().join(":"), u = r;
				i !== l && (i = l, s(0));
				let d = e.averageNodeHeight.value;
				a !== d && (a = d, s(0)), u.length > o + 1 && (u.length = o + 1, n >= 0 && n >= u.length - 1 && (t = !1));
				let f = u.length - 1;
				if (!t) {
					if (f === o) return u;
					n = f;
				}
				let p = Math.min(n, f);
				u.length < o + 1 && (u.length = o + 1);
				for (let t = p; t < o; t++) u[t + 1] = u[t] + (e.heightEstimationActive.value ? c(t) : e.nodeHeights[t] ?? d);
				return t = !1, n = o, u;
			}
			function u(t) {
				let n = e.parsedNodes.value.length;
				if (n <= 0 || t <= 0) return 0;
				let r = l();
				if (t >= (r[n] ?? 0)) return n - 1;
				let i = 0, a = n - 1, o = n - 1;
				for (; i <= a;) {
					let e = i + a >> 1;
					(r[e + 1] ?? 0) >= t ? (o = e, a = e - 1) : i = e + 1;
				}
				return o;
			}
			function d(t, n) {
				if (t >= n) return 0;
				if (e.heightEstimationActive.value) return function(t, n) {
					let r = e.parsedNodes.value.length, i = UD(Math.trunc(t), 0, r), a = UD(Math.trunc(n), i, r);
					if (i >= a) return 0;
					let o = l();
					return (o[a] ?? 0) - (o[i] ?? 0);
				}(t, n);
				if (e.heightTreeSize.value !== e.parsedNodes.value.length) {
					let r = 0;
					for (let i = t; i < n; i++) r += e.nodeHeights[i] ?? e.averageNodeHeight.value;
					return r;
				}
				let r = e.heightSumTree.value, i = e.heightKnownTree.value;
				if (!r.length || !i.length) {
					let r = 0;
					for (let i = t; i < n; i++) r += e.nodeHeights[i] ?? e.averageNodeHeight.value;
					return r;
				}
				return e.fenwickRangeSum(r, t, n) + (n - t - e.fenwickRangeSum(i, t, n)) * e.averageNodeHeight.value;
			}
			function f(t) {
				if (t <= 0) return 0;
				let n = e.parsedNodes.value;
				if (e.heightEstimationActive.value) return u(t);
				if (e.heightTreeSize.value === n.length && e.heightSumTree.value.length && e.heightKnownTree.value.length) {
					let r = e.averageNodeHeight.value, i = e.heightSumTree.value, a = e.heightKnownTree.value, o = (t) => t <= 0 ? 0 : e.fenwickRangeSum(i, 0, t) + (t - e.fenwickRangeSum(a, 0, t)) * r, s = 0, c = n.length - 1, l = n.length - 1;
					for (; s <= c;) {
						let e = s + c >> 1;
						o(e + 1) >= t ? (l = e, c = e - 1) : s = e + 1;
					}
					return l;
				}
				let r = t;
				for (let t = 0; t < n.length; t++) {
					let n = e.nodeHeights[t] ?? e.averageNodeHeight.value;
					if (r <= n) return t;
					r -= n;
				}
				return Math.max(0, n.length - 1);
			}
			function p() {
				if (!e.heightEstimationActive.value) return 0;
				let t = 0, n = e.estimatedNodeHeights.value;
				for (let r = 0; r < n.length; r++) {
					if (!n[r]) continue;
					let i = e.nodeHeights[r];
					Number.isFinite(i) && i > 0 || t++;
				}
				return t;
			}
			return {
				markFallbackHeightPrefixDirty: s,
				getFallbackNodeHeight: c,
				estimateHeightRange: d,
				estimateIndexForOffset: f,
				estimateIndexForOffsetFromEnd: function(t) {
					let n = e.parsedNodes.value;
					if (!n.length) return 0;
					if (t <= 0) return Math.max(0, n.length - 1);
					if (e.heightEstimationActive.value) {
						let e = l()[n.length] ?? 0;
						return u(Math.max(0, e - t));
					}
					if (e.heightTreeSize.value === n.length) {
						let e = d(0, n.length);
						return f(Math.max(0, e - t));
					}
					let r = t;
					for (let t = n.length - 1; t >= 0; t--) {
						let n = e.nodeHeights[t] ?? e.averageNodeHeight.value;
						if (r <= n) return t;
						r -= n;
					}
					return 0;
				},
				getEstimatedNodeHeightCount: p,
				buildVirtualHeightSummary: function(t) {
					let n = e.parsedNodes.value.length;
					return {
						totalNodes: n,
						measuredCount: e.heightStats.count,
						estimatedCount: p(),
						averageNodeHeight: e.averageNodeHeight.value,
						topSpacerHeight: t.topSpacerHeight,
						bottomSpacerHeight: t.bottomSpacerHeight,
						estimatedTotalHeight: d(0, n),
						width: t.width ?? e.getContainerWidth()
					};
				}
			};
		}({
			parsedNodes: H,
			nodeHeights: ar,
			heightStats: or,
			heightTreeSize: sr,
			heightSumTree: cr,
			heightKnownTree: lr,
			averageNodeHeight: ur,
			heightEstimationActive: Kt,
			estimatedNodeHeights: Ii,
			getContainerWidth: Yt,
			shouldCacheStaticFallbackHeight: () => !c.nodes?.length,
			hasCustomParagraphComponent: () => !!wt.value.paragraph,
			getPrefixCacheKeyParts: () => {
				let e = ID(Pe.value || V("getFallbackHeightPrefix.clientWidth", () => R.value?.clientWidth || 0));
				return [
					c.virtualScroll?.measurementKey == null ? "" : String(c.virtualScroll.measurementKey),
					e,
					+!!Kt.value,
					dD.value,
					+!!wt.value.paragraph
				];
			},
			fenwickRangeSum: yr
		}), Ne = !0, I(() => H.value.length, (e, t) => {
			var n;
			Kn(t != null && e >= t ? wi(e) : 0), e <= 0 ? wr() : (e < sr.value && (n = e, Cr(), Sr(() => fr(n))), mr(e));
		}, { immediate: !0 });
		let Li = n(() => {
			if (!W.value) return H.value.map((e, t) => ({
				node: e,
				index: t
			}));
			let e = H.value.length, t = Ci(Lr.start, 0, e), n = Ci(Lr.end, t, e);
			return H.value.slice(t, n).map((e, n) => ({
				node: e,
				index: t + n
			}));
		}), Ri = n(() => W.value ? Jn(0, Math.min(Lr.start, H.value.length)) : 0), zi = n(() => {
			if (!W.value) return 0;
			let e = H.value.length;
			return Jn(Math.min(Lr.end, e), e);
		});
		function Bi() {
			return Hn.buildVirtualHeightSummary({
				topSpacerHeight: Ri.value,
				bottomSpacerHeight: zi.value,
				width: Ji()
			});
		}
		function Vi() {
			let e = H.value;
			return Q(Z({}, Bi()), {
				probe: {
					paragraphReady: !!Fe.value.paragraph,
					listItemReady: !!Fe.value.listItem,
					listWrapperOverhead: Fe.value.listWrapperOverhead,
					headingReadyLevels: Object.entries(Fe.value.headings).filter(([, e]) => !!e).map(([e]) => Number(e))
				},
				nodes: e.map((e, t) => ({
					index: t,
					type: e.type,
					estimateKind: Ii.value[t]?.kind ?? null,
					rendererKind: Ii.value[t]?.rendererKind ?? null,
					estimatedHeight: Ii.value[t]?.height ?? null,
					estimatedContentHeight: Ii.value[t]?.contentHeight ?? null,
					measuredHeight: ar[t] ?? null
				}))
			});
		}
		function Hi() {
			return c.indexKey == null ? Ht.value ? `virtual-${K()}` : "markdown-renderer" : String(c.indexKey);
		}
		function Ui(e) {
			let t = String(e), n = `${Hi()}-`;
			if (!t.startsWith(n)) return null;
			let r = t.slice(n.length).match(/^(\d+)(?:$|-)/);
			if (!r) return null;
			let i = Number(r[1]);
			return !Number.isInteger(i) || i < 0 || i >= H.value.length ? null : i;
		}
		function K() {
			let e = c.virtualScroll?.sessionKey;
			return String(e != null && e !== "" ? e : c.indexKey ?? L.customId ?? xt);
		}
		function Wi() {
			let e = c.virtualScroll?.threadKey;
			return e == null || e === "" ? void 0 : String(e);
		}
		let Gi = n(() => Wi() ?? String(c.indexKey ?? L.customId ?? xt));
		function Ki(e) {
			return (e ?? "") === (Wi() ?? "");
		}
		function qi() {
			var e = c.virtualScroll?.measurementKey, t = function(e) {
				let t = e.codeBlockProps, n = e.codeBlockOptions, r = n?.parseDiffOptions;
				return [
					e.isDark ? "dark" : "light",
					e.renderCodeBlocksAsPre ? "code-pre" : "code-rich",
					!1 === e.codeBlockStream ? "code-static" : "code-stream",
					VO(e.codeBlockMinWidth),
					VO(e.codeBlockMaxWidth),
					VO(n?.fontSize),
					VO(n?.lineHeight),
					VO(n?.fontFamily),
					VO(n?.maxHeight),
					VO(n?.tabSize),
					VO(n?.padding),
					VO(n?.overflow),
					VO(n?.disableLineNumbers),
					VO(n?.diffStyle),
					VO(n?.diffIndicators),
					VO(n?.hunkSeparators),
					VO(n?.expandUnchanged),
					VO(n?.collapsedContextThreshold),
					VO(n?.expansionLineCount),
					VO(r?.context),
					VO(t?.showHeader),
					VO(t?.showCopyButton),
					VO(t?.showExpandButton),
					VO(t?.showPreviewButton),
					VO(t?.showCollapseButton),
					VO(t?.showFontSizeButtons),
					VO(t?.showLineNumbers)
				].join("\0");
			}({
				renderCodeBlocksAsPre: le.value,
				isDark: L.isDark,
				codeBlockStream: L.codeBlockStream,
				codeBlockMinWidth: L.codeBlockMinWidth,
				codeBlockMaxWidth: L.codeBlockMaxWidth,
				codeBlockOptions: L.codeBlockOptions,
				codeBlockProps: L.codeBlockProps
			});
			return [e == null ? "" : String(e), t].join("\0");
		}
		function Ji() {
			return Yt();
		}
		let Yi = n(() => ID(Ji())), Xi = n(() => [qi(), Yi.value].join("\0")), Zi = n(() => Ht.value ? [
			"virtual",
			Wi() ?? "",
			K(),
			Xi.value
		].join("\0") : c.indexKey);
		function Qi() {
			Qr.value += 1;
		}
		function $i(e) {
			return !(!e || !Number.isInteger(e.index) || e.index < 0 || e.index >= H.value.length || e.sessionKey !== K() || e.threadKey !== Wi() || e.layoutEpochKey !== Xi.value);
		}
		function ea(e) {
			let t = String(e), n = Zr.get(t);
			return n ? $i(n) ? n.index : null : Ui(t);
		}
		function ta(e = "async-node") {
			(Xr.size || Zr.size) && ($r = 0, Xr.clear(), Zr.clear(), Qi(), wo(e));
		}
		let na = h(hx, null), ra = {
			reportHeight(e, t) {
				if (!U.value) return;
				let n = ea(e);
				if (n == null) return;
				let r = zr.get(n);
				if (!r) return;
				let i = Number(t), a = Dr(n, r);
				(function(e, t, n = {}) {
					Sr(() => Er(e, t, n));
				})(n, Number.isFinite(i) && i > 0 ? Math.max(i, a || 0) : a);
			},
			markPending(e) {
				if (!U.value) return;
				let t = Ui(e);
				t != null && function(e, t) {
					let n = Zr.get(e);
					if (n && $i(n)) return Xr.set(e, Math.max(0, Xr.get(e) ?? 0) + 1), $r += 1, Qi(), void wo("async-node");
					Xr.set(e, 1), $r += 1, Zr.set(e, function(e) {
						return {
							index: e,
							sessionKey: K(),
							threadKey: Wi(),
							layoutEpochKey: Xi.value
						};
					}(t)), Qi(), wo("async-node");
				}(String(e), t);
			},
			markSettled(e) {
				if (!U.value) return;
				let t = String(e), n = ea(e);
				if ((n != null || function(e) {
					return Xr.has(String(e));
				}(t)) && function(e) {
					let t = Xr.get(e) ?? 0;
					return !(t <= 0 || (t <= 1 ? (Xr.delete(e), Zr.delete(e)) : Xr.set(e, t - 1), $r = Math.max(0, $r - 1), Qi(), t === 1 && wo("async-node"), 0));
				}(t) && n != null) {
					let e = zr.get(n);
					e && Mo(n, e);
				}
			}
		};
		function ia(e) {
			if (e !== void 0) return e;
			let t = 0;
			for (let e of zr.values()) t += V("getVisibleDomHeight.offsetHeight", () => e.offsetHeight);
			return t;
		}
		E(hx, {
			reportHeight(e, t) {
				ra.reportHeight(e, t), na?.reportHeight(e, t);
			},
			markPending(e) {
				ra.markPending(e), na?.markPending(e);
			},
			markSettled(e) {
				ra.markSettled(e), na?.markSettled(e);
			}
		});
		let aa, oa = null, sa = null;
		function ca(e) {
			return !1 !== e && e != null && e !== "";
		}
		function la() {
			return W.value ? function() {
				if (!W.value) return !0;
				let e = H.value.length, t = Ci(Lr.start, 0, e), n = Ci(Lr.end, t, e);
				if (t >= n) return !0;
				for (let e = t; e < n; e++) if (!wn.has(e) || Eo(e) && !zr.has(e)) return !1;
				return !0;
			}() : gn.value >= ni.value;
		}
		function ua() {
			return !0 === rt.value && !at.value && ei.value === 0 && Kr.size === 0 && Wr.size === 0 && ti == null && la();
		}
		function da() {
			if (c.virtualScroll?.settleMode !== "manual" || oa === K() && aa === Wi()) return !0;
			let e = c.virtualScroll?.settledToken;
			return !!ca(e) && sa === Jo(e);
		}
		function fa() {
			return ua() && da();
		}
		function pa(e, t) {
			return t.totalNodes <= 0 ? e === "final" ? "final" : "estimate" : t.measuredCount >= t.totalNodes ? e === "final" ? "final" : "measured" : t.measuredCount > 0 || t.estimatedCount > 0 ? "mixed" : "estimate";
		}
		function ma(e = "manual", t, n) {
			let r = Bi(), i = function(e) {
				return e || (!0 === rt.value ? !la() || Wr.size > 0 || ti != null ? "measuring" : fa() ? "settled" : "settling" : H.value.length > 0 ? "streaming" : "estimating");
			}(t);
			return {
				sessionKey: K(),
				threadKey: Wi(),
				phase: i,
				nodeCount: r.totalNodes,
				liveRange: {
					start: Lr.start,
					end: Lr.end
				},
				renderedCount: gn.value,
				measuredCount: r.measuredCount,
				estimatedCount: r.estimatedCount,
				averageNodeHeight: r.averageNodeHeight,
				topSpacerHeight: r.topSpacerHeight,
				bottomSpacerHeight: r.bottomSpacerHeight,
				visibleDomHeight: ia(n),
				totalHeight: ga(r),
				width: r.width,
				final: !0 === rt.value,
				stable: fa(),
				confidence: pa(i, r),
				reason: e
			};
		}
		function ha() {
			let e = Bn.value || Xe(), t = R.value;
			if (!e || !t) return null;
			let n = e.ownerDocument || t.ownerDocument || document, r = e === n.documentElement || e === n.body || e === n.scrollingElement;
			return {
				root: e,
				doc: n,
				isViewportRoot: r,
				scrollTop: V("getScrollBox.scrollTop", () => Qe(e, n, r)),
				scrollHeight: V("getScrollBox.scrollHeight", () => r ? Math.max(n.documentElement?.scrollHeight ?? 0, n.body?.scrollHeight ?? 0, e.scrollHeight ?? 0) : e.scrollHeight),
				clientHeight: V("getScrollBox.clientHeight", () => r ? n.documentElement?.clientHeight || e.clientHeight || 0 : e.clientHeight)
			};
		}
		function ga(e) {
			let t = H.value.length, n = Math.max(0, Jn(0, t)), r = V("getRendererLogicalHeight.offsetHeight", () => R.value?.offsetHeight ?? 0), i = Math.max(0, r > 0 ? r : V("getRendererLogicalHeight.scrollHeight", () => R.value?.scrollHeight ?? 0));
			return t <= 0 ? Math.ceil(r) : W.value ? n > 0 ? Math.max(1, Math.ceil(n), function() {
				let e = Ri.value + zi.value;
				for (let t of wn.values()) t && (e += Math.max(0, V("getVirtualizedDomLogicalHeight.offsetHeight", () => t.offsetHeight || 0)));
				return Math.ceil(Math.max(0, e));
			}(), function(e, t) {
				return e <= 0 || t <= 0 ? 0 : t <= e + Math.max(512, .05 * e) ? Math.ceil(t) : 0;
			}(n, i)) : Math.max(1, Math.ceil(i)) : U.value ? n > 0 || or.count > 0 || (e?.estimatedCount ?? Hn.getEstimatedNodeHeightCount()) > 0 ? (hn.value && gn.value, Math.max(1, Math.ceil(i), Math.ceil(n))) : Math.ceil(i) : Math.max(1, Math.ceil(i), Math.ceil(n));
		}
		function _a(e) {
			let t = R.value;
			if (!t) return null;
			let n = V("getRendererBottomDistanceFromViewport.getBoundingClientRect", () => t.getBoundingClientRect());
			return function(e) {
				return e.isViewportRoot ? e.clientHeight : V("getViewportBottomInRoot.getBoundingClientRect", () => e.root.getBoundingClientRect().bottom);
			}(e) - n.bottom;
		}
		function va(e = {}) {
			let t = !1 !== e.requireViewport, n = function(e = 64) {
				let t = ha(), n = R.value;
				if (!t || !n) return !1;
				let r = function(e) {
					if (e.isViewportRoot) return {
						top: 0,
						bottom: e.clientHeight
					};
					let t = V("getVirtualViewportRect.getBoundingClientRect", () => e.root.getBoundingClientRect());
					return {
						top: t.top,
						bottom: t.bottom
					};
				}(t), i = V("isRendererNearVirtualViewport.getBoundingClientRect", () => n.getBoundingClientRect());
				return i.bottom >= r.top - e && i.top <= r.bottom + e;
			}();
			if (t && !n) return null;
			let r = function() {
				let e = ha(), t = R.value;
				if (!e || !t || Math.max(0, e.scrollHeight - e.scrollTop - e.clientHeight) > 64) return null;
				let n = _a(e);
				return n == null ? null : n >= -8 && n <= 160 ? {
					type: "bottom",
					distanceFromBottomPx: Math.max(0, n)
				} : null;
			}();
			if (r) return {
				anchor: r,
				captured: !0
			};
			let i = nr();
			if (i) return {
				anchor: {
					type: "node",
					nodeIndex: i.nodeIndex,
					offsetWithinNodePx: i.offsetWithinNodePx
				},
				captured: n
			};
			if (!0 === e.allowFallback) {
				let e = function() {
					let e = H.value.length;
					return e <= 0 ? null : {
						type: "node",
						nodeIndex: Ci(Ir.value, 0, Math.max(0, e - 1)),
						offsetWithinNodePx: 0
					};
				}();
				return e ? {
					anchor: e,
					captured: !1
				} : null;
			}
			return null;
		}
		function ya(e) {
			let t = 2166136261;
			for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
			return (t >>> 0).toString(36);
		}
		function ba(e, t) {
			let n = e;
			for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
			return n ^= 31, n = Math.imul(n, 16777619), n;
		}
		let xa = /* @__PURE__ */ new Set([
			"children",
			"items",
			"header",
			"rows",
			"cells",
			"attrs",
			"data",
			"term",
			"definition"
		]);
		function Sa(e, t = /* @__PURE__ */ new WeakSet(), n = 0) {
			if (e == null || typeof e == "number" || typeof e == "boolean") return String(e);
			if (typeof e == "string") return `s:${function(e) {
				let t = e.length > 8192 ? `${e.slice(0, 8192)}...${e.length}` : e;
				return `${e.length}:${ya(t)}`;
			}(e)}`;
			if (typeof e == "function") return "fn";
			if (typeof e != "object") return typeof e;
			if (t.has(e)) return "cycle";
			if (n >= 6) return "max-depth";
			t.add(e);
			try {
				if (Array.isArray(e)) {
					if (e.length <= 160) {
						let r = [];
						for (let i = 0; i < e.length; i++) r.push(Sa(e[i], t, n + 1));
						return `a:${e.length}:${r.join(",")}`;
					}
					let r = [], i = [], a = Math.max(0, e.length - 32), o = 2166136261;
					for (let s = 0; s < e.length; s++) {
						let c = Sa(e[s], t, n + 1);
						o = ba(o, c), s < 32 && r.push(c), s >= a && i.push(c);
					}
					return [
						`a:${e.length}`,
						`h=${r.join(",")}`,
						`t=${i.join(",")}`,
						`all=${(o >>> 0).toString(36)}`
					].join(":");
				}
				let r = e, i = Object.keys(r).filter((e) => {
					let t = r[e];
					return e !== "parent" && e !== "el" && e !== "component" && (t == null || typeof t == "string" || typeof t == "number" || typeof t == "boolean" || xa.has(e));
				}).sort();
				return `o:${i.length}:${i.map((e) => `${e}=${Sa(r[e], t, n + 1)}`).join(";")}`;
			} finally {
				t.delete(e);
			}
		}
		let Ca = -1, wa = /* @__PURE__ */ new Map(), Ta = -1, Ea = "", Da = [2166136261];
		function Oa(e) {
			let t = H.value[e], n = kt();
			if (Ca !== n && (Ca = n, wa.clear()), !t) return "";
			if (c.nodes?.length || L.parseOptions || L.customMarkdownIt || Et.value.__markstreamHasCustomParserExtensions || Object.keys(wt.value).length !== 0) return ya(Sa(t));
			let r = wa.get(e);
			if (r !== void 0) return r;
			let i = ya(Sa(t));
			return wa.set(e, i), i;
		}
		function ka(e, t) {
			let n = e;
			for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
			return n >>> 0;
		}
		function Aa() {
			let e = Me.value;
			if (Ta === e) return Ea;
			let t = H.value.length, n = wi(t);
			(Ta !== e - 1 || n > t || Da.length < n + 1) && (n = 0), n === 0 ? Da = [2166136261] : Da.length = n + 1;
			for (let e = n; e < t; e++) {
				let t = Oa(e);
				Da[e + 1] = ka(Da[e] ?? 2166136261, t);
			}
			return Da.length = t + 1, Ea = ((Da[t] ?? 2166136261) >>> 0).toString(36), Ta = e, Ea;
		}
		function ja(e, t = {}) {
			let n = !0 === t.includeHeightCache, r = t.includeContentHash ?? n, i = n ? function(e) {
				let t = function() {
					let e = Number(c.virtualScroll?.heightCacheLimit ?? 5e3);
					return !Number.isFinite(e) || e <= 0 ? Infinity : Math.max(1, Math.trunc(e));
				}();
				if (!Number.isFinite(t) || e.length <= t) return e;
				let n = /* @__PURE__ */ new Map(), r = (e) => {
					!e || n.size >= t || n.set(e.index, e);
				}, i = H.value.length, a = Ci(Lr.start - 2 * $t.value, 0, i), o = Ci(Lr.end + 2 * $t.value, a, i);
				for (let t of e) t.index >= a && t.index < o && r(t);
				let s = Math.max(1, Math.ceil(e.length / t));
				for (let i = 0; i < e.length && n.size < t; i += s) r(e[i]);
				for (let i = e.length - 1; i >= 0 && n.size < t; i -= s) r(e[i]);
				return Array.from(n.values()).sort((e, t) => e.index - t.index).slice(0, t);
			}(_r().map((e) => {
				let t = H.value[e.index];
				return t ? Q(Z({}, e), {
					nodeType: String(t.type ?? ""),
					signature: Oa(e.index)
				}) : null;
			}).filter((e) => !!e)) : [], a = va({
				allowFallback: !0 === t.allowAnchorFallback,
				requireViewport: t.requireViewport
			});
			return a || i.length || !0 === t.includeEmptyState ? Q(Z({
				sessionKey: e.sessionKey,
				threadKey: e.threadKey
			}, a ? {
				anchor: a.anchor,
				anchorCaptured: a.captured
			} : { anchorCaptured: !1 }), {
				metrics: e,
				width: e.width,
				contentHash: r ? Aa() : void 0,
				measurementKey: qi() || void 0,
				heightCache: i.length ? i : void 0
			}) : null;
		}
		function Ma(e) {
			var t, n;
			let r = ha();
			if (!r) return;
			let i = function(e) {
				let t = R.value;
				if (!t) return null;
				let n = $e(t, e.root), r = H.value.length, i = V("getRendererBottomOffsetWithinRoot.offsetHeight", () => t.offsetHeight || 0), a = Math.max(0, i > 0 ? i : r > 0 ? V("getRendererBottomOffsetWithinRoot.scrollHeight", () => t.scrollHeight || 0) : 0), o = ga();
				return n + Math.max(a, o);
			}(r);
			if (i == null) return;
			let a = Math.max(0, e.distanceFromBottomPx), o = Math.max(0, i - r.clientHeight - a);
			(function(e) {
				Wn = mo() + 120, Gn = e;
			})(o), r.isViewportRoot ? (n = (t = r.doc.defaultView)?.scrollTo) == null || n.call(t, 0, o) : OD(r.root, r.doc, o, {
				isReverseFlexScrollRoot: Ze,
				getNormalizedScrollTop: Qe
			});
		}
		let Na = [];
		function Pa() {
			if (z) for (Un != null && (cn?.(Un), Un = null); Na.length;) {
				let e = Na.pop();
				e != null && window.clearTimeout(e);
			}
		}
		function Fa(e) {
			let t = !!Vn.value;
			Vn.value = null, Wn = 0, Gn = null, Pa(), t && e && wo(e);
		}
		function Ia() {
			if (!Vn.value || !z || Un != null) return;
			let e = () => {
				Un = null;
				let e = Vn.value;
				e && Ma(e);
			};
			Un = sn ? sn(e) : null, Un ?? e();
		}
		function La(e, t = {}) {
			let n = H.value.length;
			return n <= 0 ? [] : e.filter((e) => !(!Number.isInteger(e.index) || e.index < 0 || e.index >= n) && !(!Number.isFinite(e.height) || e.height <= 0) && !(t.requireSignature && !e.signature) && !(t.requireCompatibilityMetadata && !e.nodeType && !e.signature) && function(e) {
				let t = H.value[e.index];
				return !(!t || e.nodeType && e.nodeType !== String(t.type ?? "") || e.signature && e.signature !== Oa(e.index));
			}(e));
		}
		function Ra(e) {
			let t = ID(Ji()), n = ID(e);
			return t !== -1 && n !== -1 && t === n;
		}
		function za(e) {
			let t = Number(e?.width);
			if (Number.isFinite(t) && t > 0) return t;
			let n = Number(e?.metrics?.width);
			return Number.isFinite(n) && n > 0 ? n : null;
		}
		function Ba(e) {
			return e.sessionKey === K() && !!Ki(e.threadKey) && (e.measurementKey ?? "") === qi() && !!Ra(za(e)) && !!function(e) {
				let t = e.heightCache;
				return !!t?.length && (Va(e) ? t.some((e) => !!(e.nodeType || e.signature)) : t.some((e) => !!e.signature));
			}(e);
		}
		function Va(e) {
			return !!(e.contentHash && e.contentHash === Aa());
		}
		function Ha(e) {
			return !Va(e);
		}
		let Ua = null, Wa = null, Ga = null, Ka = null, qa = null;
		function Ja(e) {
			let t = e.map((e) => [
				e.index,
				Math.round(10 * e.height),
				e.nodeType ?? "",
				e.signature ?? ""
			].join("")).join(""), n = ID(Ji());
			return [
				Wi() ?? "",
				K(),
				qi(),
				H.value.length,
				n,
				e.length,
				ya(t)
			].join(":");
		}
		function Ya(e = ((e) => (e = c.virtualScroll)?.heightCache)()) {
			if (!U.value || !e?.length || H.value.length <= 0 || !Ra((t = c.virtualScroll)?.heightCacheWidth)) return !1;
			var t;
			let n = La(e, { requireSignature: !0 });
			if (!n.length) return !1;
			let r = Ja(n);
			return r === Ua ? (Wa = "standalone", !0) : (Or(n, { mode: "merge" }), Kn(), Ua = r, Wa = "standalone", vo(), wo("restore"), !0);
		}
		function Xa() {
			let e = c.virtualScroll?.restoreAnchor;
			return e == null || !1 === e ? null : !0 === e ? "true" : String(e);
		}
		function Za(e, t = {}) {
			if (!U.value || !e || e.sessionKey !== K() || !Ki(e.threadKey) || H.value.length <= 0) return !1;
			let n = !!e.heightCache?.length && !Qa(), r = !e.anchor || !1 === e.anchorCaptured && !0 !== t.allowUncapturedAnchor ? null : e.anchor, i = !0 === t.restoreAnchor && !!r && !Qa() && Number(za(e)) > 0, a = !1;
			if (e.heightCache?.length && Ba(e)) {
				let t = La(e.heightCache, {
					requireCompatibilityMetadata: !e.contentHash,
					requireSignature: Ha(e)
				});
				t.length && (Or(t, { mode: "merge" }), Kn(), Ua = Ja(t), Wa = "restore", vo(), a = !0);
			}
			if (n || i) return !1;
			if (!t.restoreAnchor || !r) return a && wo("restore"), !0;
			let o = function(e, t) {
				let n = e.anchor, r = n ? n.type === "bottom" ? `bottom:${Math.round(n.distanceFromBottomPx)}` : `node:${n.nodeIndex}:${Math.round(n.offsetWithinNodePx)}` : "none";
				return [
					Wi() ?? "",
					K(),
					qi(),
					Yi.value,
					t,
					r
				].join(":");
			}(e, t.restoreToken ?? "imperative");
			return Ga === o ? (a && wo("restore"), !0) : (Ga = o, function(e) {
				let t = () => {
					if (e.type === "node") return Fa(), void rr({
						nodeIndex: e.nodeIndex,
						offsetWithinNodePx: e.offsetWithinNodePx
					});
					if (er(), Xn.value = null, Vn.value = e, Pa(), Ma(e), z) for (let e of [
						0,
						120,
						280,
						480
					]) Na.push(window.setTimeout(() => {
						let e = Vn.value;
						e && Ma(e);
					}, e));
				};
				(function(e) {
					if (!W.value) return !1;
					let t = H.value.length;
					return !(t <= 0 || (Ir.value = e.type === "node" ? Ci(e.nodeIndex, 0, t - 1) : t - 1, Rr(), 0));
				})(e) ? v(t) : t();
			}(r), wo("restore"), !0);
		}
		function Qa() {
			let e = Ji();
			return Number.isFinite(e) && e > 0;
		}
		function $a(e) {
			return e.sessionKey === K() && !!Ki(e.threadKey) && (H.value.length <= 0 || !(!e.heightCache?.length || Qa()) || !(!(e.anchor && Number(za(e)) > 0) || Qa()));
		}
		function eo() {
			kn.length = 0;
			for (let e of Object.keys(ar)) {
				let t = Number(e);
				Number.isInteger(t) && t >= 0 && t < H.value.length && Tr(t);
			}
		}
		function to() {
			ti != null && (cn?.(ti), ti = null), ko();
		}
		function no() {
			return !z || un ? Promise.resolve() : new Promise((e) => {
				let t = !1, n = null, r = () => {
					t || (t = !0, n != null && window.clearTimeout(n), e());
				};
				if (sn) return sn(r), void (n = window.setTimeout(r, 50));
				n = window.setTimeout(r, 0);
			});
		}
		function ro(e, t = Wi(), n = Xi.value) {
			return K() === e && Wi() === t && Xi.value === n;
		}
		function io() {
			return jC(this, arguments, function* (e = {}) {
				let t = K(), n = Wi(), r = Xi.value, i = e.frames ?? 2, a = e.timeoutMs ?? 120, o = e.reason ?? "manual", s = e.expectedSettledTokenKey, l = !0 === e.flushPendingTimers, u = ma(o), d = () => Q(Z({}, u), {
					phase: u.final ? "settling" : u.phase,
					stable: !1,
					confidence: u.confidence === "final" ? "mixed" : u.confidence,
					reason: o
				}), f = () => ro(t, n, r) && (s == null || go() === s);
				for (let e = 0; e < i; e++) {
					if (yield v(), !f() || (yield no(), !f())) return d();
					No(), to();
				}
				if (yield function(e) {
					return !z || e <= 0 ? Promise.resolve() : new Promise((t) => window.setTimeout(t, e));
				}(a), !f() || (l && oi(), No(), to(), !f())) return d();
				let p = ua();
				p && (oa = t, aa = n, c.virtualScroll?.settleMode === "manual" && s != null && ca(c.virtualScroll?.settledToken) && go() === s && (sa = Jo(c.virtualScroll.settledToken)));
				let m = ma(o, f() && p && da() ? "final" : void 0);
				return xo(m, !0), m;
			});
		}
		let ao = "content", oo = null, so = null, co = 0, lo = null, uo = null, fo = null, po = null;
		function mo() {
			return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
		}
		function ho(e) {
			let t = lo;
			if (!t) return !0;
			let n = c.virtualScroll?.heightDiffThresholdPx ?? 1;
			return Math.abs(e.totalHeight - t.totalHeight) > n || e.sessionKey !== t.sessionKey || e.phase !== t.phase || e.stable !== t.stable || e.final !== t.final || e.threadKey !== t.threadKey || e.nodeCount !== t.nodeCount || e.measuredCount !== t.measuredCount || e.width !== t.width;
		}
		function go(e = ((e) => (e = c.virtualScroll)?.settledToken)()) {
			return VO(e);
		}
		function _o(e, t) {
			return [
				e,
				t.sessionKey,
				t.threadKey ?? "",
				qi(),
				Aa(),
				VO(c.virtualScroll?.settledToken),
				Math.round(t.totalHeight),
				Math.round(t.width)
			].join("\0");
		}
		function vo() {
			fo = null, po = null, uo = null;
		}
		function yo(e) {
			let t = e.heightCache;
			return t?.length ? Ja(t) : "";
		}
		function bo(e) {
			let t = e.metrics, n = e.anchor ? (r = e.anchor).type === "bottom" ? `bottom:${Math.round(r.distanceFromBottomPx)}` : `node:${r.nodeIndex}:${Math.round(r.offsetWithinNodePx)}` : "none";
			var r;
			return [
				e.sessionKey,
				e.threadKey ?? "",
				e.measurementKey ?? qi(),
				e.contentHash ?? "",
				yo(e),
				n,
				+!!e.anchorCaptured,
				t.liveRange.start,
				t.liveRange.end,
				t.renderedCount,
				t.nodeCount,
				Math.round(t.totalHeight),
				Math.round(t.width),
				t.phase,
				+!!t.stable
			].join("\0");
		}
		function xo(e, t = !1) {
			if (!U.value || function(e = !1) {
				return !e && Ht.value && !Gt.value;
			}(t)) return;
			let n = t || ho(e), r = function(e, t = !1) {
				return t || e.stable || e.phase === "final" ? { state: ja(e, { includeHeightCache: !0 }) } : { state: ja(e) };
			}(e, t).state, i = !!(r && (n || function(e, t = !1) {
				return !!t || bo(e) !== uo;
			}(r, t)));
			if (n && (Ce(e), lo = e, co = mo()), r && i && (we(r), r.anchor && Te(r.anchor), uo = bo(r)), e.stable) {
				let t = _o("settled", e);
				if (t !== fo) {
					fo = t;
					let n = ja(e, { includeHeightCache: !0 });
					n && (we(n), uo = bo(n)), function(e) {
						u("render-settled", e);
					}(e);
				}
			}
			if (e.phase === "final") {
				let t = _o("final", e);
				if (t !== po) {
					po = t;
					let n = ja(e, { includeHeightCache: !0 });
					n && (we(n), uo = bo(n)), function(e) {
						u("render-final", e);
					}(e);
				}
			}
		}
		function So() {
			oo != null && (cn?.(oo), oo = null), so != null && z && (window.clearTimeout(so), so = null);
		}
		function Co() {
			oo = null, so = null;
			let e = mo(), t;
			e - Gr >= 120 && (Gr = e, t = No()), (Wr.size > 8 || ti == null) && to(), xo(ma(ao, void 0, t));
		}
		function wo(e) {
			if (!U.value || (ao = e, oo != null || so != null)) return;
			let t = Math.max(0, c.virtualScroll?.emitIntervalMs ?? 32), n = Math.max(0, t - (mo() - co)), r = () => {
				so = null, oo = sn ? sn(Co) : null, oo ?? Co();
			};
			z && n > 0 ? so = window.setTimeout(r, n) : r();
		}
		function To() {
			Rn.value += 1;
		}
		function Eo(e) {
			if (hn.value && e >= gn.value) {
				let t = H.value[e], n = !0 === nt.value && !0 !== rt.value && e >= H.value.length - 2, r = t?.type === "code_block" || t?.type === "image" || t?.type === "mermaid" || t?.type === "infographic";
				if (!n || r) return !1;
			}
			return !kr.value || e < pn.value || !!(at.value && !0 !== rt.value && !c.nodes?.length && e >= H.value.length - $t.value) || fi.value.has(e);
		}
		function Do(e) {
			let t = mi.get(e);
			t && (t(), mi.delete(e));
			let n = pi.get(e);
			n && (n.destroy(), pi.delete(e)), gi(e);
		}
		function Oo(e, t) {
			let n = !1;
			if (t) {
				let r = wn.get(e);
				if (r === t && Tn.get(e) === Pr.value) return;
				wn.set(e, t), r !== t && (n = !0);
			} else wn.delete(e) && (n = !0);
			if (n && To(), t || gi(e), !Nr.value || !on) return Do(e), t ? Tn.set(e, Pr.value) : Tn.delete(e), void (t && kr.value && _i(e, !0));
			if (!W.value && kr.value && !Ae.value && pi.size >= Be.value && (Ae.value || (Ae.value = !0, yi()), !Nr.value || !on)) return Do(e), Tn.set(e, Pr.value), void (t && _i(e, !0));
			if (e < pn.value && !W.value || fi.value.has(e)) return Do(e), Tn.set(e, Pr.value), void _i(e, !0);
			if (!t) return Do(e), void Tn.delete(e);
			Do(e);
			let r = on(t, { rootMargin: ze.value });
			if (!r) return void Tn.delete(e);
			pi.set(e, r), Tn.set(e, Pr.value), _i(e, r.isVisible.value), kr.value && function(e) {
				if (!z || !kr.value) return;
				gi(e);
				let t = e % 17 * 23, n = window.setTimeout(() => {
					if (hi.delete(e), !kr.value || fi.value.has(e)) return;
					let t = wn.get(e);
					if (!t) return;
					let n = Xe(t), r = t.ownerDocument || document, i = r.defaultView || window, a = !n || n === r.documentElement || n === r.body, o = !a && n ? V("nodeVisibilityFallback.root.getBoundingClientRect", () => n.getBoundingClientRect()) : null, s = a ? 0 : o.top, c = a ? V("nodeVisibilityFallback.clientHeight", () => i.innerHeight ?? n?.clientHeight ?? 0) : o.bottom, l = V("nodeVisibilityFallback.node.getBoundingClientRect", () => t.getBoundingClientRect());
					l.bottom >= s - 500 && l.top <= c + 500 && _i(e, !0);
				}, 1800 + t);
				hi.set(e, n);
			}(e);
			let i = null;
			i = I(() => r.isVisible.value, (t) => {
				if (t) {
					gi(e), _i(e, !0), i?.(), mi.delete(e), pi.get(e) === r && pi.delete(e);
					try {
						r.destroy();
					} catch {}
				}
			}, { immediate: !0 }), mi.set(e, i), W.value && di();
		}
		function ko() {
			ti = null, Sr(() => {
				let e = !1;
				for (let [t, n] of Wr) Wr.delete(t), zr.get(t) === n.el && Br.get(t) === n.version && (e = Er(t, n.height, { allowShrink: n.allowShrink }) || e);
				return e;
			});
		}
		function Ao() {
			ti != null && (cn?.(ti), ti = null), Wr.clear();
		}
		function jo(e, t, n) {
			if (!Number.isFinite(n) || n <= 0 || zr.get(e) !== t) return;
			let r = Br.get(e);
			if (r == null) return;
			let i = H.value[e], a = at.value && !0 !== rt.value && !c.nodes?.length && e >= H.value.length - 2, o = !(!0 === i?.loading || a), s = Wr.get(e), l = s ? s.allowShrink && o : o, u = s && !l ? Math.max(s.height, n) : n;
			Wr.set(e, {
				height: u,
				allowShrink: l,
				version: r,
				el: t
			}), ti ?? (ti = sn ? sn(ko) : null, ti ?? ko());
		}
		function Mo(e, t) {
			jo(e, t, Dr(e, t));
		}
		function No() {
			let e = 0;
			for (let [t, n] of zr) {
				let r = Dr(t, n);
				e += r, jo(t, n, r);
			}
			return e;
		}
		function Po() {
			Dn?.disconnect(), Dn = null, G.clear();
		}
		function Fo() {
			for (; Ur.length;) ai(Ur.pop());
		}
		I(Gt, (e) => {
			e && wo("content");
		}, { flush: "post" }), o({
			getVirtualMetrics: ma,
			captureVirtualState: function(e = {}) {
				var t;
				return ja(ma("manual"), {
					includeHeightCache: !0,
					includeContentHash: !0,
					allowAnchorFallback: !0 === e.allowFallbackAnchor,
					requireViewport: !0 === e.requireViewport,
					includeEmptyState: (t = e.includeEmptyState) == null || t
				});
			},
			restoreVirtualState: function(e, t = {}) {
				let n = !0 === t.restoreAnchor, r = t.restoreToken == null ? "imperative" : String(t.restoreToken);
				Ka = e, qa = {
					restoreAnchor: n,
					restoreToken: r,
					allowUncapturedAnchor: !0 === t.allowUncapturedAnchor
				}, !Za(e, {
					restoreAnchor: n,
					restoreToken: r,
					allowUncapturedAnchor: !0 === t.allowUncapturedAnchor
				}) && $a(e) || (Ka = null, qa = null);
			},
			forceMeasure: function(e = "manual") {
				return jC(this, null, function* () {
					yield v(), yield no(), No(), to(), yield v();
					let t = ma(e);
					return xo(t, !0), t;
				});
			},
			settle: io,
			scrollToNode: function(e, t = "start") {
				Fa(), er();
				let n = H.value.length;
				if (n <= 0) return;
				let r = Ci(e, 0, n - 1), i = () => {
					let e = $n({
						nodeIndex: r,
						offsetWithinNodePx: 0
					}), n = qn(r), i = ha()?.clientHeight ?? 0, a = Zn(), o = e;
					if (t === "center") o = e - i / 2 + n / 2;
					else if (t === "end") o = e - i + n;
					else if (t === "nearest" && a != null) {
						if (e >= a && e + n <= a + i) return;
						o = e < a ? e : e - i + n;
					}
					Qn(Math.max(0, o)), di({ immediate: !0 }), W.value && (Ir.value = r, Rr());
				};
				if (W.value) return Ir.value = r, Rr(), void v(i);
				i();
			}
		});
		let Io = /* @__PURE__ */ new Set();
		I(() => en.value, (e) => {
			if (e) Vr.clear();
			else {
				Po();
				for (let e of Hr.values()) for (let t of e) ai(t);
				Hr.clear(), Br.clear(), Fo(), Ao();
			}
		}, { immediate: !0 }), I(rt, (e) => {
			e && function() {
				if (z && rt.value && zr.size) {
					Fo();
					for (let e of Dn ? [80] : [
						80,
						240,
						640
					]) {
						let t = ii(e, () => {
							for (let [e, t] of zr) t && Mo(e, t);
						}, "final");
						t != null && Ur.push(t);
					}
				}
			}(), wo(e ? "final" : "content");
		});
		let Lo = kD(() => wo("content"), 16), Ro = kD(() => wo("batch"), 16);
		I([() => H.value.length, () => gn.value], () => {
			Vn.value && Ia(), Lo();
		}, {
			flush: "post",
			immediate: !0
		}), I([() => Lr.start, () => Lr.end], () => {
			Ro();
		}, { flush: "post" });
		let { cleanupBatchScheduler: zo } = function(e) {
			let { props: t, isClient: n, isTestEnv: r, parsedNodesIdentity: i, parsedNodeCount: a, desiredRenderedCount: o, datasetKey: s, batchingEnabled: c, incrementalRenderingActive: l, resolvedBatchSize: u, resolvedInitialBatch: d, renderedCount: f, adaptiveBatchSize: p, previousRenderContext: m, previousBatchConfig: h, requestFrame: g, cancelFrame: _, hasIdleCallback: y, cleanupNodeVisibility: b, onDatasetKeyChanged: x, onDatasetChanged: S } = e, C = null, w = "raf", T = null, E = 0, D = !1, O = !1, k = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
			function j() {
				if (n) {
					C != null && (w === "raf" && _ ? _(C) : w === "idle" && typeof window.cancelIdleCallback == "function" ? window.cancelIdleCallback(C) : w === "timeout" && window.clearTimeout(C), C = null), E += 1;
					for (let e of k) _ && _(e);
					for (let e of A) window.clearTimeout(e);
					k.clear(), A.clear(), T = null, D = !1, O = !1;
				}
			}
			function M() {
				return typeof performance < "u" ? performance.now() : Date.now();
			}
			function ee(e) {
				(function(e) {
					if (!l.value) return;
					let n = Math.max(2, t.renderBatchBudgetMs ?? 6), r = Math.max(1, u.value || 1), i = Math.max(1, Math.floor(r / 4));
					e > 1.5 * n ? p.value = Math.max(i, Math.floor(.8 * p.value)) : e < .6 * n && p.value < r && (p.value = Math.min(r, Math.ceil(1.2 * p.value)));
				})(e), D = !1;
				let n = O || f.value < o.value;
				O = !1, n && P();
			}
			function N(e, i = {}) {
				if (!l.value) return;
				let a = o.value;
				if (f.value >= a) return;
				let s = Math.max(1, e), c = () => {
					let e = M();
					C = null;
					let r = T ?? s;
					T = null;
					let i = M();
					f.value = Math.min(a, f.value + r), b(f.value), function(e, r) {
						if (!n) return void ee(r);
						D = !0;
						let i = ++E;
						v().then(() => {
							if (i !== E) return;
							let n = M(), a = Math.max(r, n - e), o = () => {
								i === E && ee(a);
							};
							if (g) {
								let e = null, n = null, r = !1, i = () => {
									r || (r = !0, e !== null && (k.delete(e), e = null), n !== null && (A.delete(n), window.clearTimeout(n), n = null), o());
								};
								e = g(() => {
									i();
								}), k.add(e), n = window.setTimeout(() => {
									e !== null && _ && _(e), i();
								}, Math.max(32, t.renderBatchIdleTimeoutMs ?? 120)), A.add(n);
								return;
							}
							let s = window.setTimeout(() => {
								A.delete(s), o();
							}, 0);
							A.add(s);
						});
					}(e, M() - i);
				};
				if (!n || i.immediate) return void c();
				let u = Math.max(0, t.renderBatchDelay ?? 16);
				if (T = T == null ? s : Math.max(T, s), C != null) return;
				let d = typeof document < "u" && document.visibilityState === "hidden";
				if (!r && !d && y && window.requestIdleCallback) {
					let e = Math.max(0, t.renderBatchIdleTimeoutMs ?? 120);
					w = "idle", C = window.requestIdleCallback(() => c(), { timeout: e });
				} else {
					if (g && !r && !d) return w = "raf", void (C = g(() => {
						u === 0 ? c() : (w = "timeout", C = window.setTimeout(() => c(), u));
					}));
					w = "timeout", C = window.setTimeout(() => c(), u);
				}
			}
			function te(e, t = {}) {
				D ? O = !0 : e == null ? P() : N(e, t);
			}
			function P() {
				l.value && N(c.value ? Math.max(1, Math.round(p.value)) : Math.max(1, u.value));
			}
			return I([
				i,
				a,
				s,
				l,
				u,
				d,
				() => t.renderBatchDelay
			], () => {
				let e = a.value, r = m.value, i = s.value, c = !Object.is(i, r.key), g = e !== r.total, _ = g && e > r.total && r.total > 0 && !c, v = c || g;
				m.value = {
					key: i,
					total: e
				};
				let y = h.value, C = t.renderBatchDelay ?? 16, w = y.batchSize !== u.value || y.initial !== d.value || y.delay !== C || y.enabled !== l.value;
				h.value = {
					batchSize: u.value,
					initial: d.value,
					delay: C,
					enabled: l.value
				}, c && x(e), (v || w || !l.value) && j(), (v && !_ || w) && (p.value = Math.max(1, u.value || 1)), v && !_ && S();
				let T = o.value;
				if (!e) return f.value = 0, void b(0);
				if (!l.value) return f.value = T, void b(f.value);
				let E = c || r.total === 0;
				f.value = E || w ? Math.min(T, d.value) : Math.min(f.value, T);
				let D = Math.max(1, d.value || u.value || e);
				f.value < T ? te(D, { immediate: !n }) : b(f.value);
			}, { immediate: !0 }), I(o, (e, t) => {
				l.value && (typeof t == "number" && e <= t || e > f.value && te());
			}), { cleanupBatchScheduler: j };
		}({
			props: L,
			isClient: z,
			isTestEnv: un,
			parsedNodesIdentity: jt,
			parsedNodeCount: Mt,
			desiredRenderedCount: ni,
			datasetKey: Zi,
			batchingEnabled: mn,
			incrementalRenderingActive: hn,
			resolvedBatchSize: fn,
			resolvedInitialBatch: pn,
			renderedCount: gn,
			adaptiveBatchSize: vn,
			previousRenderContext: _n,
			previousBatchConfig: yn,
			requestFrame: sn,
			cancelFrame: cn,
			hasIdleCallback: ln,
			cleanupNodeVisibility: vi,
			onDatasetKeyChanged: (e) => {
				Ao(), wr(), Kn(), vo(), e > 0 && pr(e);
			},
			onDatasetChanged: () => {
				W.value && di({ immediate: !0 });
			}
		});
		I([
			Fr,
			W,
			() => R.value,
			() => Ve()
		], ([e, t]) => {
			if (!e) return bi(), void ui();
			xi(), t ? di({ immediate: !0 }) : ui();
		}, {
			flush: "post",
			immediate: !0
		});
		let Bo = !1;
		function Vo() {
			W.value && z && !Bo && (Bo = !0, sn ? sn(() => {
				Bo = !1, di({ immediate: !0 });
			}) : queueMicrotask(() => {
				Bo = !1, di({ immediate: !0 });
			}));
		}
		I([() => H.value.length, () => W.value], ([e, t]) => {
			t && e && z && Vo();
		}, { flush: "post" }), I(Kt, (e) => {
			e && function() {
				if (Nt.value && Pt.value && Ft.value && It.value?.[1]) return;
				let e = g({
					type: "paragraph",
					children: [{
						type: "text",
						content: "Probe paragraph text",
						raw: "Probe paragraph text"
					}],
					raw: "Probe paragraph text"
				}), t = g({
					type: "list_item",
					children: [e],
					raw: "- Probe paragraph text"
				}), n = g({
					type: "list",
					ordered: !1,
					items: [t],
					raw: "- Probe paragraph text"
				});
				Nt.value = e, Pt.value = t, Ft.value = n;
				let r = {
					1: null,
					2: null,
					3: null,
					4: null,
					5: null,
					6: null
				};
				for (let e = 1; e <= 6; e++) r[e] = g({
					type: "heading",
					level: e,
					text: "Probe heading",
					children: [{
						type: "text",
						content: "Probe heading",
						raw: "Probe heading"
					}],
					raw: `${"#".repeat(e)} Probe heading`
				});
				It.value = r;
			}();
		}, { immediate: !0 }), I([() => R.value, Ar], () => {
			if (!Ar.value) return Ai(), void (Pe.value = 0);
			Oi(), Ai(), Ar.value && R.value && typeof ResizeObserver < "u" && (ki = new ResizeObserver(() => {
				Oi(), Kt.value && (Xn.value && tr(), Vn.value && Ia(), wo("resize"));
			}), ki.observe(R.value));
		}, { immediate: !0 }), I([
			Kt,
			Xt,
			Xi
		], () => jC(null, null, function* () {
			if (!Kt.value) return Fe.value = {
				paragraph: null,
				listItem: null,
				listWrapperOverhead: 0,
				headings: {
					1: null,
					2: null,
					3: null,
					4: null,
					5: null,
					6: null
				}
			}, void Kn();
			yield v(), function() {
				if (!Kt.value || typeof window > "u") return Fe.value = {
					paragraph: null,
					listItem: null,
					listWrapperOverhead: 0,
					headings: {
						1: null,
						2: null,
						3: null,
						4: null,
						5: null,
						6: null
					}
				}, void Kn();
				let e = {
					paragraph: null,
					listItem: null,
					listWrapperOverhead: 0,
					headings: {
						1: null,
						2: null,
						3: null,
						4: null,
						5: null,
						6: null
					}
				}, t = Ei(Ti(Ee.value), ".paragraph-node");
				e.paragraph = wD(Ee.value, t, "pre-wrap");
				let n = Ti(De.value)?.querySelector(".paragraph-node");
				e.listItem = wD(De.value, n, "pre-wrap");
				let r = V("readSimpleTextProbeProfile.list.offsetHeight", () => Oe.value?.offsetHeight ?? 0), i = V("readSimpleTextProbeProfile.listItem.offsetHeight", () => De.value?.offsetHeight ?? 0);
				e.listWrapperOverhead = Math.max(0, r - i);
				for (let t = 1; t <= 6; t++) {
					let n = Ei(Ti(ke[t]), `h${t}`);
					e.headings[t] = wD(ke[t], n, "pre-wrap");
				}
				Fe.value = e, Kn();
			}();
		}), {
			flush: "post",
			immediate: !0
		}), I(() => H.value.length, () => {
			W.value && Vo();
		}), I([Kt, Pe], () => {
			Kn(), W.value && di({ immediate: !0 }), Xn.value && tr(), Vn.value && Ia(), wo("resize");
		}, { immediate: !1 }), I(() => kr.value, (e) => {
			if (e) for (let [e, t] of wn) Oo(e, t);
			else if (yi(), W.value) di({ immediate: !0 });
			else for (let [e, t] of wn) t && _i(e, !0);
		}, { immediate: !1 }), I([
			ze,
			Be,
			() => Ve()
		], () => {
			var e;
			(e = on.refresh) == null || e.call(on);
			for (let [e, t] of wn) Oo(e, t);
		}, { immediate: !1 }), I([
			() => L.viewportPriority,
			() => H.value.length,
			Be
		], ([e, t, n]) => {
			if (!1 !== e) {
				if (Ae.value && (t <= 200 || t <= n)) {
					Ae.value = !1;
					for (let [e, t] of wn) Oo(e, t);
				}
			} else Ae.value = !1;
		}), I(() => gn.value, () => {
			W.value && di({ immediate: !0 });
		}), I([
			Ir,
			Qt,
			$t,
			() => H.value.length,
			W
		], () => {
			Rr();
		}, { immediate: !0 });
		let Ho = null, Uo = !1, Wo = null;
		function Go() {
			Ho = null, oa = null, aa = void 0, sa = null, vo();
		}
		function Ko() {
			Ao(), wr(), Kn(), kn.length = 0;
			let e = H.value.length;
			e > 0 && pr(e), eo();
		}
		function qo() {
			So(), oi(), lo = null, Ua = null, Wa = null, Ga = null, Ka = null, qa = null, Uo = !1, Go(), ta("restore"), er(), Fa();
		}
		function Jo(e) {
			return [
				Wi() ?? "",
				K(),
				qi(),
				Yi.value,
				go(e),
				H.value.length,
				Math.round(Jn(0, H.value.length)),
				Math.round(Ji()),
				or.count,
				Math.round(or.total)
			].join(":");
		}
		function Yo() {
			return jC(this, null, function* () {
				let e = c.virtualScroll?.settledToken, t = go(e), n = K(), r = Wi(), i = Xi.value;
				if (U.value && c.virtualScroll?.settleMode === "manual" && ca(e)) {
					if (ua()) {
						if (Jo(e) !== sa && !Uo) {
							Uo = !0;
							try {
								let e = yield io({
									reason: "manual",
									expectedSettledTokenKey: t
								}), a = go() === t;
								ro(n, r, i) && e.sessionKey === n && e.threadKey === r && a && e.stable && e.phase === "final" && (sa = Jo(c.virtualScroll?.settledToken));
							} finally {
								Uo = !1, yield v();
								let e = c.virtualScroll?.settledToken, t = ca(e) ? Jo(e) : "";
								ro(n, r, i) && t && sa !== t && Yo();
							}
						}
					} else wo("manual");
				}
			});
		}
		I(U, (e, t) => {
			if (e !== t) {
				if (!e) return qo(), void So();
				qo(), Ko(), Wo = Xi.value, wo("content");
			}
		}, { flush: "post" }), I([U, Xi], ([e, t]) => {
			e ? Wo == null ? Wo = t : Wo !== t && (Wo = t, function(e = "resize") {
				Ao(), wr(), Kn(), kn.length = 0;
				let t = H.value.length;
				t > 0 && pr(t), eo(), Ua = null, Wa = null, Ga = null, lo = null, Uo = !1, Go(), Ya(), v(() => {
					No(), Xn.value && tr(), Vn.value && Ia(), wo(e);
				});
			}("resize")) : Wo = null;
		}, {
			flush: "post",
			immediate: !0
		}), I([
			U,
			() => K(),
			() => Wi()
		], ([e]) => {
			e && (qo(), Ko(), ta("content"), wo("content"));
		}), I([
			U,
			() => K(),
			() => Wi(),
			Xi,
			() => H.value.length
		], ([e]) => {
			e && function(e = "async-node") {
				let t = !1;
				for (let [e, n] of Array.from(Zr.entries())) $i(n) || ($r -= Math.max(0, Xr.get(e) ?? 0), Zr.delete(e), Xr.delete(e), t = !0);
				t && (Qi(), wo(e));
			}("async-node");
		}, { flush: "post" }), I([
			U,
			() => c.virtualScroll?.sessionKey,
			() => c.virtualScroll?.measurementKey,
			() => c.indexKey,
			() => Me.value
		], ([e]) => {
			e && (vo(), function(e = "content") {
				if (!U.value) return;
				let t = [], n = H.value.length, r = wi(n), i = kn.length - 1, a = Math.max(n - 1, i);
				for (let e = r; e <= a; e++) {
					if (e >= n) {
						e <= i && kn[e] !== void 0 && t.push(e);
						continue;
					}
					let r = Oa(e), a = kn[e];
					a != null && a !== r && t.push(e), kn[e] = r;
				}
				if (i >= n) {
					for (let e = n; e <= i; e++) kn[e] = void 0;
					kn.length = n;
				}
				t.length && (function(e, t = {}) {
					let n = Array.from(e, Number);
					xr(n);
					let r = 0;
					if (Sr(() => (r = gr(n, t), r > 0)), r > 0) (function(e) {
						for (let t of e) Number.isInteger(t) && t >= 0 && t < kn.length && (kn[t] = void 0);
					})(n);
					else for (let e of n) Fn.delete(e);
				}(t, { notify: !1 }), Kn(r), Go(), Xn.value && tr(), Vn.value && Ia(), wo(e));
			}("content"));
		}, {
			flush: "post",
			immediate: !0
		}), I([
			U,
			() => H.value.length,
			() => K(),
			() => Wi()
		], ([e, t, n, r], [i, a, o, s]) => {
			e && i && n === o && r === s && t !== a && Go();
		}, { flush: "post" }), I([
			U,
			() => c.virtualScroll?.heightCache,
			() => c.virtualScroll?.heightCacheWidth,
			() => c.virtualScroll?.restoreState,
			() => c.virtualScroll?.measurementKey,
			() => H.value.length,
			() => K(),
			Pe
		], () => {
			Ya();
		}, {
			flush: "post",
			immediate: !0
		}), I(Xa, (e, t) => {
			e == null && t != null && (er(), Xn.value = null, Fa(), Ga = null);
		}, { flush: "post" }), I([
			U,
			() => c.virtualScroll?.restoreState,
			() => c.virtualScroll?.restoreAnchor,
			() => c.virtualScroll?.measurementKey,
			() => H.value.length,
			() => K(),
			Pe
		], (e) => jC(null, [e], function* ([e, t]) {
			if (!e || !t) return;
			yield v();
			let n = Xa();
			Za(t, {
				restoreAnchor: n != null,
				restoreToken: n ?? void 0
			});
		}), {
			flush: "post",
			immediate: !0
		}), I([
			U,
			Pe,
			() => c.virtualScroll?.restoreState,
			() => c.virtualScroll?.measurementKey
		], ([e]) => {
			if (!e) return;
			let t = c.virtualScroll?.restoreState;
			t && Ua && Wa === "restore" && (Ba(t) || (Ko(), Ua = null, Wa = null, wo("resize")));
		}, { flush: "post" }), I([
			U,
			() => H.value.length,
			() => K(),
			Pe
		], (e) => jC(null, [e], function* ([e]) {
			let t = Ka, n = qa;
			e && t && (yield v(), !Za(t, {
				restoreAnchor: !0 === n?.restoreAnchor,
				restoreToken: n?.restoreToken ?? "imperative",
				allowUncapturedAnchor: !0 === n?.allowUncapturedAnchor
			}) && $a(t) || (Ka = null, qa = null));
		}), {
			flush: "post",
			immediate: !0
		}), I([
			U,
			rt,
			() => c.virtualScroll?.settleMode,
			() => K(),
			() => Wi(),
			Xi,
			ei,
			Yr,
			() => gn.value,
			ni,
			() => or.count,
			() => or.total
		], ([e, t, n]) => {
			if (!e || !0 !== t || n === "manual" || !fa()) return;
			let r = function() {
				let e = H.value.length;
				return [
					Wi() ?? "",
					K(),
					qi(),
					Yi.value,
					e,
					Math.round(Jn(0, e)),
					Math.round(Ji()),
					or.count,
					Math.round(or.total)
				].join(":");
			}();
			Ho !== r && (Ho = r, io({ reason: "final" }).then((e) => {
				e.stable || Ho !== r || (Ho = null);
			}));
		}, {
			flush: "post",
			immediate: !0
		}), I([
			U,
			rt,
			() => c.virtualScroll?.settleMode,
			() => c.virtualScroll?.settledToken,
			() => K(),
			() => Wi(),
			Xi,
			ei,
			Yr,
			() => gn.value,
			ni,
			() => H.value.length,
			() => or.count,
			() => or.total
		], () => {
			Yo();
		}, {
			flush: "post",
			immediate: !0
		}), I([
			() => H.value.length,
			W,
			Qt,
			$t,
			() => Lr.start,
			() => Lr.end
		], ([e, t, n, r, i, a]) => {
			We.value && pt("virtualization", {
				nodes: e,
				virtualization: t,
				maxLiveNodes: n,
				buffer: r,
				focusIndex: Ir.value,
				scroll: t ? (() => {
					let e = Bn.value || Xe();
					return e ? {
						reverse: Ze(e),
						scrollTop: Math.round(e.scrollTop),
						scrollTopAbs: Math.round(Math.abs(e.scrollTop)),
						scrollHeight: Math.round(e.scrollHeight),
						clientHeight: Math.round(e.clientHeight)
					} : null;
				})() : null,
				liveRange: {
					start: i,
					end: a
				},
				rendered: gn.value
			});
		}), I([() => L.customId], ([e], t, n) => {
			if (!e || Lt) return;
			let r = function(e, t) {
				return e ? (oD.controllers[e] = t, () => {
					oD.controllers[e] === t && delete oD.controllers[e];
				}) : () => {};
			}(e, {
				captureRestoreAnchor: nr,
				restoreAnchor: rr,
				getAnchorDrift: ir,
				getReport: Vi
			});
			n(() => {
				r();
			});
		}, { immediate: !0 }), S(() => {
			(function() {
				if (U.value) try {
					No(), to();
					let e = ma("manual");
					ho(e) && (Ce(e), lo = e, co = mo());
					let t = ja(e, {
						includeHeightCache: !0,
						includeContentHash: !0,
						allowAnchorFallback: !1,
						requireViewport: !0,
						includeEmptyState: !0
					});
					t && (we(t), t.anchor && Te(t.anchor), uo = bo(t));
				} catch {}
			})(), zo(), yi(), dt(), Po();
			for (let e of Hr.values()) for (let t of e) ai(t);
			Hr.clear(), Br.clear(), kn.length = 0, Fo(), Ao(), Ai(), er(), Fa(), So(), bi(), ui();
		});
		let Xo = LT("ViewportDeferredMermaidBlockNode", l({
			loader: () => jC(null, null, function* () {
				try {
					return (yield import("./index10-DP6cjDy_.js")).default;
				} catch (e) {
					return console.warn("[markstream-vue] Optional peer dependencies for MermaidBlockNode are missing. Falling back to preformatted code rendering. To enable Mermaid rendering, please install \"mermaid\".", e), vT;
				}
			}),
			loadingComponent: RO,
			delay: 0
		}), RO), Zo = LT("ViewportDeferredInfographicBlockNode", l({
			loader: () => jC(null, null, function* () {
				try {
					return (yield import("./index8-7qfJMZCI.js")).default;
				} catch (e) {
					return console.warn("[markstream-vue] Failed to load InfographicBlockNode. Showing the Infographic source fallback. To enable Infographic rendering, install \"@antv/infographic\" and configure setInfographicLoader with a dynamic loader.", e), LO;
				}
			}),
			loadingComponent: LO,
			delay: 0
		}), LO), Qo = LT("ViewportDeferredD2BlockNode", l({
			loader: () => jC(null, null, function* () {
				try {
					return (yield import("./index9-Cr6LH7TO.js")).default;
				} catch (e) {
					return console.warn("[markstream-vue] Optional peer dependencies for D2BlockNode are missing. Falling back to preformatted code rendering. To enable D2 rendering, please install \"@terrastruct/d2\".", e), vT;
				}
			}),
			loadingComponent: NO,
			delay: 0
		}), NO), $o = {
			text: bT,
			paragraph: WE,
			heading: jE,
			code_block: BT,
			list: LE,
			list_item: IE,
			blockquote: yE,
			table: QE,
			definition_list: CE,
			footnote: OE,
			footnote_reference: $C,
			footnote_anchor: TE,
			admonition: tk,
			vmr_container: rD,
			hardbreak: dE,
			link: rE,
			image: nT,
			thematic_break: eD,
			math_inline: VT,
			math_block: HT,
			strong: XT,
			emphasis: lE,
			strikethrough: QT,
			highlight: sE,
			insert: aE,
			subscript: JT,
			superscript: KT,
			emoji: JC,
			checkbox: KC,
			checkbox_input: KC,
			inline_code: _w,
			html_inline: fw,
			reference: WT,
			html_block: VE
		}, es = n(() => Hi()), ts = n(() => ED(L.codeBlockProps)), ns = n(() => ED(L.codeBlockProps)), rs = n(() => Q(Z(Z({
			stream: L.codeBlockStream,
			darkTheme: L.codeBlockDarkTheme,
			lightTheme: L.codeBlockLightTheme,
			themes: L.themes,
			minWidth: L.codeBlockMinWidth,
			maxWidth: L.codeBlockMaxWidth
		}, typeof Ge.value == "boolean" ? { showTooltips: Ge.value } : {}), ns.value), { codeBlockOptions: L.codeBlockOptions })), is = n(() => Q(Z(Z({}, rs.value), ts.value), { codeBlockOptions: L.codeBlockOptions }));
		function as(e) {
			return typeof e == "boolean" ? e : void 0;
		}
		let os = n(() => {
			var e, t;
			let n = L.codeBlockProps || {}, r = {};
			r.showLineNumbers = as(n.showLineNumbers) ?? !0 !== L.codeBlockOptions?.disableLineNumbers, r.showHeader = (e = as(n.showHeader)) == null || e, r.showCopyButton = (t = as(n.showCopyButton)) == null || t, typeof n.clipboardWriter == "function" && (r.clipboardWriter = n.clipboardWriter);
			let i = as(n.showTooltips) ?? Ge.value;
			typeof i == "boolean" && (r.showTooltips = i), r.codeBlockOptions = L.codeBlockOptions, r.isDark = L.isDark, r.darkTheme = n.darkTheme ?? L.codeBlockDarkTheme, r.lightTheme = n.lightTheme ?? L.codeBlockLightTheme, r.theme = n.theme, r.themes = n.themes ?? L.themes;
			let a = as(n.diffInline);
			a !== void 0 && (r.diffInline = a), n.diffHideUnchangedRegions !== void 0 && (r.diffHideUnchangedRegions = n.diffHideUnchangedRegions);
			let o = function(e) {
				let t = Number(e);
				return Number.isFinite(t) && t > 0 ? t : void 0;
			}(n.reservedHeightPx);
			return o !== void 0 && (r.reservedHeightPx = o), r;
		}), ss = n(() => Z({}, L.mermaidProps || {})), cs = n(() => Z({}, L.d2Props || {})), ls = n(() => Z({}, L.infographicProps || {})), q = n(() => ({
			typewriter: se.value,
			fade: L.fade,
			customHtmlTags: Dt.value.customHtmlTags
		})), us = n(() => Z(Z({}, q.value), typeof Ge.value == "boolean" ? { showTooltip: Ge.value } : {})), ds = n(() => Z(Z({}, q.value), typeof Ge.value == "boolean" ? { showTooltips: Ge.value } : {})), fs = n(() => Z(Z({}, q.value), typeof Ge.value == "boolean" ? { showTooltips: Ge.value } : {})), ps = n(() => Z(Z({}, q.value), typeof Ge.value == "boolean" ? { showTooltips: Ge.value } : {}));
		function ms(e) {
			return Array.isArray(e.children) && e.children.length > 0;
		}
		let hs = /* @__PURE__ */ new WeakMap(), gs = /* @__PURE__ */ new WeakMap(), _s = [], vs = [], ys = null, bs = [];
		function xs(e, t) {
			let n = String(e?.code ?? ""), r = gs.get(e);
			if (r && r.code === n) return r.height;
			let i = t(n);
			return gs.set(e, {
				code: n,
				height: i
			}), i;
		}
		function Ss(e, t) {
			if (e.length !== t.length) return !1;
			for (let n = 0; n < e.length; n++) if (!Object.is(e[n], t[n])) return !1;
			return !0;
		}
		let Cs = n(() => {
			let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
			return H.value.forEach((n, r) => {
				if (n.type !== "footnote") return;
				let i = n.id, a = e.get(i) ?? 0;
				t.set(r, a), e.set(i, a + 1);
			}), t;
		});
		function ws(e, t) {
			let n = function(e, t, n) {
				let r = Kt.value ? Ii.value[t] : null;
				return [
					t,
					e.loading,
					r,
					n
				];
			}(e.node, e.index, t), r = hs.get(e.node);
			if (r && Ss(r.signature, n)) return r.item;
			let i = function(e, t) {
				if (e.type !== "code_block") return On[t] = void 0, e;
				let n = e, r = [
					n.language,
					n.loading,
					n.diff,
					n.code,
					n.originalCode,
					n.updatedCode,
					n.raw,
					n.startLine,
					n.endLine,
					n.sourceMap?.startLine,
					n.sourceMap?.endLine
				], i = On[t];
				if (i && r.every((e, t) => e === i.signature[t])) return i.node;
				let a = Z({}, n);
				return On[t] = {
					signature: r,
					node: a
				}, a;
			}(e.node, e.index), a = Es(i), o = js(i, a);
			if ((i.type === "html_block" || i.type === "html_inline") && o === $o[i.type]) {
				let e = i, t = String(e.tag ?? "").trim().toLowerCase() || eu(e.content);
				if (t) {
					let n = wt.value[t];
					if (Tt.value.has(t) && n) o = n, i = Q(Z({}, e), {
						type: t,
						tag: t,
						content: ru(e.content, t)
					});
					else if (nu(e.content ?? e.raw, t)) {
						let t = String(e.content ?? e.raw ?? "");
						i.type === "html_inline" ? (o = bT, i = {
							type: "text",
							content: t,
							raw: t
						}) : (o = WE, i = {
							type: "paragraph",
							children: [{
								type: "text",
								content: t,
								raw: t
							}],
							raw: t
						});
					}
				}
			}
			let s = i.type === "code_block" && le.value && o === zT && !DD(wt.value, a), c = Z({}, function(e, t, n) {
				let r = t ?? Es(e);
				if (e.type === "code_block") {
					let t = r ? DD(wt.value, r) : void 0;
					if (n && le.value && !t && n === zT) return os.value;
					if (n && r && n === t) return r === "mermaid" ? Os(e) : r === "infographic" ? ks(e) : r === "d2" || r === "d2lang" ? As(e) : is.value;
					if (n && n === wt.value.code_block) return is.value;
				}
				return r === "mermaid" ? Os(e) : r === "infographic" ? ks(e) : r === "d2" || r === "d2lang" ? As(e) : e.type === "link" ? us.value : e.type === "list" ? ds.value : e.type === "blockquote" ? fs.value : e.type === "table" ? ps.value : e.type === "code_block" ? rs.value : q.value;
			}(i, a, o)), l = Kt.value ? Ii.value[e.index] : null;
			i.type === "code_block" && l?.kind === "code-block" && (c = Q(Z({}, c), s ? { reservedHeightPx: l.contentHeight } : {
				estimatedHeightPx: l.height,
				estimatedContentHeightPx: l.contentHeight,
				estimatedDiffInline: l.diffInline
			})), s || i.type !== "code_block" || a !== "mermaid" || dC(c.estimatedPreviewHeightPx) != null || (c = Q(Z({}, c), { estimatedPreviewHeightPx: gC(xs(i, pC)) })), s || i.type !== "code_block" || a !== "infographic" || dC(c.estimatedPreviewHeightPx) != null || (c = Q(Z({}, c), { estimatedPreviewHeightPx: vC(xs(i, mC)) })), i.type === "math_block" && (c = Q(Z({}, c), { cacheScope: Ct }));
			let u = function(e, t) {
				let n = String(e.type);
				return !RC(n) && wt.value[n] === t;
			}(i, o), d = u ? ow(i, Ke.value) : void 0, h = i.loading, g = e.index;
			i.type === "footnote" && o === OE && (g = `footnote-${i.id}-${Cs.value.get(e.index)}`);
			let v = `${es.value}-${g}`, y = Z({
				node: i,
				loading: h,
				"index-key": v
			}, i.type === "reference" ? { "data-markstream-reference-id": String(i.id) } : {}), x = {
				"custom-id": L.customId,
				"is-dark": L.isDark
			}, S = {
				onCopy: f,
				onHandleArtifactClick: p
			}, C = {
				onClick: Ms,
				onMouseover: Fs,
				onMouseout: Is
			}, w = {
				onMouseover: m,
				onMouseout: b
			}, T = Z(Z({}, d ?? {}), c), E = _(y, c, x, S), D = _(T, y, x, S), O = {
				node: i,
				sourceLoading: h,
				index: e.index,
				component: o,
				bindings: c,
				customBindings: T,
				nodeProps: E,
				customNodeProps: D,
				fragmentNodeProps: _(E, C),
				customFragmentNodeProps: _(D, C),
				minimalNodeProps: _(E, w),
				rendersCustomNode: u,
				hasSlotChildren: ms(i),
				slotContent: String(i.content ?? ""),
				isCodeBlock: i.type === "code_block",
				indexKey: v,
				vnodeKey: `${Gi.value}\0${g}\0${i.type}`
			};
			return hs.set(e.node, {
				signature: n,
				item: O
			}), O;
		}
		let Ts = n(() => {
			let e = ys, t = function() {
				let e = [
					le.value,
					wt.value,
					Tt.value,
					Ke.value,
					Gi.value,
					es.value,
					Ct,
					ji.value,
					L.customId,
					L.isDark,
					os.value,
					rs.value,
					is.value,
					ss.value,
					ls.value,
					cs.value,
					q.value,
					us.value,
					ds.value,
					fs.value,
					ps.value,
					Kt.value,
					dD.value,
					Pe.value
				];
				return ys && Ss(ys, e) ? ys : (ys = e, e);
			}(), n = e !== t;
			if (ys = t, W.value) return Li.value.map((e) => ws(e, t));
			let r = H.value, i = r.length, a = !1;
			_s.length > i && (_s.length = i, vs.length = i, a = !0);
			let o = _s, s = Math.min(o.length, i), c = n ? 0 : s;
			if (!n) for (let e = 0; e < s; e++) {
				let t = r[e];
				if (t.type === "code_block") {
					if (o[e]?.node !== On[e]?.node || vs[e] !== t || !Object.is(o[e]?.sourceLoading, t.loading)) {
						c = e;
						break;
					}
				} else if (o[e]?.node !== t || !Object.is(o[e]?.sourceLoading, t.loading)) {
					c = e;
					break;
				}
			}
			if (!a && c === i) return bs;
			for (let e = c; e < i; e++) o[e] = ws({
				node: r[e],
				index: e
			}, t), vs[e] = r[e];
			let l = o.slice();
			return bs = l, l;
		});
		function Es(e) {
			return e?.type === "code_block" ? String(e.language ?? "").trim().toLowerCase() : "";
		}
		function Ds(e, t, n, r) {
			let i = Z({}, e.value);
			return dC(i.estimatedPreviewHeightPx) ?? (i.estimatedPreviewHeightPx = r(xs(t, n), void 0, i.maxHeight === "none" ? null : dC(i.maxHeight) ?? void 0)), i;
		}
		function Os(e) {
			return Ds(ss, e, pC, gC);
		}
		function ks(e) {
			return Ds(ls, e, mC, vC);
		}
		function As(e) {
			return Ds(cs, e, CC, yC);
		}
		function js(e, t) {
			if (!e) return nD;
			let n = wt.value, r = n[String(e.type)];
			if (e.type === "code_block") {
				let i = t ?? Es(e);
				return (i ? DD(n, i) : void 0) || (le.value ? n.code_block || zT : i === "mermaid" ? n.mermaid || Xo : i === "infographic" ? n.infographic || Zo : i === "d2" || i === "d2lang" ? n.d2 || Qo : r || n.code_block || ji.value);
			}
			return r || $o[String(e.type)] || nD;
		}
		function Ms(e) {
			let t = e.target instanceof Element ? e.target.closest("[data-markstream-reference-id]") : null, n = e.currentTarget, r = t && n instanceof Element && n.contains(t) ? t.dataset.markstreamReferenceId : void 0;
			u("click", e, r);
		}
		function Ns(e) {
			var t;
			(t = e.target) != null && t.closest("[data-node-index]") && u("mouseover", e);
		}
		function Ps(e) {
			var t;
			(t = e.target) != null && t.closest("[data-node-index]") && u("mouseout", e);
		}
		function Fs(e) {
			u("mouseover", e);
		}
		function Is(e) {
			u("mouseout", e);
		}
		let Ls = O(null), Rs = O(!1), zs = O(null), Bs = n(() => !(L.domMode !== "minimal" || Ue.value || !1 !== L.fade || se.value || Rs.value || bn.value || W.value || Ut.value || Bt.value || an.value || Object.keys(wt.value).length !== 0)), Vs, Hs = null, Us = 0, Ws = 0, Gs = 0, Ks = [
			"code_block",
			"admonition",
			"table",
			"math_block",
			"html_block",
			"image",
			"thematic_break"
		], qs = new Set(Ks), Js = [
			".typewriter-cursor",
			".height-estimation-probes",
			...Ks.map((e) => `[data-node-type="${e}"]`),
			"script",
			"style"
		].join(",");
		function Ys(e) {
			if (!e || typeof e != "object") return !1;
			let t = e.type;
			return typeof t == "string" && qs.has(t);
		}
		function Xs(e) {
			if (!e || typeof e != "object") return 0;
			let t = e, n = t.raw ?? t.content ?? t.code;
			if (typeof n == "string") return n.length;
			let r = t.children;
			if (Array.isArray(r)) return r.reduce((e, t) => e + Xs(t), 0);
			let i = t.items;
			return Array.isArray(i) ? i.reduce((e, t) => e + Xs(t), 0) : 0;
		}
		function Zs() {
			Vs &&= (clearTimeout(Vs), void 0);
		}
		function Qs() {
			Us += 1, Hs != null && (cn?.(Hs), Hs = null);
		}
		function $s() {
			Qs(), rc(), Ls.value && (Ls.value.style.visibility = "hidden");
		}
		function ec(e) {
			if (e.nodeType !== Node.TEXT_NODE || !(e.textContent ?? "").trim()) return !1;
			let t = e.parentElement;
			return !!t && !t.closest(Js);
		}
		function tc(e) {
			let t = e.lastChild;
			for (; t;) {
				if (ec(t)) return t;
				if (t.nodeType === Node.ELEMENT_NODE) {
					let e = t;
					if (!e.matches(Js) && e.lastChild) {
						t = e.lastChild;
						continue;
					}
				}
				for (; t && t !== e && !t.previousSibling;) t = t.parentNode;
				if (!t || t === e) break;
				t = t.previousSibling;
			}
			return null;
		}
		function nc() {
			let e = Ts.value;
			for (let t = e.length - 1; t >= 0; t--) {
				let n = e[t];
				if (!n || Ys(n.node) || !Eo(n.index)) continue;
				let r = wn.get(n.index);
				if (!r) continue;
				let i = tc(r);
				if (i) return i;
			}
			return null;
		}
		function rc() {
			zs.value &&= (zs.value.classList.remove(WO), null);
		}
		function ic() {
			if (oe.value !== "simple" || !z || !Rs.value || !R.value) return void rc();
			let e = nc(), t = e ? function(e) {
				let t = e.parentElement?.closest(".text-node");
				return t instanceof HTMLElement ? t : e.parentElement;
			}(e) : null;
			t !== zs.value && (rc(), t && (t.classList.add(WO), zs.value = t));
		}
		function ac() {
			if (oe.value !== "precise" || !z || !Rs.value || Hs != null) return;
			let e = Us, t = () => {
				Hs = null, e === Us && function() {
					if (oe.value !== "precise" || !(z && Rs.value && R.value && Ls.value)) return;
					let e = R.value, t = Ls.value;
					t.style.visibility = "hidden";
					let n = nc();
					if (!n) return;
					let r = 0, i = 0, a = 20, o = !1;
					if (n?.textContent) {
						let t = n.textContent.length, s = document.createRange();
						s.setStart(n, Math.max(0, t - 1)), s.setEnd(n, t);
						let c = typeof s.getClientRects == "function" ? s.getClientRects() : void 0, l = c?.[c.length - 1] ?? n.parentElement?.getBoundingClientRect();
						if (l) {
							let t = V("typewriterCursor.root.getBoundingClientRect", () => e.getBoundingClientRect());
							r = l.right - t.left + e.scrollLeft, i = l.top - t.top + e.scrollTop, a = l.height || a, o = !0;
						}
						s.detach();
					}
					o && (t.style.transform = `translate(${Math.max(0, r)}px, ${Math.max(0, i)}px)`, t.style.height = `${a}px`, t.style.visibility = "visible");
				}();
			};
			sn ? Hs = sn(t) : t();
		}
		return I([
			tt,
			() => c.content,
			() => c.nodes,
			() => L.typewriter,
			rt
		], () => jC(null, null, function* () {
			if (!z || Ue.value || !Je.value) return;
			if (!se.value) return void ((Rs.value || Vs || Hs != null || zs.value || Ls.value) && (Rs.value = !1, Zs(), $s()));
			if (rt.value) return Rs.value = !1, Zs(), void $s();
			if (c.nodes?.length) return Rs.value = !1, Zs(), $s(), Ws = (c.content ?? "").length, void (Gs = tt.value.length);
			let e = function() {
				return c.nodes?.length ? c.nodes.reduce((e, t) => e + Xs(t), 0) : (c.content ?? "").length;
			}(), t = function() {
				return c.nodes?.length ? c.nodes.reduce((e, t) => e + Xs(t), 0) : tt.value.length;
			}(), n = !Ys(H.value[H.value.length - 1]), r = e > Ws, i = t > Gs;
			if (!se.value || !n || !r && !i) return se.value && n || (Rs.value = !1, $s()), Ws = e, void (Gs = t);
			Ws = e, Gs = t, Rs.value = !0, oe.value === "precise" && Ls.value && (Ls.value.style.visibility = "hidden"), Zs(), yield v(), oe.value === "simple" ? ic() : (rc(), ac()), Vs = setTimeout(() => {
				Vs = void 0, Rs.value = !1;
			}, 3e3);
		}), {
			flush: "post",
			immediate: !0
		}), I(Rs, (e) => jC(null, null, function* () {
			e ? (yield v(), oe.value === "simple" ? ic() : (rc(), oe.value === "precise" && ac())) : $s();
		}), { flush: "post" }), I(oe, () => jC(null, null, function* () {
			if (z && !Ue.value && Je.value && Rs.value) {
				if (yield v(), oe.value === "simple") return Qs(), void ic();
				rc(), oe.value === "precise" ? ac() : $s();
			}
		}), { flush: "post" }), I([
			() => gn.value,
			() => Lr.start,
			() => Lr.end
		], () => jC(null, null, function* () {
			z && !Ue.value && Je.value && Rs.value && (yield v(), oe.value === "simple" ? ic() : (rc(), oe.value === "precise" && ac()));
		}), { flush: "post" }), S(() => {
			Zs(), Qs(), rc(), St.clear();
		}), (t, n) => {
			let o = j("NodeRenderer", !0);
			return P(Ue) ? (T(!0), a(e, { key: 0 }, k(Ts.value, (t) => (T(), a(e, { key: t.vnodeKey }, [t.rendersCustomNode ? (T(), r(M(t.component), _({
				key: 0,
				ref_for: !0
			}, t.customFragmentNodeProps), {
				default: ie(() => [t.hasSlotChildren ? (T(), r(o, _({
					key: 0,
					ref_for: !0
				}, At.value, {
					nodes: t.node.children,
					"index-key": t.indexKey,
					"batch-rendering": !1,
					"defer-nodes-until-visible": !1,
					"render-as-fragment": !0
				}), null, 16, ["nodes", "index-key"])) : t.slotContent ? (T(), r(o, _({
					key: 1,
					ref_for: !0
				}, At.value, {
					content: t.slotContent,
					final: !t.node.loading,
					"index-key": `${t.indexKey}-content`,
					"smooth-streaming": !1,
					"batch-rendering": !1,
					"defer-nodes-until-visible": !1,
					"render-as-fragment": !0
				}), null, 16, [
					"content",
					"final",
					"index-key"
				])) : i("", !0)]),
				_: 2
			}, 1040)) : (T(), r(M(t.component), _({
				key: 1,
				ref_for: !0
			}, t.fragmentNodeProps), null, 16))], 64))), 128)) : (T(), a("div", {
				key: 1,
				ref_key: "containerRef",
				ref: R,
				class: y(["markstream-vue markdown-renderer", [
					{ dark: L.isDark },
					{ virtualized: W.value },
					{ "virtual-scroll-coordinated": Gt.value },
					{ "stable-layout": Mr.value },
					{ "typewriter-simple-cursor": Rs.value && oe.value === "simple" }
				]]),
				"data-custom-id": L.customId,
				onClick: Ms,
				onMouseover: Ns,
				onMouseout: Ps
			}, [
				qt.value || W.value ? (T(), a(e, { key: 0 }, [qt.value ? (T(), r(IO, {
					key: 0,
					width: Xt.value,
					"flow-root": W.value || Gt.value,
					"paragraph-node": Nt.value,
					"list-item-node": Pt.value,
					"list-node": Ft.value,
					"heading-nodes": It.value,
					"set-paragraph-wrapper": si,
					"set-list-item-wrapper": ci,
					"set-list-wrapper": li,
					"set-heading-wrapper": Di
				}, null, 8, [
					"width",
					"flow-root",
					"paragraph-node",
					"list-item-node",
					"list-node",
					"heading-nodes"
				])) : i("", !0), W.value ? (T(), a("div", {
					key: 1,
					class: "node-spacer",
					style: x({ height: `${Ri.value}px` }),
					"aria-hidden": "true"
				}, null, 4)) : i("", !0)], 64)) : i("", !0),
				Bs.value ? (T(!0), a(e, { key: 1 }, k(Ts.value, (t) => (T(), a(e, { key: t.vnodeKey }, [Eo(t.index) ? (T(), r(M(t.component), _({
					key: 0,
					ref_for: !0
				}, t.minimalNodeProps), null, 16)) : i("", !0)], 64))), 128)) : (T(!0), a(e, { key: 2 }, k(Ts.value, (e) => (T(), a("div", {
					key: e.vnodeKey,
					ref_for: !0,
					ref: (t) => Oo(e.index, t),
					class: "node-slot",
					"data-node-index": e.index,
					"data-node-type": e.node.type
				}, [P(Io).has(e.vnodeKey) || Eo(e.index) ? (T(), a("div", {
					key: 0,
					ref_for: !0,
					ref: (t) => function(e, t, n) {
						if (n ? Io.add(t) : Io.delete(t), n) {
							let t = H.value[e], r = Vr.get(e);
							if (r && r.el === n && r.node === t && r.loading === t?.loading) return;
						}
						n || function(e) {
							let t = `${Hi()}-${e}`, n = !1;
							for (let r of Array.from(Xr.keys())) (Zr.get(r)?.index === e || r === t || r.startsWith(`${t}-`)) && ($r -= Math.max(0, Xr.get(r) ?? 0), Xr.delete(r), Zr.delete(r), n = !0);
							n && (Qi(), wo("async-node"));
						}(e), Wr.delete(e), function(e) {
							let t = (Br.get(e) ?? 0) + 1;
							Br.set(e, t);
						}(e);
						let r = Hr.get(e);
						if (r) {
							for (let e of r) ai(e);
							Hr.delete(e);
						}
						if (function(e) {
							let t = G.get(e);
							t && (Dn?.unobserve(t), En.delete(t), G.delete(e));
						}(e), !n || !en.value) return zr.delete(e), Br.delete(e), void Vr.delete(e);
						zr.set(e, n), Vr.set(e, {
							el: n,
							node: H.value[e],
							loading: H.value[e]?.loading
						});
						let i = () => {
							Mo(e, n);
						};
						queueMicrotask(i);
						let a = (Dn || typeof ResizeObserver > "u" || (Dn = new ResizeObserver((e) => {
							if (e.length) for (let t of e) {
								let e = En.get(t.target), n = G.get(e ?? -1);
								e != null && n && Mo(e, n);
							}
							else No();
						})), Dn);
						if (a && (G.set(e, n), En.set(n, e), a.observe(n)), typeof window < "u") {
							let t = H.value[e]?.type === "code_block" ? [
								16,
								80,
								240,
								800
							] : rt.value ? [80] : [];
							if (t.length) {
								let n = t.map((e) => ii(e, i, "node-resize")).filter((e) => e != null);
								n.length && Hr.set(e, n);
							}
						}
					}(e.index, e.vnodeKey, t),
					class: "node-content"
				}, [e.isCodeBlock ? e.rendersCustomNode ? (T(), r(M(e.component), _({
					key: 1,
					ref_for: !0
				}, e.customNodeProps), {
					default: ie(() => [e.hasSlotChildren ? (T(), r(o, _({
						key: 0,
						ref_for: !0
					}, At.value, {
						nodes: e.node.children,
						"index-key": e.indexKey,
						"batch-rendering": !1,
						"defer-nodes-until-visible": !1,
						"render-as-fragment": !0
					}), null, 16, ["nodes", "index-key"])) : e.slotContent ? (T(), r(o, _({
						key: 1,
						ref_for: !0
					}, At.value, {
						content: e.slotContent,
						final: !e.node.loading,
						"index-key": `${e.indexKey}-content`,
						"smooth-streaming": !1,
						"batch-rendering": !1,
						"defer-nodes-until-visible": !1,
						"render-as-fragment": !0
					}), null, 16, [
						"content",
						"final",
						"index-key"
					])) : i("", !0)]),
					_: 2
				}, 1040)) : (T(), r(M(e.component), _({
					key: 2,
					ref_for: !0
				}, e.nodeProps), null, 16)) : (T(), r(zO, {
					key: 0,
					item: e,
					"source-nodes": c.nodes,
					fade: L.fade,
					final: P(nt),
					"nested-renderer-props": e.rendersCustomNode ? At.value : void 0
				}, null, 8, [
					"item",
					"source-nodes",
					"fade",
					"final",
					"nested-renderer-props"
				]))], 512)) : (T(), a("div", {
					key: 1,
					class: "node-placeholder",
					style: x({ height: `${qn(e.index)}px` })
				}, null, 4))], 8, UO))), 128)),
				Rs.value && oe.value === "precise" ? (T(), a("span", {
					key: 3,
					ref_key: "typewriterCursorRef",
					ref: Ls,
					class: "typewriter-cursor",
					"aria-hidden": "true"
				}, null, 512)) : i("", !0),
				W.value ? (T(), a("div", {
					key: 4,
					class: "node-spacer",
					style: x({ height: `${zi.value}px` }),
					"aria-hidden": "true"
				}, null, 4)) : i("", !0)
			], 42, HO));
		};
	}
})), [["__scopeId", "data-v-179398b5"]]), KO = GO;
KO.install = (e) => {
	let t = new Set([
		"MarkdownRender",
		"NodeRenderer",
		KO.__name,
		KO.name
	].filter((e) => !!e));
	for (let n of t) e.component(n, GO);
};
var qO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
	__proto__: null,
	default: KO
}, Symbol.toStringTag, { value: "Module" })), JO = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	width: "14",
	height: "14",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "admonition-icon"
}, YO = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	width: "14",
	height: "14",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "admonition-icon"
}, XO = {
	key: 2,
	xmlns: "http://www.w3.org/2000/svg",
	width: "14",
	height: "14",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "admonition-icon"
}, ZO = {
	key: 3,
	xmlns: "http://www.w3.org/2000/svg",
	width: "14",
	height: "14",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "admonition-icon"
}, QO = { class: "admonition-title" }, $O = ["aria-expanded", "aria-controls"], ek = ["id"], tk = /* @__PURE__ */ $(/* @__PURE__ */ u({
	__name: "AdmonitionNode",
	props: {
		node: {},
		indexKey: {},
		isDark: { type: Boolean },
		typewriter: { type: Boolean },
		fade: { type: Boolean },
		customId: {}
	},
	emits: ["copy"],
	setup(e, { emit: t }) {
		var r;
		let s = e, l = t, u = n(() => {
			if (s.node.title && s.node.title.trim().length) return s.node.title;
			let e = s.node.kind || "note";
			return e.charAt(0).toUpperCase() + e.slice(1);
		}), d = O(!!s.node.collapsible && !((r = s.node.open) == null || r));
		function f() {
			s.node.collapsible && (d.value = !d.value);
		}
		let p = `admonition-${Math.random().toString(36).slice(2, 9)}`;
		return (t, n) => (T(), a("div", { class: y(["admonition", [`admonition-${s.node.kind}`]]) }, [o("div", {
			id: p,
			class: "admonition-legend"
		}, [
			s.node.kind === "note" || s.node.kind === "info" ? (T(), a("svg", JO, [...n[1] ||= [
				o("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, null, -1),
				o("path", { d: "M12 16v-4" }, null, -1),
				o("path", { d: "M12 8h.01" }, null, -1)
			]])) : s.node.kind === "tip" ? (T(), a("svg", YO, [...n[2] ||= [
				o("path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }, null, -1),
				o("path", { d: "M9 18h6" }, null, -1),
				o("path", { d: "M10 22h4" }, null, -1)
			]])) : s.node.kind === "warning" || s.node.kind === "caution" ? (T(), a("svg", XO, [...n[3] ||= [
				o("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }, null, -1),
				o("path", { d: "M12 9v4" }, null, -1),
				o("path", { d: "M12 17h.01" }, null, -1)
			]])) : s.node.kind === "danger" || s.node.kind === "error" ? (T(), a("svg", ZO, [...n[4] ||= [
				o("polygon", { points: "7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" }, null, -1),
				o("path", { d: "M12 8v4" }, null, -1),
				o("path", { d: "M12 16h.01" }, null, -1)
			]])) : i("", !0),
			o("span", QO, N(u.value), 1),
			s.node.collapsible ? (T(), a("button", {
				key: 4,
				class: "admonition-toggle",
				"aria-expanded": !d.value,
				"aria-controls": `${p}-content`,
				onClick: f
			}, [(T(), a("svg", {
				style: x({ rotate: d.value ? "0deg" : "90deg" }),
				xmlns: "http://www.w3.org/2000/svg",
				width: "12",
				height: "12",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, [...n[5] ||= [o("path", { d: "m9 18 6-6-6-6" }, null, -1)]], 4))], 8, $O)) : i("", !0)
		]), ae(o("div", {
			id: `${p}-content`,
			class: "admonition-content",
			"aria-labelledby": p
		}, [c(P(KO), {
			"index-key": `admonition-${e.indexKey}`,
			nodes: s.node.children,
			"custom-id": s.customId,
			typewriter: s.typewriter,
			fade: s.fade,
			onCopy: n[0] ||= (e) => l("copy", e)
		}, null, 8, [
			"index-key",
			"nodes",
			"custom-id",
			"typewriter",
			"fade"
		])], 8, ek), [[F, !d.value]])], 2));
	}
}), [["__scopeId", "data-v-a83480e1"]]);
tk.install = (e) => {
	e.component(tk.__name, tk);
};
var nk = () => import("./d2_markstream-vue-CvMXq1Ng.js"), rk = null, ik = nk, ak = null, ok = !1, sk = !1, ck = 0;
function lk() {
	return jC(this, null, function* () {
		if (rk) return rk;
		let e = ik, t = ck;
		return e ? e === nk && ok ? null : ak || (ak = jC(null, null, function* () {
			let n;
			try {
				n = yield e();
			} catch (n) {
				if (e === nk) return t === ck && e === ik && (ok = !0, function(e) {
					sk || (sk = !0, console.warn("[markstream-vue] Optional dependency \"@terrastruct/d2\" is not installed. D2 blocks will render as source.", e));
				}(n)), null;
				throw n;
			} finally {
				t === ck && e === ik && (ak = null);
			}
			return t !== ck || e !== ik ? null : n ? (rk = function(e) {
				if (!e) return e;
				if (e.D2 && typeof e.D2 == "function") return e.D2;
				if (e.default && e.default.D2 && typeof e.default.D2 == "function") return e.default.D2;
				let t = e.default ?? e;
				return typeof t == "function" ? t : t?.D2 && typeof t.D2 == "function" ? t.D2 : t;
			}(n), rk) : null;
		}), ak) : null;
	});
}
var uk = null, dk = null, fk = null, pk = 0;
function mk() {
	return typeof dk == "function";
}
function hk() {
	return jC(this, null, function* () {
		if (uk) return uk;
		let e = dk, t = pk;
		return e ? fk || (fk = jC(null, null, function* () {
			let n = yield e();
			if (t !== pk || e !== dk) return null;
			let r = function(e) {
				if (!e) return null;
				let t = e.default ?? e, n = typeof t == "function" && typeof t.prototype?.render == "function" ? t : e.Infographic ?? t?.Infographic;
				return typeof n == "function" ? n : null;
			}(n);
			return t !== pk || e !== dk ? null : r ? (uk = r, uk) : null;
		}).finally(() => {
			t === pk && e === dk && (fk = null);
		}), fk) : null;
	});
}
function gk(e) {
	let t = Number.parseFloat(String(e ?? ""));
	return Number.isFinite(t) ? t : 0;
}
function _k(e, t) {
	e?.(t);
}
function vk(e, t) {
	return e ? (_k(t, "readElementBoxHeight.offsetHeight"), Math.ceil(Math.max(0, e.offsetHeight || 0))) : 0;
}
function yk(e, t) {
	let n = vk(e, t);
	if (!e || typeof window > "u" || typeof window.getComputedStyle != "function") return n;
	_k(t, "readElementOuterHeight.getComputedStyle");
	let r = window.getComputedStyle(e), i = gk(r.marginTop), a = gk(r.marginBottom);
	return Math.ceil(Math.max(0, n + i + a));
}
function bk(e, t, n) {
	if (!e) return 0;
	let r = function(e) {
		return e ? e.matches?.call(e, ".markstream-vue.markdown-renderer") ? e : e.querySelector(".markstream-vue.markdown-renderer") : null;
	}(e);
	if (!r) return 0;
	let i = Number.isFinite(n) ? Number(n) : yk(e, t), a = vk(r, t);
	return Math.max(0, i - a);
}
function xk(e, t, n) {
	let r = n.getKey?.call(n, e, t) ?? e.id ?? t;
	return String(r);
}
function Sk(e, t, n) {
	return n.getKind?.call(n, e, t) ?? String(e.kind ?? "");
}
function Ck(e, t, n) {
	let r = n.getContent?.call(n, e, t) ?? e.content;
	return typeof r == "string" ? r : "";
}
function wk(e, t, n) {
	let r = n.getFinal?.call(n, e, t);
	if (typeof r == "boolean") return r;
	let i = e.final;
	return typeof i != "boolean" || i;
}
function Tk(e, t, n) {
	return n.getRevision?.call(n, e, t) ?? e.revision;
}
function Ek(e, t, n) {
	let r = Sk(e, t, n);
	return r === "assistant-markdown" || r === "markdown" || !r && Ck(e, t, n).length > 0;
}
function Dk(e, t, n) {
	let r = n.estimateItemHeight?.call(n, e, t);
	if (Number.isFinite(r) && r > 0) return r;
	let i = Sk(e, t, n);
	return i === "assistant-markdown" || i === "markdown" ? 360 : i === "system-divider" ? 44 : i === "tool-call" ? 72 : i === "thinking" ? 92 : i === "error" ? 76 : i === "user-message" ? 88 : Ck(e, t, n).length > 0 ? 360 : 96;
}
var Ok = /* @__PURE__ */ Symbol("markstreamLanguageIconResolver"), kk = null;
function Ak() {
	return kk;
}
function jk(e) {
	return jC(this, null, function* () {
		let t = kk;
		if (t && typeof t.setRenderOptions == "function") try {
			yield t.setRenderOptions({ theme: e });
		} catch {}
	});
}
function Mk(e) {
	return l(e);
}
Mk(() => import("./index3-C3Cf4OsM.js")), Mk(() => import("./index5-BabwaCNT.js")), Mk(() => import("./index6-DGo-vLve.js")), Mk(() => import("./index10-DP6cjDy_.js")), Mk(() => import("./index8-7qfJMZCI.js")), Mk(() => import("./index9-Cr6LH7TO.js")), Mk(() => import("./index4-C4IYdX3i.js")), Mk(() => import("./index7-BaAIqEqH.js"));
export { Px as $, KO as A, gC as B, jk as C, Yw as D, ND as E, Kw as F, YS as G, pC as H, Dk as I, oS as J, rS as K, fC as L, Ek as M, IT as N, ST as O, Bw as P, Ax as Q, _C as R, $ as S, Tk as T, vC as U, dC as V, JS as W, Gx as X, qx as Y, nS as Z, MT as _, vT as a, hx as at, NT as b, VC as c, lk as d, Ox as et, wk as f, Nw as g, jT as h, TT as i, Nx as it, Xw as j, Ok as k, Ck as l, bk as m, ET as n, Tx as nt, Sk as o, jx as ot, yk as p, Kx as q, mk as r, Ex as rt, PT as s, sx as st, hk as t, Mx as tt, xT as u, xk as v, qw as w, Ak as x, Pw as y, mC as z };
