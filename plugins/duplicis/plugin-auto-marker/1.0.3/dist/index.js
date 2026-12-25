import { GameColors as e, GameConstants as t, Plugin as n, client as r } from "@duplicis/core";
import { createRawSnippet as i, mount as a, tick as o, unmount as s } from "svelte";
import * as c from "svelte/internal/client";
import "svelte/internal/disclose-version";
import "svelte/internal/flags/legacy";
import { PluginSideMenu as l } from "@duplicis/plugin-settings";
//#region \0rolldown/runtime.js
function u() {
	var e = /* @__PURE__ */ "39HYksiS,name,getOwnPropertyNames,prototype,Module,1805494BUaqJy,8EoACqX,create,module.exports,9366wmcpOo,336522yEvfpn,40KofRVa,\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.,length,10616520AdMfVF,function,from,1GmydTP,4155gBoNNy,call,enumerable,hasOwnProperty,__esModule,charCodeAt,566091iZfmvw,112XVGzLU,Calling `require` for \",4945017zEwesx,exports,base64,defineProperty,getOwnPropertyDescriptor,1172402XQqPDw,undefined,default".split(",");
	return u = function() {
		return e;
	}, u();
}
var d = f;
(function(e, t) {
	for (var n = f, r = e();;) try {
		if (-parseInt(n(134)) / 1 * (parseInt(n(122)) / 2) + parseInt(n(127)) / 3 * (-parseInt(n(123)) / 4) + parseInt(n(135)) / 5 * (-parseInt(n(126)) / 6) + -parseInt(n(144)) / 7 + parseInt(n(142)) / 8 * (parseInt(n(141)) / 9) + -parseInt(n(128)) / 10 * (-parseInt(n(149)) / 11) + parseInt(n(131)) / 12 * (parseInt(n(152)) / 13) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(u, 830327), Object[d(124)], Object[d(147)], Object[d(148)], Object[d(119)], Object[d(120)][d(138)];
function f(e, t) {
	return e -= 118, u()[e];
}
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = f, r = t[n(130)], i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), a = 0, o = 0; a < r;) {
			var s = e[t.charCodeAt(a++)], c = e[t.charCodeAt(a++)], l = e[t.charCodeAt(a++)], u = e[t[n(140)](a++)];
			i[o++] = s << 2 | c >> 4, i[o++] = c << 4 | l >> 2, i[o++] = l << 6 | u;
		}
		return i;
	};
})(), ((e) => typeof require === d(150) ? typeof Proxy === d(150) ? e : new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : require)(function(e) {
	var t = d;
	if (typeof require !== t(150)) return require.apply(this, arguments);
	throw Error(t(143) + e + t(129));
});
//#endregion
//#region packages/plugin-auto-marker/src/bosses.ts
var p = C;
(function(e, t) {
	let n = C, r = e();
	for (;;) try {
		if (-parseInt(n(416)) / 1 + -parseInt(n(373)) / 2 * (parseInt(n(399)) / 3) + parseInt(n(404)) / 4 * (-parseInt(n(440)) / 5) + parseInt(n(445)) / 6 * (-parseInt(n(382)) / 7) + parseInt(n(380)) / 8 * (parseInt(n(378)) / 9) + -parseInt(n(387)) / 10 + -parseInt(n(411)) / 11 * (-parseInt(n(424)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(S, 589421);
var m = [
	{
		key: "ratingar",
		name: p(437),
		deathMessages: [p(414)],
		shorthand: p(444)
	},
	{
		key: p(364),
		name: p(415),
		spawnAreas: ["Forest"],
		deathMessages: [p(379)],
		areas: ["Forest"],
		shorthand: "WW",
		hostileNameOnly: !0
	},
	{
		key: p(419),
		name: p(365),
		deathMessages: ["Balt gorlay! Urrraaaaaannnngt...."],
		shorthand: "O"
	},
	{
		key: p(395),
		name: p(402),
		spawnAreas: [p(398), p(407)],
		spawns: [{
			ordinal: p(443),
			area: "Alchemist's Den"
		}, {
			ordinal: p(409),
			area: p(407)
		}],
		spawnHint: p(435),
		askKey: p(371),
		deathMessages: ["Gopp, gop murrr"],
		shorthandVariants: [{
			key: p(370),
			label: "First Master Alchemist",
			ordinal: "First",
			shorthand: "M1"
		}, {
			key: p(433),
			label: p(426),
			ordinal: p(409),
			shorthand: "M2"
		}]
	},
	{
		key: p(394),
		name: p(446),
		spawnAreas: [p(363), p(439)],
		areaOptions: [{
			key: "shaman_orc_cave",
			area: p(363),
			enabledByDefault: !0
		}, {
			key: "shaman_grand_shamans_lair",
			area: p(439),
			enabledByDefault: !1
		}],
		deathMessages: [p(381)],
		spawns: [
			{
				ordinal: p(443),
				area: "Orc Cave"
			},
			{
				ordinal: "Second",
				area: p(363)
			},
			{
				ordinal: p(425),
				area: p(363)
			},
			{ area: p(439) }
		],
		askKey: p(397),
		shorthandVariants: [
			{
				key: p(372),
				label: p(420),
				ordinal: p(443),
				shorthand: "S1"
			},
			{
				key: p(412),
				label: p(418),
				ordinal: p(409),
				shorthand: "S2"
			},
			{
				key: "third",
				label: p(431),
				ordinal: p(425),
				shorthand: "S3"
			}
		]
	},
	{
		key: p(406),
		name: "Grand Shaman",
		deathMessages: [p(442)],
		shorthand: p(417)
	},
	{
		key: "forstyll",
		name: p(448),
		deathMessages: [p(384)]
	},
	{
		key: p(389),
		name: p(432),
		deathMessages: [p(441)],
		shorthand: "MT"
	},
	{
		key: "minotaur",
		name: p(401),
		deathMessages: [p(386)],
		shorthand: "Mino"
	},
	{
		key: p(438),
		name: p(396),
		shorthand: p(377)
	},
	{
		key: p(390),
		name: p(421),
		shorthand: p(405)
	},
	{
		key: p(422),
		name: p(408)
	},
	{
		key: p(447),
		name: p(423),
		shorthand: p(368)
	}
], h = m[p(391)](({ name: e, spawns: t }) => t ? t[p(391)](({ ordinal: t }) => t ? [t + " " + e] : []) : [e]);
function g(e, t) {
	let n = p;
	if (!t) return;
	let r = e.spawns?.filter((e) => w(e.area) === w(t));
	return r?.[n(388)] === 1 ? r[0] : void 0;
}
function _(e) {
	let t = p;
	return e[t(429)] ?? e[t(376)];
}
function v(e) {
	let t = p;
	if (e[t(429)]) return e.ordinal + " " + e[t(436)];
	let n = b(e[t(436)]), r = n && e[t(392)].length === 1 ? g(n, e[t(392)][0]) : void 0;
	return r ? r.ordinal ? r[t(429)] + " " + e[t(436)] : e[t(436)] + t(434) + r[t(376)] : e[t(436)];
}
var y = new Map(m[p(410)]((e) => [e.name.toLowerCase(), e]));
function b(e) {
	let t = p;
	return y[t(367)](e[t(430)]()[t(375)]());
}
function x(e) {
	let t = p;
	return e[t(393)](/\(\d+\)|\[\d+\]|\{\d+\}/g, " ").replace(/\s+/g, " ")[t(430)]()[t(375)]();
}
var ee = m[p(391)]((e) => (e[p(403)] ?? [])[p(410)]((t) => ({
	boss: e,
	message: x(t)
})));
function S() {
	let e = /* @__PURE__ */ "areas(replace(shaman(master_alchemist(Plague Rat(ask_which_shaman(Alchemist's Den(654066VuDRcA(some(Minotaur(Master Alchemist(deathMessages(75916ayHLfB(Skal(grand_shaman(Deep Alchemist's Den(Lich(Second(map(28293023YTCgdF(second(spawnAreas(Long live the brotherhood of rogues!(White Wolf(710103uKufTS(Gram(Second Shaman(ourik(First Shaman(Skaldor(lich(Werewolf(24XCLGpN(Third(Second Master Alchemist(key(find(ordinal(trim(Third Shaman(Master Thief(deep_alchemists_den( in (The second is the one in Deep Alchemist's Den.(boss(Ratingar(plague_rat(Grand Shaman's Lair(310qijKzx(Better watch your back!(Bok robak um bogat sot!(First(Rat(6BJmQja(Shaman(werewolf(Forstyll(Orc Cave(white_wolf(Ourik(size(get(Wewo(shorthand(alchemists_den(ask_area_master_alchemist(first(10Attkiq(areaOptions(toLowerCase(area(Prat(27yHoyfn(Growl...yip!(948408PoOxwe(Grolops um baloror tat!(8019921rxOhyD(includes(I may die, but the forest lives on!(filter(Snort(7878040xRPZfT(length(master_thief(skaldor(flatMap".split("(");
	return S = function() {
		return e;
	}, S();
}
function C(e, t) {
	return e -= 363, S()[e];
}
function te(e) {
	let t = p, n = x(e), r = new Set(ee.filter(({ message: e }) => n[t(383)](e))[t(410)](({ boss: e }) => e));
	return r[t(366)] === 1 ? [...r][0] : void 0;
}
function w(e) {
	let t = p;
	return e.trim().replace(/\s+/g, " ")[t(375)]();
}
function ne(e, t) {
	let n = p;
	if (!t || !e[n(413)]?.length) return t;
	let r = w(t);
	return e[n(413)][n(400)]((e) => w(e) === r) ? t : void 0;
}
function T(e) {
	let t = p;
	return !!(e[t(392)]?.[t(388)] || e.areaOptions?.[t(388)]);
}
function re(e, t) {
	let n = p;
	return new Set([...e[n(392)] ?? [], ...(e[n(374)] ?? [])[n(385)]((e) => t.has(e[n(427)]))[n(410)]((e) => e.area)][n(410)](w));
}
function E(e, t) {
	let n = p;
	return t ? "shorthand_" + e[n(427)] + "_" + t[n(427)] : "shorthand_" + e.key;
}
function ie(e, t, n) {
	let r = p, i = e.shorthandVariants?.[r(428)]((e) => e[r(429)] === t.ordinal), a = (e) => n(e)?.trim() || void 0;
	if (i) return a(E(e, i)) ?? i[r(369)];
	let o = a(E(e)) ?? e.shorthand;
	if (o) return t[r(429)] ? t[r(429)] + " " + o : o;
}
//#endregion
//#region packages/plugin-auto-marker/src/detector.ts
function ae(e, t) {
	return e -= 183, O()[e];
}
var D = ae;
(function(e, t) {
	let n = ae, r = e();
	for (;;) try {
		if (parseInt(n(194)) / 1 + parseInt(n(208)) / 2 * (parseInt(n(239)) / 3) + -parseInt(n(223)) / 4 + -parseInt(n(183)) / 5 * (parseInt(n(216)) / 6) + -parseInt(n(217)) / 7 * (parseInt(n(211)) / 8) + -parseInt(n(240)) / 9 + parseInt(n(192)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(O, 836096);
var oe = 4, se = /\((\d+)\)|\[(\d+)\]|\{(\d+)\}/;
function O() {
	let e = /* @__PURE__ */ "1342899swltvp.12567411RmNGWP.frame.delete.155xEJQoy.now.currentFrame.track.removed.source.length.SubwindowId.ClearAll.18377160sSZAVF.lastDeaths.603526GirZNR.splice.getSnapshot.clear.TextCommand.labels.windowId.reset.isNameColor.report.every.set.deathColor.own.2ORtXFj.filter.abs.8KRtosj.specialY.raw.text.freeze.55668EXlYXT.1108737vUucvK.isReservedTextId.color.get.push.Move.841564VZMuLR.toRgba.died.session.MobDeath.TextId.rendered.boss.textReady.observe.named.utils.helpers.sessionId.settle.type".split(".");
	return O = function() {
		return e;
	}, O();
}
var ce = class {
	utils;
	[D(225)];
	[D(184)];
	[D(199)] = /* @__PURE__ */ new Map();
	deathColor;
	[D(193)] = /* @__PURE__ */ new Map();
	[D(241)];
	[D(236)];
	constructor(n, r, i = Date.now) {
		let a = D;
		this[a(234)] = n, this.died = r, this[a(184)] = i, this[a(206)] = n[a(235)].toRgba(e[a(227)]), this[a(236)] = n[a(226)][a(196)]().id, n[a(226)].observe((e) => {
			let t = a;
			(e.id !== this[t(236)] || !e[t(231)]) && this[t(201)](), this[t(236)] = e.id;
		}), n.text[a(232)]((e) => this[a(232)](e), a(229)), n[a(207)](() => this.reset());
		for (let e of n[a(214)][a(196)](t[a(190)].MainCanvas)) this[a(186)](e);
	}
	[D(201)]() {
		let e = D;
		this[e(199)][e(197)](), this[e(241)] = void 0;
	}
	[D(186)](e) {
		let t = D;
		if (!e[t(214)] || e[t(212)] || !this[t(234)].names[t(202)](e[t(219)])) return !1;
		let n = b(e.text);
		return n ? (this[t(199)][t(205)](e.id, {
			id: e.id,
			boss: n,
			x: e.x,
			y: e.y,
			color: this[t(234)][t(235)][t(224)](e.color)
		}), !0) : !1;
	}
	[D(232)](e) {
		let n = D;
		if (e[n(188)] !== "native" || e[n(200)] !== t[n(190)].MainCanvas) return;
		let r = e[n(213)];
		if (r.id === t[n(228)][n(191)]) return this.reset();
		if (this.utils.text[n(218)](r.id)) return;
		if (r.type === t[n(198)][n(222)]) {
			let e = this.labels[n(220)](r.id);
			e && this[n(199)][n(205)](e.id, {
				...e,
				x: r.x,
				y: r.y
			});
			return;
		}
		if (r[n(238)] !== t[n(198)].New || this[n(186)]({
			...r,
			color: e[n(219)],
			windowId: e[n(200)]
		})) return;
		let i = this[n(199)].get(r.id);
		i && (this[n(199)][n(242)](r.id), r.text || this.currentFrame()[n(187)][n(221)](i));
		let a = r[n(214)] ?? "";
		if (!se.test(a)) return;
		let o = this[n(234)][n(235)].toRgba(e.color);
		if (!o || o !== this.deathColor) return;
		let s = te(a), c = [...this[n(199)].values()][n(209)]((e) => e.x === r.x && e.y === r.y);
		if (!c[n(189)]) {
			this[n(185)]().deaths[n(221)]({
				textId: r.id,
				x: r.x,
				y: r.y,
				named: s
			});
			return;
		}
		let l = c[n(204)]((e) => e[n(230)] === c[0]?.boss) ? c[0] : void 0;
		this[n(203)](s, l, r.id);
	}
	[D(185)]() {
		let e = D;
		if (this[e(241)]) return this[e(241)];
		let t = {
			deaths: [],
			removed: []
		};
		return this[e(241)] = t, queueMicrotask(() => {
			let n = e;
			this.frame === t && (this[n(241)] = void 0, this[n(237)](t));
		}), t;
	}
	[D(237)]({ deaths: e, removed: t }) {
		let n = D;
		if (!e.length) return;
		let { up: r, down: i } = this[n(234)].session.getSnapshot().scale, a = Math.ceil(oe * r / i) || oe, o = (e, t) => Math[n(210)](t.x - e.x) <= a && Math[n(210)](t.y - e.y) <= a;
		for (let r of e) {
			let e = t[n(209)]((e) => o(r, e)), i = e[n(204)]((t) => t[n(230)] === e[0]?.[n(230)]) ? e[0] : void 0;
			i && t[n(195)](t.indexOf(i), 1), this[n(203)](r[n(233)], i, r.textId);
		}
	}
	[D(203)](e, t, n) {
		let r = D, i = e ?? t?.[r(230)];
		if (!i) return;
		let a = t?.[r(230)] === i ? t : void 0;
		a && this[r(199)].get(a.id) === a && this.labels[r(242)](a.id);
		let o = this[r(184)](), s = this[r(193)].get(i.key);
		!a && s !== void 0 && o - s < 1e4 || (this[r(193)][r(205)](i.key, o), this[r(225)](Object[r(215)]({
			boss: i,
			nameColor: a?.[r(219)],
			...a ? { tagId: a.id } : {},
			textId: n
		})));
	}
}, k = le;
(function(e, t) {
	let n = le, r = e();
	for (;;) try {
		if (-parseInt(n(488)) / 1 * (parseInt(n(470)) / 2) + parseInt(n(466)) / 3 + parseInt(n(458)) / 4 * (-parseInt(n(468)) / 5) + -parseInt(n(477)) / 6 + parseInt(n(469)) / 7 * (-parseInt(n(462)) / 8) + -parseInt(n(486)) / 9 + parseInt(n(459)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(M, 557246);
function le(e, t) {
	return e -= 457, M()[e];
}
var A = [
	"white",
	k(485),
	k(474),
	k(465),
	k(479),
	"yellow",
	k(472),
	k(484),
	"arcane knowledge",
	"arcane power",
	k(460),
	"arcane creation"
];
function ue(e) {
	let t = k;
	return t(482) + e[t(476)](/ /g, "_");
}
function de(t) {
	let n = k;
	return new Set([e[n(487)], e[n(481)]][n(457)](t));
}
function j(e, t, n) {
	let r = k;
	return !T(e) || re(e, n[r(467)])[r(480)](w(t));
}
function fe(e, t, n, r) {
	let i = k;
	if (j(t, n.area, r)) return n[i(478)] ? {
		...e,
		ordinal: n[i(478)]
	} : {
		...e,
		areas: [n[i(475)]]
	};
}
function pe(e, t) {
	return g(e, t) ? void 0 : e.spawns;
}
function me(e, t, n) {
	let r = k;
	return t ? j(e, t, n) : !T(e) || !!e[r(471)]?.every((t) => j(e, t.area, n));
}
function M() {
	let e = /* @__PURE__ */ "HarmonyName.webhook_url_.nameColor.blue.black.9178398gKrrcH.UnfriendlyName.1094448ZPzbOy.map.99548NSyBRO.27020010aaskFG.arcane life.enabled.344orISia.name.hostileNameOnly.red.2931798CfVgDJ.enabledAreaOptions.35FExYiR.71526zRsLbB.2FJRvju.spawns.cyan.key.green.area.replace.2365008cwzKnI.ordinal.purple.has".split(".");
	return M = function() {
		return e;
	}, M();
}
function he(e, t, n, r) {
	let i = k, { boss: a } = e, { area: o } = t;
	if (!n[i(461)] || n.disabledBosses.has(a[i(473)]) || a[i(464)] && !r[i(480)](e[i(483)])) return;
	if (o ? !j(a, o, n) : T(a)) {
		let e = a[i(471)]?.some((e) => j(a, e[i(475)], n));
		if (o || !e) return;
	}
	let s = {
		boss: a[i(463)],
		realm: t.realm,
		areas: [],
		character: n.character
	}, c = g(a, o);
	return c ? fe(s, a, c, n) : s;
}
function ge(e, t, n) {
	return n[e] ?? t;
}
//#endregion
//#region packages/plugin-auto-marker/src/choice-prompt.ts
function _e(e, t) {
	return e -= 381, ye()[e];
}
(function(e, t) {
	let n = _e, r = e();
	for (;;) try {
		if (-parseInt(n(381)) / 1 + parseInt(n(391)) / 2 * (-parseInt(n(385)) / 3) + -parseInt(n(382)) / 4 + -parseInt(n(393)) / 5 + parseInt(n(390)) / 6 * (-parseInt(n(383)) / 7) + parseInt(n(392)) / 8 + parseInt(n(389)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(ye, 737104);
function ve({ toaster: e, durationMs: t, content: n, settle: r }) {
	let i = _e, a = !1, o, s = (t) => {
		let n = _e;
		a || (a = !0, r(t), o && e[n(388)](o));
	};
	return o = e[i(386)]({
		type: i(384),
		title: "",
		duration: t,
		meta: n((e) => s(e)),
		onStatusChange: ({ status: e }) => {
			e !== i(387) && s();
		}
	}), () => s();
}
function ye() {
	let e = [
		"4465920DAjnnm",
		"1408504XfKAiK",
		"4227784jgxfgc",
		"148407ycGSDW",
		"info",
		"63vmXADB",
		"toast",
		"visible",
		"toastDismiss",
		"49492467LsFvMF",
		"342HnlMbb",
		"89628kXxlFw",
		"5969008wEOQtF"
	];
	return ye = function() {
		return e;
	}, ye();
}
//#endregion
//#region packages/plugin-auto-marker/src/kills.ts
(function(e, t) {
	let n = xe, r = e();
	for (;;) try {
		if (-parseInt(n(231)) / 1 + -parseInt(n(219)) / 2 * (parseInt(n(221)) / 3) + -parseInt(n(217)) / 4 + parseInt(n(225)) / 5 * (parseInt(n(234)) / 6) + -parseInt(n(232)) / 7 * (parseInt(n(233)) / 8) + -parseInt(n(223)) / 9 + parseInt(n(227)) / 10 * (parseInt(n(228)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(P, 658559);
var N = /* @__PURE__ */ new Set();
function be(e) {
	let t = xe, n = (t) => e(t);
	return N[t(230)](n), () => N[t(226)](n);
}
function xe(e, t) {
	return e -= 217, P()[e];
}
function P() {
	let e = [
		"areas",
		"305QSNOjT",
		"delete",
		"10NuPgVI",
		"34662430JizgdT",
		"freeze",
		"add",
		"435586JejaKI",
		"3182879YVqUgh",
		"8chlXHj",
		"1722VPacoa",
		"2816980ZhmdGS",
		"error",
		"114238TNOsgv",
		"Auto Marker kill subscriber failed",
		"3byTfHX",
		"has",
		"7725879LdAaVi"
	];
	return P = function() {
		return e;
	}, P();
}
function Se(e) {
	let t = xe, n = Object[t(229)]({
		...e,
		areas: Object[t(229)]([...e[t(224)]])
	});
	for (let e of [...N]) if (N[t(222)](e)) try {
		e(n);
	} catch (e) {
		console[t(218)](t(220), e);
	}
}
//#endregion
//#region packages/plugin-auto-marker/src/camps.ts
var F = Ce;
(function(e, t) {
	let n = Ce, r = e();
	for (;;) try {
		if (-parseInt(n(479)) / 1 + parseInt(n(470)) / 2 * (parseInt(n(474)) / 3) + parseInt(n(483)) / 4 * (parseInt(n(466)) / 5) + parseInt(n(478)) / 6 + -parseInt(n(476)) / 7 * (parseInt(n(477)) / 8) + -parseInt(n(464)) / 9 * (parseInt(n(465)) / 10) + -parseInt(n(471)) / 11 * (-parseInt(n(473)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(I, 877480);
function Ce(e, t) {
	return e -= 464, I()[e];
}
var we = (e, t) => e.realm === t[F(475)] && e[F(469)][F(481)]() === t.boss[F(481)]();
function Te(e, t) {
	let n = F, r = e.filter((e) => !we(e, t));
	return r[n(472)] < e[n(472)] ? r : [...e, t];
}
function I() {
	let e = [
		"10206hdVAbF",
		"realm",
		"7lsDQfa",
		"5687128aNBHQn",
		"6381204PhfThS",
		"272086ziZIkc",
		"some",
		"toLowerCase",
		"name",
		"12uqGHUu",
		"412677yNpeTx",
		"190pBaZoJ",
		"1600595NWhCBI",
		"sort",
		"add",
		"boss",
		"320xIYRGO",
		"12067cvvwAJ",
		"length",
		"1788khNweQ"
	];
	return I = function() {
		return e;
	}, I();
}
function Ee(e, t) {
	let n = F, r = /* @__PURE__ */ new Set();
	for (let i of e) i.camps[n(480)]((e) => we(e, t)) && r[n(468)](i[n(482)]);
	return [...r][n(467)]((e, t) => e.localeCompare(t));
}
//#endregion
//#region packages/plugin-auto-marker/src/kill-log.ts
var L = De;
function De(e, t) {
	return e -= 251, z()[e];
}
(function(e, t) {
	let n = De, r = e();
	for (;;) try {
		if (-parseInt(n(285)) / 1 * (-parseInt(n(270)) / 2) + parseInt(n(262)) / 3 * (parseInt(n(276)) / 4) + -parseInt(n(269)) / 5 + parseInt(n(268)) / 6 + -parseInt(n(251)) / 7 + parseInt(n(256)) / 8 + -parseInt(n(289)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(z, 603352);
var Oe = 1440 * 6e4, R = (e, t) => e.trim()[L(281)]() === t[L(264)]()[L(281)]();
function ke(e, t) {
	let n = L;
	return !R(e.boss, t[n(254)]) || Math[n(282)](e.at - t.at) > 3e4 || e.realm !== n(260) && t.realm !== n(260) && !R(e.realm, t[n(267)]) ? !1 : e.tagId !== void 0 && t[n(278)] !== void 0 ? e[n(278)] === t[n(278)] : e.textId !== void 0 && t[n(257)] !== void 0 ? e[n(257)] === t[n(257)] : e[n(271)][n(277)] && t.areas[n(277)] && !e.areas[n(272)]((e) => t.areas[n(272)]((t) => R(e, t))) ? !1 : !e.ordinal || !t[n(252)] || R(e[n(252)], t[n(252)]);
}
function z() {
	let e = /* @__PURE__ */ "now. ago.realm.677346nAAeaT.911765mBjTKZ.326hmSLIA.areas.some.slice.shared.nextId.1299476JgQhDm.length.tagId.map.floor.toLowerCase.abs.s ago.filter.2819yAQkyq.m ago.forgetAllies.just now.5931198fkfAhN.582449NNtdYk.ordinal.own.boss.min.5045416AwIrUY.textId.allies.sort.unknown.find.3BINcAk.entries.trim".split(".");
	return z = function() {
		return e;
	}, z();
}
function Ae(e, t) {
	let n = [...e];
	for (let e of t) e && !n.some((t) => R(t, e)) && n.push(e);
	return n;
}
function je(e) {
	let t = L, { own: n } = e;
	return e.allies[t(284)]((e) => !n || !R(e, n));
}
var Me = class {
	[L(265)];
	[L(263)] = [];
	[L(275)] = 0;
	constructor(e = Date[L(265)]) {
		let t = L;
		this[t(265)] = e;
	}
	add(e, t) {
		let n = L, r = this[n(265)](), i = {
			...e,
			at: Math[n(255)](e.at, r)
		}, a = n(253) in t ? t[n(253)] : void 0, o = n(258) in t ? t[n(258)] : [], s = this[n(263)][n(261)]((e) => ke(e, i)), c = s?.ordinal ?? i[n(252)], l = s?.[n(278)] ?? i.tagId, u = s?.[n(257)] ?? i[n(257)], d = s?.[n(253)] || a || s?.[n(253)], f = {
			id: s?.id ?? ++this[n(275)],
			boss: s?.[n(254)] ?? i.boss,
			realm: s && s.realm !== "unknown" ? s[n(267)] : i.realm,
			areas: s?.areas[n(277)] ? s[n(271)] : [...i[n(271)]],
			at: s?.at ?? i.at,
			...c ? { ordinal: c } : {},
			...l === void 0 ? {} : { tagId: l },
			...u === void 0 ? {} : { textId: u },
			...d === void 0 ? {} : { own: d },
			allies: Ae(s?.allies ?? [], o)
		};
		this[n(263)] = [...this[n(263)][n(284)]((e) => e !== s), f][n(284)]((e) => r - e.at <= Oe)[n(259)]((e, t) => t.at - e.at)[n(273)](0, 100);
	}
	[L(287)]() {
		let e = L;
		this[e(263)] = this[e(263)].flatMap((t) => t[e(253)] === void 0 ? [] : [{
			...t,
			allies: []
		}]);
	}
	[L(274)]() {
		let e = L, t = this[e(265)]();
		return this.entries.filter((e) => t - e.at <= Oe)[e(279)]((e) => {
			let { id: t, own: n, allies: r, ...i } = e;
			return {
				...i,
				by: [...n ? [n] : [], ...je(e)]
			};
		});
	}
};
function Ne(e, t) {
	let n = L, r = Math.max(0, Math[n(280)]((t - e) / 1e3));
	if (r < 5) return n(288);
	if (r < 60) return r + n(283);
	let i = Math[n(280)](r / 60);
	if (i < 60) return i + n(286);
	let a = i % 60;
	return Math.floor(i / 60) + "h" + (a ? " " + a + "m" : "") + n(266);
}
//#endregion
//#region packages/plugin-auto-marker/src/board.svelte.ts
var B = Fe;
(function(e, t) {
	let n = Fe, r = e();
	for (;;) try {
		if (parseInt(n(357)) / 1 * (parseInt(n(337)) / 2) + parseInt(n(353)) / 3 + -parseInt(n(318)) / 4 * (parseInt(n(364)) / 5) + -parseInt(n(354)) / 6 * (parseInt(n(358)) / 7) + -parseInt(n(319)) / 8 * (-parseInt(n(361)) / 9) + parseInt(n(338)) / 10 * (-parseInt(n(320)) / 11) + -parseInt(n(327)) / 12 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(V, 596960);
function V() {
	let e = /* @__PURE__ */ "loadingIcons.forgetAllies.sharedKills.campListeners.kills.find.add.shared.toggle.1506612TVdREu.2112654HmssQu.state.has.9KIrGSe.7VbYHin.addAllyKills.Auto Marker camp subscriber failed.9RnIArd.delete.flatMap.195SzYKrS.3528AcyhmM.4542856SfZYSZ.11uLWiWQ.name.setCamps.get.error.camps.fromEntries.12525576gaDHyG.ownRealm.string.length.set.freeze.log.loadIcons.@duplicis/plugin-auth.entries.249598lZBoVs.1659870YoGiaN.allyCamps.icons.forgetAllyKills.logOwnKills.setAllyCamps".split(".");
	return V = function() {
		return e;
	}, V();
}
var Pe = class {
	#e = c[B(355)]();
	get [B(328)]() {
		return c[B(323)](this.#e);
	}
	set [B(328)](e) {
		c[B(331)](this.#e, e, !0);
	}
	#t = c[B(355)]([]);
	get [B(325)]() {
		return c[B(323)](this.#t);
	}
	set camps(e) {
		c.set(this.#t, e);
	}
	#n = c.state(/* @__PURE__ */ new Map());
	get [B(339)]() {
		return c[B(323)](this.#n);
	}
	set [B(339)](e) {
		c[B(331)](this.#n, e);
	}
	#r = c.state([]);
	get kills() {
		return c[B(323)](this.#r);
	}
	set [B(348)](e) {
		c[B(331)](this.#r, e);
	}
	#i = c[B(355)]({});
	get [B(340)]() {
		return c[B(323)](this.#i);
	}
	set [B(340)](e) {
		c[B(331)](this.#i, e);
	}
	campListeners = /* @__PURE__ */ new Set();
	log = new Me();
	[B(344)];
	setRealm(e) {
		let t = B;
		this[t(328)] = A[t(349)]((t) => t === e);
	}
	[B(352)](e) {
		let t = B;
		this[t(322)](Te(this[t(325)], e));
	}
	setCamps(e) {
		let t = B;
		this.camps = Object[t(332)]([...e]);
		for (let e of [...this[t(347)]]) if (this[t(347)][t(356)](e)) try {
			e(this.camps);
		} catch (e) {
			console[t(324)](t(360), e);
		}
	}
	[B(343)](e, t) {
		let n = B;
		if (!t?.[n(325)][n(330)] && !this[n(339)].has(e)) return;
		let r = new Map(this[n(339)]);
		t?.[n(325)][n(330)] ? r[n(331)](e, {
			name: t[n(321)],
			camps: [...t.camps]
		}) : r[n(362)](e), this[n(339)] = r;
	}
	[B(342)](e) {
		return be((t) => {
			let n = Fe;
			this[n(333)][n(350)](t, { own: e() }), this[n(348)] = this[n(333)][n(336)];
		});
	}
	[B(359)](e) {
		let t = B;
		for (let { by: n, ...r } of e) this.log[t(350)](r, { allies: n });
		this.kills = this.log[t(336)];
	}
	forgetAllyKills() {
		let e = B;
		this[e(333)][e(345)](), this[e(348)] = this[e(333)][e(336)];
	}
	[B(346)]() {
		let e = B;
		return this.log[e(351)]();
	}
	[B(334)]() {
		let e = B;
		return this[e(344)] ??= (async () => {
			let t = e;
			try {
				let e = (await import(t(335))).realmIcons;
				this[t(340)] = Object[t(326)](A[t(363)]((n) => {
					let r = t, i = e?.[n];
					return typeof i === r(329) ? [[n, i]] : [];
				}));
			} catch {}
		})(), this[e(344)];
	}
};
function Fe(e, t) {
	return e -= 318, V()[e];
}
var H = new Pe();
function Ie(e) {
	let t = B, n = (t) => e(t);
	H[t(347)][t(350)](n);
	try {
		n(H[t(325)]);
	} catch (e) {
		throw H[t(347)][t(362)](n), e;
	}
	return () => H[t(347)][t(362)](n);
}
function Le(e, t) {
	H.setAllyCamps(e, t);
}
function Re(e) {
	H[B(359)](e);
}
function ze() {
	return H.sharedKills();
}
function Be() {
	H[B(341)]();
}
//#endregion
//#region packages/plugin-auto-marker/src/ChoicePrompt.svelte
var U = Ge;
(function(e, t) {
	for (var n = Ge, r = e();;) try {
		if (-parseInt(n(236)) / 1 * (-parseInt(n(238)) / 2) + -parseInt(n(254)) / 3 * (parseInt(n(245)) / 4) + parseInt(n(252)) / 5 + parseInt(n(250)) / 6 * (-parseInt(n(248)) / 7) + parseInt(n(235)) / 8 + parseInt(n(243)) / 9 * (parseInt(n(239)) / 10) + -parseInt(n(265)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(W, 220585);
function W() {
	var e = /* @__PURE__ */ "choices.question.set_attribute.delegated.onChoose.delegate.reset.5218774LluWhm.2620952liwrkl.1NZBkIG.svelte-6k4dnz.232088vCOVKi.15090vIKJvs.detail.click.append_styles.1503lhpIGP.set_text.59304dOqiTm.each.template_effect.438683TMgmtU.from_html.12CMOHxg.<div class=\"prompt svelte-6k4dnz\" role=\"group\"><p class=\"question svelte-6k4dnz\"> </p> <p class=\"detail svelte-6k4dnz\"> </p> <div class=\"choices svelte-6k4dnz\"></div></div>.919975xRxqtg.child.12dNBqpZ.pop.append.sibling".split(".");
	return W = function() {
		return e;
	}, W();
}
var Ve = c.from_html("<button type=\"button\" class=\"svelte-6k4dnz\"> </button>"), He = c[U(249)](U(251)), Ue = {
	hash: U(237),
	code: ".prompt.svelte-6k4dnz {display:flex;flex-direction:column;gap:0.25rem;font-size:0.875rem;}.question.svelte-6k4dnz {font-weight:600;}.detail.svelte-6k4dnz {font-size:0.75rem;opacity:0.8;}.choices.svelte-6k4dnz {display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.25rem;}button.svelte-6k4dnz {flex:1 1 auto;cursor:pointer;border-radius:0.375rem;padding:0.25rem 0.75rem;background:var(--color-primary-500);color:var(--color-primary-contrast-500);font-weight:600;white-space:nowrap;}button.svelte-6k4dnz:hover {background:var(--color-primary-600);}button.svelte-6k4dnz:focus-visible {outline:2px solid var(--color-primary-300);outline-offset:2px;}"
};
function We(e, t) {
	var n = U;
	c.push(t, !0), c[n(242)](e, Ue);
	var r = He(), i = c[n(253)](r), a = c[n(253)](i, !0);
	c.reset(i);
	var o = c[n(257)](i, 2), s = c[n(253)](o, !0);
	c.reset(o);
	var l = c[n(257)](o, 2);
	c[n(246)](l, 20, () => t[n(258)], (e) => e, (e, r) => {
		var i = n, a = Ve(), o = c[i(253)](a, !0);
		c[i(264)](a), c.template_effect(() => c[i(244)](o, r)), c[i(261)](i(241), a, () => t[i(262)](r)), c.append(e, a);
	}), c[n(264)](l), c[n(264)](r), c[n(247)](() => {
		var e = n;
		c[e(260)](r, "aria-label", t[e(259)]), c.set_text(a, t[e(259)]), c[e(244)](s, t[e(240)]);
	}), c[n(256)](e, r), c[n(255)]();
}
function Ge(e, t) {
	return e -= 235, W()[e];
}
c[U(263)]([U(241)]);
//#endregion
//#region packages/plugin-auto-marker/src/Icon.svelte
var Ke = Je;
function qe() {
	var e = [
		"append",
		"1544841BnYtCw",
		"4395575DoLahT",
		"8QKTcIJ",
		"4928YabMMY",
		"1111sLwJaL",
		"481074sIElod",
		"<div class=\"sidebar-icon\" role=\"img\" aria-label=\"Auto Marker\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" height=\"32px\" width=\"32px\"><path d=\"M5 15H3v4c0 1.1.9 2 2 2h4v-2H5zM5 5h4V3H5c-1.1 0-2 .9-2 2v4h2zm14-2h-4v2h4v4h2V5c0-1.1-.9-2-2-2m0 16h-4v2h4c1.1 0 2-.9 2-2v-4h-2zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4s4-1.79 4-4s-1.79-4-4-4m0 6c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2\"></path></svg></div>",
		"475980joRwaY",
		"9wYryjw",
		"841202PUiJgr",
		"57270NWwxbs",
		"7404klPgAj",
		"from_html"
	];
	return qe = function() {
		return e;
	}, qe();
}
(function(e, t) {
	for (var n = Je, r = e();;) try {
		if (parseInt(n(271)) / 1 + -parseInt(n(275)) / 2 + parseInt(n(274)) / 3 * (-parseInt(n(273)) / 4) + parseInt(n(267)) / 5 + parseInt(n(263)) / 6 * (-parseInt(n(269)) / 7) + parseInt(n(268)) / 8 * (parseInt(n(266)) / 9) + parseInt(n(276)) / 10 * (parseInt(n(270)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(qe, 463943);
function Je(e, t) {
	return e -= 263, qe()[e];
}
var Ye = c[Ke(264)](Ke(272));
function Xe(e) {
	var t = Ke, n = Ye();
	c[t(265)](e, n);
}
//#endregion
//#region packages/plugin-auto-marker/src/webhook.ts
function G(e, t) {
	return e -= 291, q()[e];
}
var K = G;
(function(e, t) {
	let n = G, r = e();
	for (;;) try {
		if (parseInt(n(321)) / 1 * (parseInt(n(323)) / 2) + parseInt(n(301)) / 3 * (-parseInt(n(317)) / 4) + parseInt(n(326)) / 5 + -parseInt(n(295)) / 6 * (-parseInt(n(328)) / 7) + -parseInt(n(304)) / 8 * (-parseInt(n(311)) / 9) + parseInt(n(320)) / 10 * (parseInt(n(322)) / 11) + -parseInt(n(299)) / 12 * (parseInt(n(291)) / 13) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(q, 913810);
function q() {
	let e = /* @__PURE__ */ "11472bgswTF.bind. killed .273704AlUwSk.name.character.invalid.an unknown realm.toUpperCase.realm.297jSqRkD.empty.POST.charAt.unknown.\\$&.724bMiTsa.toLowerCase.trim.60uRFToV.10243VQqpXB.951841ETBXWw.352hKeIoc.Second.First.9030710yKyXrU.replace.7qUskFP.function.13AqqyoG.stringify.slice.status.898842bCzBnU.characterName.fetch.valid.45611736DRyqjq. was killed ".split(".");
	return q = function() {
		return e;
	}, q();
}
var Ze = /^https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/api(?:\/v\d{1,2})?\/webhooks\/(\d{17,20})\/([\w-]{50,100})\/?(?:\?thread_id=(\d{17,20}))?$/;
function Qe(e) {
	let t = G, n = e.trim();
	if (!n) return { status: t(312) };
	let r = Ze.exec(n);
	if (!r) return { status: t(307) };
	let [, i, a, o] = r, s = "https://discord.com/api/webhooks/" + i + "/" + a;
	return {
		status: t(298),
		url: o ? s + "?thread_id=" + o : s
	};
}
function J(e) {
	let t = G;
	return e === t(315) ? "Unknown" : e[t(327)](/\b\w/g, (e) => e[t(309)]());
}
function $e(e) {
	let t = G;
	return e === t(315) ? t(308) : e + " realm";
}
function et(e, t) {
	let n = G, r = t?.[n(296)];
	if (typeof r === n(329)) return r(e);
	let i = e[n(327)](/\*/g, "")[n(319)]()[n(327)](/!+$/, "")[n(319)]();
	return i[n(314)](0)[n(309)]() + i[n(293)](1)[n(318)]();
}
function tt(e) {
	let t = G;
	return e[t(327)](/[\\*_~`|>#[\]()-]/g, t(316));
}
K(325), K(324);
function nt(e) {
	return v(e);
}
function rt(e, t = {}) {
	let n = K, r = "**" + tt(t[n(305)] ?? nt(e)) + "**", i = e[n(306)] ? tt(e[n(306)]) : void 0;
	if (t.includeRealm === !1) return i ? i + n(303) + r : r;
	let a = "on " + $e(e[n(310)]);
	return i ? i + n(303) + r + " " + a + "." : r + n(300) + a + ".";
}
function it(e) {
	let t = K;
	return nt(e) + " marked as killed on " + $e(e[t(310)]) + ".";
}
var at = class extends Error {
	status;
	constructor(e) {
		let t = K;
		super(e ? "Discord responded with HTTP " + e + "." : "Discord could not be reached."), this[t(294)] = e;
	}
};
async function ot(e, t, n = globalThis[K(297)][K(302)](globalThis)) {
	let r = K, i;
	try {
		i = await n(e, {
			method: r(313),
			headers: { "Content-Type": "application/json" },
			body: JSON[r(292)]({
				content: t,
				allowed_mentions: { parse: [] }
			})
		});
	} catch {
		throw new at();
	}
	if (!i.ok) throw new at(i[r(294)]);
}
//#endregion
//#region packages/plugin-auto-marker/src/Menu.svelte
var Y = X;
(function(e, t) {
	for (var n = X, r = e();;) try {
		if (-parseInt(n(287)) / 1 * (-parseInt(n(157)) / 2) + -parseInt(n(222)) / 3 * (parseInt(n(170)) / 4) + -parseInt(n(277)) / 5 * (parseInt(n(269)) / 6) + parseInt(n(251)) / 7 * (parseInt(n(165)) / 8) + parseInt(n(229)) / 9 * (parseInt(n(263)) / 10) + -parseInt(n(158)) / 11 * (-parseInt(n(198)) / 12) + parseInt(n(197)) / 13 * (-parseInt(n(207)) / 14) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Z, 845768);
function X(e, t) {
	return e -= 154, Z()[e];
}
function Z() {
	var e = [
		"preventDefault",
		"pointerdown",
		"target",
		"4shDmAh",
		"2226488RLjCAX",
		"button",
		"noop",
		"innerWidth",
		"top",
		"filter",
		"min",
		"1304WtDYoT",
		"<p> </p>",
		"from_html",
		"<div class=\"menu svelte-15fxrvt\"><h3 class=\"svelte-15fxrvt\">Camp Marker</h3> <div class=\"frame svelte-15fxrvt\"><div class=\"tabs svelte-15fxrvt\" role=\"tablist\" tabindex=\"-1\" aria-label=\"Realm\"></div> <div class=\"panel svelte-15fxrvt\" role=\"tabpanel\"><ul class=\"boxes svelte-15fxrvt\"></ul> <h3 class=\"svelte-15fxrvt\">Recently Killed Bosses</h3> <!></div></div> <!></div> <div class=\"tip svelte-15fxrvt\" role=\"tooltip\" popover=\"manual\"></div>",
		"box",
		"19408vsCXeE",
		"first_child",
		"style",
		"Plugin",
		".menu.svelte-15fxrvt {display:grid;gap:0.75rem;padding:1rem;overflow-wrap:anywhere;}h3.svelte-15fxrvt {font-weight:600;}.frame.svelte-15fxrvt {overflow:hidden;border:2px solid var(--color-primary-500);border-radius:var(--radius-container, 0.5rem);background:light-dark(var(--color-surface-200), var(--color-surface-800));}\r\n\r\n  /* The eight common realms fill a row; the arcane realms follow below. */.tabs.svelte-15fxrvt {display:grid;grid-template-columns:repeat(8, 1fr);border-bottom:1px solid light-dark(var(--color-surface-400), var(--color-surface-600));}.tabs.svelte-15fxrvt button:where(.svelte-15fxrvt) {display:grid;place-items:center;padding:0.375rem 0;border-bottom:2px solid transparent;cursor:pointer;opacity:0.6;}.tabs.svelte-15fxrvt button:where(.svelte-15fxrvt):hover {opacity:1;}.tabs.svelte-15fxrvt [aria-selected='true']:where(.svelte-15fxrvt) {border-bottom-color:var(--color-primary-500);background:light-dark(var(--color-surface-50), var(--color-surface-950));opacity:1;}.tabs.svelte-15fxrvt img:where(.svelte-15fxrvt),\r\n  .swatch.svelte-15fxrvt {width:1.5rem;height:1.5rem;}.swatch.svelte-15fxrvt {border-radius:50%;}.panel.svelte-15fxrvt {display:grid;gap:0.75rem;padding:0.75rem;}.boxes.svelte-15fxrvt {display:flex;flex-wrap:wrap;gap:0.5rem;}.box.svelte-15fxrvt {display:grid;padding:0.375rem 0.625rem;border:2px solid light-dark(var(--color-surface-400), var(--color-surface-600));border-radius:var(--radius-base, 0.25rem);background:light-dark(var(--color-surface-100), var(--color-surface-900));text-align:left;cursor:pointer;}.box.svelte-15fxrvt:hover {border-color:var(--color-primary-500);}\r\n\r\n  /* Filled while you camp it, ringed in green while an ally does. */.box.own.svelte-15fxrvt {border-color:var(--color-primary-500);background:var(--color-primary-500);color:var(--color-primary-contrast-500);}.box.ally.svelte-15fxrvt {border-color:#4ade80;}button.svelte-15fxrvt:focus-visible {outline:2px solid var(--color-primary-300);outline-offset:-2px;}.detail.svelte-15fxrvt {font-size:0.875em;opacity:0.8;}.tip.svelte-15fxrvt {position:fixed;inset:auto;margin:0;max-width:16rem;padding:0.375rem 0.625rem;border:1px solid light-dark(var(--color-surface-400), var(--color-surface-600));border-radius:var(--radius-base, 0.25rem);background:light-dark(var(--color-surface-50), var(--color-surface-950));color:inherit;font-size:0.875rem;overflow-wrap:anywhere;pointer-events:none;}",
		"svelte-15fxrvt",
		"set",
		"showPopover",
		"rgb(209 209 209)",
		"kills",
		"<button type=\"button\" role=\"tab\" class=\"svelte-15fxrvt\"><!></button>",
		"left",
		"join",
		"derived",
		"template_effect",
		"find",
		"each",
		"anchor",
		"-camps",
		"set_attribute",
		"matches",
		"key",
		"user_effect",
		"<span class=\"swatch svelte-15fxrvt\"></span>",
		"aria-selected",
		":popover-open",
		", camped by ",
		"7306yxuJXR",
		"48sMvZOz",
		"bottom",
		"toLocaleTimeString",
		", killed by ",
		"rgb(216 142 142)",
		"attribute_effect",
		"get",
		" realm",
		"2-digit",
		"6538rapgCG",
		"rgb(217 204 143)",
		"sibling",
		"Auto Marker",
		"ownRealm",
		"allyCamps",
		"allies",
		"querySelector",
		"click",
		"tabindex",
		"getBoundingClientRect",
		"pop",
		"You",
		"realm",
		"<li><button> <span class=\"detail svelte-15fxrvt\"> </span></button></li>",
		"195Hawcop",
		"rgb(127 213 213)",
		"set_text",
		"icons",
		"rgb(131 131 131)",
		"map",
		"set_style",
		"6903EDMCYY",
		":focus-visible",
		"index",
		"event",
		"Escape",
		"values",
		"own",
		"props_id",
		"append_styles",
		"kill:",
		"innerHeight",
		"pointer",
		"now",
		"delegated",
		"currentTarget",
		"numeric",
		"<p class=\"detail svelte-15fxrvt\"> </p>",
		"aria-controls",
		"-tab-",
		"CLASS",
		"reset",
		"No boss kills seen on ",
		"3969VouHdZ",
		"Killed by: ",
		"camps",
		" (you)",
		"bind_this",
		"toggle",
		"<h3 class=\"svelte-15fxrvt\">Killed on an unknown realm</h3> <!>",
		"an ally",
		"keydown",
		"length",
		"window",
		" realm in the last 24 hours.",
		"3170aTRKxJ",
		"<li><button> </button></li>",
		"child",
		"max",
		"focus",
		"aria-labelledby",
		"581958nTzuNz",
		"boss",
		"[aria-selected=\"true\"]",
		"src",
		"append",
		"rgb(187 136 216)",
		"rgb(223 160 160)",
		"rgb(116 116 116)",
		"20eOfMDA",
		"some",
		"<ul class=\"boxes svelte-15fxrvt\"></ul>",
		"rgb(87 193 87)",
		"camp:",
		"state",
		"delegate",
		"abs",
		"indexOf",
		"rgb(211 194 120)",
		"333191ahqHup",
		"contains"
	];
	return Z = function() {
		return e;
	}, Z();
}
var st = c.from_html(Y(221)), ct = c[Y(167)](Y(279)), lt = c[Y(167)]("<img alt=\"\" class=\"svelte-15fxrvt\"/>"), ut = c[Y(167)](Y(193)), dt = c[Y(167)](Y(180)), ft = c[Y(167)](Y(264)), pt = c[Y(167)](Y(245)), mt = c[Y(167)](Y(257), 1), ht = c[Y(167)](Y(166)), gt = c[Y(167)](Y(168), 1), _t = {
	hash: Y(175),
	code: Y(174)
};
function vt(e, t) {
	var n = Y;
	let r = c[n(236)]();
	c.push(t, !0), c[n(237)](e, _t);
	let i = (e, t = c[n(160)]) => {
		var r = n, i = ct();
		c[r(186)](i, 21, t, (e) => e.id, (e, t) => {
			var n = r, i = st(), a = c.child(i);
			c[n(203)](a, (e, t) => ({
				type: n(159),
				class: n(169),
				"aria-label": e,
				...t
			}), [() => v(c[n(204)](t)) + ", " + Ne(c[n(204)](t).at, c[n(204)](f)) + n(201) + ee(c[n(204)](t))[n(182)](", "), () => S(n(238) + c[n(204)](t).id, !0)], void 0, void 0, n(175));
			var o = c[n(265)](a), s = c[n(209)](o), l = c[n(265)](s, !0);
			c[n(249)](s), c[n(249)](a), c[n(249)](i), c.template_effect((e, t) => {
				var r = n;
				c[r(224)](o, (e ?? "") + " "), c[r(224)](l, t);
			}, [() => v(c[n(204)](t)), () => Ne(c[n(204)](t).at, c[n(204)](f))]), c[n(273)](e, i);
		}), c[r(249)](i), c.append(e, i);
	}, a = {
		white: n(178),
		black: n(276),
		green: n(280),
		red: n(202),
		purple: n(274),
		yellow: n(286),
		cyan: n(223),
		blue: "rgb(138 147 216)",
		"arcane knowledge": "rgb(220 220 220)",
		"arcane power": n(226),
		"arcane life": n(275),
		"arcane creation": n(208)
	}, s = c[n(282)](void 0), u = c[n(183)](() => c.get(s) ?? H[n(211)] ?? "white"), d = c[n(282)](void 0), f = c[n(282)](c.proxy(Date[n(241)]()));
	c[n(192)](() => {
		var e = n;
		let t = setInterval(() => c.set(f, Date[e(241)](), !0), 5e3);
		return () => clearInterval(t);
	});
	let p = c.derived(() => h[n(227)]((e) => {
		var t = n;
		let r = {
			boss: e,
			realm: c.get(u)
		};
		return {
			boss: e,
			own: H[t(253)][t(278)]((e) => we(e, r)),
			allies: Ee(H[t(212)][t(234)](), r)
		};
	})), m = c.derived(() => H[n(179)].filter((e) => c[n(204)](f) - e.at <= Oe)), g = c[n(183)](() => c[n(204)](m)[n(163)]((e) => e[n(220)] === c.get(u))), _ = c.derived(() => c.get(m)[n(163)]((e) => e.realm === "unknown")), y = c[n(282)](void 0), b = c[n(282)](void 0), x = c[n(183)](() => {
		var e = n;
		if (!c[e(204)](y)) return [];
		let t = c[e(204)](p)[e(185)](({ boss: t }) => c[e(204)](y)[e(191)] === e(281) + t);
		if (t) {
			let n = [...t[e(235)] ? [e(219)] : [], ...t[e(213)]];
			return n[e(260)] ? ["Camping: " + n[e(182)](", ")] : [];
		}
		let r = c.get(m).find((t) => c[e(204)](y)[e(191)] === e(238) + t.id);
		return r ? [e(252) + ee(r)[e(182)](", "), new Date(r.at)[e(200)]([], {
			hour: e(244),
			minute: e(206)
		})] : [];
	});
	function ee(e) {
		var t = n;
		let r = [...e[t(235)] === void 0 ? [] : [e[t(235)] ? e[t(235)] + t(254) : t(219)], ...je(e)];
		return r[t(260)] ? r : [t(258)];
	}
	c[n(192)](() => {
		var e = n;
		let t = c.get(y)?.anchor;
		if (!c.get(b) || !t || !c.get(x).length) return;
		c[e(204)](b).matches(":popover-open") || c[e(204)](b)[e(177)]();
		let r = t[e(217)](), { offsetWidth: i, offsetHeight: a } = c.get(b), o = Math[e(164)](r[e(181)], window[e(161)] - i - 4), s = r[e(199)] + 4, l = s + a > window[e(239)] ? r[e(162)] - a - 4 : s;
		c[e(204)](b)[e(172)][e(181)] = Math[e(266)](4, o) + "px", c[e(204)](b).style[e(162)] = Math.max(4, l) + "px";
	}), c.user_effect(() => {
		var e = n;
		!c[e(204)](x)[e(260)] && c[e(204)](b)?.[e(190)](e(195)) && c.get(b).hidePopover();
	});
	function S(e, t = !1) {
		let n = (t, n) => {
			var r = X;
			let i = t.currentTarget;
			c[r(176)](y, {
				key: e,
				anchor: i,
				top: i[r(217)]()[r(162)],
				by: n
			});
		};
		return {
			onpointerenter: (t) => {
				var r = X;
				c[r(204)](y)?.key !== e && n(t, r(240));
			},
			onpointerleave: () => {
				var t = X;
				c[t(204)](y)?.[t(191)] === e && c[t(204)](y).by === "pointer" && c[t(176)](y, void 0);
			},
			onfocus: (e) => {
				var t = X;
				e[t(243)][t(190)](t(230)) && n(e, t(267));
			},
			onblur: () => {
				var t = X;
				c[t(204)](y)?.[t(191)] === e && c[t(204)](y).by === t(267) && c[t(176)](y, void 0);
			},
			...t ? { onclick: (t) => {
				var r = X;
				c.get(y)?.key === e && c.get(y).by === "click" ? c.set(y, void 0) : n(t, r(215));
			} } : {}
		};
	}
	function C(e) {
		var t = n;
		c.set(y, void 0), c[t(176)](s, e, !0);
	}
	async function te(e) {
		var t = n;
		let r = A[t(285)](c.get(u)), i = {
			ArrowRight: (r + 1) % A.length,
			ArrowLeft: (r + A[t(260)] - 1) % A.length,
			Home: 0,
			End: A[t(260)] - 1
		}[e[t(191)]];
		i !== void 0 && (e[t(154)](), C(A[i]), await o(), c[t(204)](d)?.[t(214)](t(271))?.[t(267)]());
	}
	c.event("scroll", c[n(261)], () => {
		var e = n;
		c.get(y) && Math[e(284)](c[e(204)](y)[e(187)][e(217)]()[e(162)] - c[e(204)](y)[e(162)]) > 1 && c[e(176)](y, void 0);
	}, !0), c[n(232)](n(155), c[n(261)], (e) => {
		var t = n;
		c[t(204)](y)?.by === t(215) && !c[t(204)](y)[t(187)][t(288)](e[t(156)]) && c[t(176)](y, void 0);
	}, !0), c[n(232)](n(259), c[n(261)], (e) => {
		var t = n;
		e[t(191)] === t(233) && c[t(176)](y, void 0);
	}, !0), l(e, {
		get plugin() {
			return t[n(173)];
		},
		title: n(210),
		children: (e, t) => {
			var o = n, s = gt(), l = c[o(171)](s), f = c.child(l), m = c[o(209)](f, 2), h = c[o(265)](m);
			c[o(186)](h, 20, () => A, (e) => e, (e, t) => {
				var n = o, i = dt(), s = c[n(265)](i), l = (e) => {
					var r = n, i = lt();
					c.template_effect(() => c.set_attribute(i, r(272), H[r(225)][t])), c[r(273)](e, i);
				}, d = (e) => {
					var r = n, i = ut();
					let o;
					c[r(184)](() => o = c[r(228)](i, "", o, { background: a[t] })), c[r(273)](e, i);
				};
				c.if(s, (e) => {
					H[n(225)][t] ? e(l) : e(d, -1);
				}), c[n(249)](i), c[n(184)]((e, a, o) => {
					var s = n;
					c[s(189)](i, "id", e), c[s(189)](i, s(246), r + "-panel"), c.set_attribute(i, s(194), t === c[s(204)](u)), c[s(189)](i, "aria-label", a), c[s(189)](i, "title", o), c[s(189)](i, s(216), t === c.get(u) ? 0 : -1);
				}, [
					() => r + "-tab-" + A[n(285)](t),
					() => J(t) + n(205),
					() => "" + J(t) + (t === H.ownRealm ? " (yours)" : "")
				]), c[n(242)](n(215), i, () => C(t)), c[n(273)](e, i);
			}), c[o(249)](h), c[o(255)](h, (e) => c[o(176)](d, e), () => c.get(d));
			var v = c[o(209)](h, 2), y = c[o(265)](v);
			c[o(186)](y, 21, () => c[o(204)](p), (e) => e.boss, (e, t) => {
				var n = o, r = ft(), i = c[n(265)](r), a = () => H[n(256)]({
					boss: c[n(204)](t)[n(270)],
					realm: c[n(204)](u)
				});
				c[n(203)](i, (e, r) => ({
					type: n(159),
					class: n(169),
					"aria-pressed": c[n(204)](t).own,
					"aria-label": e,
					onclick: a,
					...r,
					[c[n(248)]]: {
						own: c[n(204)](t)[n(235)],
						ally: c[n(204)](t)[n(213)][n(260)] > 0
					}
				}), [() => c.get(t)[n(213)][n(260)] ? c.get(t)[n(270)] + n(196) + c[n(204)](t)[n(213)].join(", ") : c.get(t)[n(270)], () => S(n(281) + c[n(204)](t)[n(270)])], void 0, void 0, n(175));
				var s = c[n(265)](i, !0);
				c[n(249)](i), c[n(249)](r), c.template_effect(() => c[n(224)](s, c[n(204)](t)[n(270)])), c[n(273)](e, r);
			}), c.reset(y);
			var ee = c.sibling(y, 4), w = (e) => {
				var t = o;
				i(e, () => c[t(204)](g));
			}, ne = (e) => {
				var t = o, n = pt(), r = c[t(265)](n);
				c[t(249)](n), c[t(184)](() => c.set_text(r, t(250) + (c.get(u) ?? "") + t(262))), c[t(273)](e, n);
			};
			c.if(ee, (e) => {
				var t = o;
				c[t(204)](g)[t(260)] ? e(w) : e(ne, -1);
			}), c[o(249)](v), c[o(249)](m);
			var T = c[o(209)](m, 2), re = (e) => {
				var t = o, n = mt(), r = c[t(209)](c.first_child(n), 2);
				i(r, () => c[t(204)](_)), c[t(273)](e, n);
			};
			c.if(T, (e) => {
				c[o(204)](_).length && e(re);
			}), c[o(249)](l);
			var E = c.sibling(l, 2);
			c[o(186)](E, 21, () => c[o(204)](x), c[o(231)], (e, t) => {
				var n = o, r = ht(), i = c[n(265)](r, !0);
				c[n(249)](r), c.template_effect(() => c[n(224)](i, c[n(204)](t))), c.append(e, r);
			}), c.reset(E), c[o(255)](E, (e) => c[o(176)](b, e), () => c[o(204)](b)), c[o(184)]((e) => {
				var t = o;
				c.set_attribute(f, "id", r + t(188)), c[t(189)](v, "id", r + "-panel"), c.set_attribute(v, t(268), e), c[t(189)](y, "aria-labelledby", r + t(188));
			}, [() => r + o(247) + A[o(285)](c[o(204)](u))]), c[o(242)](o(259), h, te), c[o(273)](e, s);
		},
		$$slots: { default: !0 }
	}), c[n(218)]();
}
c[Y(283)]([Y(259), Y(215)]);
//#endregion
//#region packages/plugin-auto-marker/src/plugin.ts
var Q = yt;
(function(e, t) {
	let n = yt, r = e();
	for (;;) try {
		if (-parseInt(n(548)) / 1 + -parseInt(n(507)) / 2 * (parseInt(n(511)) / 3) + -parseInt(n(551)) / 4 + -parseInt(n(557)) / 5 + parseInt(n(487)) / 6 * (-parseInt(n(508)) / 7) + -parseInt(n(602)) / 8 * (-parseInt(n(540)) / 9) + parseInt(n(572)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Dt, 759065);
function yt(e, t) {
	return e -= 475, Dt()[e];
}
var bt = [
	Q(533),
	"In-game notification",
	"Both",
	Q(476)
], xt = 2500, $ = (e, t) => ({ en: {
	display_name: e,
	description: t
} }), St = Q(565);
function Ct(e) {
	let t = Q;
	if (!e[t(603)] || !e[t(490)]) return [];
	let n = e[t(603)][t(567)](_);
	return [{
		key: e.askKey,
		name: t(516) + e[t(527)],
		description: t(488) + e.name + t(485) + n[t(615)](0, -1)[t(605)](", ") + t(512) + n.at(-1) + t(510)
	}];
}
function wt(e) {
	let t = Q, n = e.shorthand ?? e[t(527)];
	return [{
		key: E(e),
		name: t(609),
		description: e[t(589)]?.[t(525)] ? t(497) + e[t(527)] + t(558) + n + "\"." : t(497) + e[t(527)] + t(579) + n + "\".",
		placeholder: n
	}, ...(e[t(589)] ?? []).map((n) => ({
		key: E(e, n),
		name: n.label + t(532),
		description: t(502) + n[t(549)] + " when Use shorthand names is on. Leave blank to send \"" + n.shorthand + "\".",
		placeholder: n.shorthand
	}))];
}
function Tt(e) {
	let t = Q;
	if (e[t(569)]) return t(564) + e.name + t(493);
	let n = e[t(608)] ? " in " + e[t(608)][t(605)](t(512)) : "", r = e.hostileNameOnly ? t(581) : "";
	return "Report " + e[t(527)] + t(503) + n + r + ".";
}
var Et = class extends n {
	static [Q(527)] = Q(499);
	static icon = { component: Xe };
	static [Q(505)] = { component: vt };
	showSidebar = this[Q(585)](Q(509), Q(613), {
		default: !0,
		i18n: $(Q(599), "Show the Camp Marker and recent kills menu in the sidebar.")
	});
	[Q(481)] = this.config(Q(501), Q(554), {
		default: "",
		placeholder: St,
		children: A.map(ue),
		i18n: $(Q(537), "Boss kills are sent here unless the realm has its own webhook below.")
	});
	realmWebhooks = Object.fromEntries(A[Q(567)]((e) => [e, this[Q(585)](ue(e), "text", {
		default: "",
		placeholder: St,
		i18n: $(J(e) + Q(604), Q(591) + J(e) + " realm kills here instead. Leave blank to use the default.")
	})]));
	[Q(475)] = this[Q(585)]("include_character_name", "bool", {
		default: !1,
		i18n: $(Q(514), "Say which of your characters saw the boss die.")
	});
	[Q(556)] = this[Q(585)]("include_realm_name", Q(613), {
		default: !0,
		i18n: $(Q(562), "Say which realm the boss died in.")
	});
	[Q(484)] = this[Q(585)](Q(517), Q(489), {
		default: 0,
		values: [...bt],
		i18n: $(Q(492), "How to tell you a kill was sent to Discord.")
	});
	[Q(586)] = this[Q(585)]("report_bosses", Q(613), {
		default: !0,
		children: [Q(584), ...m[Q(567)]((e) => Q(574) + e[Q(620)])],
		i18n: $(Q(587), Q(553))
	});
	useShorthand = this[Q(585)](Q(584), Q(613), {
		default: !1,
		i18n: $("Use shorthand names", Q(566))
	});
	bossToggles = m[Q(567)]((e) => ({
		boss: e,
		binding: this[Q(585)](Q(574) + e.key, Q(613), {
			default: !0,
			children: [
				...wt(e)[Q(567)]((e) => e[Q(620)]),
				...(e[Q(569)] ?? [])[Q(567)]((e) => e[Q(620)]),
				...Ct(e)[Q(567)]((e) => e[Q(620)])
			],
			i18n: $(e[Q(527)], Tt(e))
		})
	}));
	shorthandFields = m[Q(504)]((e) => wt(e).map((e) => ({
		key: e[Q(620)],
		binding: this[Q(585)](e[Q(620)], "text", {
			default: "",
			placeholder: e.placeholder,
			i18n: $(e[Q(527)], e[Q(571)])
		})
	})));
	[Q(619)] = m[Q(504)]((e) => Ct(e)[Q(567)]((t) => {
		let n = Q, r = t[n(620)] + n(486);
		return {
			id: e.key,
			ask: this[n(585)](t[n(620)], n(613), {
				default: !0,
				children: [r],
				i18n: $(t[n(527)], t[n(571)])
			}),
			seconds: this[n(585)](r, "int", {
				default: 10,
				min: 1,
				max: 60,
				i18n: $(n(483), "How long the question stays up.")
			})
		};
	}));
	[Q(610)] = m[Q(504)]((e) => (e[Q(569)] ?? [])[Q(567)]((t) => ({
		option: t,
		binding: this.config(t[Q(620)], Q(613), {
			default: t.enabledByDefault,
			i18n: $(t[Q(568)], "Report " + e.name + Q(541) + t.area + ".")
		})
	})));
	[Q(628)];
	[Q(496)] = {};
	[Q(536)] = !1;
	[Q(494)] = !0;
	[Q(534)] = !1;
	[Q(631)] = /* @__PURE__ */ new Map();
	[Q(580)] = Q(533);
	[Q(630)] = !0;
	[Q(479)] = /* @__PURE__ */ new Set();
	enabledAreaOptions = /* @__PURE__ */ new Set();
	[Q(634)] = /* @__PURE__ */ new Map();
	[Q(518)] = /* @__PURE__ */ new Set();
	[Q(567)];
	[Q(616)] = /* @__PURE__ */ new Set();
	[Q(575)];
	[Q(528)] = !1;
	get utils() {
		let e = Q;
		return r[e(530)][e(539)](this);
	}
	async onLoad() {
		let e = Q, t = this.utils;
		this[e(528)] = !0, this[e(616)] = de(t[e(629)].toRgba), await this[e(582)](this.showSidebar, (t) => r[e(560)].setIconVisible(this, t)), await this[e(618)](this[e(481)], (e) => this.defaultUrl = e);
		for (let t of A) await this[e(618)](this[e(498)][t], (n) => {
			let r = e;
			n ? this[r(496)][t] = n : delete this[r(496)][t];
		});
		await this[e(582)](this[e(475)], (t) => this[e(536)] = t), await this[e(582)](this[e(556)], (t) => this[e(494)] = t), await this[e(582)](this[e(583)], (t) => this[e(534)] = t);
		for (let { key: t, binding: n } of this[e(590)]) await this.watch(n, (n) => {
			let r = e, i = n[r(633)]();
			i ? this[r(631)][r(555)](t, i) : this.shorthands[r(495)](t);
		});
		await this.watch(this[e(484)], (t) => {
			let n = e;
			this.notify = bt[n(597)](t) ? t : n(533);
		}), await this[e(582)](this[e(586)], (t) => this[e(630)] = t);
		for (let { boss: t, binding: n } of this[e(559)]) await this[e(582)](n, (n) => {
			let r = e;
			n ? this[r(479)][r(495)](t[r(620)]) : this.disabledBosses.add(t[r(620)]);
		});
		for (let { option: t, binding: n } of this.areaToggles) await this.watch(n, (n) => {
			let r = e;
			n ? this[r(506)].add(t[r(620)]) : this[r(506)][r(495)](t[r(620)]);
		});
		for (let { id: t, ask: n, seconds: r } of this[e(619)]) {
			let i = !0, a = 10, o = () => {
				let n = e;
				i ? this[n(634)][n(555)](t, a) : this[n(634)][n(495)](t);
			};
			await this.watch(n, (e) => (i = e, o())), await this[e(582)](r, (t) => {
				let n = e;
				a = Number.isInteger(t) && t >= 1 ? Math[n(500)](t, 60) : 10, o();
			});
		}
		H.setRealm(t.realm[e(563)]()), t.realm[e(623)]((t) => H[e(529)](t)), H[e(521)](), t[e(614)](H[e(622)](() => et(this.utils[e(520)][e(563)]().playerName, this[e(547)][e(607)]))), new ce(t, (t) => this[e(526)](t)), t.own(() => this[e(523)]());
		try {
			let n = await import(e(561));
			this[e(528)] && t.own(n[e(515)]((t) => this[e(567)] = t));
		} catch {}
	}
	[Q(570)]() {
		let e = Q;
		this.running = !1, this[e(567)] = void 0, this[e(523)]();
		for (let t of [...this[e(518)]]) t();
		H[e(632)]([]), r[e(560)][e(538)]() === this[e(527)] && r[e(560)][e(544)]();
	}
	async watch(e, t) {
		let n = Q;
		t(await e.get()), e.on(n(612), t);
	}
	[Q(618)](e, t) {
		let n = Q, i = !1;
		return this[n(582)](e, (a) => {
			let o = n, s = Qe(a);
			t(s.status === o(594) ? s[o(596)] : void 0), i && s[o(480)] === "invalid" && r.sidebar[o(621)]({
				type: o(573),
				title: e.t[o(611)]() + o(576),
				description: "Use a URL like https://discord.com/api/webhooks/<id>/<token>."
			}), i = !0;
		});
	}
	onDeath(e) {
		let t = Q, n = {
			realm: this[t(547)][t(494)].getSnapshot(),
			area: ne(e.boss, this[t(567)]?.area?.[t(527)])
		}, i = this[t(547)][t(520)].getSnapshot().playerName, a = he(e, n, {
			enabled: this[t(630)],
			disabledBosses: this[t(479)],
			enabledAreaOptions: this[t(506)],
			character: this.character && i[t(633)]() ? et(i, this.utils.names) : void 0
		}, this[t(616)]);
		if (!a) return;
		let o = ge(a.realm, this[t(628)], this[t(496)]), s = {
			at: Date.now(),
			...e.tagId === void 0 ? {} : { tagId: e[t(550)] },
			textId: e[t(627)]
		}, { boss: c } = e, l = { enabledAreaOptions: this[t(506)] }, u = me(c, n[t(568)], l) ? a : void 0, d = pe(c, n[t(568)]), f = this[t(634)][t(513)](c.key);
		if (!d) return void this.deliver(o, a, s);
		if (!o || !f) return void this[t(588)](o, u, s);
		let p = $e(a[t(494)]);
		this[t(592)](o, s, f, {
			question: t(519) + a.boss + t(600),
			detail: (c.spawnHint ? c[t(478)] + " " : "") + "Killed on " + p + ".",
			choices: d.map(_),
			answer: (e) => {
				let n = t, i = d[n(625)]((t) => _(t) === e), o = fe(a, c, i, l);
				return o || r[n(560)][n(621)]({
					type: n(535),
					title: "Not sent: " + c[n(527)] + n(541) + i[n(568)] + n(578)
				}), o;
			},
			unanswered: u
		});
	}
	deliver(e, t, n) {
		let r = Q;
		t && (e ? this[r(545)](e, t, n) : this[r(593)](t, n, !1));
	}
	[Q(624)](e) {
		let t = Q, n = this.shorthand ? b(e[t(522)]) : void 0;
		return n && ie(n, e, (e) => this[t(631)][t(513)](e));
	}
	[Q(592)](e, t, n, i) {
		let a = Q, o = ve({
			toaster: r[a(560)],
			durationMs: n * 1e3,
			content: (e) => ({ icon: this[a(601)](i, e) }),
			settle: (n) => {
				let r = a;
				this[r(518)][r(495)](o), this[r(588)](e, n ? i[r(491)](n) : i[r(598)], t);
			}
		});
		this.openPrompts.add(o);
	}
	[Q(601)]({ question: e, detail: t, choices: n }, r) {
		let o = {
			question: e,
			detail: t,
			choices: n,
			onChoose: (e) => r(e)
		};
		return i(() => ({
			render: () => "<div></div>",
			setup: (e) => {
				let t = a(We, {
					target: e,
					props: o
				});
				return () => void s(t);
			}
		}));
	}
	[Q(593)](e, t, n) {
		let r = Q;
		this[r(528)] && Se({
			boss: e[r(522)],
			realm: e[r(494)],
			areas: e.areas,
			...e[r(606)] ? { ordinal: e.ordinal } : {},
			...t,
			webhook: n
		});
	}
	async send(e, t, n) {
		let i = Q;
		this[i(593)](t, n, !0);
		try {
			await ot(e, rt(t, {
				includeRealm: this.realm,
				name: this[i(624)](t)
			}));
		} catch (e) {
			if (!this[i(528)]) return;
			r[i(560)][i(621)]({
				type: i(573),
				title: i(531) + nt(t) + i(546),
				description: e instanceof at ? e[i(482)] : i(524)
			});
			return;
		}
		this[i(528)] && this[i(577)](t);
	}
	[Q(577)](e) {
		let n = Q, i = it(e);
		if ((this[n(580)] === n(533) || this[n(580)] === "Both") && r[n(560)][n(621)]({
			type: n(617),
			title: i,
			duration: xt
		}), this[n(580)] === n(626) || this[n(580)] === n(477)) {
			this.clearNotification();
			let { dispose: e } = this[n(547)][n(554)][n(552)]({
				id: t.TextId[n(542)],
				text: i,
				intent: "notification"
			}), r = setTimeout(() => this[n(523)](), xt);
			this[n(575)] = {
				dispose: e,
				timer: r
			};
		}
	}
	[Q(523)]() {
		let e = Q;
		this[e(575)] && (clearTimeout(this[e(575)][e(543)]), this[e(575)][e(595)]?.(), this.notification = void 0);
	}
};
function Dt() {
	let e = [
		"message",
		"Time to answer (seconds)",
		"notificationType",
		" died, ask before sending: ",
		"_seconds",
		"63186yIwjTY",
		"When the area does not settle which ",
		"select",
		"askKey",
		"answer",
		"Notify when a kill is sent",
		" kills in the areas checked below.",
		"realm",
		"delete",
		"realmUrls",
		"Sent in place of \"",
		"realmWebhooks",
		"@duplicis/plugin-auto-marker",
		"min",
		"webhook_url",
		"Sent for a ",
		" kills",
		"flatMap",
		"menu",
		"enabledAreaOptions",
		"1754504wwsLeA",
		"413FhgtFG",
		"show_sidebar",
		". If you do not answer in time, the kill is sent without saying which.",
		"3yQamhg",
		" or ",
		"get",
		"Include character name",
		"subscribeToMap",
		"Ask which ",
		"notification_type",
		"openPrompts",
		"Which ",
		"session",
		"loadIcons",
		"boss",
		"clearNotification",
		"The webhook failed.",
		"length",
		"onDeath",
		"name",
		"running",
		"setRealm",
		"pluginUtils",
		"Could not mark ",
		" shorthand",
		"Toast",
		"shorthand",
		"info",
		"character",
		"Default Discord webhook URL",
		"opened",
		"forPlugin",
		"9DNIiNM",
		" kills in ",
		"Notification",
		"timer",
		"close",
		"send",
		" as killed.",
		"utils",
		"581148DajYEp",
		"label",
		"tagId",
		"1209492AzUQdo",
		"display",
		"Send a webhook when a boss dies on your screen. Turn bosses off individually below.",
		"text",
		"set",
		"includeRealm",
		"6155130OJDdnc",
		"\" when Use shorthand names is on and none of the shorthands below applies. Leave blank to send \"",
		"bossToggles",
		"sidebar",
		"@duplicis/plugin-map",
		"Send realm",
		"getSnapshot",
		"Report ",
		"https://discord.com/api/webhooks/…",
		"Send each boss by its shorthand, such as S1 for the first Shaman. Set shorthands under each boss below.",
		"map",
		"area",
		"areaOptions",
		"onExit",
		"description",
		"41487510PyDRIe",
		"error",
		"boss_",
		"notification",
		" is not a valid Discord webhook URL.",
		"notifySent",
		" are turned off in settings.",
		"\" when Use shorthand names is on. Leave blank to send \"",
		"notify",
		", unless its name was friendly (a summon)",
		"watch",
		"useShorthand",
		"use_shorthand_names",
		"config",
		"reportBosses",
		"Report boss kills",
		"deliver",
		"shorthandVariants",
		"shorthandFields",
		"Send ",
		"ask",
		"mark",
		"valid",
		"dispose",
		"url",
		"includes",
		"unanswered",
		"Show side menu",
		" did you kill?",
		"questionContent",
		"1787536ClOxlX",
		"spawns",
		" realm webhook URL",
		"join",
		"ordinal",
		"names",
		"areas",
		"Shorthand name",
		"areaToggles",
		"display_name",
		"changed",
		"bool",
		"own",
		"slice",
		"hostileColors",
		"success",
		"watchWebhook",
		"promptToggles",
		"key",
		"toast",
		"logOwnKills",
		"observe",
		"shorthandName",
		"find",
		"In-game notification",
		"textId",
		"defaultUrl",
		"helpers",
		"enabled",
		"shorthands",
		"setCamps",
		"trim",
		"promptSeconds",
		"includeCharacter",
		"Neither",
		"Both",
		"spawnHint",
		"disabledBosses",
		"status",
		"defaultWebhook"
	];
	return Dt = function() {
		return e;
	}, Dt();
}
//#endregion
//#region packages/plugin-auto-marker/src/index.ts
function Ot() {
	var e = [
		"709263hpwkvG",
		"80773cWzexL",
		"261WMjtcj",
		"1979248RbuVmh",
		"1928cDVSyq",
		"2146210aMoldr",
		"6212OFqWZX",
		"854tficrj",
		"4758XgwEJG",
		"690MtVuOZ"
	];
	return Ot = function() {
		return e;
	}, Ot();
}
(function(e, t) {
	for (var n = kt, r = e();;) try {
		if (-parseInt(n(355)) / 1 + parseInt(n(360)) / 2 * (parseInt(n(356)) / 3) + parseInt(n(358)) / 4 * (-parseInt(n(363)) / 5) + parseInt(n(362)) / 6 * (-parseInt(n(361)) / 7) + parseInt(n(357)) / 8 + parseInt(n(364)) / 9 + -parseInt(n(359)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Ot, 137779);
function kt(e, t) {
	return e -= 355, Ot()[e];
}
//#endregion
export { Re as addAllyKills, Et as default, Be as forgetAllyKills, ze as getRecentKills, be as observeMarkedKills, Le as setAllyCamps, Ie as subscribeToCamps };
