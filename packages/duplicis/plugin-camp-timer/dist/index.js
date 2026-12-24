import { GameConstants as e, Plugin as t, client as n } from "@duplicis/core";
//#region \0rolldown/runtime.js
var r = i;
(function(e, t) {
	for (var n = i, r = e();;) try {
		if (parseInt(n(472)) / 1 * (parseInt(n(468)) / 2) + -parseInt(n(470)) / 3 + parseInt(n(478)) / 4 + -parseInt(n(463)) / 5 + parseInt(n(465)) / 6 + -parseInt(n(473)) / 7 * (-parseInt(n(474)) / 8) + -parseInt(n(477)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(a, 395414), Object[r(481)], Object[r(485)], Object[r(491)], Object[r(466)], Object[r(467)], Object[r(462)][r(469)];
function i(e, t) {
	return e -= 462, a()[e];
}
function a() {
	var e = /* @__PURE__ */ "3040076KhDUXr.exports.apply.create.call.name.enumerable.defineProperty.default.__esModule.undefined.Calling `require` for \".length.getOwnPropertyDescriptor.charCodeAt.prototype.1113500jMuwPD.from.2060616avSgaE.getOwnPropertyNames.getPrototypeOf.2VMeDqh.hasOwnProperty.1609335XLKXnQ.function.484003rqRiXY.119zIwvmm.102008XMmKGg.base64.object.5846994GlCxUW".split(".");
	return a = function() {
		return e;
	}, a();
}
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = i, r = t.length, a = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), o = 0, s = 0; o < r;) {
			var c = e[t[n(492)](o++)], l = e[t[n(492)](o++)], u = e[t[n(492)](o++)], d = e[t[n(492)](o++)];
			a[s++] = c << 2 | l >> 4, a[s++] = l << 4 | u >> 2, a[s++] = u << 6 | d;
		}
		return a;
	};
})(), ((e) => typeof require === r(488) ? typeof Proxy === r(488) ? e : new Proxy(e, { get: (e, t) => (typeof require === r(488) ? e : require)[t] }) : require)(function(e) {
	var t = r;
	if (typeof require !== t(488)) return require[t(480)](this, arguments);
	throw Error(t(489) + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region packages/plugin-camp-timer/src/controller.ts
function o() {
	let e = /* @__PURE__ */ "length.exec.62325BZHofR.cleanups.isInteger.transform.482102WSXjEU.reset.logoutSeconds.getSnapshot.TextCommand.session.command.escaped.isNotification.validTotal.Escape.6501606OJNYoZ.4daPpSB.dots.messages.sessionId.total.splice.source.Notification.windowId.3LADybF.push.elapsed.3030798zRNwRm.5041295uYvRfU.closed.8632372FOTdXB.2430esmBZs.raw.remaining.progress.7558912ZhIEXC".split(".");
	return o = function() {
		return e;
	}, o();
}
function s(e, t) {
	return e -= 106, o()[e];
}
var c = s;
(function(e, t) {
	let n = s, r = e();
	for (;;) try {
		if (-parseInt(n(133)) / 1 + parseInt(n(118)) / 2 * (parseInt(n(115)) / 3) + parseInt(n(106)) / 4 * (-parseInt(n(119)) / 5) + -parseInt(n(144)) / 6 + parseInt(n(121)) / 7 + -parseInt(n(126)) / 8 + -parseInt(n(129)) / 9 * (-parseInt(n(122)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(o, 912544);
var l = /^(Making camp|Planning your escape)(\.*)$/, u = /^(Camp|Escape) successful!?$/, d = class {
	[c(108)];
	[c(135)];
	[c(107)];
	[c(110)];
	[c(109)];
	[c(120)] = !1;
	[c(130)] = [];
	constructor(e, t, n = () => void 0) {
		let r = c;
		this[r(108)] = t, this[r(135)] = n, this[r(109)] = e[r(138)][r(136)]().id, this[r(130)][r(116)](e.text[r(132)]((e) => this[r(132)](e)), e.session.observe((e) => {
			let t = r;
			e.id !== this[t(109)] && (this[t(109)] = e.id, this[t(134)]());
		}));
	}
	isNotification(t) {
		let n = c;
		return t[n(112)] === "native" && t[n(114)] === e.SubwindowId.MainCanvas && t[n(123)].type === e[n(137)].New && t[n(123)].id === e.TextId[n(113)];
	}
	[c(134)]() {
		let e = c;
		this[e(107)] = void 0, this[e(110)] = void 0;
	}
	[c(132)](e) {
		let t = c;
		if (this[t(120)] || !this[t(141)](e)) return;
		let n = e[t(123)].text ?? "", r = l[t(128)](n);
		if (r) {
			let [, n, i] = r;
			return this.dots === void 0 && (this[t(110)] = this[t(142)](this.logoutSeconds())), this[t(107)] = i[t(127)], {
				...e.command,
				text: this[t(125)](n, i.length)
			};
		}
		let i = this[t(107)];
		this[t(134)]();
		let a = u.exec(n);
		if (i === void 0 || !a) return;
		let o = this[t(108)](), s = i + 1;
		return {
			...e[t(139)],
			text: a[1] === t(143) ? o[t(140)](s) : o.made(s)
		};
	}
	progress(e, t) {
		let n = c, r = this[n(110)];
		return r !== void 0 && t < r ? this[n(108)]()[n(124)](e, r - t, r) : this.messages()[n(117)](e, t);
	}
	validTotal(e) {
		return e !== void 0 && Number[c(131)](e) && e > 0 ? e : void 0;
	}
	dispose() {
		let e = c;
		this[e(120)] = !0, this[e(134)]();
		for (let t of this[e(130)][e(111)](0)) t();
	}
}, f = p;
(function(e, t) {
	let n = p, r = e();
	for (;;) try {
		if (-parseInt(n(395)) / 1 + -parseInt(n(397)) / 2 + parseInt(n(393)) / 3 * (-parseInt(n(391)) / 4) + parseInt(n(400)) / 5 + parseInt(n(398)) / 6 * (parseInt(n(392)) / 7) + -parseInt(n(399)) / 8 + parseInt(n(389)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(h, 192011);
function p(e, t) {
	return e -= 389, h()[e];
}
var m = {
	"Alchemist's Den": 60,
	Bank: 3,
	"Bat Cave": 30,
	"Black Bat Cave": 30,
	Crypt: 180,
	Darklow: 30,
	"Deep Alchemist's Den": 90,
	"Deep Black Bat Cave": 180,
	Desert: 180,
	"Desert Cave": 30,
	"Desert Tomb": 180,
	"Eastern Wolf Caves": 60,
	Forest: 60,
	"Grand Shaman's Lair": 180,
	"Grassy Field": 30,
	"Guild Vault": 3,
	Gurun: 30,
	Inala: 3,
	Inn: 3,
	Lysis: 3,
	Magerlin: 30,
	Maze: 180,
	"Orb Room": 30,
	"Orc Cave": 60,
	"Personal Vault": 3,
	Ratingar: 60,
	"Recovery Room": 3,
	"Rogue Den": 60,
	Sholop: 3,
	"Starting Field": 3,
	"Stony Field": 30,
	Tavern: 3,
	"Town Entryway": 3,
	"Town Hallway": 3,
	"Western Wolf Caves": 60,
	Wodon: 3
};
function h() {
	let e = [
		"427976fDrDrz",
		"1217870AEhQBl",
		"trim",
		"5367591otJhmX",
		"map",
		"530492QUnxyu",
		"441ztLlei",
		"3zivddJ",
		"get",
		"265150ikGsxP",
		"toLowerCase",
		"495948dbrxbn",
		"4884YzzdPR"
	];
	return h = function() {
		return e;
	}, h();
}
var g = new Map(Object.entries(m)[f(390)](([e, t]) => [e[f(401)]()[f(396)](), t]));
function _(e) {
	let t = f;
	return e ? g[t(394)](e.trim()[t(396)]()) : void 0;
}
//#endregion
//#region packages/plugin-camp-timer/src/plugin.ts
var v = S;
(function(e, t) {
	let n = S, r = e();
	for (;;) try {
		if (-parseInt(n(250)) / 1 * (parseInt(n(192)) / 2) + -parseInt(n(234)) / 3 * (parseInt(n(202)) / 4) + -parseInt(n(235)) / 5 + parseInt(n(243)) / 6 + parseInt(n(215)) / 7 + -parseInt(n(240)) / 8 + parseInt(n(195)) / 9 * (parseInt(n(190)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(b, 934216);
var y = class extends t {
	static name = "@duplicis/plugin-camp-timer";
	[v(242)];
	[v(229)] = !0;
	[v(214)];
	[v(233)] = { showRemaining: this.config(v(196), v(207), {
		default: !0,
		i18n: {
			en: {
				display_name: "Show seconds remaining",
				description: v(251)
			},
			es: {
				display_name: "Mostrar segundos restantes",
				description: v(237)
			},
			"pt-BR": {
				display_name: v(217),
				description: v(226)
			}
		}
	}) };
	async [v(249)]() {
		let e = v, t = n[e(203)][e(218)](this), r = this.controller = new d(t, () => ({
			elapsed: (t, n) => n === 1 ? x.t[e(206)]({
				label: t,
				seconds: n
			}) : x.t[e(194)]({
				label: t,
				seconds: n
			}),
			remaining: (e, t, n) => x.t.remaining({
				label: e,
				remaining: t,
				total: n
			}),
			made: (t) => t === 1 ? x.t[e(197)]({ seconds: t }) : x.t[e(208)]({ seconds: t }),
			escaped: (t) => t === 1 ? x.t[e(232)]({ seconds: t }) : x.t[e(247)]({ seconds: t })
		}), () => this[e(229)] ? _(this[e(230)]()) : void 0);
		t[e(225)](() => r[e(222)]()), this.showRemaining = await this.bind[e(229)][e(239)](), this.bind[e(229)].on(e(244), (t) => this[e(229)] = t);
		try {
			this[e(214)] = await import(e(210));
		} catch {
			this[e(214)] = void 0;
		}
	}
	[v(230)]() {
		let e = v, t = this[e(214)]?.[e(241)]();
		return t?.[e(213)] === e(219) ? t[e(201)]?.name : void 0;
	}
	[v(227)]() {
		let e = v;
		this.controller?.[e(222)](), this[e(242)] = void 0, this[e(214)] = void 0;
	}
};
function b() {
	let e = /* @__PURE__ */ "Acampou em {seconds} segundo.(Made camp in {seconds} seconds.(elapsed_one(bool(made_camp(Acampaste en {seconds} segundos.(@duplicis/plugin-map({label}: quedan {remaining} de {total} segundos.(translations(status(map(2342242ZZUomY({label}: ha pasado {seconds} segundo.(Mostrar segundos restantes(forPlugin(located(Você escapou em {seconds} segundo.(Escapaste en {seconds} segundo.(dispose({label}: passaram {seconds} segundos.({label}: {seconds} seconds have passed.(own(Se o plugin de mapa conhece sua área e o tempo para acampar nela é conhecido, conta os segundos restantes.(onExit(Show seconds spent making camp and how long camping took when you log out.(showRemaining(currentArea(Você escapou em {seconds} segundos.(escaped_one(bind(4752546eCaGjU(9020360RiETXC(Made camp in {seconds} second.(Si el plugin de mapa conoce tu área y su tiempo para acampar es conocido, cuenta los segundos restantes.(Acampou em {seconds} segundos.(get(8637808lVYotP(getMapSnapshot(controller(4677120sjPsNd(changed(Acampaste en {seconds} segundo.(cronômetro de acampamento(escaped({label}: han pasado {seconds} segundos.(onLoad(1705DawbVu(When the map plugin knows your area and its logout time is known, count down the seconds left to make camp.(20RmvtOU(Muestra los segundos que llevas acampando y cuánto tardaste al cerrar sesión.(1084iFORHi({label}: {remaining} out of {total} seconds remaining.(elapsed(23454810UtVfEh(show_remaining(made_camp_one({label}: faltam {remaining} de {total} segundos.(Mostra os segundos acampando e quanto tempo levou ao sair do jogo.(temporizador de campamento(area(4SnZDWU(pluginUtils".split("(");
	return b = function() {
		return e;
	}, b();
}
var x = y[v(212)]({
	en: {
		display_name: "camp timer",
		description: v(228),
		elapsed_one: "{label}: {seconds} second has passed.",
		elapsed: v(224),
		remaining: v(193),
		made_camp_one: v(236),
		made_camp: v(205),
		escaped_one: "You escaped in {seconds} second.",
		escaped: "You escaped in {seconds} seconds."
	},
	es: {
		display_name: v(200),
		description: v(191),
		elapsed_one: v(216),
		elapsed: v(248),
		remaining: v(211),
		made_camp_one: v(245),
		made_camp: v(209),
		escaped_one: v(221),
		escaped: "Escapaste en {seconds} segundos."
	},
	"pt-BR": {
		display_name: v(246),
		description: v(199),
		elapsed_one: "{label}: passou {seconds} segundo.",
		elapsed: v(223),
		remaining: v(198),
		made_camp_one: v(204),
		made_camp: v(238),
		escaped_one: v(220),
		escaped: v(231)
	}
});
function S(e, t) {
	return e -= 190, b()[e];
}
//#endregion
//#region packages/plugin-camp-timer/src/index.ts
function C() {
	var e = [
		"280rAPjrE",
		"288332cBtUzY",
		"63970tXaikR",
		"408cchhix",
		"16KDVWZI",
		"1325863ETlIEo",
		"54980lzdAhb",
		"3876TEQCcB",
		"1381221dKakQp",
		"20ogbybh",
		"570426dAsYBI"
	];
	return C = function() {
		return e;
	}, C();
}
(function(e, t) {
	for (var n = w, r = e();;) try {
		if (parseInt(n(295)) / 1 + -parseInt(n(296)) / 2 * (parseInt(n(303)) / 3) + -parseInt(n(298)) / 4 * (-parseInt(n(302)) / 5) + parseInt(n(299)) / 6 + -parseInt(n(305)) / 7 + parseInt(n(304)) / 8 * (-parseInt(n(297)) / 9) + -parseInt(n(300)) / 10 * (-parseInt(n(301)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(C, 188042);
function w(e, t) {
	return e -= 295, C()[e];
}
//#endregion
export { y as CampTimerPlugin, y as default };
