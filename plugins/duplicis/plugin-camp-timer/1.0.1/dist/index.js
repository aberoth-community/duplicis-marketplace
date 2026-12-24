import { GameConstants as e, Plugin as t, client as n } from "@duplicis/core";
//#region \0rolldown/runtime.js
var r = a;
(function(e, t) {
	for (var n = a, r = e();;) try {
		if (parseInt(n(137)) / 1 * (parseInt(n(149)) / 2) + -parseInt(n(136)) / 3 * (parseInt(n(156)) / 4) + -parseInt(n(161)) / 5 * (-parseInt(n(144)) / 6) + parseInt(n(162)) / 7 * (parseInt(n(154)) / 8) + parseInt(n(129)) / 9 * (parseInt(n(139)) / 10) + -parseInt(n(128)) / 11 * (parseInt(n(146)) / 12) + -parseInt(n(138)) / 13 * (-parseInt(n(135)) / 14) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(i, 833894), Object[r(148)], Object[r(159)], Object[r(140)];
function i() {
	var e = /* @__PURE__ */ "84pFHBHc,base64,11WoIHaJ,255267VGwXho,prototype,default,\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.,call,undefined,11021584BfPGYI,9rzrNcQ,4QTzFEP,13SdhElr,180AsCxCC,getOwnPropertyDescriptor,enumerable,exports,hasOwnProperty,216066zIYwpE,object,17530548SsrZBk,charCodeAt,create,410506YZCJeY,module.exports,Calling `require` for \",name,apply,211416AxVXeb,bind,2060776ACAKRa,length,getPrototypeOf,defineProperty,__esModule,195PIQUWu".split(",");
	return i = function() {
		return e;
	}, i();
}
Object[r(158)], Object[r(130)][r(143)];
function a(e, t) {
	return e -= 127, i()[e];
}
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = a, r = t[n(157)], i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), o = 0, s = 0; o < r;) {
			var c = e[t[n(147)](o++)], l = e[t[n(147)](o++)], u = e[t[n(147)](o++)], d = e[t.charCodeAt(o++)];
			i[s++] = c << 2 | l >> 4, i[s++] = l << 4 | u >> 2, i[s++] = u << 6 | d;
		}
		return i;
	};
})(), ((e) => typeof require === r(134) ? typeof Proxy === r(134) ? e : new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : require)(function(e) {
	var t = r;
	if (typeof require < "u") return require[t(153)](this, arguments);
	throw Error(t(151) + e + t(132));
});
//#endregion
//#region packages/plugin-camp-timer/src/controller.ts
var o = s;
function s(e, t) {
	return e -= 416, c()[e];
}
function c() {
	let e = /* @__PURE__ */ "raw.text.source.closed.TextId.escaped.reset.total.type.command.getSnapshot.4319564hyWdbL.validTotal.cleanups.sessionId.5483390KrCuMr.dots.New.14067upkBSE.MainCanvas.observe.length.splice.native.318QwVheo.progress.push.logoutSeconds.windowId.made.7698474JpVJip.remaining.session.561906DhkQvQ.transform.isNotification.messages.151060twocGd.dispose.isInteger.9188304SqJCxy.Escape.exec".split(".");
	return c = function() {
		return e;
	}, c();
}
(function(e, t) {
	let n = s, r = e();
	for (;;) try {
		if (-parseInt(n(451)) / 1 + -parseInt(n(438)) / 2 * (-parseInt(n(432)) / 3) + -parseInt(n(425)) / 4 + parseInt(n(429)) / 5 + parseInt(n(447)) / 6 + parseInt(n(444)) / 7 + -parseInt(n(454)) / 8 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(c, 656173);
var l = /^(Making camp|Planning your escape)(\.*)$/, u = /^(Camp|Escape) successful!?$/, d = class {
	[o(450)];
	[o(441)];
	[o(430)];
	[o(421)];
	[o(428)];
	[o(417)] = !1;
	[o(427)] = [];
	constructor(e, t, n = () => void 0) {
		let r = o;
		this[r(450)] = t, this.logoutSeconds = n, this[r(428)] = e[r(446)][r(424)]().id, this.cleanups[r(440)](e[r(458)][r(448)]((e) => this.transform(e)), e[r(446)][r(434)]((e) => {
			let t = r;
			e.id !== this.sessionId && (this[t(428)] = e.id, this[t(420)]());
		}));
	}
	[o(449)](t) {
		let n = o;
		return t[n(416)] === n(437) && t[n(442)] === e.SubwindowId[n(433)] && t[n(457)][n(422)] === e.TextCommand[n(431)] && t[n(457)].id === e[n(418)].Notification;
	}
	[o(420)]() {
		let e = o;
		this[e(430)] = void 0, this[e(421)] = void 0;
	}
	transform(e) {
		let t = o;
		if (this.closed || !this.isNotification(e)) return;
		let n = e.raw.text ?? "", r = l.exec(n);
		if (r) {
			let [, n, i] = r;
			return this[t(430)] === void 0 && (this[t(421)] = this.validTotal(this[t(441)]())), this[t(430)] = i[t(435)], {
				...e[t(423)],
				text: this[t(439)](n, i[t(435)])
			};
		}
		let i = this[t(430)];
		this[t(420)]();
		let a = u[t(456)](n);
		if (i === void 0 || !a) return;
		let s = this.messages(), c = i + 1;
		return {
			...e[t(423)],
			text: a[1] === t(455) ? s[t(419)](c) : s[t(443)](c)
		};
	}
	[o(439)](e, t) {
		let n = o, r = this[n(421)];
		return r !== void 0 && t < r ? this[n(450)]()[n(445)](e, r - t, r) : this.messages().elapsed(e, t);
	}
	[o(426)](e) {
		return e !== void 0 && Number[o(453)](e) && e > 0 ? e : void 0;
	}
	[o(452)]() {
		let e = o;
		this[e(417)] = !0, this.reset();
		for (let t of this.cleanups[e(436)](0)) t();
	}
}, f = m;
(function(e, t) {
	let n = m, r = e();
	for (;;) try {
		if (-parseInt(n(376)) / 1 * (parseInt(n(388)) / 2) + parseInt(n(380)) / 3 + -parseInt(n(379)) / 4 + -parseInt(n(386)) / 5 * (parseInt(n(387)) / 6) + -parseInt(n(373)) / 7 * (-parseInt(n(385)) / 8) + -parseInt(n(382)) / 9 * (parseInt(n(374)) / 10) + parseInt(n(383)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(h, 495006);
var p = new Map(Object[f(378)]({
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
})[f(377)](([e, t]) => [e[f(381)]().toLowerCase(), t]));
function m(e, t) {
	return e -= 373, h()[e];
}
function h() {
	let e = [
		"toLowerCase",
		"8MZYLZq",
		"20peRhZg",
		"410784jvyZWp",
		"358522AwVgHj",
		"4164125SNVRQd",
		"1740ETXkms",
		"get",
		"1vZWYqJ",
		"map",
		"entries",
		"3557600pbpbbG",
		"1208652kijdoT",
		"trim",
		"35568SDQnHJ",
		"16801532rWQgtX"
	];
	return h = function() {
		return e;
	}, h();
}
function g(e) {
	let t = f;
	return e ? p[t(375)](e[t(381)]()[t(384)]()) : void 0;
}
//#endregion
//#region packages/plugin-camp-timer/src/plugin.ts
var _ = x;
(function(e, t) {
	let n = x, r = e();
	for (;;) try {
		if (parseInt(n(349)) / 1 + -parseInt(n(300)) / 2 + -parseInt(n(354)) / 3 * (-parseInt(n(321)) / 4) + parseInt(n(341)) / 5 * (parseInt(n(309)) / 6) + -parseInt(n(311)) / 7 + -parseInt(n(296)) / 8 * (parseInt(n(314)) / 9) + parseInt(n(315)) / 10 * (-parseInt(n(316)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(y, 122441);
var v = class extends t {
	static name = _(293);
	[_(331)];
	[_(336)] = !0;
	[_(299)];
	[_(308)] = { showRemaining: this[_(340)](_(306), _(320), {
		default: !0,
		i18n: {
			en: {
				display_name: _(335),
				description: _(324)
			},
			es: {
				display_name: _(351),
				description: "Si el plugin de mapa conoce tu área y su tiempo para acampar es conocido, cuenta los segundos restantes."
			},
			"pt-BR": {
				display_name: _(351),
				description: _(325)
			}
		}
	}) };
	async [_(301)]() {
		let e = _, t = n[e(312)].forPlugin(this), r = this[e(331)] = new d(t, () => ({
			elapsed: (t, n) => n === 1 ? b.t[e(334)]({
				label: t,
				seconds: n
			}) : b.t[e(350)]({
				label: t,
				seconds: n
			}),
			remaining: (t, n, r) => b.t[e(343)]({
				label: t,
				remaining: n,
				total: r
			}),
			made: (t) => t === 1 ? b.t[e(352)]({ seconds: t }) : b.t[e(345)]({ seconds: t }),
			escaped: (t) => t === 1 ? b.t.escaped_one({ seconds: t }) : b.t[e(333)]({ seconds: t })
		}), () => this.showRemaining ? g(this.currentArea()) : void 0);
		t[e(328)](() => r[e(302)]()), this[e(336)] = await this.bind.showRemaining[e(332)](), this[e(308)].showRemaining.on(e(294), (t) => this[e(336)] = t);
		try {
			this.map = await import("@duplicis/plugin-map");
		} catch {
			this[e(299)] = void 0;
		}
	}
	currentArea() {
		let e = _, t = this[e(299)]?.[e(346)]();
		return t?.[e(298)] === e(291) ? t[e(319)]?.[e(292)] : void 0;
	}
	[_(313)]() {
		let e = _;
		this.controller?.[e(302)](), this[e(331)] = void 0, this.map = void 0;
	}
};
function y() {
	let e = /* @__PURE__ */ "Escapaste en {seconds} segundos.({label}: faltam {remaining} de {total} segundos.(Made camp in {seconds} seconds.(show_remaining(Escapaste en {seconds} segundo.(bind(203154RxxlVQ({label}: {seconds} second has passed.(217154STcFWq(pluginUtils(onExit(9LRyjLE(10pfBSkG(1149445VxfslQ(cronômetro de acampamento({label}: passou {seconds} segundo.(area(bool(8JvtWsM(Você escapou em {seconds} segundo.(Acampaste en {seconds} segundos.(When the map plugin knows your area and its logout time is known, count down the seconds left to make camp.(Se o plugin de mapa conhece sua área e o tempo para acampar nela é conhecido, conta os segundos restantes.({label}: passaram {seconds} segundos.({label}: {seconds} seconds have passed.(own(camp timer(You escaped in {seconds} seconds.(controller(get(escaped(elapsed_one(Show seconds remaining(showRemaining({label}: han pasado {seconds} segundos.(Muestra los segundos que llevas acampando y cuánto tardaste al cerrar sesión.(translations(config(35PSMSRC({label}: quedan {remaining} de {total} segundos.(remaining({label}: {remaining} out of {total} seconds remaining.(made_camp(getMapSnapshot({label}: ha pasado {seconds} segundo.(Show seconds spent making camp and how long camping took when you log out.(84799dOiFeE(elapsed(Mostrar segundos restantes(made_camp_one(You escaped in {seconds} second.(145245ZreZbu(located(name(@duplicis/plugin-camp-timer(changed(Acampou em {seconds} segundo.(804872uQhYDA(temporizador de campamento(status(map(120150akGxze(onLoad(dispose".split("(");
	return y = function() {
		return e;
	}, y();
}
var b = v[_(339)]({
	en: {
		display_name: _(329),
		description: _(348),
		elapsed_one: _(310),
		elapsed: _(327),
		remaining: _(344),
		made_camp_one: "Made camp in {seconds} second.",
		made_camp: _(305),
		escaped_one: _(353),
		escaped: _(330)
	},
	es: {
		display_name: _(297),
		description: _(338),
		elapsed_one: _(347),
		elapsed: _(337),
		remaining: _(342),
		made_camp_one: "Acampaste en {seconds} segundo.",
		made_camp: _(323),
		escaped_one: _(307),
		escaped: _(303)
	},
	"pt-BR": {
		display_name: _(317),
		description: "Mostra os segundos acampando e quanto tempo levou ao sair do jogo.",
		elapsed_one: _(318),
		elapsed: _(326),
		remaining: _(304),
		made_camp_one: _(295),
		made_camp: "Acampou em {seconds} segundos.",
		escaped_one: _(322),
		escaped: "Você escapou em {seconds} segundos."
	}
});
function x(e, t) {
	return e -= 291, y()[e];
}
//#endregion
//#region packages/plugin-camp-timer/src/index.ts
(function(e, t) {
	for (var n = S, r = e();;) try {
		if (parseInt(n(172)) / 1 * (parseInt(n(175)) / 2) + -parseInt(n(177)) / 3 + -parseInt(n(170)) / 4 * (parseInt(n(169)) / 5) + parseInt(n(168)) / 6 + -parseInt(n(176)) / 7 * (-parseInt(n(167)) / 8) + -parseInt(n(171)) / 9 + parseInt(n(174)) / 10 * (parseInt(n(173)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(C, 241277);
function S(e, t) {
	return e -= 167, C()[e];
}
function C() {
	var e = [
		"71778hLegxg",
		"2182334BtpFFq",
		"913182kjMJHL",
		"8GQJgDM",
		"180060ptZPOH",
		"334580feZTeO",
		"12hzdpHs",
		"1684584vzpcrf",
		"5VqCimM",
		"1034lZIqBu",
		"43870TsIxhh"
	];
	return C = function() {
		return e;
	}, C();
}
//#endregion
export { v as CampTimerPlugin, v as default };
