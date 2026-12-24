import * as e from "svelte/internal/client";
import { Plugin as t, client as n } from "@duplicis/core";
import { mount as r, unmount as i } from "svelte";
import { observeViewportFrames as a, subscribeToMap as o } from "@duplicis/plugin-map";
import { getChatSystem as s } from "@duplicis/plugin-chat-system";
import "svelte/internal/disclose-version";
import "svelte/internal/flags/legacy";
import { ColorPicker as c, PluginSideMenu as l } from "@duplicis/plugin-settings";
//#region \0rolldown/runtime.js
function u() {
	var e = /* @__PURE__ */ "object,2529578PAeOPJ,Calling `require` for \",call,__esModule,hasOwnProperty,undefined,exports,bind,getOwnPropertyNames,prototype,apply,384525IyiNpl,toStringTag,659886DkeHfy,8522808UpUzRQ,18BbNgDg,module.exports,37609752xyeorh,create,383140qyVeNo,defineProperty,charCodeAt,default,from,length,enumerable,1240642InBGON,name,Module,getOwnPropertyDescriptor".split(",");
	return u = function() {
		return e;
	}, u();
}
var d = f;
(function(e, t) {
	for (var n = f, r = e();;) try {
		if (-parseInt(n(461)) / 1 + -parseInt(n(466)) / 2 + parseInt(n(448)) / 3 + -parseInt(n(454)) / 4 + -parseInt(n(477)) / 5 * (parseInt(n(450)) / 6) + -parseInt(n(449)) / 7 + parseInt(n(452)) / 8 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(u, 871706), Object[d(453)], Object[d(455)], Object[d(464)], Object[d(474)];
function f(e, t) {
	return e -= 447, u()[e];
}
Object[d(475)][d(470)], (() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = f, r = t[n(459)], i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), a = 0, o = 0; a < r;) {
			var s = e[t[n(456)](a++)], c = e[t.charCodeAt(a++)], l = e[t[n(456)](a++)], u = e[t.charCodeAt(a++)];
			i[o++] = s << 2 | c >> 4, i[o++] = c << 4 | l >> 2, i[o++] = l << 6 | u;
		}
		return i;
	};
})(), ((e) => typeof require === d(471) ? typeof Proxy === d(471) ? e : new Proxy(e, { get: (e, t) => (typeof require === d(471) ? e : require)[t] }) : require)(function(e) {
	var t = d;
	if (typeof require < "u") return require[t(476)](this, arguments);
	throw Error(t(467) + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region packages/plugin-aoe-visualizer/src/entries.ts
function p(e, t) {
	return e -= 228, j()[e];
}
var m = p;
(function(e, t) {
	let n = p, r = e();
	for (;;) try {
		if (parseInt(n(307)) / 1 * (parseInt(n(240)) / 2) + parseInt(n(270)) / 3 + parseInt(n(262)) / 4 * (-parseInt(n(289)) / 5) + parseInt(n(252)) / 6 * (-parseInt(n(280)) / 7) + -parseInt(n(282)) / 8 * (parseInt(n(294)) / 9) + parseInt(n(279)) / 10 * (-parseInt(n(243)) / 11) + -parseInt(n(296)) / 12 * (parseInt(n(242)) / 13) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(j, 936879);
var h = [m(278), m(254)], g = m(308), _ = (e, t, n, r) => ({
	id: "preset:" + e,
	name: t,
	radius: n,
	color: r,
	enabled: !0,
	preset: !0
}), v = Object[m(298)]([
	_(m(261), m(268), 76, g),
	_(m(249), m(234), 91, m(288)),
	_(m(290), "Harmony", 60, "#85f488"),
	_("fear", m(306), 121, m(283)),
	_(m(305), m(251), 60, "#02931a"),
	_(m(303), "Fatigue", 60, m(259)),
	_(m(292), m(285), 182, "#00ffea")
]), y = Object[m(298)]({
	presets: {},
	custom: [],
	hotkeys: []
}), b = (e) => typeof e === m(274) && /^#[0-9a-f]{6}$/i[m(271)](e), x = (e) => Number.isFinite(e) ? Math[m(301)](500, Math.max(1, Math[m(265)](e))) : 1, S = (e) => e[m(248)]()[m(239)](0, 64);
function C(e) {
	let t = m, n;
	try {
		n = e ? JSON[t(297)](e) : {};
	} catch {
		return y;
	}
	if (!n || typeof n !== t(302) || Array[t(264)](n)) return y;
	let { presets: r, custom: i, hotkeys: a } = n, o = new Set(v[t(253)]((e) => e.id)), s = {};
	if (r && typeof r === t(302) && !Array[t(264)](r)) for (let [e, n] of Object[t(228)](r)) {
		let { color: r, enabled: i } = n ?? {};
		o[t(287)](e) && b(r) && typeof i === t(250) && (s[e] = {
			color: r,
			enabled: i
		});
	}
	let c = /* @__PURE__ */ new Set(), l = [], u = /* @__PURE__ */ new Map();
	for (let e of Array[t(264)](i) ? i : []) {
		let { id: n, name: r, radius: i, color: a, enabled: o } = e ?? {};
		if (typeof n !== t(274) || !n[t(300)](t(277)) || c[t(287)](n) || u[t(287)](n) || typeof r != "string" || !S(r) || typeof i != "number" || !b(a) || typeof o !== t(250)) continue;
		let d = v[t(260)]((e) => z(e[t(229)], r) && e[t(241)] === x(i));
		if (d) {
			u[t(231)](n, d.id), s[d.id] ??= {
				color: a,
				enabled: o
			};
			continue;
		}
		c[t(233)](n), l.push({
			id: n,
			name: S(r),
			radius: x(i),
			color: a,
			enabled: o,
			preset: !1
		});
	}
	let d = /* @__PURE__ */ new Set([...o, ...c]), f = /* @__PURE__ */ new Set(), p = [];
	for (let e of Array.isArray(a) ? a : []) {
		let { id: n, key: r, entryIds: i, mode: a, enabled: o } = e ?? {};
		typeof n !== t(274) || !n.startsWith(t(245)) || f[t(287)](n) || typeof r !== t(274) || r !== "" && !F(r) || !Array[t(264)](i) || !h[t(258)](a) || typeof o != "boolean" || (f[t(233)](n), p[t(236)]({
			id: n,
			key: r,
			entryIds: [...new Set(i[t(253)]((e) => typeof e === t(274) ? u[t(232)](e) ?? e : e))][t(304)]((e) => typeof e === t(274) && d[t(287)](e)),
			mode: a,
			enabled: o
		}));
	}
	return {
		presets: s,
		custom: l,
		hotkeys: p
	};
}
function w(e) {
	let t = m;
	return JSON[t(276)]({
		presets: e[t(230)],
		custom: e[t(235)][t(253)](({ id: e, name: t, radius: n, color: r, enabled: i }) => ({
			id: e,
			name: t,
			radius: n,
			color: r,
			enabled: i
		})),
		hotkeys: e[t(237)][t(253)](({ id: e, key: t, entryIds: n, mode: r, enabled: i }) => ({
			id: e,
			key: t,
			entryIds: n,
			mode: r,
			enabled: i
		}))
	});
}
function T(e) {
	let t = m;
	return [...v.map((t) => ({
		...t,
		...e.presets[t.id]
	})), ...e[t(235)]];
}
function E(e, t, n) {
	let r = m, i = v.find((e) => e.id === t);
	if (i) {
		let a = e[r(230)][t] ?? {
			color: i[r(286)],
			enabled: i[r(267)]
		}, o = {
			color: b(n[r(286)]) ? n[r(286)] : a.color,
			enabled: n[r(267)] ?? a[r(267)]
		};
		return {
			...e,
			presets: {
				...e[r(230)],
				[t]: o
			}
		};
	}
	return {
		...e,
		custom: e[r(235)][r(253)]((e) => {
			let i = r;
			if (e.id !== t) return e;
			let a = n.name === void 0 ? e[i(229)] : S(n.name);
			return {
				...e,
				name: a || e[i(229)],
				radius: n[i(241)] === void 0 ? e[i(241)] : x(n[i(241)]),
				color: b(n[i(286)]) ? n[i(286)] : e[i(286)],
				enabled: n[i(267)] ?? e.enabled
			};
		})
	};
}
function D(e, t, n = m(277) + crypto[m(299)]()) {
	let r = m, i = S(t[r(229)]);
	return i ? {
		...e,
		custom: [...e[r(235)], {
			id: n,
			name: i,
			radius: x(t.radius),
			color: b(t[r(286)]) ? t.color : g,
			enabled: !0,
			preset: !1
		}]
	} : e;
}
function O(e, t) {
	let n = m;
	return {
		...e,
		custom: e[n(235)][n(304)]((e) => e.id !== t),
		hotkeys: e.hotkeys[n(253)]((e) => e[n(273)][n(258)](t) ? {
			...e,
			entryIds: e[n(273)][n(304)]((e) => e !== t)
		} : e)
	};
}
function k(e, t = m(245) + crypto[m(299)]()) {
	let n = m;
	return {
		...e,
		hotkeys: [...e[n(237)], {
			id: t,
			key: "",
			entryIds: [],
			mode: n(278),
			enabled: !0
		}]
	};
}
function A(e, t, n) {
	let r = m, i = T(e)[r(253)]((e) => e.id);
	return {
		...e,
		hotkeys: e[r(237)][r(253)]((e) => {
			let a = r;
			if (e.id !== t) return e;
			let o = new Set(n[a(273)] ?? e[a(273)]);
			return {
				...e,
				key: n[a(238)] !== void 0 && (n.key === "" || F(n[a(238)])) ? n[a(238)] : e[a(238)],
				entryIds: i.filter((e) => o[a(287)](e)),
				mode: n.mode && h[a(258)](n.mode) ? n[a(269)] : e[a(269)],
				enabled: n[a(267)] ?? e[a(267)]
			};
		})
	};
}
function j() {
	let e = /* @__PURE__ */ "push.hotkeys.key.slice.9374FWKxYH.radius.8840VZadej.151558ttUWXm.ctrlKey.hotkey:. + .Control.trim.revealing-light.boolean.Confusion.30tDSglc.map.toggle.Shift.replace.toString.includes.#02931a.find.healing-wind.240HXSihm.toLowerCase.isArray.round.Meta.enabled.Healing Wind.mode.4958835sLJKbW.test.join.entryIds.string.indexOf.stringify.custom:.hold.170Zrevfe.1003681BlooSs.code.32cSpZmF.#327800.split.Aware.color.has.#ffffff.14285DhLgJu.harmony.Ctrl.aware.Num .1328130EVbgzI.pop.1020HfLtXp.parse.freeze.randomUUID.startsWith.min.object.fatigue.filter.confusion.Fear.225wFYhCE.#ff0000.entries.name.presets.set.get.add.Revealing Light.custom".split(".");
	return j = function() {
		return e;
	}, j();
}
function M(e, t) {
	let n = m;
	return {
		...e,
		hotkeys: e.hotkeys[n(304)]((e) => e.id !== t)
	};
}
var N = [
	m(247),
	m(255),
	"Alt",
	m(266)
], P = /^(?:Control|Shift|Alt|Meta|OS)(?:Left|Right)?$/;
function F(e) {
	let t = m, n = e.split("+"), r = n[t(295)](), i = -1;
	for (let e of n) {
		let n = N[t(275)](e);
		if (n <= i) return !1;
		i = n;
	}
	return !!r && /^[A-Za-z0-9]+$/[t(271)](r) && !P[t(271)](r);
}
function I(e) {
	let t = m;
	if (!e[t(281)] || P[t(271)](e.code)) return;
	let n = [
		e[t(244)],
		e.shiftKey,
		e.altKey,
		e.metaKey
	], r = [...N.filter((e, t) => n[t]), e[t(281)]][t(272)]("+");
	return F(r) ? r : void 0;
}
var L = (e) => e.split("+")[m(295)]() ?? "";
function R(e) {
	let t = m;
	if (!e) return "No key";
	let n = {
		Control: t(291),
		Meta: t(266)
	};
	return e[t(284)]("+").map((e) => n[e] ?? e[t(256)](/^(?:Key|Digit)(?=.)/, "")[t(256)](/^Numpad/, t(293)))[t(272)](t(246));
}
var z = (e, t) => !!e && !!t && e[m(248)]()[m(263)]() === t[m(248)]()[m(263)]();
function B(e, t, n, r = () => []) {
	let i = m;
	return e[i(304)]((e) => e[i(267)] && (z(e.name, t) || !!n && r(e).includes(n)));
}
function ee(e, t = .35) {
	let n = m;
	if (!b(e)) return e;
	let r = parseInt(e[n(239)](1), 16), i = (e) => Math[n(265)]((r >> e & 255) * (1 - t))[n(257)](16).padStart(2, "0");
	return "#" + i(16) + i(8) + i(0);
}
var te = (e, t = 13) => t + e, V = ne;
(function(e, t) {
	for (var n = ne, r = e();;) try {
		if (parseInt(n(233)) / 1 * (parseInt(n(235)) / 2) + -parseInt(n(236)) / 3 + -parseInt(n(238)) / 4 * (-parseInt(n(229)) / 5) + parseInt(n(241)) / 6 + parseInt(n(231)) / 7 * (parseInt(n(239)) / 8) + -parseInt(n(243)) / 9 + parseInt(n(242)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(H, 415183);
function H() {
	var e = [
		"8510LqHdFS",
		"set_attribute",
		"1459213rgcZLY",
		"<div role=\"img\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"5\"></circle></svg></div>",
		"239niNoEx",
		"append",
		"3882TkVEjG",
		"2472537hijXxZ",
		"title",
		"20dKUSzP",
		"8WcRwKz",
		"from_html",
		"2273736ztJPla",
		"7119820dZRepL",
		"4791996dlRhIg"
	];
	return H = function() {
		return e;
	}, H();
}
function ne(e, t) {
	return e -= 229, H()[e];
}
var re = e[V(240)](V(232));
function ie(t) {
	var n = V;
	let r = "AoE Visualizer";
	var i = re();
	e[n(230)](i, n(237), r), e[n(230)](i, "aria-label", r), e[n(234)](t, i);
}
//#endregion
//#region packages/plugin-aoe-visualizer/src/components/Menu.svelte
var U = W;
(function(e, t) {
	for (var n = W, r = e();;) try {
		if (parseInt(n(379)) / 1 * (-parseInt(n(360)) / 2) + parseInt(n(414)) / 3 * (-parseInt(n(321)) / 4) + -parseInt(n(293)) / 5 * (-parseInt(n(340)) / 6) + -parseInt(n(282)) / 7 * (parseInt(n(374)) / 8) + -parseInt(n(347)) / 9 + parseInt(n(400)) / 10 + parseInt(n(409)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(G, 769698);
function W(e, t) {
	return e -= 278, G()[e];
}
function G() {
	var e = [
		"enabled",
		". Press to change.",
		"13646898dCeQwR",
		"template_effect",
		"stopImmediatePropagation",
		"<button class=\"btn preset-tonal-error\" type=\"button\" title=\"Delete this entry\">Delete</button>",
		"aria-label",
		"addEventListener",
		" mode",
		"filter",
		"preventDefault",
		"cancelPicking",
		"set_style",
		"next",
		"__value",
		"273818SHKQfd",
		"getAttribute",
		"<span class=\"name svelte-1jrroxq\"> </span> <span class=\"radius svelte-1jrroxq\"> </span>",
		" circle color",
		"length",
		"user_effect",
		"title",
		"Escape",
		"reset",
		"keydown",
		"<p class=\"hint svelte-1jrroxq\" role=\"status\"> </p>",
		"for",
		"detected by Map",
		"recordingHotkey",
		"8yVaTUf",
		"New circle color",
		"Name offset: ",
		"toggle",
		"remove_input_defaults",
		"1IxVgpw",
		"<li><div class=\"row svelte-1jrroxq\"><input class=\"checkbox\" type=\"checkbox\" title=\"Show this circle when hovering the item\"/> <!> <!></div> <div class=\"row svelte-1jrroxq\"><!> <span class=\"actions svelte-1jrroxq\"><!> <!> <!></span></div></li>",
		"each",
		"proxy",
		"Plugin",
		"max",
		", or press Esc to\n        cancel.",
		"checked",
		"state",
		"message",
		"pixels",
		"removeHotkey",
		"<span class=\"hint svelte-1jrroxq\">Item not learned</span>",
		"submit",
		"bind_value",
		"Click the item in your inventory to add to ",
		"update",
		"pop",
		"removeEventListener",
		"sibling",
		"[data-recorder]",
		"5461800QFwdkc",
		"pointerdown",
		"hold",
		"pickingId",
		"forget",
		" px (",
		"delegated",
		"entryIds",
		"this entry",
		"34769240frsMFg",
		"child",
		"append",
		"set_checked",
		"data-recorder",
		"189285NzQsto",
		"set_attribute",
		"<button class=\"btn preset-tonal-surface\" type=\"button\">Add item</button>",
		"AoE Visualizer",
		"assumed",
		"9576546xJerSe",
		"disabled",
		"settings",
		"nameOffset",
		"set_text",
		"set",
		"init_select",
		" radius in game pixels",
		"<div role=\"group\"><div class=\"row svelte-1jrroxq\"><input class=\"checkbox\" type=\"checkbox\" title=\"Use this hotkey\"/> <button type=\"button\"><!></button> <select class=\"select mode svelte-1jrroxq\"><option>Hold</option><option>Toggle</option></select> <button class=\"btn preset-tonal-error\" type=\"button\" title=\"Delete this hotkey\">Delete</button></div> <div class=\"row items svelte-1jrroxq\" role=\"group\"></div> <!></div>",
		"remove",
		"trim",
		"4295AGxkSD",
		"updateHotkey",
		"currentTarget",
		"hotkeys",
		"<button class=\"btn preset-tonal-surface\" type=\"button\">Forget</button>",
		"add",
		"set_class",
		"-color",
		" items",
		"maxlength",
		"push",
		"mode",
		"Show ",
		"name",
		"<div class=\"menu svelte-1jrroxq\"><p class=\"hint svelte-1jrroxq\">Hover an item in your inventory to draw its area of effect around your feet. To tell an entry\n      which item is its own, press <em>Add item</em>, then click the item. The click is not sent to\n      the game, so nothing is used.</p> <!> <!> <!> <label class=\"row svelte-1jrroxq\"><input class=\"checkbox\" type=\"checkbox\"/> Show circles on hover</label> <ul class=\"entries svelte-1jrroxq\"></ul> <form class=\"add svelte-1jrroxq\"><h3 class=\"svelte-1jrroxq\">Add your own</h3> <label class=\"field svelte-1jrroxq\"><span>Item name</span> <input class=\"input\" type=\"text\" required=\"\"/></label> <div class=\"add-controls svelte-1jrroxq\"><label class=\"radius-label svelte-1jrroxq\">Radius (px)</label> <span class=\"color-label svelte-1jrroxq\">Color</span> <input class=\"input radius svelte-1jrroxq\" type=\"number\" required=\"\"/> <div class=\"color-control svelte-1jrroxq\" role=\"group\"><!></div> <button class=\"btn preset-filled-primary-500 add-button svelte-1jrroxq\" type=\"submit\">Add</button></div></form> <section class=\"hotkeys svelte-1jrroxq\"><div class=\"row svelte-1jrroxq\"><h3 class=\"svelte-1jrroxq\">Hotkeys</h3> <button class=\"btn preset-tonal-surface add-hotkey svelte-1jrroxq\" type=\"button\">Add hotkey</button></div> <p class=\"hint svelte-1jrroxq\">Show the circles of the items you pick at the same time, while the key is held or until it\n        is pressed again.</p> <!></section></div>",
		"color",
		"delegate",
		"comment",
		"derived",
		"radius",
		"Pick at least one item.",
		"prop",
		"-hotkeys",
		"preset",
		"<input class=\"input name svelte-1jrroxq\" type=\"text\" aria-label=\"Item name\"/> <input class=\"input radius svelte-1jrroxq\" type=\"number\" title=\"Radius (game pixels)\"/>",
		"first_child",
		"target",
		"entries",
		"64sSfRzD",
		"value",
		"snapshot",
		"showOnHover",
		"change",
		"set_value",
		"from_html",
		"addHotkey",
		"text",
		"event",
		"<kbd class=\"kbd\"> </kbd>",
		"get",
		"valueAsNumber",
		"Use ",
		"<img class=\"item svelte-1jrroxq\" alt=\"\"/>",
		"key",
		"btn preset-tonal-surface key svelte-1jrroxq",
		"click",
		"entry svelte-1jrroxq",
		"7638NppKZw",
		"-add",
		"includes",
		"aria-labelledby",
		"-radius"
	];
	return G = function() {
		return e;
	}, G();
}
var ae = e.from_html("<p class=\"warning svelte-1jrroxq\" role=\"status\">AoE Visualizer finds your character with the Map plugin. Turn on Map to draw circles.</p>"), K = e.from_html("<p class=\"hint svelte-1jrroxq\"> </p>"), oe = e[U(327)]("<p class=\"picking svelte-1jrroxq\" role=\"status\"> </p>"), se = e[U(327)](U(370)), ce = e[U(327)](U(362), 1), le = e[U(327)](U(317), 1), ue = e[U(327)](U(335)), de = e[U(327)](U(391)), fe = e[U(327)]("<button class=\"btn preset-filled-warning-500\" type=\"button\" title=\"Stop waiting for a click on an item (Esc)\">Cancel</button>"), pe = e[U(327)](U(279)), me = e.from_html(U(297)), he = e[U(327)](U(350)), ge = e[U(327)](U(380)), _e = e[U(327)](U(331)), ve = e[U(327)]("<label class=\"item-choice svelte-1jrroxq\"><input class=\"checkbox\" type=\"checkbox\"/> <span class=\"swatch svelte-1jrroxq\"></span> </label>"), ye = e[U(327)](U(290)), be = e[U(327)](U(307));
function xe(t, n) {
	var r = U;
	let i = e.props_id();
	e[r(303)](n, !0);
	let a = e[r(314)](n, "plugin", 7), o = e[r(387)](""), s = e[r(387)](20), u = e[r(387)](e[r(382)](g)), d = e.state(void 0);
	e[r(365)](() => {
		var t = r;
		a()[t(373)] = e[t(332)](d) !== void 0;
	}), e[r(365)](() => {
		var t = r;
		let n = e[t(332)](d);
		if (n === void 0) return;
		let i = (r) => {
			var i = t;
			if (r[i(355)](), r[i(349)](), r[i(336)] === i(367)) {
				e.set(d, void 0);
				return;
			}
			let o = I(r);
			o && (e[i(287)](d, void 0), a()[i(294)](n, { key: o }));
		}, o = (r) => {
			var i = t;
			(r[i(319)] instanceof Element ? r[i(319)].closest(i(399)) : null)?.[i(361)](i(413)) !== n && e[i(287)](d, void 0);
		};
		return window[t(352)](t(369), i, !0), window[t(352)]("pointerdown", o, !0), () => {
			var e = t;
			window[e(397)]("keydown", i, !0), window[e(397)](e(401), o, !0);
		};
	});
	function f(t) {
		var n = r;
		t[n(355)](), e.get(o)[n(292)]() && (a()[n(298)]({
			name: e[n(332)](o),
			radius: e[n(332)](s),
			color: e.get(u)
		}), e[n(287)](o, ""));
	}
	l(t, {
		get plugin() {
			return n[r(383)];
		},
		title: r(280),
		children: (t, n) => {
			var l = r, p = be(), m = e[l(398)](e.child(p), 2), h = (t) => {
				var n = l, r = ae();
				e[n(411)](t, r);
			}, g = (t) => {
				var n = l, r = K(), i = e.child(r);
				e[n(368)](r), e[n(348)](() => e[n(286)](i, n(376) + (a()[n(285)][n(389)] ?? "") + n(405) + (a().nameOffset.detected ? n(372) : n(281)) + ")")), e[n(411)](t, r);
			};
			e.if(m, (e) => {
				var t = l;
				a()[t(323)] ? e(g, -1) : e(h);
			});
			var _ = e[l(398)](m, 2), v = (t) => {
				var n = l;
				let r = e[n(311)](() => a()[n(320)].find((e) => e.id === a()[n(403)]));
				var i = oe(), o = e[n(410)](i);
				e[n(368)](i), e[n(348)](() => e[n(286)](o, n(394) + (e[n(332)](r)?.[n(306)] ?? n(408) ?? "") + n(385))), e[n(411)](t, i);
			};
			e.if(_, (e) => {
				var t = l;
				a()[t(403)] && e(v);
			});
			var y = e[l(398)](_, 2), b = (t) => {
				var n = l, r = se(), i = e[n(410)](r, !0);
				e[n(368)](r), e.template_effect(() => e[n(286)](i, a()[n(388)])), e[n(411)](t, r);
			};
			e.if(y, (e) => {
				var t = l;
				a()[t(388)] && e(b);
			});
			var x = e[l(398)](y, 2), S = e.child(x);
			e.remove_input_defaults(S), e[l(358)](), e[l(368)](x);
			var C = e[l(398)](x, 2);
			e[l(381)](C, 21, () => a()[l(320)], (e) => e.id, (t, n) => {
				var r = l;
				let i = e[r(311)](() => a().imagesOf(e[r(332)](n)));
				var o = ge();
				let s;
				var u = e[r(410)](o), d = e[r(410)](u);
				e[r(378)](d);
				var f = e[r(398)](d, 2), p = (t) => {
					var i = r, a = ce(), o = e[i(318)](a), s = e[i(410)](o, !0);
					e[i(368)](o);
					var c = e[i(398)](o, 2), l = e[i(410)](c);
					e[i(368)](c), e[i(348)](() => {
						var t = i;
						e[t(286)](s, e[t(332)](n).name), e[t(286)](l, (e[t(332)](n).radius ?? "") + " px");
					}), e[i(411)](t, a);
				}, m = (t) => {
					var i = r, o = le(), s = e.first_child(o);
					e[i(378)](s);
					var c = e[i(398)](s, 2);
					e.remove_input_defaults(c), e[i(348)](() => {
						var t = i;
						e[t(278)](s, "maxlength", 64), e[t(326)](s, e[t(332)](n)[t(306)]), e[t(278)](c, "min", 1), e[t(278)](c, t(384), 500), e.set_value(c, e[t(332)](n)[t(312)]), e.set_attribute(c, "aria-label", e.get(n)[t(306)] + t(289));
					}), e[i(406)](i(325), s, (t) => {
						var r = i;
						t[r(295)][r(322)][r(292)]() ? a().update(e[r(332)](n).id, { name: t[r(295)][r(322)] }) : t.currentTarget[r(322)] = e[r(332)](n)[r(306)];
					}), e.delegated(i(325), c, (t) => a()[i(395)](e[i(332)](n).id, { radius: t.currentTarget[i(333)] })), e.append(t, o);
				};
				e.if(f, (t) => {
					var i = r;
					e[i(332)](n)[i(316)] ? t(p) : t(m, -1);
				});
				var h = e[r(398)](f, 2);
				{
					let t = e.derived(() => e[r(332)](n)[r(306)] + r(363));
					c(h, {
						get value() {
							var t = r;
							return e[t(332)](n)[t(308)];
						},
						get label() {
							return e[r(332)](t);
						},
						onchange: (t) => a()[r(395)](e[r(332)](n).id, { color: t })
					});
				}
				e[r(368)](u);
				var g = e[r(398)](u, 2), _ = e[r(410)](g), v = (t) => {
					var n = r, a = e[n(310)](), o = e[n(318)](a);
					e.each(o, 16, () => e[n(332)](i), (e) => e, (t, r) => {
						var i = n, a = ue();
						e[i(348)](() => e[i(278)](a, "src", r)), e[i(411)](t, a);
					}), e.append(t, a);
				}, y = (t) => {
					var n = r, i = de();
					e[n(411)](t, i);
				};
				e.if(_, (t) => {
					var n = r;
					e.get(i)[n(364)] ? t(v) : t(y, -1);
				});
				var b = e.sibling(_, 2), x = e[r(410)](b), S = (t) => {
					var n = r, i = fe();
					e[n(406)]("click", i, () => a()[n(356)]()), e[n(411)](t, i);
				}, C = (t) => {
					var i = r, o = pe();
					e[i(348)](() => e[i(278)](o, i(366), "Click an item in your inventory to add it to " + e[i(332)](n)[i(306)])), e[i(406)](i(338), o, () => a().startPicking(e[i(332)](n))), e[i(411)](t, o);
				};
				e.if(x, (t) => {
					var i = r;
					a()[i(403)] === e[i(332)](n).id ? t(S) : t(C, -1);
				});
				var w = e.sibling(x, 2), T = (t) => {
					var i = r, o = me();
					e[i(348)](() => e[i(278)](o, i(366), "Forget the images learned for " + e.get(n)[i(306)])), e[i(406)](i(338), o, () => a()[i(404)](e[i(332)](n))), e.append(t, o);
				};
				e.if(w, (t) => {
					var n = r;
					e[n(332)](i)[n(364)] && t(T);
				});
				var E = e.sibling(w, 2), D = (t) => {
					var i = r, o = he();
					e[i(406)](i(338), o, () => a()[i(291)](e[i(332)](n).id)), e[i(411)](t, o);
				};
				e.if(E, (t) => {
					var i = r;
					e.get(n)[i(316)] || t(D);
				}), e[r(368)](b), e[r(368)](g), e[r(368)](o), e[r(348)](() => {
					var t = r;
					s = e.set_class(o, 1, t(339), null, s, { off: !e[t(332)](n)[t(345)] }), e[t(412)](d, e[t(332)](n)[t(345)]), e[t(278)](d, t(351), t(305) + e[t(332)](n).name + " when hovering it");
				}), e[r(406)]("change", d, (t) => a()[r(395)](e[r(332)](n).id, { enabled: t.currentTarget[r(386)] })), e[r(411)](t, o);
			}), e[l(368)](C);
			var w = e[l(398)](C, 2), T = e.child(w), E = e[l(398)](T, 2), D = e.sibling(e[l(410)](E), 2);
			e[l(378)](D), e[l(368)](E);
			var O = e[l(398)](E, 2), k = e[l(410)](O), A = e[l(398)](k, 2), j = e[l(398)](A, 2);
			e[l(378)](j);
			var M = e[l(398)](j, 2);
			c(e[l(410)](M), {
				get value() {
					return e[l(332)](u);
				},
				label: l(375),
				onchange: (t) => e[l(287)](u, t, !0)
			}), e[l(368)](M);
			var N = e[l(398)](M, 2);
			e.reset(O), e[l(368)](w);
			var P = e[l(398)](w, 2), F = e[l(410)](P), I = e[l(410)](F), L = e[l(398)](I, 2);
			e[l(368)](F);
			var B = e[l(398)](F, 4);
			e.each(B, 19, () => a()[l(284)][l(296)], (e) => e.id, (t, n, r) => {
				var i = l;
				let o = e[i(311)](() => "Hotkey " + (e[i(332)](r) + 1));
				var s = ye();
				let c;
				var u = e.child(s), f = e[i(410)](u);
				e[i(378)](f);
				var p = e[i(398)](f, 2);
				let m;
				var h = e[i(410)](p), g = (t) => {
					var n = i, r = e[n(329)]("Press a key…");
					e[n(411)](t, r);
				}, _ = (t) => {
					var r = i, a = _e(), o = e[r(410)](a, !0);
					e[r(368)](a), e[r(348)]((t) => e[r(286)](o, t), [() => R(e[r(332)](n)[r(336)])]), e[r(411)](t, a);
				};
				e.if(h, (t) => {
					var r = i;
					e[r(332)](d) === e[r(332)](n).id ? t(g) : t(_, -1);
				}), e[i(368)](p);
				var v = e[i(398)](p, 2), y = e[i(410)](v);
				y.value = y.__value = i(402);
				var b = e[i(398)](y);
				b[i(322)] = b[i(359)] = i(377), e.reset(v);
				var x;
				e[i(288)](v);
				var S = e[i(398)](v, 2);
				e[i(368)](u);
				var C = e.sibling(u, 2);
				e[i(381)](C, 21, () => a()[i(320)], (e) => e.id, (t, r) => {
					var o = i, s = ve(), c = e[o(410)](s);
					e[o(378)](c);
					var l = e[o(398)](c, 2);
					let u;
					var d = e[o(398)](l);
					e[o(368)](s), e[o(348)]((t) => {
						var n = o;
						e[n(412)](c, t), u = e[n(357)](l, "", u, { "background-color": e[n(332)](r)[n(308)] }), e[n(286)](d, " " + (e[n(332)](r)[n(306)] ?? ""));
					}, [() => e[o(332)](n)[o(407)][o(342)](e[o(332)](r).id)]), e[o(406)](o(325), c, (t) => a()[o(294)](e[o(332)](n).id, { entryIds: t[o(295)].checked ? [...e.get(n)[o(407)], e[o(332)](r).id] : e.get(n)[o(407)][o(354)]((t) => t !== e[o(332)](r).id) })), e[o(411)](t, s);
				}), e.reset(C);
				var w = e[i(398)](C, 2), T = (t) => {
					var r = i, a = K(), o = e[r(410)](a, !0);
					e.reset(a), e.template_effect(() => e[r(286)](o, e.get(n)[r(336)] ? r(313) : "Press the key button to choose a key.")), e[r(411)](t, a);
				};
				e.if(w, (t) => {
					var r = i;
					(!e[r(332)](n)[r(336)] || !e[r(332)](n)[r(407)][r(364)]) && t(T);
				}), e.reset(s), e.template_effect((t) => {
					var r = i;
					c = e[r(299)](s, 1, r(339), null, c, { off: !e[r(332)](n).enabled }), e[r(278)](s, r(351), e[r(332)](o)), e.set_checked(f, e[r(332)](n).enabled), e[r(278)](f, r(351), r(334) + e[r(332)](o)), m = e[r(299)](p, 1, r(337), null, m, { listening: e[r(332)](d) === e.get(n).id }), e[r(278)](p, r(351), t), e[r(278)](p, "data-recorder", e[r(332)](n).id), e[r(278)](v, r(351), e[r(332)](o) + r(353)), x !== (x = e[r(332)](n)[r(304)]) && (v[r(322)] = (v[r(359)] = e.get(n)[r(304)]) ?? "", e.select_option(v, e.get(n)[r(304)])), e.set_attribute(C, r(351), e[r(332)](o) + r(301));
				}, [() => e.get(o) + " key: " + R(e[i(332)](n).key) + i(346)]), e[i(406)](i(325), f, (t) => a()[i(294)](e[i(332)](n).id, { enabled: t[i(295)].checked })), e[i(406)](i(338), p, () => e[i(287)](d, e.get(d) === e[i(332)](n).id ? void 0 : e[i(332)](n).id, !0)), e[i(406)](i(325), v, (t) => a()[i(294)](e[i(332)](n).id, { mode: t[i(295)][i(322)] === i(377) ? i(377) : i(402) })), e[i(406)](i(338), S, () => a()[i(390)](e[i(332)](n).id)), e[i(411)](t, s);
			}), e[l(368)](P), e[l(368)](p), e.template_effect((t) => {
				var n = l;
				e[n(412)](S, a()[n(324)]), e[n(278)](w, n(343), i + n(341)), e[n(278)](T, "id", i + n(341)), e[n(278)](D, n(302), 64), e.set_attribute(k, n(371), i + n(344)), e.set_attribute(A, "id", i + n(300)), e[n(278)](j, "id", i + n(344)), e[n(278)](j, "min", 1), e[n(278)](j, "max", 500), e[n(278)](M, n(343), i + n(300)), N[n(283)] = t, e[n(278)](P, "aria-labelledby", i + n(315)), e[n(278)](I, "id", i + n(315));
			}, [() => !e[l(332)](o)[l(292)]() || a()[l(320)].some((t) => z(t.name, e[l(332)](o)))]), e[l(406)](l(325), S, (e) => a().setShowOnHover(e[l(295)][l(386)])), e[l(330)](l(392), w, f), e[l(393)](D, () => e.get(o), (t) => e.set(o, t)), e[l(393)](j, () => e[l(332)](s), (t) => e[l(287)](s, t)), e.delegated(l(338), L, () => a()[l(328)]()), e[l(411)](t, p);
		},
		$$slots: { default: !0 }
	}), e[r(396)]();
}
e[U(309)]([U(325), U(338)]);
//#endregion
//#region packages/plugin-aoe-visualizer/src/components/Circles.svelte
function q() {
	let e = /* @__PURE__ */ "image.getContext.sort.destination-out.167981yPnXTu.globalAlpha.70xLsvul.1462800oflVTE.addEventListener.600pgVFpb.radius.push.height.539944Qyizqa.14SAPfxZ.color.view.min.set_style.22345lGeHLs.comment.template_effect.fill.save.append.fillStyle.from_html.opacity.390DYhxDm.clip.floor.pop.get.max.scroll.first_child.observe.entries.arc.left.state.resize.fillRect.restore.parentElement.strokeStyle.lineWidth.11458368mHUqsX.24125UHBklm.bind_this.proxy.drawImage.showCenter.stroke.length.derived.removeEventListener.7435593ZwTmIq.canvas.12ZUnKGc.width.covers.set.rect".split(".");
	return q = function() {
		return e;
	}, q();
}
var J = Y;
(function(e, t) {
	let n = Y, r = e();
	for (;;) try {
		if (-parseInt(n(311)) / 1 * (-parseInt(n(298)) / 2) + -parseInt(n(287)) / 3 * (-parseInt(n(299)) / 4) + -parseInt(n(276)) / 5 * (parseInt(n(320)) / 6) + parseInt(n(306)) / 7 * (-parseInt(n(305)) / 8) + parseInt(n(285)) / 9 + -parseInt(n(301)) / 10 * (parseInt(n(296)) / 11) + -parseInt(n(275)) / 12 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(q, 751317);
function Y(e, t) {
	return e -= 270, q()[e];
}
var Se = e[J(318)]("<canvas class=\"aoe-circles svelte-soqa6m\" aria-hidden=\"true\"></canvas>");
function Ce(t, n) {
	let r = J;
	e[r(303)](n, !0);
	let i = e[r(332)](void 0), a = e.state(e[r(278)]({
		left: 0,
		top: 0,
		width: 0,
		height: 0
	}));
	function o() {
		let t = r, i = n.canvas.getBoundingClientRect();
		e[t(290)](a, {
			left: i.left,
			top: i.top,
			width: i[t(288)],
			height: i.height
		}, !0);
	}
	let s = e[r(283)](() => !!n[r(308)] && n[r(329)][r(282)] > 0);
	e.user_effect(() => {
		let t = r;
		if (!e[t(324)](s)) return;
		o();
		let i = new ResizeObserver(o);
		return i[t(328)](n[t(286)]), n.canvas.parentElement && i.observe(n[t(286)][t(272)]), window[t(300)](t(333), o), window[t(300)](t(326), o, !0), () => {
			let e = t;
			i.disconnect(), window[e(284)](e(333), o), window[e(284)](e(326), o, !0);
		};
	});
	function c(e) {
		let t = r, { width: i, height: a } = n[t(286)];
		e[t(286)][t(288)] !== i && (e[t(286)][t(288)] = i), e[t(286)][t(304)] !== a && (e[t(286)][t(304)] = a), e.clearRect(0, 0, i, a);
		let o = n[t(321)]();
		if (!n[t(308)] || !o) return;
		let { tag: s, placement: c } = n[t(308)], { scale: l } = c, u = Math[t(322)](s.x), d = Math[t(322)](s.y + te(n.nameOffset)), f = c.x + u * l, p = c.y + d * l, m = f + l / 2, h = p + l / 2, g = Math[t(325)](1, l / 2);
		e[t(315)](), e.beginPath(), e[t(291)](o[t(308)].x, o[t(308)].y, o[t(308)][t(288)], o[t(308)][t(304)]), e[t(321)](), e[t(274)] = g;
		let _ = [...n[t(329)]][t(294)]((e, n) => n.radius - e[t(302)]);
		for (let r of _) e.beginPath(), e[t(330)](m, h, Math[t(325)](0, (r[t(302)] + .5) * l - g / 2), 0, Math.PI * 2), e[t(297)] = n[t(319)], e.fillStyle = r[t(307)], e[t(314)](), e.globalAlpha = Math[t(309)](1, n.opacity * 3.6), e[t(273)] = ee(r[t(307)]), e[t(281)]();
		n[t(280)] && (e[t(297)] = .75, e[t(317)] = _[_[t(282)] - 1].color, e[t(270)](f, p, l, l)), e[t(297)] = 1, e.globalCompositeOperation = t(295);
		for (let n of o[t(289)]) n.image ? e[t(279)](n[t(292)], n.x, n.y, n[t(288)], n[t(304)]) : e[t(270)](n.x, n.y, n.width, n.height);
		e[t(271)]();
	}
	e.user_effect(() => {
		let t = r, n = e[t(324)](s) ? e[t(324)](i)?.[t(293)]("2d") : void 0;
		if (!n) return;
		let a = 0, o = () => {
			c(n), a = requestAnimationFrame(o);
		};
		return o(), () => cancelAnimationFrame(a);
	});
	var l = e[r(312)](), u = e[r(327)](l), d = (t) => {
		let n = r;
		var o = Se();
		let s;
		e[n(277)](o, (t) => e.set(i, t), () => e[n(324)](i)), e[n(313)](() => s = e[n(310)](o, "", s, {
			left: e.get(a)[n(331)] + "px",
			top: e[n(324)](a).top + "px",
			width: e[n(324)](a)[n(288)] + "px",
			height: e[n(324)](a)[n(304)] + "px"
		})), e.append(t, o);
	};
	e.if(u, (t) => {
		e[r(324)](s) && t(d);
	}), e[r(316)](t, l), e[r(323)]();
}
//#endregion
//#region packages/plugin-aoe-visualizer/src/plugin.svelte.ts
var X = ke;
(function(e, t) {
	let n = ke, r = e();
	for (;;) try {
		if (-parseInt(n(162)) / 1 * (-parseInt(n(132)) / 2) + parseInt(n(207)) / 3 + parseInt(n(131)) / 4 + -parseInt(n(208)) / 5 * (parseInt(n(228)) / 6) + parseInt(n(123)) / 7 + -parseInt(n(243)) / 8 + parseInt(n(133)) / 9 * (-parseInt(n(209)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Q, 696161);
var we = 10, Te = X(164), Z = (e) => !!e && [
	e.x,
	e.y,
	e.width,
	e[X(161)]
].every(Number[X(263)]) && e[X(145)] > 0 && e.height > 0, Ee = (e, t) => e.x < t.x + t[X(145)] && t.x < e.x + e[X(145)] && e.y < t.y + t[X(161)] && t.y < e.y + e[X(161)];
function De() {
	let e = X, t = n[e(151)]?.Bb, r = t?.[0];
	if (!t || !Z(r)) return;
	let i = !!n.loader[e(211)][Te]?.status.active, a = [];
	for (let [n, o] of Object[e(233)](t)) {
		let t = Number(n);
		if (t === 0 || !Z(o) || i && t >= we || !Ee(r, o)) continue;
		let { canvas: s } = o;
		a.push({
			x: o.x,
			y: o.y,
			width: o[e(145)],
			height: o[e(161)],
			...s instanceof HTMLCanvasElement && s[e(145)] > 0 && { image: s }
		});
	}
	return {
		view: {
			x: r.x,
			y: r.y,
			width: r[e(145)],
			height: r[e(161)]
		},
		covers: a
	};
}
function Q() {
	let e = [
		"message",
		"showCenter",
		"menu",
		"active",
		"watchHotkeys",
		"30neondm",
		"pluginUtils",
		"save",
		"Draw an item's circle while you hover it in your inventory. Hotkeys show their circles either way.",
		"range",
		"entries",
		"hotkeys",
		"getSnapshot",
		"Circle opacity (%)",
		"type",
		"opacityBinding",
		"isComposing",
		"append",
		"set",
		"pixels",
		"10614616NIsrvW",
		"show_on_hover",
		"derived",
		"@duplicis/plugin-aoe-visualizer",
		"remove",
		"snapshot",
		"own",
		"recordingHotkey",
		"updateHotkey",
		"then",
		"sessionId",
		"map",
		"entryIds",
		"showOnHoverBinding",
		"Could not save the change.",
		"rel",
		"keys",
		"href",
		"mousedown",
		"touchstart",
		"isFinite",
		"link",
		"idle",
		"some",
		"config",
		"onLoad",
		"mode",
		"forget",
		"Canceled adding an item.",
		"dblclick",
		"join",
		"delete",
		"toast",
		"running",
		"sidebar",
		"known",
		"learn",
		"canvas",
		"filter",
		"9541770fNbNAS",
		"removeHotkey",
		"has",
		"helpers",
		"stopImmediatePropagation",
		"changed",
		"update",
		"auxclick",
		"5367060uOhPDY",
		"2xgvLrS",
		"162HkiHQc",
		"tag",
		"overlay",
		"keyup",
		"Show circles on hover",
		"preventDefault",
		"toastDismiss",
		"add",
		"hideHotkey",
		"head",
		"startPicking",
		"the item ",
		"width",
		"Added ",
		"bool",
		"toggle",
		"image",
		"entriesBinding",
		"game",
		"settings",
		"blur",
		"[data-window-id]",
		"parentElement",
		"keydown",
		"assumedOffset",
		"cancelPicking",
		"How far your name sits above the shortest character with no helmet, used to find your feet until Map detects it.",
		"pruneHotkeys",
		"height",
		"336543gRrauX",
		"opacity",
		"external-inventory",
		"enabled",
		"shownHotkeys",
		"get",
		"code",
		"find",
		"repeat",
		"hovered",
		"Press Esc to cancel.",
		"scale",
		"assumed_name_offset",
		"Mark the pixel circles are measured from, in the smallest circle's color.",
		"rename",
		"dataUrls",
		"addEventListener",
		"state",
		"icon",
		"touchend",
		"mouseup",
		"pickingId",
		"Name offset when undetected (px)",
		"target",
		"contextmenu",
		"How solid every circle is drawn. Lower values let more of the game show through.",
		"setShowOnHover",
		"length",
		"imagesOf",
		"onExit",
		"getHovered",
		"name",
		"to ",
		"view",
		"removeEventListener",
		"stylesheet",
		"min",
		"observeHovered",
		"updateFrames",
		"showOnHover",
		"key",
		"placement",
		"That is not an item yet seen in your inventory. Click an item, or press Esc.",
		"refreshKnown",
		"dataUrl",
		"2687895RLKEoE",
		"193235cRoogP",
		"956200glpBEW",
		"closest",
		"$plugins",
		"stopFrames",
		"stopPick",
		"nameOffset",
		"info",
		"aoe-visualizer",
		"utils",
		"items",
		"assumedOffsetBinding",
		"max",
		"showCenterBinding",
		"css"
	];
	return Q = function() {
		return e;
	}, Q();
}
var Oe = 7.5;
function ke(e, t) {
	return e -= 114, Q()[e];
}
var Ae = class extends t {
	static [X(193)] = X(246);
	static [X(180)] = { component: ie };
	static [X(225)] = { component: xe };
	[X(150)] = this[X(267)](X(233), "text", {
		default: w(y),
		hidden: !0
	});
	[X(219)] = this[X(267)](X(174), "int", {
		default: 2,
		min: 0,
		max: 5,
		i18n: { en: {
			display_name: X(184),
			description: X(159)
		} }
	});
	[X(256)] = this[X(267)](X(244), X(147), {
		default: !0,
		i18n: { en: {
			display_name: X(137),
			description: X(231)
		} }
	});
	[X(221)] = this[X(267)]("show_center", X(147), {
		default: !1,
		i18n: { en: {
			display_name: "Show circle center",
			description: X(175)
		} }
	});
	[X(238)] = this[X(267)]("circle_opacity", X(232), {
		default: Oe,
		min: 2,
		max: 50,
		step: 1,
		i18n: { en: {
			display_name: X(236),
			description: X(187)
		} }
	});
	#e = e[X(179)](y);
	get [X(152)]() {
		return e[X(167)](this.#e);
	}
	set [X(152)](t) {
		e.set(this.#e, t);
	}
	#t = e[X(245)](() => T(this.settings));
	get entries() {
		return e[X(167)](this.#t);
	}
	set [X(233)](t) {
		e[X(241)](this.#t, t);
	}
	#n = e.state(2);
	get [X(157)]() {
		return e[X(167)](this.#n);
	}
	set [X(157)](t) {
		e.set(this.#n, t, !0);
	}
	#r = e[X(179)]();
	get snapshot() {
		return e[X(167)](this.#r);
	}
	set [X(248)](t) {
		e[X(241)](this.#r, t);
	}
	#i = e[X(179)]();
	get hovered() {
		return e.get(this.#i);
	}
	set [X(171)](t) {
		e.set(this.#i, t);
	}
	#a = e[X(179)]();
	get [X(183)]() {
		return e[X(167)](this.#a);
	}
	set [X(183)](t) {
		e[X(241)](this.#a, t, !0);
	}
	#o = e.state({});
	get [X(119)]() {
		return e[X(167)](this.#o);
	}
	set [X(119)](t) {
		e[X(241)](this.#o, t);
	}
	#s = e[X(179)]();
	get view() {
		return e[X(167)](this.#s);
	}
	set [X(195)](t) {
		e[X(241)](this.#s, t);
	}
	#c = e[X(179)]("");
	get [X(223)]() {
		return e.get(this.#c);
	}
	set [X(223)](t) {
		e.set(this.#c, t, !0);
	}
	#l = e.state(Oe);
	get [X(163)]() {
		return e.get(this.#l);
	}
	set [X(163)](t) {
		e.set(this.#l, t, !0);
	}
	#u = e[X(179)](!1);
	get [X(224)]() {
		return e[X(167)](this.#u);
	}
	set [X(224)](t) {
		e[X(241)](this.#u, t, !0);
	}
	#d = e[X(179)](!0);
	get [X(201)]() {
		return e.get(this.#d);
	}
	set [X(201)](t) {
		e[X(241)](this.#d, t, !0);
	}
	#f = e.state(/* @__PURE__ */ new Set());
	get shownHotkeys() {
		return e[X(167)](this.#f);
	}
	set shownHotkeys(t) {
		e[X(241)](this.#f, t);
	}
	#p = e[X(179)](!1);
	get [X(250)]() {
		return e[X(167)](this.#p);
	}
	set [X(250)](t) {
		e[X(241)](this.#p, t, !0);
	}
	#m = e[X(245)](() => {
		let e = X, t = /* @__PURE__ */ new Set();
		if (this[e(201)]) {
			let n = this[e(171)]?.[e(149)];
			for (let r of B(this[e(233)], n?.[e(193)], n?.[e(206)], (t) => this[e(190)](t))) t.add(r.id);
		}
		for (let n of this[e(152)].hotkeys) if (n[e(165)] && this[e(166)][e(125)](n.id)) for (let r of n[e(255)]) t[e(140)](r);
		return this[e(233)].filter((n) => t[e(125)](n.id));
	});
	get [X(226)]() {
		return e[X(167)](this.#m);
	}
	set [X(226)](t) {
		e[X(241)](this.#m, t);
	}
	#h = e[X(245)](() => {
		let e = X, t = this[e(248)]?.[e(214)]?.pixels;
		return t === void 0 ? {
			pixels: this.assumedOffset,
			detected: !1
		} : {
			pixels: t,
			detected: !0
		};
	});
	get [X(214)]() {
		return e[X(167)](this.#h);
	}
	set [X(214)](t) {
		e[X(241)](this.#h, t);
	}
	[X(117)] = !1;
	[X(212)];
	[X(135)];
	[X(213)];
	get [X(217)]() {
		return n[X(229)].forPlugin(this);
	}
	async [X(268)]() {
		let e = X, t = this[e(217)], i = document.createElement(e(264));
		i[e(258)] = e(197), i[e(260)] = new URL([e(216), e(222)][e(114)]("."), import.meta.url).href, document[e(142)][e(240)](i), t[e(249)](() => i[e(247)]()), this[e(152)] = C(await this[e(150)][e(167)]()), this.entriesBinding.on("changed", (t) => {
			let n = e;
			this[n(152)] = C(t), this[n(160)]();
		});
		let a = (t) => {
			let n = e;
			Number[n(263)](t) && (this[n(163)] = Math[n(198)](50, Math[n(220)](2, t)));
		};
		a(await this[e(238)].get()), this[e(238)].on(e(128), a), this[e(224)] = await this[e(221)][e(167)](), this[e(221)].on(e(128), (e) => this.showCenter = e), this[e(201)] = await this[e(256)][e(167)](), this[e(256)].on(e(128), (t) => {
			let n = e;
			this[n(201)] = t, this[n(200)]();
		}), this.assumedOffset = await this.assumedOffsetBinding[e(167)](), this.assumedOffsetBinding.on(e(128), (t) => this[e(157)] = t), this[e(117)] = !0, this[e(119)] = t[e(218)].dataUrls(), t.own(o((t) => {
			let n = e;
			(!t || t[n(253)] !== this[n(248)]?.[n(253)]) && (this[n(195)] = void 0), this[n(248)] = t;
		})), t[e(218)][e(199)]((t) => this[e(199)](t)), this[e(199)](t[e(218)].getHovered()), this[e(227)]();
		let s = n[e(121)];
		if (s?.parentElement) {
			let t = this;
			this.overlay = r(Ce, {
				target: s[e(155)],
				anchor: s.nextSibling ?? void 0,
				props: {
					canvas: s,
					get view() {
						return t[e(195)];
					},
					get entries() {
						return t.active;
					},
					get nameOffset() {
						let n = e;
						return t.nameOffset[n(242)];
					},
					get opacity() {
						return t[e(163)] / 100;
					},
					get showCenter() {
						return t[e(224)];
					},
					clip: De
				}
			});
		}
	}
	async [X(191)]() {
		let e = X;
		this[e(117)] = !1, this[e(158)](), this[e(200)](), this[e(135)] && await i(this[e(135)]), this[e(135)] = void 0;
	}
	[X(199)](e) {
		let t = X;
		this[t(171)] = e, this[t(119)] = this[t(217)][t(218)][t(177)](), this.updateFrames();
	}
	[X(200)]() {
		let e = X, t = this[e(117)] && (this.showOnHover && this[e(233)][e(266)]((t) => t[e(165)]) || this[e(152)][e(234)][e(266)]((t) => t[e(165)] && t[e(202)] && t[e(255)][e(189)]));
		t && !this[e(212)] ? this[e(212)] = a(({ tag: t, placement: n }) => {
			let r = e, i = this[r(195)];
			(i?.[r(134)].x !== t.x || i[r(134)].y !== t.y || i[r(203)].x !== n.x || i[r(203)].y !== n.y || i.placement[r(173)] !== n[r(173)]) && (this[r(195)] = {
				tag: t,
				placement: n
			});
		}) : !t && this[e(212)] && (this[e(212)](), this[e(212)] = void 0, this[e(195)] = void 0);
	}
	async [X(230)](e) {
		let t = X;
		if (e === this.settings) return;
		let n = this[t(152)];
		this[t(152)] = e, this[t(160)]();
		try {
			await this[t(150)].set(w(e));
		} catch {
			this.settings = n, this[t(160)](), this[t(223)] = t(257);
		}
	}
	[X(129)](e, t) {
		let n = X, r = this[n(233)][n(169)]((t) => t.id === e);
		this.save(E(this[n(152)], e, t))[n(252)](() => {
			let t = n, i = this[t(233)][t(169)]((t) => t.id === e);
			r && i && !z(r[t(193)], i.name) && this.rename(r, i);
		});
	}
	[X(140)](e) {
		let t = X;
		return this[t(230)](D(this[t(152)], e));
	}
	[X(188)](e) {
		let t = X;
		this[t(201)] = e, this[t(200)](), this[t(256)][t(241)](e).catch(() => {
			this.message = "Could not save the change.";
		});
	}
	addHotkey() {
		let e = X;
		return this[e(230)](k(this[e(152)]));
	}
	[X(251)](e, t) {
		let n = X;
		return (t[n(202)] !== void 0 || t[n(269)] !== void 0 || t[n(165)] === !1) && this.hideHotkey(e), this[n(230)](A(this[n(152)], e, t));
	}
	[X(124)](e) {
		let t = X;
		return this[t(141)](e), this[t(230)](M(this.settings, e));
	}
	[X(141)](e) {
		let t = X;
		if (!this[t(166)].has(e)) return;
		let n = new Set(this[t(166)]);
		n[t(115)](e), this[t(166)] = n;
	}
	[X(160)]() {
		let e = X, t = new Set(this[e(152)][e(234)][e(122)]((t) => t[e(165)])[e(254)]((e) => e.id));
		[...this.shownHotkeys][e(266)]((n) => !t[e(125)](n)) && (this[e(166)] = new Set([...this[e(166)]][e(122)]((n) => t[e(125)](n)))), this[e(200)]();
	}
	[X(227)]() {
		let e = X, t = this[e(217)], n = /* @__PURE__ */ new Map(), r = (n) => !n[e(239)] && !this[e(250)] && !t[e(126)].isEditableTarget(n, document.activeElement) && (s()?.[e(235)]().mode ?? e(265)) === e(265), i = (t, n) => {
			let r = e;
			if (n === this[r(166)][r(125)](t.id)) return;
			let i = new Set(this[r(166)]);
			n ? i[r(140)](t.id) : i.delete(t.id), this.shownHotkeys = i;
		}, a = (t) => {
			let a = e;
			if (!r(t)) return;
			let o = I(t), s = this.settings[a(234)].filter((e) => e[a(165)] && e[a(202)] === o);
			if (s[a(189)] && (t[a(138)](), t[a(127)](), !t[a(170)])) for (let e of s) e[a(269)] === a(148) ? i(e, !this[a(166)][a(125)](e.id)) : (n[a(241)](e.id, L(e[a(202)])), i(e, !0));
		}, o = (t) => {
			let r = e, i = !1;
			for (let [e, a] of n) a === t[r(168)] && (n[r(115)](e), this[r(141)](e), i = !0);
			i && (t[r(138)](), t.stopImmediatePropagation());
		}, c = () => {
			let t = e;
			for (let e of n[t(259)]()) this[t(141)](e);
			n.clear();
		};
		window[e(178)]("keydown", a, !0), window[e(178)]("keyup", o, !0), window.addEventListener(e(153), c), t[e(249)](() => {
			let t = e;
			window[t(196)](t(156), a, !0), window[t(196)](t(136), o, !0), window[t(196)](t(153), c), this[t(166)] = /* @__PURE__ */ new Set();
		});
	}
	[X(247)](e) {
		let t = X;
		return this[t(230)](O(this[t(152)], e));
	}
	[X(190)](e) {
		let t = X, n = Object[t(259)](this[t(119)]).find((n) => z(n, e[t(193)]));
		return n ? this[t(119)][n] : [];
	}
	[X(143)](e) {
		let t = X;
		this.cancelPicking(), this[t(183)] = e.id, this[t(223)] = "";
		let r = n[t(121)], i = n[t(118)][t(116)]({
			type: t(215),
			title: "Click the item to add to " + e[t(193)],
			description: t(172),
			duration: Infinity
		}), a = (e) => e === r || e instanceof Element && !!e[t(210)](t(154)), o = (e) => {
			let n = t;
			return a(e[n(185)]) ? (e[n(138)](), e.stopImmediatePropagation(), !0) : !1;
		}, s = (n) => {
			let r = t;
			if (!o(n) || n instanceof MouseEvent && n.button !== 0) return;
			let i = this[r(217)][r(218)].getHovered()?.[r(149)];
			if (!i) {
				this.message = r(204);
				return;
			}
			f(), l(), this.learn(e, i);
		}, c = (e) => {
			let n = t;
			e[n(202)] === "Escape" && (e.preventDefault(), e[n(127)](), this.cancelPicking(), this[n(223)] = n(271));
		}, l = () => {
			let e = t, n = [
				e(182),
				e(181),
				"click",
				e(186)
			], r = () => {
				clearTimeout(a);
				for (let e of n) window.removeEventListener(e, i, !0);
			}, i = (t) => {
				let n = e;
				o(t), (t[n(237)] === n(182) || t[n(237)] === n(181)) && setTimeout(r, 0);
			}, a = setTimeout(r, 2e3);
			for (let t of n) window[e(178)](t, i, !0);
		}, u = [t(261), t(262)], d = [
			t(182),
			"click",
			t(130),
			t(186),
			t(181),
			t(272)
		], f = () => {
			let e = t;
			for (let t of u) window[e(196)](t, s, !0);
			for (let e of d) window.removeEventListener(e, o, !0);
			window[e(196)](e(156), c, !0), n[e(118)][e(139)](i), this[e(183)] = void 0, this[e(213)] === f && (this[e(213)] = void 0);
		};
		for (let e of u) window[t(178)](e, s, !0);
		for (let e of d) window.addEventListener(e, o, !0);
		window[t(178)](t(156), c, !0), this.stopPick = f;
	}
	[X(158)]() {
		let e = X;
		this[e(213)]?.();
	}
	async [X(120)](e, t) {
		let n = X, r = await this[n(217)].items.learn(e[n(193)], t[n(206)]);
		this[n(223)] = r ? n(146) + (t[n(193)] && !z(t[n(193)], e[n(193)]) ? t[n(193)] + " " : n(144)) + n(194) + e[n(193)] + "." : "Could not add the item: plugin utilities are not ready.", this.refreshKnown();
	}
	async [X(270)](e) {
		let t = X;
		for (let n of Object[t(259)](this[t(119)])[t(122)]((n) => z(n, e[t(193)]))) await this.utils[t(218)][t(270)](n);
		this[t(205)]();
	}
	async [X(176)](e, t) {
		let n = X, r = this[n(190)](e);
		for (let e of r) await this[n(217)].items.learn(t[n(193)], e);
		this[n(233)].some((t) => z(t.name, e[n(193)])) || await this[n(270)](e), this[n(205)]();
	}
	[X(205)]() {
		let e = X;
		this[e(119)] = this.utils[e(218)][e(177)](), this.hovered = this[e(217)].items[e(192)](), this[e(200)]();
	}
};
//#endregion
//#region packages/plugin-aoe-visualizer/src/index.ts
function $() {
	var e = [
		"3935415IadRbX",
		"3710560XNshtq",
		"3683183mPddNm",
		"3WAjdKz",
		"479548ktdidX",
		"1723626MjdrQA",
		"27935672huLcsv",
		"60934FyLpJO"
	];
	return $ = function() {
		return e;
	}, $();
}
(function(e, t) {
	for (var n = je, r = e();;) try {
		if (-parseInt(n(247)) / 1 + parseInt(n(242)) / 2 * (parseInt(n(246)) / 3) + -parseInt(n(244)) / 4 + -parseInt(n(243)) / 5 + -parseInt(n(240)) / 6 + -parseInt(n(245)) / 7 + parseInt(n(241)) / 8 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})($, 514715);
function je(e, t) {
	return e -= 240, $()[e];
}
//#endregion
export { Ae as default };
