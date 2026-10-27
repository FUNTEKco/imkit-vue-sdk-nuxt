// node_modules/.pnpm/markstream-vue@2.0.20_vue-i18n@11.4.16_vue@3.5.44_typescript@6.0.3___vue@3.5.44_typescript@6.0.3_/node_modules/markstream-vue/dist/utils/safeRaf.js
function e(e) {
	try {
		if (typeof globalThis < "u" && typeof globalThis.requestAnimationFrame == "function") return globalThis.requestAnimationFrame(e);
	} catch {}
	return globalThis.setTimeout(e, 0);
}
function t(e) {
	try {
		if (e == null) return;
		if (typeof globalThis < "u" && typeof globalThis.cancelAnimationFrame == "function") return void globalThis.cancelAnimationFrame(e);
	} catch {}
	try {
		globalThis.clearTimeout(e);
	} catch {}
}
export { t as n, e as t };
