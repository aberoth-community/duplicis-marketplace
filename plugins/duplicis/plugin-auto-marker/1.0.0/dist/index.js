import { GameColors as e, GameConstants as t, Plugin as n, client as r } from "@duplicis/core";
import { createRawSnippet as i, mount as a, tick as o, unmount as s } from "svelte";
import * as c from "svelte/internal/client";
import "svelte/internal/disclose-version";
import "svelte/internal/flags/legacy";
import { PluginSideMenu as l } from "@duplicis/plugin-settings";
//#region \0rolldown/runtime.js
var u = d;
(function(e, t) {
	for (var n = d, r = e();;) try {
		if (-parseInt(n(490)) / 1 * (parseInt(n(511)) / 2) + parseInt(n(500)) / 3 + -parseInt(n(496)) / 4 + parseInt(n(493)) / 5 * (parseInt(n(505)) / 6) + -parseInt(n(506)) / 7 * (-parseInt(n(503)) / 8) + parseInt(n(520)) / 9 * (-parseInt(n(516)) / 10) + parseInt(n(512)) / 11 * (-parseInt(n(519)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(f, 187447), Object[u(510)], Object[u(509)], Object[u(501)], Object[u(502)][u(515)];
function d(e, t) {
	return e -= 490, f()[e];
}
function f() {
	var e = /* @__PURE__ */ "getPrototypeOf,prototype,496688uqKkde,default,13278BijAJO,14KxwhyY,module.exports,from,getOwnPropertyDescriptor,defineProperty,1052mmFiyi,370436qEOVrH,__esModule,Module,hasOwnProperty,85370PVNYZe,object,apply,36rmdkGN,45odZnej,236XUtOXA,call,bind,695qfxuCq,length,exports,1072856bXZWKQ,undefined,toStringTag,charCodeAt,875193zaedfP".split(",");
	return f = function() {
		return e;
	}, f();
}
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = d, r = t.length, i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), a = 0, o = 0; a < r;) {
			var s = e[t.charCodeAt(a++)], c = e[t.charCodeAt(a++)], l = e[t[n(499)](a++)], u = e[t.charCodeAt(a++)];
			i[o++] = s << 2 | c >> 4, i[o++] = c << 4 | l >> 2, i[o++] = l << 6 | u;
		}
		return i;
	};
})(), ((e) => typeof require < "u" ? require : typeof Proxy === u(497) ? e : new Proxy(e, { get: (e, t) => (typeof require === u(497) ? e : require)[t] }))(function(e) {
	var t = u;
	if (typeof require !== t(497)) return require[t(518)](this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region packages/plugin-auto-marker/src/bosses.ts
var p = b;
(function(e, t) {
	let n = b, r = e();
	for (;;) try {
		if (-parseInt(n(383)) / 1 + -parseInt(n(315)) / 2 * (parseInt(n(368)) / 3) + -parseInt(n(402)) / 4 * (-parseInt(n(317)) / 5) + -parseInt(n(325)) / 6 * (-parseInt(n(363)) / 7) + parseInt(n(321)) / 8 + parseInt(n(345)) / 9 * (parseInt(n(332)) / 10) + -parseInt(n(329)) / 11 * (parseInt(n(323)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(C, 459698);
var m = [
	{
		key: p(340),
		name: p(400),
		deathMessages: [p(322)],
		shorthand: p(326)
	},
	{
		key: p(382),
		name: p(399),
		spawnAreas: [p(333)],
		deathMessages: ["Growl...yip!"],
		areas: [p(333)],
		shorthand: "WW",
		hostileNameOnly: !0
	},
	{
		key: p(393),
		name: p(397),
		deathMessages: ["Balt gorlay! Urrraaaaaannnngt...."],
		shorthand: "O"
	},
	{
		key: p(344),
		name: p(349),
		spawnAreas: ["Alchemist's Den", p(405)],
		spawns: [{
			ordinal: p(369),
			area: p(396)
		}, {
			ordinal: "Second",
			area: p(405)
		}],
		spawnHint: p(330),
		askKey: p(379),
		deathMessages: [p(364)],
		shorthandVariants: [{
			key: p(365),
			label: p(388),
			ordinal: "First",
			shorthand: "M1"
		}, {
			key: p(386),
			label: "Second Master Alchemist",
			ordinal: p(324),
			shorthand: "M2"
		}]
	},
	{
		key: p(384),
		name: "Shaman",
		spawnAreas: ["Orc Cave", "Grand Shaman's Lair"],
		areaOptions: [{
			key: p(360),
			area: p(352),
			enabledByDefault: !0
		}, {
			key: p(370),
			area: p(392),
			enabledByDefault: !1
		}],
		deathMessages: [p(354)],
		spawns: [
			{
				ordinal: p(369),
				area: p(352)
			},
			{
				ordinal: p(324),
				area: p(352)
			},
			{
				ordinal: p(336),
				area: p(352)
			},
			{ area: p(392) }
		],
		askKey: p(390),
		shorthandVariants: [
			{
				key: p(331),
				label: p(318),
				ordinal: p(369),
				shorthand: "S1"
			},
			{
				key: p(366),
				label: "Second Shaman",
				ordinal: p(324),
				shorthand: "S2"
			},
			{
				key: p(381),
				label: p(355),
				ordinal: p(336),
				shorthand: "S3"
			}
		]
	},
	{
		key: p(359),
		name: p(353),
		deathMessages: [p(341)],
		shorthand: p(403)
	},
	{
		key: p(347),
		name: p(376),
		deathMessages: [p(391)]
	},
	{
		key: p(362),
		name: p(378),
		deathMessages: [p(327)],
		shorthand: "MT"
	},
	{
		key: p(342),
		name: p(375),
		deathMessages: ["Snort"],
		shorthand: "Mino"
	},
	{
		key: p(367),
		name: "Plague Rat",
		shorthand: p(337)
	},
	{
		key: "skaldor",
		name: p(335),
		shorthand: p(389)
	},
	{
		key: p(319),
		name: p(380)
	},
	{
		key: p(334),
		name: p(387),
		shorthand: "Wewo"
	}
], h = m[p(395)](({ name: e, spawns: t }) => t ? t[p(395)](({ ordinal: t }) => t ? [t + " " + e] : []) : [e]);
function g(e, t) {
	let n = p;
	if (!t) return;
	let r = e[n(357)]?.[n(351)]((e) => w(e.area) === w(t));
	return r?.length === 1 ? r[0] : void 0;
}
function _(e) {
	let t = p;
	return e[t(401)] ?? e[t(350)];
}
function v(e) {
	let t = p;
	if (e[t(401)]) return e[t(401)] + " " + e[t(358)];
	let n = x(e.boss), r = n && e[t(328)][t(356)] === 1 ? g(n, e[t(328)][0]) : void 0;
	return r ? r[t(401)] ? r[t(401)] + " " + e[t(358)] : e[t(358)] + t(361) + r[t(350)] : e[t(358)];
}
var y = new Map(m[p(377)]((e) => [e.name[p(339)](), e]));
function b(e, t) {
	return e -= 315, C()[e];
}
function x(e) {
	let t = p;
	return y[t(394)](e[t(398)]()[t(339)]());
}
function S(e) {
	let t = p;
	return e[t(404)](/\(\d+\)|\[\d+\]|\{\d+\}/g, " ")[t(404)](/\s+/g, " ")[t(398)]()[t(339)]();
}
var ee = m[p(395)]((e) => (e[p(372)] ?? [])[p(377)]((t) => ({
	boss: e,
	message: S(t)
})));
function te(e) {
	let t = p, n = S(e), r = new Set(ee[t(351)](({ message: e }) => n[t(371)](e))[t(377)](({ boss: e }) => e));
	return r.size === 1 ? [...r][0] : void 0;
}
function C() {
	let e = /* @__PURE__ */ "31668QhcGLx(Second(30GGHlyY(Rat(Better watch your back!(areas(2585pWsuqg(The second is the one in Deep Alchemist's Den.(first(410tMBOyk(Forest(werewolf(Skaldor(Third(Prat(has(toLowerCase(ratingar(Bok robak um bogat sot!(minotaur(spawnAreas(master_alchemist(129627SjCJDW(areaOptions(forstyll(some(Master Alchemist(area(filter(Orc Cave(Grand Shaman(Grolops um baloror tat!(Third Shaman(length(spawns(boss(grand_shaman(shaman_orc_cave( in (master_thief(466774Hkzsvn(Gopp, gop murrr(alchemists_den(second(plague_rat(299997NInvqL(First(shaman_grand_shamans_lair(includes(deathMessages(shorthandVariants(key(Minotaur(Forstyll(map(Master Thief(ask_area_master_alchemist(Lich(third(white_wolf(596462MptCzM(shaman(find(deep_alchemists_den(Werewolf(First Master Alchemist(Skal(ask_which_shaman(I may die, but the forest lives on!(Grand Shaman's Lair(ourik(get(flatMap(Alchemist's Den(Ourik(trim(White Wolf(Ratingar(ordinal(8MZVwhn(Gram(replace(Deep Alchemist's Den(4XZyivQ(shorthand(789410jXrUsV(First Shaman(lich(shorthand_(5093008TSwQbZ(Long live the brotherhood of rogues!".split("(");
	return C = function() {
		return e;
	}, C();
}
function w(e) {
	let t = p;
	return e[t(398)]().replace(/\s+/g, " ")[t(339)]();
}
function ne(e, t) {
	let n = p;
	if (!t || !e[n(343)]?.[n(356)]) return t;
	let r = w(t);
	return e.spawnAreas[n(348)]((e) => w(e) === r) ? t : void 0;
}
function T(e) {
	let t = p;
	return !!(e[t(328)]?.[t(356)] || e[t(346)]?.[t(356)]);
}
function re(e, t) {
	let n = p;
	return new Set([...e.areas ?? [], ...(e[n(346)] ?? [])[n(351)]((e) => t[n(338)](e.key))[n(377)]((e) => e.area)][n(377)](w));
}
function E(e, t) {
	let n = p;
	return t ? n(320) + e[n(374)] + "_" + t[n(374)] : "shorthand_" + e[n(374)];
}
function ie(e, t, n) {
	let r = p, i = e[r(373)]?.[r(385)]((e) => e.ordinal === t[r(401)]), a = (e) => n(e)?.[r(398)]() || void 0;
	if (i) return a(E(e, i)) ?? i[r(316)];
	let o = a(E(e)) ?? e[r(316)];
	if (o) return t[r(401)] ? t[r(401)] + " " + o : o;
}
//#endregion
//#region packages/plugin-auto-marker/src/detector.ts
var D = ae;
(function(e, t) {
	let n = ae, r = e();
	for (;;) try {
		if (-parseInt(n(267)) / 1 * (parseInt(n(310)) / 2) + -parseInt(n(321)) / 3 * (parseInt(n(320)) / 4) + -parseInt(n(309)) / 5 * (-parseInt(n(287)) / 6) + -parseInt(n(302)) / 7 + -parseInt(n(278)) / 8 + parseInt(n(284)) / 9 * (-parseInt(n(315)) / 10) + parseInt(n(291)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(O, 522792);
function ae(e, t) {
	return e -= 261, O()[e];
}
var oe = 4, se = /\((\d+)\)|\[(\d+)\]|\{(\d+)\}/;
function O() {
	let e = /* @__PURE__ */ "isReservedTextId.get.toRgba.died.windowId.currentFrame.rendered.ceil.helpers.2432872vrpyjH.type.set.TextId.named.specialY.342WxcVXT.frame.MainCanvas.54UbrzXQ.settle.clear.indexOf.32530520EOPwjn.utils.text.push.now.track.deathColor.session.names.reset.length.4247145VbciSh.sessionId.test.abs.lastDeaths.delete.TextCommand.22860EkHSSr.2KkMXHP.color.native.observe.boss.134510BbBBqj.SubwindowId.scale.getSnapshot.report.1044612DABaik.3TFsdOq.key.every.removed.labels.textId.filter.New.own.792541tpoKUd.deaths".split(".");
	return O = function() {
		return e;
	}, O();
}
var ce = class {
	[D(292)];
	died;
	[D(295)];
	[D(262)] = /* @__PURE__ */ new Map();
	[D(297)];
	[D(306)] = /* @__PURE__ */ new Map();
	[D(285)];
	[D(303)];
	constructor(n, r, i = Date[D(295)]) {
		let a = D;
		this[a(292)] = n, this[a(272)] = r, this[a(295)] = i, this.deathColor = n[a(277)][a(271)](e.MobDeath), this.sessionId = n[a(298)][a(318)]().id, n.session[a(313)]((e) => {
			let t = a;
			(e.id !== this[t(303)] || !e.textReady) && this.reset(), this[t(303)] = e.id;
		}), n[a(293)][a(313)]((e) => this[a(313)](e), a(275)), n[a(266)](() => this[a(300)]());
		for (let e of n[a(293)][a(318)](t[a(316)][a(286)])) this.track(e);
	}
	[D(300)]() {
		let e = D;
		this[e(262)][e(289)](), this[e(285)] = void 0;
	}
	[D(296)](e) {
		let t = D;
		if (!e[t(293)] || e[t(283)] || !this[t(292)][t(299)].isNameColor(e[t(311)])) return !1;
		let n = x(e.text);
		return n ? (this[t(262)].set(e.id, {
			id: e.id,
			boss: n,
			x: e.x,
			y: e.y,
			color: this[t(292)].helpers[t(271)](e.color)
		}), !0) : !1;
	}
	[D(313)](e) {
		let n = D;
		if (e.source !== n(312) || e[n(273)] !== t[n(316)][n(286)]) return;
		let r = e.raw;
		if (r.id === t[n(281)].ClearAll) return this[n(300)]();
		if (this[n(292)][n(293)][n(269)](r.id)) return;
		if (r.type === t.TextCommand.Move) {
			let e = this[n(262)][n(270)](r.id);
			e && this.labels[n(280)](e.id, {
				...e,
				x: r.x,
				y: r.y
			});
			return;
		}
		if (r[n(279)] !== t[n(308)][n(265)] || this[n(296)]({
			...r,
			color: e[n(311)],
			windowId: e[n(273)]
		})) return;
		let i = this[n(262)].get(r.id);
		i && (this[n(262)][n(307)](r.id), r[n(293)] || this[n(274)]()[n(261)].push(i));
		let a = r[n(293)] ?? "";
		if (!se[n(304)](a)) return;
		let o = this[n(292)][n(277)].toRgba(e[n(311)]);
		if (!o || o !== this[n(297)]) return;
		let s = te(a), c = [...this.labels.values()][n(264)]((e) => e.x === r.x && e.y === r.y);
		if (!c[n(301)]) {
			this.currentFrame()[n(268)][n(294)]({
				textId: r.id,
				x: r.x,
				y: r.y,
				named: s
			});
			return;
		}
		let l = c[n(323)]((e) => e.boss === c[0]?.[n(314)]) ? c[0] : void 0;
		this[n(319)](s, l, r.id);
	}
	[D(274)]() {
		let e = D;
		if (this[e(285)]) return this[e(285)];
		let t = {
			deaths: [],
			removed: []
		};
		return this.frame = t, queueMicrotask(() => {
			let n = e;
			this[n(285)] === t && (this[n(285)] = void 0, this[n(288)](t));
		}), t;
	}
	[D(288)]({ deaths: e, removed: t }) {
		let n = D;
		if (!e[n(301)]) return;
		let { up: r, down: i } = this[n(292)][n(298)][n(318)]()[n(317)], a = Math[n(276)](oe * r / i) || oe, o = (e, t) => Math[n(305)](t.x - e.x) <= a && Math[n(305)](t.y - e.y) <= a;
		for (let r of e) {
			let e = t.filter((e) => o(r, e)), i = e[n(323)]((t) => t.boss === e[0]?.[n(314)]) ? e[0] : void 0;
			i && t.splice(t[n(290)](i), 1), this.report(r[n(282)], i, r[n(263)]);
		}
	}
	[D(319)](e, t, n) {
		let r = D, i = e ?? t?.[r(314)];
		if (!i) return;
		let a = t?.[r(314)] === i ? t : void 0;
		a && this[r(262)].get(a.id) === a && this[r(262)].delete(a.id);
		let o = this[r(295)](), s = this[r(306)].get(i[r(322)]);
		!a && s !== void 0 && o - s < 1e4 || (this[r(306)][r(280)](i.key, o), this[r(272)](Object.freeze({
			boss: i,
			nameColor: a?.[r(311)],
			...a ? { tagId: a.id } : {},
			textId: n
		})));
	}
}, k = fe;
(function(e, t) {
	let n = fe, r = e();
	for (;;) try {
		if (-parseInt(n(177)) / 1 + parseInt(n(162)) / 2 + -parseInt(n(160)) / 3 * (parseInt(n(155)) / 4) + -parseInt(n(185)) / 5 + -parseInt(n(168)) / 6 + parseInt(n(151)) / 7 * (-parseInt(n(178)) / 8) + parseInt(n(166)) / 9 * (parseInt(n(170)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(M, 345426);
var A = [
	k(181),
	k(175),
	"green",
	k(182),
	"purple",
	k(157),
	k(161),
	k(165),
	k(164),
	k(183),
	k(186)
];
function le(e) {
	let t = k;
	return t(171) + e[t(154)](/ /g, "_");
}
function ue(t) {
	let n = k;
	return new Set([e[n(159)], e[n(180)]][n(179)](t));
}
function j(e, t, n) {
	let r = k;
	return !T(e) || re(e, n[r(158)]).has(w(t));
}
function de(e, t, n, r) {
	let i = k;
	if (j(t, n.area, r)) return n[i(176)] ? {
		...e,
		ordinal: n[i(176)]
	} : {
		...e,
		areas: [n.area]
	};
}
function fe(e, t) {
	return e -= 151, M()[e];
}
function pe(e, t) {
	let n = k;
	return g(e, t) ? void 0 : e[n(156)];
}
function me(e, t, n) {
	let r = k;
	return t ? j(e, t, n) : !T(e) || !!e[r(156)]?.every((t) => j(e, t.area, n));
}
function he(e, t, n, r) {
	let i = k, { boss: a } = e, { area: o } = t;
	if (!n[i(174)] || n[i(163)][i(172)](a[i(153)]) || a[i(167)] && !r[i(172)](e.nameColor)) return;
	if (o ? !j(a, o, n) : T(a)) {
		let e = a[i(156)]?.[i(152)]((e) => j(a, e.area, n));
		if (o || !e) return;
	}
	let s = {
		boss: a[i(169)],
		realm: t[i(173)],
		areas: [],
		character: n[i(184)]
	}, c = g(a, o);
	return c ? de(s, a, c, n) : s;
}
function ge(e, t, n) {
	return n[e] ?? t;
}
function M() {
	let e = /* @__PURE__ */ "51358tLQyQY.16xROrUI.map.HarmonyName.white.red.arcane power.character.1944370zjVSpl.arcane life.1499253PzeHor.some.key.replace.6008jAvppZ.spawns.yellow.enabledAreaOptions.UnfriendlyName.1167lRPmmt.cyan.902650YAbnpX.disabledBosses.arcane knowledge.blue.1953ZbMMSe.hostileNameOnly.4908awUgnb.name.62110vjwfmb.webhook_url_.has.realm.enabled.black.ordinal".split(".");
	return M = function() {
		return e;
	}, M();
}
//#endregion
//#region packages/plugin-auto-marker/src/choice-prompt.ts
function _e() {
	let e = [
		"428ehNHZK",
		"11335nTwdZR",
		"1534936VFMVCE",
		"257627iOeFyQ",
		"info",
		"visible",
		"726950MoUGGX",
		"9cHFAWm",
		"1099029PSvzny",
		"2YMemFl",
		"5720790PveUIo",
		"1608696AzWDDH",
		"toastDismiss"
	];
	return _e = function() {
		return e;
	}, _e();
}
(function(e, t) {
	let n = ve, r = e();
	for (;;) try {
		if (-parseInt(n(281)) / 1 + parseInt(n(274)) / 2 * (-parseInt(n(273)) / 3) + -parseInt(n(278)) / 4 * (parseInt(n(279)) / 5) + parseInt(n(276)) / 6 + parseInt(n(284)) / 7 + parseInt(n(280)) / 8 * (parseInt(n(272)) / 9) + parseInt(n(275)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(_e, 269373);
function ve(e, t) {
	return e -= 272, _e()[e];
}
function ye({ toaster: e, durationMs: t, content: n, settle: r }) {
	let i = ve, a = !1, o, s = (t) => {
		let n = ve;
		a || (a = !0, r(t), o && e[n(277)](o));
	};
	return o = e.toast({
		type: i(282),
		title: "",
		duration: t,
		meta: n((e) => s(e)),
		onStatusChange: ({ status: e }) => {
			e !== i(283) && s();
		}
	}), () => s();
}
//#endregion
//#region packages/plugin-auto-marker/src/kills.ts
(function(e, t) {
	let n = be, r = e();
	for (;;) try {
		if (-parseInt(n(172)) / 1 * (parseInt(n(185)) / 2) + -parseInt(n(183)) / 3 * (parseInt(n(184)) / 4) + parseInt(n(181)) / 5 + parseInt(n(178)) / 6 * (-parseInt(n(186)) / 7) + parseInt(n(174)) / 8 + -parseInt(n(180)) / 9 + parseInt(n(182)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(N, 182807);
function be(e, t) {
	return e -= 171, N()[e];
}
var xe = /* @__PURE__ */ new Set();
function Se(e) {
	let t = be, n = (t) => e(t);
	return xe[t(176)](n), () => xe[t(175)](n);
}
function N() {
	let e = [
		"42PQgtjU",
		"Auto Marker kill subscriber failed",
		"4sxkjFn",
		"has",
		"1950232pjYrxF",
		"delete",
		"add",
		"error",
		"281754oEgeId",
		"freeze",
		"2787111mwqoUX",
		"1754845GWtkNC",
		"7145510gbRjpj",
		"3kYRLRT",
		"1178572SzyHrb",
		"120208TMPyEu"
	];
	return N = function() {
		return e;
	}, N();
}
function Ce(e) {
	let t = be, n = Object[t(179)]({
		...e,
		areas: Object[t(179)]([...e.areas])
	});
	for (let e of [...xe]) if (xe[t(173)](e)) try {
		e(n);
	} catch (e) {
		console[t(177)](t(171), e);
	}
}
//#endregion
//#region packages/plugin-auto-marker/src/camps.ts
var P = we;
function we(e, t) {
	return e -= 288, F()[e];
}
(function(e, t) {
	let n = we, r = e();
	for (;;) try {
		if (parseInt(n(293)) / 1 + parseInt(n(302)) / 2 + parseInt(n(308)) / 3 * (-parseInt(n(300)) / 4) + -parseInt(n(288)) / 5 * (-parseInt(n(307)) / 6) + parseInt(n(298)) / 7 + -parseInt(n(305)) / 8 * (parseInt(n(295)) / 9) + -parseInt(n(289)) / 10 * (parseInt(n(299)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(F, 109145);
var Te = (e, t) => e[P(303)] === t[P(303)] && e[P(297)][P(296)]() === t[P(297)][P(296)]();
function Ee(e, t) {
	let n = P, r = e.filter((e) => !Te(e, t));
	return r.length < e[n(292)] ? r : [...e, t];
}
function F() {
	let e = [
		"realm",
		"sort",
		"8FeuxGv",
		"some",
		"18jJDIwi",
		"471498BESmqS",
		"101755dxPrlI",
		"10NpYPyn",
		"camps",
		"add",
		"length",
		"152665krMNAW",
		"localeCompare",
		"333558uqkiHg",
		"toLowerCase",
		"boss",
		"1235626psOyXR",
		"2876148cWBgKv",
		"4ckvctf",
		"name",
		"349210fXgJHx"
	];
	return F = function() {
		return e;
	}, F();
}
function De(e, t) {
	let n = P, r = /* @__PURE__ */ new Set();
	for (let i of e) i[n(290)][n(306)]((e) => Te(e, t)) && r[n(291)](i[n(301)]);
	return [...r][n(304)]((e, t) => e[n(294)](t));
}
//#endregion
//#region packages/plugin-auto-marker/src/kill-log.ts
var I = Ae;
(function(e, t) {
	let n = Ae, r = e();
	for (;;) try {
		if (parseInt(n(418)) / 1 * (-parseInt(n(443)) / 2) + parseInt(n(445)) / 3 + parseInt(n(410)) / 4 + parseInt(n(444)) / 5 * (parseInt(n(438)) / 6) + parseInt(n(423)) / 7 * (-parseInt(n(416)) / 8) + -parseInt(n(415)) / 9 + parseInt(n(446)) / 10 * (parseInt(n(422)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(R, 531940);
var Oe = 1440 * 6e4, L = (e, t) => e[I(413)]()[I(429)]() === t[I(413)]()[I(429)]();
function ke(e, t) {
	let n = I;
	return !L(e[n(427)], t[n(427)]) || Math[n(430)](e.at - t.at) > 3e4 || e[n(411)] !== "unknown" && t[n(411)] !== n(435) && !L(e.realm, t[n(411)]) ? !1 : e[n(436)] !== void 0 && t[n(436)] !== void 0 ? e[n(436)] === t[n(436)] : e[n(406)] !== void 0 && t[n(406)] !== void 0 ? e[n(406)] === t[n(406)] : e[n(440)][n(408)] && t[n(440)][n(408)] && !e[n(440)][n(437)]((e) => t[n(440)][n(437)]((t) => L(e, t))) ? !1 : !e[n(439)] || !t[n(439)] || L(e[n(439)], t[n(439)]);
}
function Ae(e, t) {
	return e -= 405, R()[e];
}
function je(e, t) {
	let n = I, r = [...e];
	for (let e of t) e && !r[n(437)]((t) => L(t, e)) && r[n(442)](e);
	return r;
}
function Me(e) {
	let t = I, { own: n } = e;
	return e[t(419)][t(405)]((e) => !n || !L(e, n));
}
var Ne = class {
	[I(431)];
	entries = [];
	nextId = 0;
	constructor(e = Date.now) {
		let t = I;
		this[t(431)] = e;
	}
	[I(425)](e, t) {
		let n = I, r = this[n(431)](), i = {
			...e,
			at: Math[n(421)](e.at, r)
		}, a = n(417) in t ? t[n(417)] : void 0, o = n(419) in t ? t.allies : [], s = this[n(412)].find((e) => ke(e, i)), c = s?.[n(439)] ?? i.ordinal, l = s?.[n(436)] ?? i[n(436)], u = s?.textId ?? i[n(406)], d = s?.[n(417)] || a || s?.[n(417)], f = {
			id: s?.id ?? ++this[n(428)],
			boss: s?.[n(427)] ?? i.boss,
			realm: s && s[n(411)] !== n(435) ? s.realm : i[n(411)],
			areas: s?.[n(440)][n(408)] ? s[n(440)] : [...i.areas],
			at: s?.at ?? i.at,
			...c ? { ordinal: c } : {},
			...l === void 0 ? {} : { tagId: l },
			...u === void 0 ? {} : { textId: u },
			...d === void 0 ? {} : { own: d },
			allies: je(s?.[n(419)] ?? [], o)
		};
		this[n(412)] = [...this[n(412)][n(405)]((e) => e !== s), f].filter((e) => r - e.at <= Oe)[n(426)]((e, t) => t.at - e.at)[n(433)](0, 100);
	}
	[I(420)]() {
		let e = I;
		this[e(412)] = this[e(412)][e(441)]((t) => t[e(417)] === void 0 ? [] : [{
			...t,
			allies: []
		}]);
	}
	shared() {
		let e = I, t = this[e(431)]();
		return this[e(412)][e(405)]((e) => t - e.at <= Oe)[e(424)]((e) => {
			let { id: t, own: n, allies: r, ...i } = e;
			return {
				...i,
				by: [...n ? [n] : [], ...Me(e)]
			};
		});
	}
};
function R() {
	let e = /* @__PURE__ */ "floor.7546005lzCHrV.304WfrVnU.own.7151VsccvE.allies.forgetAllies.min.11vPjslM.154511HyZWFu.map.add.sort.boss.nextId.toLowerCase.abs.now.s ago.slice.just now.unknown.tagId.some.1362FbIdSu.ordinal.areas.flatMap.push.130uLtDGX.185zOAiwg.2265504BeDLQF.16572190XLjniE.filter.textId.m ago.length.max.1012752xpoJYB.realm.entries.trim".split(".");
	return R = function() {
		return e;
	}, R();
}
function Pe(e, t) {
	let n = I, r = Math[n(409)](0, Math[n(414)]((t - e) / 1e3));
	if (r < 5) return n(434);
	if (r < 60) return r + n(432);
	let i = Math[n(414)](r / 60);
	if (i < 60) return i + n(407);
	let a = i % 60;
	return Math[n(414)](i / 60) + "h" + (a ? " " + a + "m" : "") + " ago";
}
//#endregion
//#region packages/plugin-auto-marker/src/board.svelte.ts
var z = V;
(function(e, t) {
	let n = V, r = e();
	for (;;) try {
		if (-parseInt(n(296)) / 1 * (-parseInt(n(317)) / 2) + parseInt(n(276)) / 3 * (parseInt(n(281)) / 4) + parseInt(n(275)) / 5 * (parseInt(n(313)) / 6) + parseInt(n(315)) / 7 * (-parseInt(n(288)) / 8) + -parseInt(n(297)) / 9 * (parseInt(n(278)) / 10) + -parseInt(n(286)) / 11 * (-parseInt(n(294)) / 12) + -parseInt(n(295)) / 13 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(B, 322419);
function B() {
	let e = /* @__PURE__ */ "60486njqvjx.log.98nPoZWf.fromEntries.20410BEbBSU.error.allyCamps.string.145FkEJpF.23652oiTIEX.setRealm.210pWiaeB.forgetAllies.ownRealm.188qbuwsH.has.entries.length.@duplicis/plugin-auth.966581VkuTFc.state.113720ALgyfi.name.forgetAllyKills.logOwnKills.set.kills.84Ornric.16328975mivuTI.59UhfaKq.43965pugZnB.loadingIcons.delete.addAllyKills.add.freeze.campListeners.sharedKills.shared.flatMap.get.setCamps.find.camps.icons.Auto Marker camp subscriber failed".split(".");
	return B = function() {
		return e;
	}, B();
}
function V(e, t) {
	return e -= 275, B()[e];
}
var H = new class {
	#e = c[z(287)]();
	get ownRealm() {
		return c[z(307)](this.#e);
	}
	set [z(280)](e) {
		c[z(292)](this.#e, e, !0);
	}
	#t = c[z(287)]([]);
	get [z(310)]() {
		return c[z(307)](this.#t);
	}
	set camps(e) {
		c.set(this.#t, e);
	}
	#n = c[z(287)](/* @__PURE__ */ new Map());
	get [z(319)]() {
		return c.get(this.#n);
	}
	set [z(319)](e) {
		c[z(292)](this.#n, e);
	}
	#r = c[z(287)]([]);
	get [z(293)]() {
		return c[z(307)](this.#r);
	}
	set [z(293)](e) {
		c[z(292)](this.#r, e);
	}
	#i = c[z(287)]({});
	get [z(311)]() {
		return c[z(307)](this.#i);
	}
	set icons(e) {
		c.set(this.#i, e);
	}
	campListeners = /* @__PURE__ */ new Set();
	log = new Ne();
	[z(298)];
	[z(277)](e) {
		let t = z;
		this[t(280)] = A[t(309)]((t) => t === e);
	}
	toggle(e) {
		let t = z;
		this[t(308)](Ee(this[t(310)], e));
	}
	setCamps(e) {
		let t = z;
		this[t(310)] = Object[t(302)]([...e]);
		for (let e of [...this[t(303)]]) if (this[t(303)][t(282)](e)) try {
			e(this.camps);
		} catch (e) {
			console[t(318)](t(312), e);
		}
	}
	setAllyCamps(e, t) {
		let n = z;
		if (!t?.[n(310)][n(284)] && !this[n(319)][n(282)](e)) return;
		let r = new Map(this[n(319)]);
		t?.[n(310)][n(284)] ? r[n(292)](e, {
			name: t[n(289)],
			camps: [...t[n(310)]]
		}) : r[n(299)](e), this.allyCamps = r;
	}
	[z(291)](e) {
		return Se((t) => {
			let n = V;
			this[n(314)][n(301)](t, { own: e() }), this.kills = this[n(314)][n(283)];
		});
	}
	[z(300)](e) {
		let t = z;
		for (let { by: n, ...r } of e) this.log[t(301)](r, { allies: n });
		this.kills = this.log.entries;
	}
	[z(290)]() {
		let e = z;
		this.log[e(279)](), this[e(293)] = this.log[e(283)];
	}
	[z(304)]() {
		let e = z;
		return this[e(314)][e(305)]();
	}
	loadIcons() {
		let e = z;
		return this.loadingIcons ??= (async () => {
			let e = V;
			try {
				let t = (await import(e(285))).realmIcons;
				this[e(311)] = Object[e(316)](A[e(306)]((n) => {
					let r = e, i = t?.[n];
					return typeof i === r(320) ? [[n, i]] : [];
				}));
			} catch {}
		})(), this[e(298)];
	}
}();
function Fe(e) {
	let t = z, n = (t) => e(t);
	H.campListeners.add(n);
	try {
		n(H[t(310)]);
	} catch (e) {
		throw H[t(303)][t(299)](n), e;
	}
	return () => H[t(303)][t(299)](n);
}
function Ie(e, t) {
	H.setAllyCamps(e, t);
}
function Le(e) {
	H[z(300)](e);
}
function Re() {
	return H[z(304)]();
}
function ze() {
	H[z(290)]();
}
//#endregion
//#region packages/plugin-auto-marker/src/ChoicePrompt.svelte
var U = Ue;
(function(e, t) {
	for (var n = Ue, r = e();;) try {
		if (-parseInt(n(119)) / 1 * (parseInt(n(135)) / 2) + -parseInt(n(133)) / 3 + -parseInt(n(118)) / 4 * (parseInt(n(124)) / 5) + -parseInt(n(141)) / 6 * (-parseInt(n(127)) / 7) + -parseInt(n(143)) / 8 + parseInt(n(138)) / 9 + parseInt(n(137)) / 10 * (parseInt(n(129)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(W, 675586);
function W() {
	var e = /* @__PURE__ */ "push,60VtMRmW,question,set_text,14LmcWaK,detail,1652266pyYdit,append,<div class=\"prompt svelte-6k4dnz\" role=\"group\"><p class=\"question svelte-6k4dnz\"> </p> <p class=\"detail svelte-6k4dnz\"> </p> <div class=\"choices svelte-6k4dnz\"></div></div>,svelte-6k4dnz,376425LFnXwJ,each,1499614mnVhYr,pop,20RsChKn,5486391WDpMsq,child,<button type=\"button\" class=\"svelte-6k4dnz\"> </button>,3887922xLHoFV,reset,1541384AMpVWg,delegated,click,aria-label,154148fGOrBI,1spmKLv,.prompt.svelte-6k4dnz {display:flex;flex-direction:column;gap:0.25rem;font-size:0.875rem;}.question.svelte-6k4dnz {font-weight:600;}.detail.svelte-6k4dnz {font-size:0.75rem;opacity:0.8;}.choices.svelte-6k4dnz {display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.25rem;}button.svelte-6k4dnz {flex:1 1 auto;cursor:pointer;border-radius:0.375rem;padding:0.25rem 0.75rem;background:var(--color-primary-500);color:var(--color-primary-contrast-500);font-weight:600;white-space:nowrap;}button.svelte-6k4dnz:hover {background:var(--color-primary-600);}button.svelte-6k4dnz:focus-visible {outline:2px solid var(--color-primary-300);outline-offset:2px;},from_html,onChoose".split(",");
	return W = function() {
		return e;
	}, W();
}
var Be = c[U(121)](U(140)), Ve = c[U(121)](U(131)), He = {
	hash: U(132),
	code: U(120)
};
function Ue(e, t) {
	return e -= 117, W()[e];
}
function We(e, t) {
	var n = U;
	c[n(123)](t, !0), c.append_styles(e, He);
	var r = Ve(), i = c[n(139)](r), a = c[n(139)](i, !0);
	c.reset(i);
	var o = c.sibling(i, 2), s = c.child(o, !0);
	c[n(142)](o);
	var l = c.sibling(o, 2);
	c[n(134)](l, 20, () => t.choices, (e) => e, (e, r) => {
		var i = n, a = Be(), o = c[i(139)](a, !0);
		c.reset(a), c.template_effect(() => c[i(126)](o, r)), c[i(144)]("click", a, () => t[i(122)](r)), c[i(130)](e, a);
	}), c[n(142)](l), c[n(142)](r), c.template_effect(() => {
		var e = n;
		c.set_attribute(r, e(117), t[e(125)]), c[e(126)](a, t.question), c[e(126)](s, t[e(128)]);
	}), c.append(e, r), c[n(136)]();
}
c.delegate([U(145)]);
//#endregion
//#region packages/plugin-auto-marker/src/Icon.svelte
var Ge = Ke;
(function(e, t) {
	for (var n = Ke, r = e();;) try {
		if (-parseInt(n(184)) / 1 * (-parseInt(n(183)) / 2) + -parseInt(n(182)) / 3 + -parseInt(n(181)) / 4 * (parseInt(n(186)) / 5) + parseInt(n(190)) / 6 + parseInt(n(191)) / 7 * (parseInt(n(189)) / 8) + parseInt(n(185)) / 9 * (parseInt(n(188)) / 10) + -parseInt(n(187)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(G, 471136);
function Ke(e, t) {
	return e -= 178, G()[e];
}
var qe = c[Ge(178)](Ge(179));
function Je(e) {
	var t = Ge, n = qe();
	c[t(180)](e, n);
}
function G() {
	var e = [
		"46130Uahnis",
		"from_html",
		"<div class=\"sidebar-icon\" role=\"img\" aria-label=\"Auto Marker\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" height=\"32px\" width=\"32px\"><path d=\"M5 15H3v4c0 1.1.9 2 2 2h4v-2H5zM5 5h4V3H5c-1.1 0-2 .9-2 2v4h2zm14-2h-4v2h4v4h2V5c0-1.1-.9-2-2-2m0 16h-4v2h4c1.1 0 2-.9 2-2v-4h-2zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4s4-1.79 4-4s-1.79-4-4-4m0 6c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2\"></path></svg></div>",
		"append",
		"356iGtqpG",
		"2675304MJATGr",
		"17924pDEfif",
		"13qUFSkN",
		"6246XELYKm",
		"10425TyUAFi",
		"1240250GgMdxq",
		"550sXtDyo",
		"1064tMxRXu",
		"3780438WOcUrX"
	];
	return G = function() {
		return e;
	}, G();
}
//#endregion
//#region packages/plugin-auto-marker/src/webhook.ts
var K = q;
(function(e, t) {
	let n = q, r = e();
	for (;;) try {
		if (parseInt(n(472)) / 1 + parseInt(n(478)) / 2 + -parseInt(n(501)) / 3 + parseInt(n(499)) / 4 * (parseInt(n(491)) / 5) + -parseInt(n(489)) / 6 * (parseInt(n(498)) / 7) + -parseInt(n(469)) / 8 + -parseInt(n(488)) / 9 * (parseInt(n(476)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Y, 392278);
var Ye = /^https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/api(?:\/v\d{1,2})?\/webhooks\/(\d{17,20})\/([\w-]{50,100})\/?(?:\?thread_id=(\d{17,20}))?$/;
function q(e, t) {
	return e -= 468, Y()[e];
}
function Xe(e) {
	let t = q, n = e[t(483)]();
	if (!n) return { status: t(479) };
	let r = Ye[t(497)](n);
	if (!r) return { status: "invalid" };
	let [, i, a, o] = r, s = "https://discord.com/api/webhooks/" + i + "/" + a;
	return {
		status: t(482),
		url: o ? s + t(490) + o : s
	};
}
function J(e) {
	let t = q;
	return e === t(471) ? "Unknown" : e.replace(/\b\w/g, (e) => e[t(477)]());
}
function Ze(e) {
	let t = q;
	return e === t(471) ? t(500) : e + " realm";
}
function Qe(e, t) {
	let n = q, r = t?.characterName;
	if (typeof r === n(468)) return r(e);
	let i = e[n(505)](/\*/g, "")[n(483)]()[n(505)](/!+$/, "")[n(483)]();
	return i[n(484)](0).toUpperCase() + i[n(502)](1)[n(486)]();
}
function $e(e) {
	let t = q;
	return e[t(505)](/[\\*_~`|>#[\]()-]/g, t(474));
}
K(493), K(480), K(496);
function et(e) {
	return v(e);
}
function Y() {
	let e = /* @__PURE__ */ "12UnlRgO,?thread_id=,209460zuaKAq,includeRealm,First,POST,fetch,Third,exec,762853EKDEoC,60NJBBGK,an unknown realm,385383zeucwH,slice,Discord could not be reached.,character,replace,function,127464rAzSQL,on ,unknown,631349zYtydo,realm,\\$&,name,5090dQsRFs,toUpperCase,39360lrbnly,empty,Second,status,valid,trim,charAt,stringify,toLowerCase, killed ,9279aAVkLN".split(",");
	return Y = function() {
		return e;
	}, Y();
}
function tt(e, t = {}) {
	let n = K, r = "**" + $e(t[n(475)] ?? et(e)) + "**", i = e[n(504)] ? $e(e[n(504)]) : void 0;
	if (t[n(492)] === !1) return i ? i + " killed " + r : r;
	let a = n(470) + Ze(e[n(473)]);
	return i ? i + n(487) + r + " " + a + "." : r + " was killed " + a + ".";
}
function nt(e) {
	let t = K;
	return et(e) + " marked as killed on " + Ze(e[t(473)]) + ".";
}
var rt = class extends Error {
	[K(481)];
	constructor(e) {
		let t = K;
		super(e ? "Discord responded with HTTP " + e + "." : t(503)), this[t(481)] = e;
	}
};
async function it(e, t, n = globalThis[K(495)].bind(globalThis)) {
	let r = K, i;
	try {
		i = await n(e, {
			method: r(494),
			headers: { "Content-Type": "application/json" },
			body: JSON[r(485)]({
				content: t,
				allowed_mentions: { parse: [] }
			})
		});
	} catch {
		throw new rt();
	}
	if (!i.ok) throw new rt(i[r(481)]);
}
//#endregion
//#region packages/plugin-auto-marker/src/Menu.svelte
var X = Z;
(function(e, t) {
	for (var n = Z, r = e();;) try {
		if (parseInt(n(219)) / 1 * (-parseInt(n(224)) / 2) + -parseInt(n(239)) / 3 * (-parseInt(n(156)) / 4) + parseInt(n(148)) / 5 + -parseInt(n(128)) / 6 * (parseInt(n(197)) / 7) + parseInt(n(169)) / 8 * (-parseInt(n(144)) / 9) + parseInt(n(237)) / 10 + -parseInt(n(205)) / 11 * (-parseInt(n(194)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(at, 835693);
function Z(e, t) {
	return e -= 120, at()[e];
}
function at() {
	var e = [
		"-camps",
		"left",
		"getBoundingClientRect",
		"title",
		"window",
		" realm in the last 24 hours.",
		"Camping: ",
		"809772PAsQVZ",
		":popover-open",
		"Escape",
		"2083123CdswIt",
		"CLASS",
		"tabindex",
		"realm",
		"rgb(211 194 120)",
		"icons",
		"-tab-",
		", camped by ",
		"132RPtcDY",
		"min",
		"template_effect",
		"set_attribute",
		"rgb(127 213 213)",
		"rgb(87 193 87)",
		"pointer",
		"unknown",
		"rgb(116 116 116)",
		"boss",
		"rgb(223 160 160)",
		"props_id",
		"white",
		"rgb(216 142 142)",
		"1727LnYYat",
		"<button type=\"button\" role=\"tab\" class=\"svelte-15fxrvt\"><!></button>",
		"<li><button> </button></li>",
		"Auto Marker",
		"rgb(187 136 216)",
		"1718XhHBFR",
		"style",
		"<li><button> <span class=\"detail svelte-15fxrvt\"> </span></button></li>",
		"hidePopover",
		"reset",
		"scroll",
		"derived",
		"push",
		"from_html",
		"bottom",
		"<img alt=\"\" class=\"svelte-15fxrvt\"/>",
		"click",
		"filter",
		"4351290vKSCgu",
		"currentTarget",
		"573UeocyB",
		"proxy",
		"No boss kills seen on ",
		"event",
		"rgb(209 209 209)",
		"now",
		"noop",
		"child",
		"rgb(138 147 216)",
		"aria-labelledby",
		"values",
		"bind_this",
		"user_effect",
		" (yours)",
		"anchor",
		"keydown",
		"aria-label",
		"camp:",
		"state",
		"index",
		"set_text",
		"12vGGwrs",
		"camps",
		"[aria-selected=\"true\"]",
		"set_style",
		"pointerdown",
		"matches",
		"delegate",
		"delegated",
		"numeric",
		"src",
		"abs",
		"kill:",
		"get",
		"top",
		"<ul class=\"boxes svelte-15fxrvt\"></ul>",
		"max",
		"9SoKMrF",
		"rgb(220 220 220)",
		"map",
		"set",
		"6921690DxGAjv",
		"allies",
		"allyCamps",
		"find",
		"Plugin",
		"rgb(131 131 131)",
		"indexOf",
		"own",
		"13548umRqlM",
		"append",
		"aria-controls",
		"ownRealm",
		"Killed by: ",
		"attribute_effect",
		"each",
		"key",
		"innerWidth",
		" realm",
		"join",
		"svelte-15fxrvt",
		", killed by ",
		"2894336AHjTow",
		"aria-selected",
		"You",
		"some",
		":focus-visible",
		".menu.svelte-15fxrvt {display:grid;gap:0.75rem;padding:1rem;overflow-wrap:anywhere;}h3.svelte-15fxrvt {font-weight:600;}.frame.svelte-15fxrvt {overflow:hidden;border:2px solid var(--color-primary-500);border-radius:var(--radius-container, 0.5rem);background:light-dark(var(--color-surface-200), var(--color-surface-800));}\r\n\r\n  /* The eight common realms fill a row; the arcane realms follow below. */.tabs.svelte-15fxrvt {display:grid;grid-template-columns:repeat(8, 1fr);border-bottom:1px solid light-dark(var(--color-surface-400), var(--color-surface-600));}.tabs.svelte-15fxrvt button:where(.svelte-15fxrvt) {display:grid;place-items:center;padding:0.375rem 0;border-bottom:2px solid transparent;cursor:pointer;opacity:0.6;}.tabs.svelte-15fxrvt button:where(.svelte-15fxrvt):hover {opacity:1;}.tabs.svelte-15fxrvt [aria-selected='true']:where(.svelte-15fxrvt) {border-bottom-color:var(--color-primary-500);background:light-dark(var(--color-surface-50), var(--color-surface-950));opacity:1;}.tabs.svelte-15fxrvt img:where(.svelte-15fxrvt),\r\n  .swatch.svelte-15fxrvt {width:1.5rem;height:1.5rem;}.swatch.svelte-15fxrvt {border-radius:50%;}.panel.svelte-15fxrvt {display:grid;gap:0.75rem;padding:0.75rem;}.boxes.svelte-15fxrvt {display:flex;flex-wrap:wrap;gap:0.5rem;}.box.svelte-15fxrvt {display:grid;padding:0.375rem 0.625rem;border:2px solid light-dark(var(--color-surface-400), var(--color-surface-600));border-radius:var(--radius-base, 0.25rem);background:light-dark(var(--color-surface-100), var(--color-surface-900));text-align:left;cursor:pointer;}.box.svelte-15fxrvt:hover {border-color:var(--color-primary-500);}\r\n\r\n  /* Filled while you camp it, ringed in green while an ally does. */.box.own.svelte-15fxrvt {border-color:var(--color-primary-500);background:var(--color-primary-500);color:var(--color-primary-contrast-500);}.box.ally.svelte-15fxrvt {border-color:#4ade80;}button.svelte-15fxrvt:focus-visible {outline:2px solid var(--color-primary-300);outline-offset:-2px;}.detail.svelte-15fxrvt {font-size:0.875em;opacity:0.8;}.tip.svelte-15fxrvt {position:fixed;inset:auto;margin:0;max-width:16rem;padding:0.375rem 0.625rem;border:1px solid light-dark(var(--color-surface-400), var(--color-surface-600));border-radius:var(--radius-base, 0.25rem);background:light-dark(var(--color-surface-50), var(--color-surface-950));color:inherit;font-size:0.875rem;overflow-wrap:anywhere;pointer-events:none;}",
		"focus",
		"sibling",
		"innerHeight",
		"preventDefault",
		"<span class=\"swatch svelte-15fxrvt\"></span>",
		"contains",
		"kills",
		"querySelector",
		"box",
		"an ally",
		"length",
		"first_child"
	];
	return at = function() {
		return e;
	}, at();
}
var ot = c.from_html(X(226)), st = c[X(232)](X(142)), ct = c[X(232)](X(234)), lt = c.from_html(X(179)), ut = c[X(232)](X(220)), dt = c[X(232)](X(221)), ft = c[X(232)]("<p class=\"detail svelte-15fxrvt\"> </p>"), pt = c[X(232)]("<h3 class=\"svelte-15fxrvt\">Killed on an unknown realm</h3> <!>", 1), mt = c.from_html("<p> </p>"), ht = c.from_html("<div class=\"menu svelte-15fxrvt\"><h3 class=\"svelte-15fxrvt\">Camp Marker</h3> <div class=\"frame svelte-15fxrvt\"><div class=\"tabs svelte-15fxrvt\" role=\"tablist\" tabindex=\"-1\" aria-label=\"Realm\"></div> <div class=\"panel svelte-15fxrvt\" role=\"tabpanel\"><ul class=\"boxes svelte-15fxrvt\"></ul> <h3 class=\"svelte-15fxrvt\">Recently Killed Bosses</h3> <!></div></div> <!></div> <div class=\"tip svelte-15fxrvt\" role=\"tooltip\" popover=\"manual\"></div>", 1), gt = {
	hash: X(167),
	code: X(174)
};
function _t(e, t) {
	var n = X;
	let r = c[n(216)]();
	c[n(231)](t, !0), c.append_styles(e, gt);
	let i = (e, t = c[n(245)]) => {
		var r = n, i = st();
		c[r(162)](i, 21, t, (e) => e.id, (e, t) => {
			var n = r, i = ot(), a = c.child(i);
			c[n(161)](a, (e, t) => ({
				type: "button",
				class: n(183),
				"aria-label": e,
				...t
			}), [() => v(c[n(140)](t)) + ", " + Pe(c[n(140)](t).at, c[n(140)](f)) + n(168) + S(c[n(140)](t)).join(", "), () => ee(n(139) + c[n(140)](t).id, !0)], void 0, void 0, n(167));
			var o = c[n(246)](a), s = c[n(176)](o), l = c[n(246)](s, !0);
			c[n(228)](s), c[n(228)](a), c[n(228)](i), c[n(207)]((e, t) => {
				var r = n;
				c[r(127)](o, (e ?? "") + " "), c[r(127)](l, t);
			}, [() => v(c[n(140)](t)), () => Pe(c[n(140)](t).at, c.get(f))]), c[n(157)](e, i);
		}), c.reset(i), c[r(157)](e, i);
	}, a = {
		white: n(243),
		black: n(213),
		green: n(210),
		red: n(218),
		purple: n(223),
		yellow: n(201),
		cyan: n(209),
		blue: n(247),
		"arcane knowledge": n(145),
		"arcane power": n(153),
		"arcane life": n(215)
	}, s = c[n(125)](void 0), u = c[n(230)](() => c[n(140)](s) ?? H[n(159)] ?? n(217)), d = c[n(125)](void 0), f = c[n(125)](c[n(240)](Date[n(244)]()));
	c[n(251)](() => {
		let e = setInterval(() => c.set(f, Date.now(), !0), 5e3);
		return () => clearInterval(e);
	});
	let p = c[n(230)](() => h[n(146)]((e) => {
		var t = n;
		let r = {
			boss: e,
			realm: c[t(140)](u)
		};
		return {
			boss: e,
			own: H[t(129)][t(172)]((e) => Te(e, r)),
			allies: De(H[t(150)][t(249)](), r)
		};
	})), m = c.derived(() => H[n(181)][n(236)]((e) => c[n(140)](f) - e.at <= Oe)), g = c.derived(() => c.get(m)[n(236)]((e) => e[n(200)] === c[n(140)](u))), _ = c[n(230)](() => c[n(140)](m)[n(236)]((e) => e[n(200)] === n(212))), y = c[n(125)](void 0), b = c[n(125)](void 0), x = c[n(230)](() => {
		var e = n;
		if (!c.get(y)) return [];
		let t = c[e(140)](p)[e(151)](({ boss: t }) => c.get(y)[e(163)] === e(124) + t);
		if (t) {
			let n = [...t[e(155)] ? [e(171)] : [], ...t.allies];
			return n[e(185)] ? [e(193) + n.join(", ")] : [];
		}
		let r = c[e(140)](m)[e(151)]((t) => c[e(140)](y).key === e(139) + t.id);
		return r ? [e(160) + S(r)[e(166)](", "), new Date(r.at).toLocaleTimeString([], {
			hour: e(136),
			minute: "2-digit"
		})] : [];
	});
	function S(e) {
		var t = n;
		let r = [...e[t(155)] === void 0 ? [] : [e[t(155)] ? e[t(155)] + " (you)" : t(171)], ...Me(e)];
		return r[t(185)] ? r : [t(184)];
	}
	c[n(251)](() => {
		var e = n;
		let t = c[e(140)](y)?.[e(121)];
		if (!c[e(140)](b) || !t || !c[e(140)](x)[e(185)]) return;
		c[e(140)](b).matches(":popover-open") || c[e(140)](b).showPopover();
		let r = t[e(189)](), { offsetWidth: i, offsetHeight: a } = c.get(b), o = Math[e(206)](r[e(188)], window[e(164)] - i - 4), s = r[e(233)] + 4, l = s + a > window[e(177)] ? r.top - a - 4 : s;
		c[e(140)](b).style[e(188)] = Math[e(143)](4, o) + "px", c[e(140)](b)[e(225)][e(141)] = Math.max(4, l) + "px";
	}), c[n(251)](() => {
		var e = n;
		!c.get(x).length && c.get(b)?.matches(e(195)) && c[e(140)](b)[e(227)]();
	});
	function ee(e, t = !1) {
		let n = (t, n) => {
			var r = Z;
			let i = t.currentTarget;
			c[r(147)](y, {
				key: e,
				anchor: i,
				top: i[r(189)]()[r(141)],
				by: n
			});
		};
		return {
			onpointerenter: (t) => {
				var r = Z;
				c[r(140)](y)?.[r(163)] !== e && n(t, r(211));
			},
			onpointerleave: () => {
				var t = Z;
				c.get(y)?.[t(163)] === e && c.get(y).by === t(211) && c[t(147)](y, void 0);
			},
			onfocus: (e) => {
				var t = Z;
				e[t(238)][t(133)](t(173)) && n(e, "focus");
			},
			onblur: () => {
				var t = Z;
				c[t(140)](y)?.[t(163)] === e && c[t(140)](y).by === t(175) && c[t(147)](y, void 0);
			},
			...t ? { onclick: (t) => {
				var r = Z;
				c[r(140)](y)?.key === e && c[r(140)](y).by === r(235) ? c[r(147)](y, void 0) : n(t, r(235));
			} } : {}
		};
	}
	function te(e) {
		c.set(y, void 0), c.set(s, e, !0);
	}
	async function C(e) {
		var t = n;
		let r = A[t(154)](c[t(140)](u)), i = {
			ArrowRight: (r + 1) % A[t(185)],
			ArrowLeft: (r + A[t(185)] - 1) % A.length,
			Home: 0,
			End: A[t(185)] - 1
		}[e[t(163)]];
		i !== void 0 && (e[t(178)](), te(A[i]), await o(), c.get(d)?.[t(182)](t(130))?.[t(175)]());
	}
	c[n(242)](n(229), c[n(191)], () => {
		var e = n;
		c[e(140)](y) && Math[e(138)](c[e(140)](y)[e(121)][e(189)]()[e(141)] - c[e(140)](y)[e(141)]) > 1 && c.set(y, void 0);
	}, !0), c.event(n(132), c[n(191)], (e) => {
		var t = n;
		c[t(140)](y)?.by === t(235) && !c[t(140)](y)[t(121)][t(180)](e.target) && c[t(147)](y, void 0);
	}, !0), c[n(242)](n(122), c[n(191)], (e) => {
		var t = n;
		e[t(163)] === t(196) && c[t(147)](y, void 0);
	}, !0), l(e, {
		get plugin() {
			return t[n(152)];
		},
		title: n(222),
		children: (e, t) => {
			var o = n, s = ht(), l = c[o(186)](s), f = c[o(246)](l), m = c[o(176)](f, 2), h = c[o(246)](m);
			c[o(162)](h, 20, () => A, (e) => e, (e, t) => {
				var n = o, i = ut(), s = c[n(246)](i), l = (e) => {
					var r = n, i = ct();
					c[r(207)](() => c.set_attribute(i, r(137), H[r(202)][t])), c[r(157)](e, i);
				}, d = (e) => {
					var r = n, i = lt();
					let o;
					c[r(207)](() => o = c[r(131)](i, "", o, { background: a[t] })), c[r(157)](e, i);
				};
				c.if(s, (e) => {
					H[n(202)][t] ? e(l) : e(d, -1);
				}), c[n(228)](i), c[n(207)]((e, a, o) => {
					var s = n;
					c[s(208)](i, "id", e), c[s(208)](i, s(158), r + "-panel"), c[s(208)](i, s(170), t === c[s(140)](u)), c[s(208)](i, s(123), a), c[s(208)](i, s(190), o), c.set_attribute(i, s(199), t === c[s(140)](u) ? 0 : -1);
				}, [
					() => r + n(203) + A[n(154)](t),
					() => J(t) + n(165),
					() => "" + J(t) + (t === H.ownRealm ? n(120) : "")
				]), c.delegated("click", i, () => te(t)), c[n(157)](e, i);
			}), c[o(228)](h), c[o(250)](h, (e) => c[o(147)](d, e), () => c[o(140)](d));
			var v = c[o(176)](h, 2), y = c.child(v);
			c.each(y, 21, () => c[o(140)](p), (e) => e[o(214)], (e, t) => {
				var n = o, r = dt(), i = c[n(246)](r), a = () => H.toggle({
					boss: c[n(140)](t).boss,
					realm: c[n(140)](u)
				});
				c[n(161)](i, (e, r) => ({
					type: "button",
					class: n(183),
					"aria-pressed": c[n(140)](t)[n(155)],
					"aria-label": e,
					onclick: a,
					...r,
					[c[n(198)]]: {
						own: c[n(140)](t)[n(155)],
						ally: c[n(140)](t).allies[n(185)] > 0
					}
				}), [() => c[n(140)](t)[n(149)][n(185)] ? c[n(140)](t)[n(214)] + n(204) + c[n(140)](t)[n(149)][n(166)](", ") : c.get(t).boss, () => ee(n(124) + c[n(140)](t).boss)], void 0, void 0, n(167));
				var s = c.child(i, !0);
				c[n(228)](i), c[n(228)](r), c.template_effect(() => c[n(127)](s, c[n(140)](t).boss)), c.append(e, r);
			}), c[o(228)](y);
			var S = c[o(176)](y, 4), w = (e) => {
				var t = o;
				i(e, () => c[t(140)](g));
			}, ne = (e) => {
				var t = o, n = ft(), r = c[t(246)](n);
				c[t(228)](n), c[t(207)](() => c[t(127)](r, t(241) + (c[t(140)](u) ?? "") + t(192))), c[t(157)](e, n);
			};
			c.if(S, (e) => {
				c[o(140)](g).length ? e(w) : e(ne, -1);
			}), c.reset(v), c[o(228)](m);
			var T = c[o(176)](m, 2), re = (e) => {
				var t = o, n = pt(), r = c[t(176)](c.first_child(n), 2);
				i(r, () => c[t(140)](_)), c[t(157)](e, n);
			};
			c.if(T, (e) => {
				var t = o;
				c[t(140)](_)[t(185)] && e(re);
			}), c[o(228)](l);
			var E = c[o(176)](l, 2);
			c[o(162)](E, 21, () => c[o(140)](x), c[o(126)], (e, t) => {
				var n = o, r = mt(), i = c.child(r, !0);
				c[n(228)](r), c[n(207)](() => c[n(127)](i, c.get(t))), c[n(157)](e, r);
			}), c[o(228)](E), c.bind_this(E, (e) => c[o(147)](b, e), () => c.get(b)), c[o(207)]((e) => {
				var t = o;
				c.set_attribute(f, "id", r + "-camps"), c[t(208)](v, "id", r + "-panel"), c[t(208)](v, t(248), e), c[t(208)](y, t(248), r + t(187));
			}, [() => r + "-tab-" + A[o(154)](c[o(140)](u))]), c[o(135)](o(122), h, C), c[o(157)](e, s);
		},
		$$slots: { default: !0 }
	}), c.pop();
}
c[X(134)]([X(122), X(235)]);
//#endregion
//#region packages/plugin-auto-marker/src/plugin.ts
var Q = Tt;
(function(e, t) {
	let n = Tt, r = e();
	for (;;) try {
		if (parseInt(n(394)) / 1 + parseInt(n(378)) / 2 * (parseInt(n(376)) / 3) + parseInt(n(402)) / 4 + parseInt(n(493)) / 5 * (-parseInt(n(353)) / 6) + parseInt(n(357)) / 7 + parseInt(n(424)) / 8 * (-parseInt(n(465)) / 9) + parseInt(n(484)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(vt, 934058);
function vt() {
	let e = [
		"realm",
		"logOwnKills",
		"unanswered",
		"boss_",
		"onLoad",
		"notificationType",
		"Notify when a kill is sent",
		"setCamps",
		"12775440MnalYj",
		"Killed on ",
		"boss",
		" is not a valid Discord webhook URL.",
		"ordinal",
		"send",
		"forPlugin",
		"playerName",
		", unless its name was friendly (a summon)",
		"5lkMHUZ",
		"deliver",
		"key",
		"shorthand",
		"helpers",
		"showSidebar",
		"message",
		"notifySent",
		"observe",
		"slice",
		"@duplicis/plugin-map",
		"fromEntries",
		"The webhook failed.",
		" or ",
		" are turned off in settings.",
		"watch",
		"toast",
		"Send each boss by its shorthand, such as S1 for the first Shaman. Set shorthands under each boss below.",
		"shorthands",
		"session",
		"includes",
		"11125554dvnBRZ",
		"include_character_name",
		"description",
		"Toast",
		"3992786qpFNZM",
		"Ask which ",
		"length",
		" kills",
		"success",
		"defaultWebhook",
		"enabledByDefault",
		"shorthandName",
		"realmUrls",
		"defaultUrl",
		"openPrompts",
		"areas",
		"hostileColors",
		"In-game notification",
		"enabled",
		"flatMap",
		"character",
		"includeRealm",
		"trim",
		"3618519STwdFz",
		"bossToggles",
		"2lXVolF",
		"select",
		"mark",
		"label",
		"TextId",
		"placeholder",
		"areaToggles",
		"includeCharacter",
		"notify",
		" in ",
		"bool",
		"isInteger",
		" realm webhook URL",
		"reportBosses",
		"Not sent: ",
		"changed",
		"75637Lofrbo",
		"getSnapshot",
		"names",
		"Report ",
		"answer",
		"onDeath",
		"Which ",
		"use_shorthand_names",
		"822608UwVtyv",
		" shorthand",
		"@duplicis/plugin-auto-marker",
		"Both",
		"Send ",
		"spawnHint",
		"icon",
		"join",
		"shorthandVariants",
		" kills in the areas checked below.",
		"map",
		"Shorthand name",
		"own",
		"running",
		"timer",
		"area",
		" did you kill?",
		"text",
		"textId",
		"promptSeconds",
		"disabledBosses",
		"enabledAreaOptions",
		"4376696eKnneJ",
		"Send a webhook when a boss dies on your screen. Turn bosses off individually below.",
		"get",
		"onExit",
		"invalid",
		"promptToggles",
		"shorthandFields",
		"\" when Use shorthand names is on. Leave blank to send \"",
		" as killed.",
		"sidebar",
		"ask",
		"Show the Camp Marker and recent kills menu in the sidebar.",
		"clearNotification",
		"Say which of your characters saw the boss die.",
		"Sent in place of \"",
		"useShorthand",
		"spawns",
		"setIconVisible",
		"Default Discord webhook URL",
		"Use shorthand names",
		"How to tell you a kill was sent to Discord.",
		"Sent for a ",
		"When the area does not settle which ",
		"askKey",
		"subscribeToMap",
		"realmWebhooks",
		"<div></div>",
		"min",
		"pluginUtils",
		"tagId",
		"config",
		"include_realm_name",
		"set",
		"report_bosses",
		"delete",
		"Use a URL like https://discord.com/api/webhooks/<id>/<token>.",
		"name",
		"Show side menu",
		" when Use shorthand names is on. Leave blank to send \"",
		"opened",
		"notification",
		"9DjCedU",
		"hostileNameOnly",
		"error",
		"watchWebhook",
		"utils",
		"display_name",
		"webhook_url",
		"toRgba",
		"Send realm",
		"questionContent",
		"find"
	];
	return vt = function() {
		return e;
	}, vt();
}
var yt = [
	Q(356),
	Q(370),
	Q(405),
	"Neither"
], bt = 2500, $ = (e, t) => ({ en: {
	display_name: e,
	description: t
} }), xt = "https://discord.com/api/webhooks/…";
function St(e) {
	let t = Q;
	if (!e[t(440)] || !e[t(447)]) return [];
	let n = e[t(440)][t(412)](_);
	return [{
		key: e[t(447)],
		name: t(358) + e[t(460)],
		description: t(446) + e[t(460)] + " died, ask before sending: " + n[t(502)](0, -1)[t(409)](", ") + t(345) + n.at(-1) + ". If you do not answer in time, the kill is sent without saying which."
	}];
}
function Ct(e) {
	let t = Q, n = e[t(496)] ?? e[t(460)];
	return [{
		key: E(e),
		name: t(413),
		description: e.shorthandVariants?.[t(359)] ? t(438) + e[t(460)] + "\" when Use shorthand names is on and none of the shorthands below applies. Leave blank to send \"" + n + "\"." : t(438) + e[t(460)] + t(431) + n + "\".",
		placeholder: n
	}, ...(e[t(410)] ?? []).map((n) => ({
		key: E(e, n),
		name: n[t(381)] + t(403),
		description: t(445) + n[t(381)] + t(462) + n[t(496)] + "\".",
		placeholder: n[t(496)]
	}))];
}
function wt(e) {
	let t = Q;
	if (e.areaOptions) return t(397) + e[t(460)] + t(411);
	let n = e[t(368)] ? t(387) + e[t(368)][t(409)](t(345)) : "", r = e[t(466)] ? t(492) : "";
	return t(397) + e[t(460)] + t(360) + n + r + ".";
}
function Tt(e, t) {
	return e -= 342, vt()[e];
}
var Et = class extends n {
	static [Q(460)] = Q(404);
	static [Q(408)] = { component: Je };
	static menu = { component: _t };
	[Q(498)] = this.config("show_sidebar", Q(388), {
		default: !0,
		i18n: $(Q(461), Q(435))
	});
	[Q(362)] = this.config(Q(471), Q(419), {
		default: "",
		placeholder: xt,
		children: A[Q(412)](le),
		i18n: $(Q(442), "Boss kills are sent here unless the realm has its own webhook below.")
	});
	realmWebhooks = Object[Q(343)](A[Q(412)]((e) => [e, this[Q(454)](le(e), Q(419), {
		default: "",
		placeholder: xt,
		i18n: $(J(e) + Q(390), Q(406) + J(e) + " realm kills here instead. Leave blank to use the default.")
	})]));
	[Q(385)] = this[Q(454)](Q(354), Q(388), {
		default: !1,
		i18n: $("Include character name", Q(437))
	});
	includeRealm = this[Q(454)](Q(455), Q(388), {
		default: !0,
		i18n: $(Q(473), "Say which realm the boss died in.")
	});
	notificationType = this[Q(454)]("notification_type", Q(379), {
		default: 0,
		values: [...yt],
		i18n: $(Q(482), Q(444))
	});
	[Q(391)] = this[Q(454)](Q(457), "bool", {
		default: !0,
		children: [Q(401), ...m.map((e) => Q(479) + e.key)],
		i18n: $("Report boss kills", Q(425))
	});
	[Q(439)] = this.config(Q(401), Q(388), {
		default: !1,
		i18n: $(Q(443), Q(349))
	});
	bossToggles = m[Q(412)]((e) => ({
		boss: e,
		binding: this.config(Q(479) + e[Q(495)], "bool", {
			default: !0,
			children: [
				...Ct(e)[Q(412)]((e) => e[Q(495)]),
				...(e.areaOptions ?? [])[Q(412)]((e) => e[Q(495)]),
				...St(e).map((e) => e[Q(495)])
			],
			i18n: $(e[Q(460)], wt(e))
		})
	}));
	[Q(430)] = m[Q(372)]((e) => Ct(e)[Q(412)]((e) => ({
		key: e.key,
		binding: this[Q(454)](e[Q(495)], Q(419), {
			default: "",
			placeholder: e[Q(383)],
			i18n: $(e.name, e[Q(355)])
		})
	})));
	[Q(429)] = m.flatMap((e) => St(e)[Q(412)]((t) => {
		let n = Q, r = t[n(495)] + "_seconds";
		return {
			id: e[n(495)],
			ask: this[n(454)](t[n(495)], n(388), {
				default: !0,
				children: [r],
				i18n: $(t[n(460)], t[n(355)])
			}),
			seconds: this[n(454)](r, "int", {
				default: 10,
				min: 1,
				max: 60,
				i18n: $("Time to answer (seconds)", "How long the question stays up.")
			})
		};
	}));
	[Q(384)] = m[Q(372)]((e) => (e.areaOptions ?? [])[Q(412)]((t) => ({
		option: t,
		binding: this[Q(454)](t.key, Q(388), {
			default: t[Q(363)],
			i18n: $(t[Q(417)], Q(397) + e[Q(460)] + " kills in " + t.area + ".")
		})
	})));
	defaultUrl;
	[Q(365)] = {};
	[Q(373)] = !1;
	realm = !0;
	shorthand = !1;
	shorthands = /* @__PURE__ */ new Map();
	notify = "Toast";
	[Q(371)] = !0;
	[Q(422)] = /* @__PURE__ */ new Set();
	[Q(423)] = /* @__PURE__ */ new Set();
	[Q(421)] = /* @__PURE__ */ new Map();
	[Q(367)] = /* @__PURE__ */ new Set();
	[Q(412)];
	[Q(369)] = /* @__PURE__ */ new Set();
	[Q(464)];
	[Q(415)] = !1;
	get [Q(469)]() {
		let e = Q;
		return r[e(452)][e(490)](this);
	}
	async [Q(480)]() {
		let e = Q, t = this.utils;
		this.running = !0, this[e(369)] = ue(t[e(497)][e(472)]), await this[e(347)](this.showSidebar, (t) => r[e(433)][e(441)](this, t)), await this[e(468)](this[e(362)], (t) => this[e(366)] = t);
		for (let t of A) await this[e(468)](this[e(449)][t], (n) => {
			let r = e;
			n ? this[r(365)][t] = n : delete this.realmUrls[t];
		});
		await this[e(347)](this[e(385)], (t) => this[e(373)] = t), await this[e(347)](this[e(374)], (t) => this[e(476)] = t), await this[e(347)](this.useShorthand, (t) => this[e(496)] = t);
		for (let { key: t, binding: n } of this[e(430)]) await this[e(347)](n, (n) => {
			let r = e, i = n[r(375)]();
			i ? this[r(350)].set(t, i) : this.shorthands.delete(t);
		});
		await this.watch(this[e(481)], (t) => {
			let n = e;
			this.notify = yt[n(352)](t) ? t : n(356);
		}), await this[e(347)](this[e(391)], (t) => this[e(371)] = t);
		for (let { boss: t, binding: n } of this[e(377)]) await this.watch(n, (n) => {
			let r = e;
			n ? this.disabledBosses[r(458)](t[r(495)]) : this[r(422)].add(t[r(495)]);
		});
		for (let { option: t, binding: n } of this[e(384)]) await this[e(347)](n, (n) => {
			let r = e;
			n ? this[r(423)].add(t[r(495)]) : this.enabledAreaOptions[r(458)](t[r(495)]);
		});
		for (let { id: t, ask: n, seconds: r } of this.promptToggles) {
			let i = !0, a = 10, o = () => {
				let n = e;
				i ? this[n(421)][n(456)](t, a) : this[n(421)][n(458)](t);
			};
			await this[e(347)](n, (e) => (i = e, o())), await this[e(347)](r, (t) => {
				let n = e;
				a = Number[n(389)](t) && t >= 1 ? Math[n(451)](t, 60) : 10, o();
			});
		}
		H.setRealm(t[e(476)].getSnapshot()), t[e(476)][e(501)]((e) => H.setRealm(e)), H.loadIcons(), t[e(414)](H[e(477)](() => Qe(this[e(469)][e(351)][e(395)]()[e(491)], this[e(469)][e(396)]))), new ce(t, (e) => this.onDeath(e)), t[e(414)](() => this[e(436)]());
		try {
			let n = await import(e(342));
			this[e(415)] && t[e(414)](n[e(448)]((e) => this.map = e));
		} catch {}
	}
	[Q(427)]() {
		let e = Q;
		this[e(415)] = !1, this.map = void 0, this.clearNotification();
		for (let t of [...this[e(367)]]) t();
		H[e(483)]([]), r[e(433)][e(463)]() === this[e(460)] && r[e(433)].close();
	}
	async [Q(347)](e, t) {
		let n = Q;
		t(await e[n(426)]()), e.on(n(393), t);
	}
	[Q(468)](e, t) {
		let n = !1;
		return this.watch(e, (i) => {
			let a = Tt, o = Xe(i);
			t(o.status === "valid" ? o.url : void 0), n && o.status === a(428) && r[a(433)].toast({
				type: "error",
				title: e.t[a(470)]() + a(487),
				description: a(459)
			}), n = !0;
		});
	}
	[Q(399)](e) {
		let t = Q, n = {
			realm: this[t(469)][t(476)][t(395)](),
			area: ne(e[t(486)], this[t(412)]?.[t(417)]?.name)
		}, i = this[t(469)].session[t(395)]().playerName, a = he(e, n, {
			enabled: this[t(371)],
			disabledBosses: this[t(422)],
			enabledAreaOptions: this.enabledAreaOptions,
			character: this[t(373)] && i[t(375)]() ? Qe(i, this[t(469)][t(396)]) : void 0
		}, this.hostileColors);
		if (!a) return;
		let o = ge(a[t(476)], this[t(366)], this.realmUrls), s = {
			at: Date.now(),
			...e[t(453)] === void 0 ? {} : { tagId: e.tagId },
			textId: e[t(420)]
		}, { boss: c } = e, l = { enabledAreaOptions: this[t(423)] }, u = me(c, n[t(417)], l) ? a : void 0, d = pe(c, n[t(417)]), f = this.promptSeconds[t(426)](c[t(495)]);
		if (!d) return void this[t(494)](o, a, s);
		if (!o || !f) return void this[t(494)](o, u, s);
		let p = Ze(a[t(476)]);
		this.ask(o, s, f, {
			question: t(400) + a.boss + t(418),
			detail: (c[t(407)] ? c.spawnHint + " " : "") + t(485) + p + ".",
			choices: d.map(_),
			answer: (e) => {
				let n = t, i = d[n(475)]((t) => _(t) === e), o = de(a, c, i, l);
				return o || r[n(433)][n(348)]({
					type: "info",
					title: n(392) + c[n(460)] + " kills in " + i.area + n(346)
				}), o;
			},
			unanswered: u
		});
	}
	deliver(e, t, n) {
		let r = Q;
		t && (e ? this[r(489)](e, t, n) : this[r(380)](t, n, !1));
	}
	[Q(364)](e) {
		let t = Q, n = this.shorthand ? x(e[t(486)]) : void 0;
		return n && ie(n, e, (e) => this.shorthands[t(426)](e));
	}
	[Q(434)](e, t, n, i) {
		let a = Q, o = ye({
			toaster: r[a(433)],
			durationMs: n * 1e3,
			content: (e) => ({ icon: this[a(474)](i, e) }),
			settle: (n) => {
				let r = a;
				this[r(367)][r(458)](o), this[r(494)](e, n ? i[r(398)](n) : i[r(478)], t);
			}
		});
		this.openPrompts.add(o);
	}
	questionContent({ question: e, detail: t, choices: n }, r) {
		let o = Q, c = {
			question: e,
			detail: t,
			choices: n,
			onChoose: (e) => r(e)
		};
		return i(() => ({
			render: () => o(450),
			setup: (e) => {
				let t = a(We, {
					target: e,
					props: c
				});
				return () => void s(t);
			}
		}));
	}
	mark(e, t, n) {
		let r = Q;
		this.running && Ce({
			boss: e[r(486)],
			realm: e[r(476)],
			areas: e.areas,
			...e[r(488)] ? { ordinal: e[r(488)] } : {},
			...t,
			webhook: n
		});
	}
	async [Q(489)](e, t, n) {
		let i = Q;
		this[i(380)](t, n, !0);
		try {
			await it(e, tt(t, {
				includeRealm: this[i(476)],
				name: this[i(364)](t)
			}));
		} catch (e) {
			if (!this.running) return;
			r[i(433)].toast({
				type: i(467),
				title: "Could not mark " + et(t) + i(432),
				description: e instanceof rt ? e[i(499)] : i(344)
			});
			return;
		}
		this.running && this[i(500)](t);
	}
	[Q(500)](e) {
		let n = Q, i = nt(e);
		if ((this[n(386)] === "Toast" || this.notify === n(405)) && r[n(433)][n(348)]({
			type: n(361),
			title: i,
			duration: bt
		}), this.notify === "In-game notification" || this[n(386)] === n(405)) {
			this[n(436)]();
			let { dispose: e } = this[n(469)][n(419)].display({
				id: t[n(382)].Notification,
				text: i,
				intent: n(464)
			}), r = setTimeout(() => this[n(436)](), bt);
			this[n(464)] = {
				dispose: e,
				timer: r
			};
		}
	}
	[Q(436)]() {
		let e = Q;
		this[e(464)] && (clearTimeout(this.notification[e(416)]), this.notification.dispose?.(), this.notification = void 0);
	}
};
//#endregion
//#region packages/plugin-auto-marker/src/index.ts
(function(e, t) {
	for (var n = Dt, r = e();;) try {
		if (parseInt(n(190)) / 1 * (parseInt(n(194)) / 2) + -parseInt(n(189)) / 3 * (-parseInt(n(192)) / 4) + -parseInt(n(186)) / 5 + -parseInt(n(188)) / 6 + -parseInt(n(187)) / 7 + -parseInt(n(185)) / 8 + parseInt(n(191)) / 9 * (parseInt(n(193)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Ot, 368035);
function Dt(e, t) {
	return e -= 185, Ot()[e];
}
function Ot() {
	var e = [
		"8896005VybDrh",
		"195476GInHXM",
		"10eqCzOt",
		"1510ZmUEkr",
		"653104rMzBpl",
		"3496750ggmFmF",
		"869869fJVEWa",
		"4246638rjdIJh",
		"36dIrMAQ",
		"538FpzfFx"
	];
	return Ot = function() {
		return e;
	}, Ot();
}
//#endregion
export { Le as addAllyKills, Et as default, ze as forgetAllyKills, Re as getRecentKills, Se as observeMarkedKills, Ie as setAllyCamps, Fe as subscribeToCamps };
