import * as e from "svelte/internal/client";
import { GameConstants as t, Plugin as n, client as r } from "@duplicis/core";
import "svelte/internal/disclose-version";
import { PluginSideMenu as i } from "@duplicis/plugin-settings";
import "svelte/internal/flags/legacy";
//#region \0rolldown/runtime.js
var a = o;
(function(e, t) {
	for (var n = o, r = e();;) try {
		if (-parseInt(n(168)) / 1 + -parseInt(n(175)) / 2 * (-parseInt(n(174)) / 3) + parseInt(n(166)) / 4 * (-parseInt(n(169)) / 5) + parseInt(n(163)) / 6 * (parseInt(n(149)) / 7) + parseInt(n(154)) / 8 + parseInt(n(172)) / 9 * (-parseInt(n(153)) / 10) + parseInt(n(148)) / 11 * (parseInt(n(150)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(s, 669176), Object[a(159)], Object[a(165)], Object[a(164)], Object[a(170)];
function o(e, t) {
	return e -= 147, s()[e];
}
Object[a(157)].hasOwnProperty;
function s() {
	var e = /* @__PURE__ */ "length,40cqThIM,8533976KanpHx,bind,__esModule,prototype,module.exports,create,call,default,\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.,447852AjvNZT,getOwnPropertyNames,getOwnPropertyDescriptor,4321984NYEEzc,function,839455IMPLwz,5KYuDwY,getPrototypeOf,undefined,1806093aQWuAp,exports,690156QKOIlX,8MCFDJB,apply,Module,charCodeAt,66UYowno,14cQVmBk,2511192lvubyz,Calling `require` for \"".split(",");
	return s = function() {
		return e;
	}, s();
}
//#endregion
//#region packages/plugin-champions/src/input.ts
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = o, r = t[n(152)], i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), a = 0, s = 0; a < r;) {
			var c = e[t[n(147)](a++)], l = e[t[n(147)](a++)], u = e[t[n(147)](a++)], d = e[t.charCodeAt(a++)];
			i[s++] = c << 2 | l >> 4, i[s++] = l << 4 | u >> 2, i[s++] = u << 6 | d;
		}
		return i;
	};
})(), ((e) => typeof require === a(171) ? typeof Proxy === a(171) ? e : new Proxy(e, { get: (e, t) => (typeof require === a(171) ? e : require)[t] }) : require)(function(e) {
	var t = a;
	if (typeof require !== t(171)) return require[t(176)](this, arguments);
	throw Error(t(151) + e + t(162));
}), (function(e, t) {
	let n = d, r = e();
	for (;;) try {
		if (-parseInt(n(157)) / 1 + parseInt(n(142)) / 2 + parseInt(n(141)) / 3 * (-parseInt(n(143)) / 4) + -parseInt(n(161)) / 5 * (parseInt(n(166)) / 6) + parseInt(n(168)) / 7 + -parseInt(n(138)) / 8 * (parseInt(n(167)) / 9) + parseInt(n(150)) / 10 * (parseInt(n(152)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(m, 108926);
function c(e, t, n, r, i) {
	let a = d;
	if (e.Bq?.(t.x, t.y) !== 0) return;
	let o = e.Bb?.[0];
	if (!o) return;
	let s = /* @__PURE__ */ new Set();
	for (let e of n) {
		let n = f(e[a(156)] ?? "");
		if (!e.text || !i(n) && !/^[a-z]{1,10}$/i[a(149)](n) || !r(e.color)) continue;
		let c = o.DA?.[e.id];
		if (!c || c.H1 !== e[a(156)] || !c.Cq || !c.Cs) continue;
		let l = o.x + c.Cq.x + c.Cs.x, u = o.y + c.Cq.y + c.Cs.y;
		[
			l,
			u,
			c.Cs[a(164)],
			c.Cs[a(153)]
		][a(162)](Number[a(159)]) && t.x >= l && t.x <= l + c.Cs[a(164)] && t.y >= u && t.y <= u + c.Cs[a(153)] && s[a(144)](n);
	}
	return s[a(155)] === 1 ? [...s][0] : void 0;
}
var l = {};
function u(e) {
	let t = d, { plainName: n, characterName: r } = e ?? {};
	l = {
		plain: typeof n === t(160) ? n : void 0,
		character: typeof r === t(160) ? r : void 0
	};
}
function d(e, t) {
	return e -= 137, m()[e];
}
function f(e) {
	let t = d;
	return l[t(139)] ? l[t(139)](e) : e[t(165)](/\*/g, "")[t(146)]()[t(165)](/!+$/, "")[t(146)]();
}
function p(e) {
	let t = d;
	if (l[t(170)]) return l[t(170)](e);
	let n = f(e);
	return n[t(148)](0)[t(169)]() + n[t(137)](1).toLowerCase();
}
function m() {
	let e = /* @__PURE__ */ "toLowerCase.isFinite.function.205PVTbsx.every.endsWith.width.replace.31290ucLEhe.9GJqpLg.865137nJMNXx.toUpperCase.character.slice.447976TemGvW.plain.filter.1203wTmuqB.328032zdOaJo.832CjNQQI.add.split.trim.escape.charAt.test.1996910AtmfrH.space.11JxcFNo.height.length.size.text.25152sArjJp".split(".");
	return m = function() {
		return e;
	}, m();
}
function h(e) {
	let t = d;
	if (!e) return;
	let n = (e[t(163)]("+") ? [...e[t(137)](0, -1)[t(145)]("+")[t(140)](Boolean), "+"] : e[t(145)]("+")).map((e) => e === " " || e[t(158)]() === t(151) ? "space" : e[t(158)]());
	return n[t(154)] && n[t(162)]((e) => e && e !== t(147)) ? n : void 0;
}
//#endregion
//#region packages/plugin-champions/src/leaderboards.ts
var g = _;
function _(e, t) {
	return e -= 277, w()[e];
}
(function(e, t) {
	let n = _, r = e();
	for (;;) try {
		if (-parseInt(n(315)) / 1 * (parseInt(n(290)) / 2) + -parseInt(n(308)) / 3 + -parseInt(n(297)) / 4 * (parseInt(n(310)) / 5) + -parseInt(n(312)) / 6 * (parseInt(n(284)) / 7) + parseInt(n(288)) / 8 * (-parseInt(n(279)) / 9) + parseInt(n(302)) / 10 * (parseInt(n(304)) / 11) + parseInt(n(307)) / 12 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(w, 375961);
var v = {
	skillful: {
		title: g(286),
		value: g(309),
		file: g(305)
	},
	wealthiest: {
		title: g(282),
		value: g(306),
		file: g(289)
	},
	valiant: {
		title: g(316),
		value: g(292),
		file: "Most_Valiant_More.html"
	},
	righteous: {
		title: g(278),
		value: g(298),
		file: "Most_Righteous.html"
	}
}, y = Object.keys(v), b = 3600 * 1e3;
function x(e) {
	return {
		key: e[g(277)](),
		name: e,
		skillful: null,
		wealthiest: null,
		valiant: null,
		righteous: null
	};
}
function S(e, t) {
	return Number[g(321)](e) && e > 0 && t >= e && t - e < 36e5;
}
function C(e, t) {
	let n = g;
	if (e[n(293)](/<h2\b[^>]*>([^<]+)<\/h2>/i)?.[1]?.[n(281)]() !== v[t].title || !/<\/table>/i[n(320)](e) || !/<\/html>/i[n(320)](e)) throw Error(n(294) + v[t][n(319)] + n(300));
	let r = [], i = /* @__PURE__ */ new Set(), a = 1;
	for (let t of e[n(287)](/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
		let e = [...t[1][n(287)](/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((e) => e[1].trim());
		if (e.length !== 3) throw Error(n(285));
		if (/<b>\s*Rank\s*<\/b>/i[n(320)](e[0])) continue;
		let [, o, s] = e, c = f(o), l = e[0][n(314)](/^<a\b[^>]*>(\d+)<\/a>$/i, "$1");
		if (!/^\d+$/[n(320)](l) || !/^[a-z-]{1,10}$/i[n(320)](c) || !/^\d[\d,]*$/[n(320)](s)) throw Error(n(291));
		let u = {
			name: c,
			rank: Number(l),
			amount: Number(s.replaceAll(",", ""))
		};
		if (u[n(299)] !== a++ || !Number[n(311)](u[n(313)]) || i[n(296)](c[n(277)]())) throw Error(n(283));
		c.includes("-") || (i.add(c[n(277)]()), r[n(301)](u));
	}
	if (!r[n(317)]) throw Error(n(295));
	return r;
}
function w() {
	let e = /* @__PURE__ */ "has(4dhPpLl(Criminals jailed(rank( page(push(578230mckMqh(set(132oobOnf(Most_Skillful_More.html(Gold(19085496uYropF(1813596nkGTap(Skill total(2613335TYcAtO(isSafeInteger(50910XuHetV(amount(replace(10532GjmhJX(Most Valiant(length(get(title(test(isFinite(toLowerCase(Most Righteous(3062259khezxZ(name(trim(Wealthiest(Invalid leaderboard rank, value or duplicate name(329TtGidK(Unexpected leaderboard columns(Most Skillful(matchAll(8pZfzPO(Wealthiest_More.html(8HPyfMV(Invalid leaderboard row(Enemies vanquished(match(Invalid (Empty leaderboard".split("(");
	return w = function() {
		return e;
	}, w();
}
function T(e) {
	let t = g, n = /* @__PURE__ */ new Map();
	for (let r of y) for (let i of e[r]) {
		let e = i[t(280)][t(277)](), a = n[t(318)](e) ?? x(i[t(280)]);
		a[r] = {
			rank: i[t(299)],
			amount: i[t(313)]
		}, n[t(303)](e, a);
	}
	return [...n.values()];
}
//#endregion
//#region packages/plugin-champions/src/roster.ts
var E = M;
(function(e, t) {
	let n = M, r = e();
	for (;;) try {
		if (parseInt(n(410)) / 1 * (parseInt(n(412)) / 2) + parseInt(n(417)) / 3 + parseInt(n(386)) / 4 + parseInt(n(384)) / 5 + -parseInt(n(401)) / 6 + parseInt(n(404)) / 7 + -parseInt(n(399)) / 8 * (parseInt(n(403)) / 9) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(z, 921703);
var ee = [
	E(409),
	"Enchantment",
	E(385),
	E(411),
	E(397),
	E(378),
	E(421),
	"Illusion"
], te = {
	Divination: E(424),
	Enchantment: E(388),
	Evocation: E(383),
	Necromancy: E(416),
	Transmutation: E(396),
	Conjuration: E(402),
	Abjuration: "Abj",
	Illusion: "Illu"
}, D = [
	E(415),
	E(395),
	E(420)
], O = "duplicis-champions-accounts", ne = /^[a-z]{1,10}$/i, k = (e) => typeof e == "string" && ne.test(f(e)), A = (e) => f(e)[E(425)]();
function j(e) {
	return ee.includes(e);
}
function M(e, t) {
	return e -= 371, z()[e];
}
function N(e) {
	let t = E;
	return e === t(414) || e === t(405);
}
function P(e) {
	let t = E;
	return typeof e === t(377) && Number[t(371)](e) && e > 0 ? Math[t(391)](e) : 0;
}
function F(e, t) {
	let n = E, r = new Set(t ? [A(t)] : []), i = [];
	for (let t of e) {
		if (!k(t)) continue;
		let e = A(t);
		r[n(375)](e) || (r.add(e), i[n(380)](p(t)));
	}
	return i;
}
function re(e, t) {
	return F(e[E(372)](/[\s,;]+/).filter(Boolean), t);
}
function I(e) {
	let t = E;
	if (!e || typeof e != "object") return;
	let n = e;
	if (!k(n[t(389)])) return;
	let r = p(n.name), i = n[t(387)] && typeof n[t(387)] === t(379) ? n.updated : {}, a = j(n[t(415)]) ? n.school : null, o = Array[t(376)](n[t(395)]) ? F(n[t(395)], r) : [], s = N(n[t(420)]) ? n[t(420)] : null;
	return {
		key: A(r),
		name: r,
		school: a,
		mains: o,
		relation: s,
		updated: {
			school: P(i[t(415)]),
			mains: P(i[t(395)]),
			relation: P(i[t(420)])
		}
	};
}
function ie(e, t, n, r) {
	let i = E, a = p(e), o = {
		school: t[i(415)],
		mains: F(t[i(395)], a),
		relation: t.relation
	}, s = {
		school: 0,
		mains: 0,
		relation: 0,
		...r?.[i(387)]
	};
	for (let e of D) (r ? !ae(r[e], o[e]) : !L(o[e])) && (s[e] = n);
	return {
		key: A(a),
		name: a,
		...o,
		updated: s
	};
}
function ae(e, t) {
	let n = E;
	return Array[n(376)](e) && Array[n(376)](t) ? e[n(400)] === t[n(400)] && e[n(390)]((e, n) => A(e) === A(t[n])) : e === t;
}
var L = (e) => e === null || Array.isArray(e) && e.length === 0, oe = /* @__PURE__ */ new Set([E(395), E(420)]);
function R(e, t) {
	let n = E;
	if (!e) return t;
	let r = {
		...e,
		updated: { ...e[n(387)] }
	};
	for (let i of D) {
		let a = t[i], o = t[n(387)][i], s = e[n(387)][i];
		if (L(a) && (!oe.has(i) || o === 0)) continue;
		let c = L(e[i]) && (s === 0 || !oe[n(375)](i));
		(o > s || c && !L(a)) && (r[i] = a, r[n(387)][i] = Math[n(423)](t[n(387)][i], e[n(387)][i]));
	}
	return r;
}
function se(e, t) {
	let n = E, r = new Map(e[n(392)]((e) => [e.key, e])), i = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = i[n(398)](e[n(426)]) ?? r[n(398)](e[n(426)]), a = R(t, e);
		a !== t && !ce(a, t) && i.set(e[n(426)], a);
	}
	return [...i[n(419)]()];
}
function ce(e, t) {
	let n = E;
	return !!t && D[n(390)]((r) => ae(e[r], t[r]) && e[n(387)][r] === t.updated[r]);
}
function z() {
	let e = /* @__PURE__ */ "set,values,relation,Abjuration,some,max,Div,toLowerCase,key,isFinite,split,find,version,has,isArray,number,Conjuration,object,push,format,localeCompare,Evo,2658515mbrnOc,Evocation,4880764ayOlFs,updated,Ench,name,every,trunc,map,sort,parse,mains,Trans,Transmutation,get,10249208ZNXMvX,length,5418504SiLemT,Conj,27TcQorP,12156564drtgkR,enemy,filter,The account list was made by a newer version of Champions.,accounts,Divination,1gSGmEh,Necromancy,2454794nklrfp,The file is not a Champions account list.,ally,school,Nec,2856891KFDAMa".split(",");
	return z = function() {
		return e;
	}, z();
}
function le(e, t) {
	let n = E;
	return {
		format: O,
		version: 1,
		exportedAt: t,
		accounts: [...e][n(393)]((e, t) => e[n(426)].localeCompare(t[n(426)]))
	};
}
function ue(e) {
	let t = E, n;
	try {
		n = JSON[t(394)](e);
	} catch {
		throw Error("The file is not valid JSON.");
	}
	let r = n;
	if (!r || r[t(381)] !== "duplicis-champions-accounts" || !Array[t(376)](r[t(408)])) throw Error(t(413));
	if (typeof r[t(374)] !== t(377) || r.version > 1) throw Error(t(407));
	let i = /* @__PURE__ */ new Map();
	for (let e of r[t(408)]) {
		let n = I(e);
		n && i[t(418)](n.key, R(i[t(398)](n[t(426)]), n));
	}
	return [...i[t(419)]()];
}
function de(e, t) {
	let n = E, r = A(t), i = e[n(373)]((e) => e[n(426)] === r), a = i?.mains ?? [], o = new Set(a[n(392)](A)), s = (e, t) => e[n(382)](t), c = e[n(406)]((e) => e[n(426)] !== r && e[n(395)][n(422)]((e) => o[n(375)](A(e)))).map((e) => e.name)[n(393)](s), l = e[n(406)]((e) => e.mains.some((e) => A(e) === r))[n(392)]((e) => e.name)[n(393)](s);
	return {
		name: i?.[n(389)] ?? p(t),
		school: i?.school ?? null,
		relation: i?.relation ?? null,
		mains: a,
		others: c,
		alts: l
	};
}
//#endregion
//#region packages/plugin-champions/src/storage.ts
var B = pe;
(function(e, t) {
	let n = pe, r = e();
	for (;;) try {
		if (parseInt(n(531)) / 1 + parseInt(n(498)) / 2 + -parseInt(n(533)) / 3 * (parseInt(n(543)) / 4) + -parseInt(n(464)) / 5 + parseInt(n(461)) / 6 * (parseInt(n(505)) / 7) + -parseInt(n(476)) / 8 * (parseInt(n(545)) / 9) + parseInt(n(477)) / 10 * (parseInt(n(519)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(fe, 151181);
function fe() {
	let e = /* @__PURE__ */ "error,2113696rKVIZB,304500yBoWHG,memoryChanges,duplicis-champions,readonly,writeBack,result,onsuccess,Champions database upgrade is blocked,onabort,replaced,add,map,objectStore,Rank,has,metadata,put,values,keys,changes,memoryAccounts,400422siCRyi,key,retryAt,warn,byRank,remember,abort,49RjttQl,accounts,readwrite,getAll,rank,stringify,find,open,resolve,parse,players,close,onblocked,opened,11aoIYqv,index,bound,transaction,oncomplete,persistent,onerror,createIndex,replace,attempt,profile,set,218594AySvMt,putAccounts,162uaXeyp,get,updatedAt,connect,Could not save Champions data kept in memory,name,delete,Amount,createObjectStore,clear,8188XPyrsy,.rank,9nLIKDp,117198AuxGZw,reopen,connecting,300275NLzFnM,onPersistentChange,flatMap,known,now,.amount,onupgradeneeded,profileAccounts,memory,filter,Champions write-back aborted".split(",");
	return fe = function() {
		return e;
	}, fe();
}
function pe(e, t) {
	return e -= 461, fe()[e];
}
var me = 1e4, he = [
	250,
	500,
	1e3,
	2e3
], V = (e) => JSON[B(514)](JSON[B(510)](e)), ge = (e) => new Promise((t) => setTimeout(t, e)), _e = class {
	memory;
	[B(500)] = 0;
	connecting;
	[B(518)] = !1;
	[B(467)] = /* @__PURE__ */ new Map();
	onPersistentChange;
	get [B(524)]() {
		return !this.memory;
	}
	[B(536)]() {
		let e = B, t = (this[e(463)] ?? Promise[e(513)]()).then(() => this[e(528)]());
		return this[e(463)] = t, t;
	}
	async [B(528)]() {
		let e = B, t = this[e(472)];
		if (t && Date[e(468)]() < this.retryAt) return t;
		let n;
		try {
			n = await this[e(462)](!t && this[e(518)]);
		} catch (n) {
			return this[e(500)] = Date[e(468)]() + me, t || (console[e(501)]("Champions database unavailable; keeping data in memory", n), this[e(472)] = {
				updatedAt: 0,
				players: /* @__PURE__ */ new Map(),
				accounts: new Map([...this[e(467)]][e(488)](([t, n]) => [t, new Map(n[e(488)]((e) => [e.key, V(e)]))])),
				changes: /* @__PURE__ */ new Map()
			}, this[e(465)]?.(!1), this.memory);
		}
		if (this[e(518)] = !0, !t) return n;
		try {
			await this[e(481)](n, t);
		} catch (r) {
			return n[e(516)](), this[e(500)] = Date[e(468)]() + me, console[e(501)](e(537), r), t;
		}
		return this[e(472)] = void 0, this.onPersistentChange?.(!0), n;
	}
	async [B(462)](e) {
		let t = B;
		for (let n of e ? he : []) try {
			return await this[t(512)]();
		} catch {
			await ge(n);
		}
		return this[t(512)]();
	}
	[B(481)](e, t) {
		return new Promise((n, r) => {
			let i = pe, a = e.transaction([
				i(515),
				"metadata",
				i(471)
			], i(507));
			a.oncomplete = () => n(), a[i(485)] = () => r(a[i(475)] ?? Error(i(474)));
			try {
				if (t[i(535)]) {
					let e = a[i(489)](i(492)).get(i(535));
					e[i(483)] = () => {
						let n = i;
						if (t[n(535)] <= (e.result ?? 0)) return;
						let r = a[n(489)]("players");
						r[n(542)]();
						for (let e of t[n(515)][n(494)]()) r[n(493)](e);
						a[n(489)](n(492))[n(493)](t.updatedAt, n(535));
					};
				}
				let e = a.objectStore("profileAccounts");
				for (let [n, { replaced: r, keys: a }] of t[i(496)]) {
					let o = this.memoryAccounts(t, n);
					if (r) {
						e[i(539)](IDBKeyRange[i(521)]([n], [n, []]));
						for (let t of o[i(494)]()) e.put({
							...t,
							profile: n
						});
						continue;
					}
					let s = e[i(520)](i(529))[i(508)](n);
					s[i(483)] = () => {
						let t = i, r = s[t(482)][t(466)]((e) => I(e) ?? []), c = [...a][t(466)]((e) => o[t(534)](e) ?? []);
						for (let i of se(r, c)) e[t(493)]({
							...i,
							profile: n
						});
						for (let r of a) o[t(491)](r) || e.delete([n, r]);
					};
				}
			} catch (e) {
				a[i(504)](), r(e);
			}
		});
	}
	[B(478)](e, t) {
		let n = B, r = e[n(496)].get(t);
		return r || e[n(496)].set(t, r = {
			replaced: !1,
			keys: /* @__PURE__ */ new Set()
		}), r;
	}
	[B(497)](e, t) {
		let n = B, r = e[n(506)][n(534)](t);
		return r || e.accounts[n(530)](t, r = /* @__PURE__ */ new Map()), r;
	}
	open() {
		return new Promise((e, t) => {
			let n = pe, r = indexedDB[n(512)](n(479), 3);
			r[n(470)] = (e) => {
				let t = n, i = r[t(482)];
				if (e.oldVersion < 1) {
					let e = i[t(541)](t(515), { keyPath: t(499) });
					e[t(526)](t(538), t(538));
					for (let n of y) e[t(526)](n + t(490), n + t(544)), e[t(526)](n + t(540), n + t(469));
					i[t(541)]("metadata");
				}
				e.oldVersion < 2 && i[t(541)](t(506), { keyPath: t(499) }), e.oldVersion < 3 && i[t(541)]("profileAccounts", { keyPath: [t(529), "key"] }).createIndex(t(529), "profile");
			}, r[n(525)] = () => t(r[n(475)]), r[n(517)] = () => t(Error(n(484))), r[n(483)] = () => {
				let t = n;
				r.result.onversionchange = () => r[t(482)][t(516)](), e(r[t(482)]);
			};
		});
	}
	async [B(522)](e, t, n, r) {
		let i = B, a = await this[i(536)]();
		if (!(a instanceof IDBDatabase)) return r(a);
		try {
			return await new Promise((r, o) => {
				let s = i, c = a.transaction(e, t);
				c[s(485)] = () => o(c.error ?? /* @__PURE__ */ Error("Champions transaction aborted")), c[s(525)] = () => o(c[s(475)]);
				let l;
				try {
					l = n(c);
				} catch (e) {
					c[s(504)](), o(e);
					return;
				}
				c[s(523)] = () => r(l());
			});
		} finally {
			a[i(516)]();
		}
	}
	async [B(535)]() {
		let e = B;
		return this.transaction([e(492)], e(480), (t) => {
			let n = e, r = t.objectStore("metadata")[n(534)](n(535));
			return () => r.result ?? 0;
		}, (e) => e.updatedAt);
	}
	async [B(534)](e) {
		let t = B;
		return this[t(522)]([t(515)], t(480), (n) => {
			let r = t, i = n[r(489)](r(515))[r(534)](A(e));
			return () => i[r(482)];
		}, (n) => n[t(515)][t(534)](A(e)));
	}
	async [B(502)](e, t) {
		let n = B;
		return this.transaction([n(515)], "readonly", (r) => {
			let i = n, a = r[i(489)](i(515))[i(520)](e + i(490))[i(534)](t);
			return () => a.result;
		}, (r) => [...r[n(515)][n(494)]()][n(511)]((r) => r[e]?.[n(509)] === t));
	}
	async [B(527)](e, t) {
		let n = B;
		await this[n(522)]([n(515), n(492)], n(507), (r) => {
			let i = n, a = r[i(489)]("players");
			a[i(542)]();
			for (let t of e) a[i(493)](t);
			return r[i(489)](i(492))[i(493)](t, i(535)), () => void 0;
		}, (r) => {
			let i = n;
			r[i(515)] = new Map(e[i(488)]((e) => [e[i(499)], V(e)])), r[i(535)] = t;
		});
	}
	async [B(506)](e) {
		let t = B;
		return this[t(522)]([t(471), "accounts"], "readwrite", (n) => {
			let r = t, i = n[r(489)]("profileAccounts"), a = n[r(489)](r(506)), o = [], s = a[r(508)]();
			return s.onsuccess = () => {
				let t = r;
				for (let t of s.result) {
					let n = I(t);
					n && i.put({
						...n,
						profile: e
					});
				}
				a[t(542)]();
				let n = i[t(520)](t(529))[t(508)](e);
				n[t(483)] = () => {
					let e = t;
					o = n[e(482)][e(466)]((e) => I(e) ?? []);
				};
			}, () => {
				let t = r;
				return this[t(467)][t(530)](e, o), o;
			};
		}, (n) => [...this[t(497)](n, e)[t(494)]()][t(488)](V));
	}
	async [B(532)](e, t, n = !1) {
		let r = B;
		await this.transaction([r(471)], r(507), (i) => {
			let a = r, o = i[a(489)](a(471));
			n && o[a(539)](IDBKeyRange[a(521)]([e], [e, []]));
			for (let n of t) o[a(493)]({
				...V(n),
				profile: e
			});
			return () => this[a(503)](e, t, n);
		}, (i) => {
			let a = r, o = this.memoryAccounts(i, e), s = this[a(478)](i, e);
			n && (o[a(542)](), s[a(486)] = !0);
			for (let e of t) o[a(530)](e[a(499)], V(e)), s[a(495)].add(e[a(499)]);
		});
	}
	async deleteAccount(e, t) {
		let n = B;
		await this.transaction([n(471)], n(507), (r) => {
			let i = n;
			return r[i(489)]("profileAccounts")[i(539)]([e, t]), () => {
				let n = i, r = this[n(467)].get(e);
				r && this[n(467)][n(530)](e, r[n(473)]((e) => e[n(499)] !== t));
			};
		}, (r) => {
			let i = n;
			this.memoryAccounts(r, e)[i(539)](t), this.memoryChanges(r, e)[i(495)][i(487)](t);
		});
	}
	[B(503)](e, t, n) {
		let r = B, i = this[r(467)].get(e);
		if (!i && !n) return;
		let a = new Map((n ? [] : i ?? []).map((e) => [e[r(499)], e]));
		for (let e of t) a[r(530)](e[r(499)], V(e));
		this[r(467)][r(530)](e, [...a[r(494)]()]);
	}
};
//#endregion
//#region packages/plugin-champions/src/cache.ts
function H() {
	let e = /* @__PURE__ */ "replace,2196CPsiBJ,file,refresh,16CCMOGd,signal,: HTTP ,abort,store,1077097EKfQoV,updatedAt,now,3458844BRNfNP,dispose,omit,210050IHIdWm,locks,6UTTCXZ,throwIfAborted,132bPbkBC,no-store,1786198gShUYB,text,any,2965995SHhseI,34739052CkjIve,https://aberoth.com/highscore/,status,2pmETZf,5788pZhLHp,request,duplicis-champions-refresh".split(",");
	return H = function() {
		return e;
	}, H();
}
var U = ve;
(function(e, t) {
	let n = ve, r = e();
	for (;;) try {
		if (-parseInt(n(306)) / 1 * (-parseInt(n(313)) / 2) + parseInt(n(318)) / 3 * (parseInt(n(314)) / 4) + parseInt(n(309)) / 5 + -parseInt(n(302)) / 6 * (parseInt(n(294)) / 7) + parseInt(n(321)) / 8 * (parseInt(n(297)) / 9) + -parseInt(n(300)) / 10 * (parseInt(n(304)) / 11) + -parseInt(n(310)) / 12 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(H, 906381);
function ve(e, t) {
	return e -= 294, H()[e];
}
var ye = class {
	[U(325)];
	[U(315)];
	[U(296)];
	[U(324)] = new AbortController();
	constructor(e, t = (...e) => fetch(...e), n = Date[U(296)]) {
		let r = U;
		this[r(325)] = e, this[r(315)] = t, this[r(296)] = n;
	}
	async [U(320)]() {
		let e = U;
		return navigator[e(301)].request(e(316), { signal: this[e(324)][e(322)] }, async () => {
			let t = e, n = await this.store[t(295)]();
			if (S(n, this.now())) return n;
			let r = {};
			for (let e of y) {
				this[t(324)][t(322)][t(303)]();
				let n = await this[t(315)](t(311) + v[e][t(319)], {
					cache: t(305),
					credentials: t(299),
					signal: AbortSignal[t(308)]([this.abort[t(322)], AbortSignal.timeout(6e4)])
				});
				if (!n.ok) throw Error(v[e].title + t(323) + n[t(312)]);
				r[e] = C(await n[t(307)](), e);
			}
			this.abort[t(322)][t(303)]();
			let i = this[t(296)]();
			return await this[t(325)][t(317)](T(r), i), i;
		});
	}
	[U(298)]() {
		let e = U;
		this[e(324)][e(324)]();
	}
}, W = Se;
(function(e, t) {
	let n = Se, r = e();
	for (;;) try {
		if (parseInt(n(304)) / 1 + parseInt(n(314)) / 2 * (parseInt(n(296)) / 3) + -parseInt(n(298)) / 4 + parseInt(n(303)) / 5 + -parseInt(n(299)) / 6 * (-parseInt(n(307)) / 7) + parseInt(n(312)) / 8 * (-parseInt(n(285)) / 9) + -parseInt(n(290)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(G, 688496);
var be = 4096;
function xe(e) {
	let t = Se;
	return typeof e === t(291) && Number[t(288)](e) && e >= 1 && e <= 4096;
}
function Se(e, t) {
	return e -= 285, G()[e];
}
function G() {
	let e = /* @__PURE__ */ "size.capacity.entries.Invalid cache capacity.225159bAgkEz.delete.1973684DucjZQ.997314xBsTxr.load.value.trim.6633920gtysyE.410658mLtnNr.clear.disposed.14DgvRZV.set.get.retryAt.read.55816qjaSXU.dispose.4vybqRc.9PsbaDJ.resize.pending.isInteger.now.10310920ayoHBY.number".split(".");
	return G = function() {
		return e;
	}, G();
}
var Ce = class {
	read;
	[W(293)];
	[W(289)];
	[W(294)] = /* @__PURE__ */ new Map();
	disposed = !1;
	constructor(e, t = 64, n = Date[W(289)]) {
		let r = W;
		if (this.read = e, this[r(293)] = t, this[r(289)] = n, !xe(t)) throw RangeError(r(295));
	}
	get [W(292)]() {
		let e = W;
		return this.entries[e(292)];
	}
	[W(286)](e) {
		let t = W;
		if (!xe(e)) throw RangeError(t(295));
		this[t(293)] = e, this[t(302)]();
	}
	trim() {
		let e = W;
		if (!(this.entries[e(292)] <= this.capacity)) {
			for (let [t, n] of this[e(294)]) if (n.pending || this[e(294)][e(297)](t), this[e(294)][e(292)] <= this[e(293)]) break;
		}
	}
	get(e) {
		let t = W;
		if (this[t(306)]) return;
		let n = e[t(302)]().toLowerCase(), r = this[t(294)][t(309)](n);
		if (r) return this[t(294)][t(297)](n), this[t(294)][t(308)](n, r), !r[t(287)] && r[t(310)] !== void 0 && this[t(289)]() >= r.retryAt && this[t(300)](n, e, r), r[t(301)];
		if (this.entries[t(292)] >= this[t(293)]) {
			for (let [e, n] of this.entries) if (!n.pending) {
				this[t(294)][t(297)](e);
				break;
			}
			if (this[t(294)][t(292)] >= this.capacity) return;
		}
		return r = { pending: !0 }, this[t(294)][t(308)](n, r), this.load(n, e, r), r[t(301)];
	}
	async [W(300)](e, t, n) {
		let r = W;
		n[r(287)] = !0;
		try {
			let i = await this[r(311)](t);
			this.entries[r(309)](e) === n && (n[r(301)] = i, n.retryAt = void 0);
		} catch {
			this.entries[r(309)](e) === n && (n[r(301)] = null, n[r(310)] = this[r(289)]() + 5e3);
		} finally {
			n.pending = !1, this[r(302)]();
		}
	}
	[W(305)]() {
		this.entries.clear();
	}
	[W(313)]() {
		let e = W;
		this[e(306)] = !0, this[e(305)]();
	}
}, K = we;
function we(e, t) {
	return e -= 237, q()[e];
}
(function(e, t) {
	let n = we, r = e();
	for (;;) try {
		if (parseInt(n(238)) / 1 * (-parseInt(n(269)) / 2) + parseInt(n(284)) / 3 * (-parseInt(n(264)) / 4) + -parseInt(n(249)) / 5 + -parseInt(n(268)) / 6 * (-parseInt(n(278)) / 7) + parseInt(n(283)) / 8 + -parseInt(n(276)) / 9 + parseInt(n(251)) / 10 * (parseInt(n(241)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(q, 616680);
function q() {
	let e = /* @__PURE__ */ "names.get.5679520eGPFYZ.skillTotalColor.410JiPxDe.showSkillTotal.#e8483c.#5cc95c.clear.resize.relation:.text.changed.session.nameLabels.skill:.getSnapshot.4vVdiPx.#b86ad8.right.#4a86f0.5238102MPABav.316478FZCVfH.push.textReady.#2fbcbc.ally.school:.register.10761264VTCopQ.left.7cNGCLl.showRelationLabels.database.#b8b8b8.skillTotalShareLine.675888hIpxAG.2881767eWbhcX.dispose.#4ade80.off.own.length.test.#f4f1e1.#bdb43c.observe.relationOf.skillTotalAlignment.???.skillCacheSize.toLowerCase.3GCdIPp.top.accounts.919193mHwNab.skillTotalAbove.skillful.updatedAt.bind.isNpcName".split(".");
	return q = function() {
		return e;
	}, q();
}
function Te(e) {
	let t = we, n = e[t(261)];
	if (!n?.[t(275)]) throw Error("Champions name labels require a client with shared name labels");
	return n;
}
var Ee = {
	ally: K(286),
	enemy: "#f87171"
}, De = {
	Divination: K(291),
	Evocation: K(281),
	Enchantment: K(254),
	Necromancy: K(253),
	Transmutation: K(265),
	Conjuration: K(292),
	Abjuration: K(272),
	Illusion: K(267)
};
function Oe(e, t) {
	let n = K;
	Te(t)[n(275)]((r) => {
		let i = n, a = [], o = e[i(279)], s = e.showSchoolLabels;
		if (!o && !s || !e[i(240)][i(289)]) return a;
		let c = f(t[i(260)][i(263)]().playerName)[i(237)]();
		for (let n of r) {
			let r = f(n.text ?? "");
			if (!n[i(258)] || !/^[a-z]{1,10}$/i.test(r) || t[i(247)][i(246)](r) || r.toLowerCase() === c) continue;
			let l = s ? e.schoolOf(r) : void 0;
			l && a.push({
				key: i(274) + n.id,
				targetId: n.id,
				name: n.text,
				text: te[l],
				position: i(277),
				shareLine: !0,
				alignment: i(266),
				color: De[l],
				priority: -1,
				scale: .4,
				spacing: .15
			});
			let u = o ? e[i(294)](r) : void 0;
			u && a.push({
				key: i(257) + n.id,
				targetId: n.id,
				name: n.text,
				text: u === i(273) ? "A" : "E",
				position: i(277),
				shareLine: !0,
				alignment: i(266),
				color: Ee[u],
				priority: -1,
				scale: .4,
				spacing: .15,
				verticalAlign: i(239)
			});
		}
		return a;
	});
}
async function ke(e, t) {
	let n = K, r = Te(t), i = e[n(244)], a = new Ce(async (t) => (await e[n(280)][n(248)](t))?.[n(243)]?.amount ?? null), o = (e) => a[n(256)](xe(e) ? e : 64);
	o(await e[n(245)].skillCacheSize[n(248)]()), e[n(245)][n(297)].on(n(259), o);
	let s = t.session[n(263)]();
	t[n(260)][n(293)]((e) => {
		let t = n;
		(e.id !== s.id || !e[t(271)] && s[t(271)]) && a[t(255)](), s = e;
	}), t[n(288)](() => {
		let t = n;
		e[t(245)][t(297)][t(287)]("changed", o), a[t(285)]();
	}), r.register((r) => {
		let o = n;
		i !== e[o(244)] && (i = e.updatedAt, a.clear());
		let s = [];
		if (e[o(252)]) for (let n of r) {
			let r = f(n[o(258)] ?? "");
			if (!n[o(258)] || !/^[a-z]{1,10}$/i[o(290)](r) || t[o(247)][o(246)](r)) continue;
			let i = a[o(248)](r);
			i !== void 0 && s[o(270)]({
				key: o(262) + n.id,
				targetId: n.id,
				name: n.text,
				text: "Lvl: " + (i ?? o(296)),
				position: e[o(242)] ? "above" : o(266),
				shareLine: e[o(282)],
				alignment: e[o(295)],
				color: e[o(250)]
			});
		}
		return s;
	});
}
//#endregion
//#region packages/plugin-champions/src/Roster.svelte
var J = We;
(function(e, t) {
	for (var n = We, r = e();;) try {
		if (-parseInt(n(289)) / 1 * (-parseInt(n(282)) / 2) + -parseInt(n(296)) / 3 * (parseInt(n(337)) / 4) + parseInt(n(284)) / 5 * (-parseInt(n(361)) / 6) + parseInt(n(345)) / 7 + -parseInt(n(302)) / 8 + parseInt(n(320)) / 9 + parseInt(n(322)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Ae, 617256);
function Ae() {
	var e = /* @__PURE__ */ "append(1912689QuEusF(lookup(15808900uCNMFh(<p role=\"note\">Another Duplicis window is using the saved account list. Changes made here are saved once it\n      is free again, but are lost if this window closes first.</p>(get(<button class=\"btn btn-sm preset-tonal-surface\" type=\"button\">Remove</button>(each(enemy(<p>No accounts yet. Add one above or merge a file from an ally.</p>(relation(rosterBusy(click(<button class=\"btn btn-sm preset-filled-error-500\" type=\"button\">Confirm</button>(key(ally(plugin(derived(1248644AXOzwg(bind_select_value(some(__value(includes(Update account(set_style(preventDefault(2412361KzTJUY(set(from_html(pop(importAccounts(edit(<p role=\"status\"> </p>(push(Enemy(Unknown school(persistent(text(delegated(Ally(trim(title(1146258ZcJBJl(value(state(<li class=\"svelte-cofnx9\"><div class=\"row svelte-cofnx9\"><span class=\"name svelte-cofnx9\"><!> <button class=\"link svelte-cofnx9\" type=\"button\"> </button></span> <span class=\"actions svelte-cofnx9\"><button class=\"btn btn-sm preset-tonal-surface\" type=\"button\">Edit</button> <!></span></div> <small class=\"svelte-cofnx9\"> <!></small></li>(draft(merge(filter(event(currentTarget(length(4RzEyWY(disabled(15EscDZv(accounts(bind_value(reset(sibling(122359HJpPxf(<p role=\"alert\"> </p>(first_child(change(child(submit(set_attribute(6fURwnc(mains(exportAccounts(clearDraft( saved accounts with (bind_this(4544360aPxOjq(toLowerCase(rosterStatus(prop(removeAccount(<section class=\"roster svelte-cofnx9\" aria-labelledby=\"champions-roster\"><h3 id=\"champions-roster\" class=\"svelte-cofnx9\">Accounts</h3> <form class=\"svelte-cofnx9\"><label class=\"svelte-cofnx9\">Account name <input class=\"input svelte-cofnx9\" maxlength=\"16\" required=\"\"/></label> <label class=\"svelte-cofnx9\">Ally or enemy <select class=\"select svelte-cofnx9\"><option>Unknown</option><option>Ally</option><option>Enemy</option></select></label> <label class=\"svelte-cofnx9\">School of magic <select class=\"select svelte-cofnx9\"><option>Unknown</option><!></select></label> <label class=\"svelte-cofnx9\">Main accounts <input class=\"input svelte-cofnx9\" placeholder=\"Separate names with commas\"/></label> <div class=\"actions svelte-cofnx9\"><button class=\"btn preset-filled-primary-500\" type=\"submit\"> </button> <button class=\"btn preset-tonal-surface\" type=\"button\">Clear</button></div></form> <div class=\"actions svelte-cofnx9\" role=\"group\" aria-label=\"Share account list\"><button class=\"btn preset-tonal-surface\" type=\"button\">Export</button> <button class=\"btn preset-tonal-surface\" type=\"button\">Merge file</button> <button class=\"btn preset-tonal-surface\" type=\"button\">Replace from file</button></div> <input class=\"hidden svelte-cofnx9\" type=\"file\" accept=\"application/json,.json\"/> <!> <!> <!> <!> <!></section>(<b> </b>(set_text(index(<label class=\"svelte-cofnx9\">Filter accounts <input class=\"input svelte-cofnx9\" type=\"search\"/></label> <ul class=\"svelte-cofnx9\"></ul>(template_effect(remove_input_defaults(name(Add account(account(replace(join".split("(");
	return Ae = function() {
		return e;
	}, Ae();
}
var je = e[J(347)]("<option> </option>"), Me = e[J(347)]("<div class=\"confirm svelte-cofnx9\" role=\"group\" aria-label=\"Confirm replacing\"><p> </p> <div class=\"actions svelte-cofnx9\"><button class=\"btn preset-filled-error-500\" type=\"button\">Replace</button> <button class=\"btn preset-tonal-surface\" type=\"button\">Cancel</button></div></div>"), Ne = e[J(347)](J(323)), Pe = e.from_html(J(351)), Fe = e[J(347)](J(290)), Ie = e[J(347)](J(308)), Le = e[J(347)](J(332)), Re = e[J(347)](J(325)), ze = e[J(347)](J(364)), Be = e.from_html("<li class=\"svelte-cofnx9\">No accounts match.</li>"), Ve = e[J(347)](J(311), 1), He = e[J(347)](J(328)), Ue = e.from_html(J(307));
function We(e, t) {
	return e -= 278, Ae()[e];
}
function Ge(t, n) {
	var r = J;
	e[r(352)](n, !0);
	let i = e[r(305)](n, r(335), 7), a = e[r(363)](""), o = e[r(363)](void 0), s = e.state(r(366)), c = e[r(363)](void 0), l = e[r(363)](void 0), u = e[r(336)](() => {
		var t = r;
		let n = e[t(324)](a)[t(359)]()[t(303)]();
		return n ? i()[t(285)][t(278)]((e) => e.key.includes(n) || e[t(297)][t(339)]((e) => e[t(303)]()[t(341)](n)) || e.school?.[t(303)]()[t(341)](n) || e[t(329)]?.includes(n)) : i()[t(285)];
	}), d = e.derived(() => i()[r(316)](i()[r(365)][r(314)]));
	function f(t) {
		var n = r;
		e[n(346)](s, t, !0), e[n(346)](c, void 0), e[n(324)](o)?.click();
	}
	var p = Ue(), m = e.sibling(e[r(293)](p), 2), h = e.child(m), g = e[r(288)](e[r(293)](h));
	e[r(313)](g), e[r(287)](h);
	var _ = e[r(288)](h, 2), v = e[r(288)](e[r(293)](_)), y = e.child(v);
	y[r(362)] = (y[r(340)] = null, "");
	var b = e.sibling(y);
	b[r(362)] = b.__value = "ally";
	var x = e[r(288)](b);
	x[r(362)] = x[r(340)] = r(327), e[r(287)](v), e[r(287)](_);
	var S = e[r(288)](_, 2), C = e[r(288)](e.child(S)), w = e[r(293)](C);
	w[r(362)] = (w[r(340)] = null, "");
	var T = e.sibling(w);
	e[r(326)](T, 17, () => ee, e[r(310)], (t, n) => {
		var i = r, a = je(), o = e[i(293)](a, !0);
		e[i(287)](a);
		var s = {};
		e[i(312)](() => {
			var t = i;
			e[t(309)](o, e[t(324)](n)), s !== (s = e.get(n)) && (a.value = (a[t(340)] = e[t(324)](n)) ?? "");
		}), e[i(319)](t, a);
	}), e.reset(C), e[r(287)](S);
	var E = e.sibling(S, 2), te = e.sibling(e[r(293)](E));
	e[r(313)](te), e[r(287)](E);
	var D = e[r(288)](E, 2), O = e.child(D), ne = e.child(O, !0);
	e[r(287)](O);
	var k = e[r(288)](O, 2);
	e.reset(D), e[r(287)](m);
	var A = e[r(288)](m, 2), j = e[r(293)](A), M = e[r(288)](j, 2), N = e[r(288)](M, 2);
	e[r(287)](A);
	var P = e[r(288)](A, 2);
	e[r(301)](P, (t) => e[r(346)](o, t), () => e[r(324)](o));
	var F = e[r(288)](P, 2), I = (t) => {
		var n = r;
		let a = e.derived(() => e[n(324)](c));
		var o = Me(), s = e[n(293)](o), l = e[n(293)](s);
		e.reset(s);
		var u = e[n(288)](s, 2), d = e[n(293)](u), f = e[n(288)](d, 2);
		e[n(287)](u), e[n(287)](o), e[n(312)](() => e[n(309)](l, "Replace all " + (i()[n(285)].length ?? "") + n(300) + (e[n(324)](a)[n(314)] ?? "") + "? Export first to keep a\n        copy, or use Merge file to combine them.")), e[n(357)](n(331), d, () => {
			var t = n;
			e[t(346)](c, void 0), i()[t(349)](e[t(324)](a), t(317));
		}), e.delegated(n(331), f, () => e[n(346)](c, void 0)), e.append(t, o);
	};
	e.if(F, (t) => {
		e[r(324)](c) && t(I);
	});
	var ie = e.sibling(F, 2), ae = (t) => {
		var n = Ne();
		e.append(t, n);
	};
	e.if(ie, (e) => {
		var t = r;
		i()[t(355)] || e(ae);
	});
	var L = e.sibling(ie, 2), oe = (t) => {
		var n = r, a = Pe(), o = e[n(293)](a, !0);
		e[n(287)](a), e[n(312)](() => e.set_text(o, i()[n(304)])), e.append(t, a);
	};
	e.if(L, (e) => {
		var t = r;
		i()[t(304)] && e(oe);
	});
	var R = e[r(288)](L, 2), se = (t) => {
		var n = r, a = Fe(), o = e[n(293)](a, !0);
		e[n(287)](a), e[n(312)](() => e[n(309)](o, i().rosterError)), e[n(319)](t, a);
	};
	e.if(R, (e) => {
		i().rosterError && e(se);
	});
	var ce = e[r(288)](R, 2), z = (t) => {
		var n = r, o = Ve(), s = e[n(291)](o), c = e.sibling(e.child(s));
		e.remove_input_defaults(c), e[n(287)](s);
		var d = e[n(288)](s, 2);
		e[n(326)](d, 21, () => e[n(324)](u), (e) => e[n(333)], (t, r) => {
			var a = n, o = ze(), s = e.child(o), c = e.child(s), u = e.child(c), d = (t) => {
				var n = We, i = Ie();
				let a;
				var o = e[n(293)](i, !0);
				e[n(287)](i), e.template_effect(() => {
					var t = n;
					e[t(295)](i, t(360), e.get(r).relation === "ally" ? t(358) : t(353)), a = e[t(343)](i, "", a, { color: Ee[e[t(324)](r)[t(329)]] }), e[t(309)](o, e.get(r)[t(329)] === t(334) ? "A" : "E");
				}), e[n(319)](t, i);
			};
			e.if(u, (t) => {
				var n = We;
				e[n(324)](r)[n(329)] && t(d);
			});
			var f = e[a(288)](u, 2), p = e[a(293)](f, !0);
			e[a(287)](f), e[a(287)](c);
			var m = e[a(288)](c, 2), h = e[a(293)](m), g = e.sibling(h, 2), _ = (t) => {
				var n = a, o = Le();
				e[n(312)](() => o[n(283)] = i().rosterBusy), e[n(357)](n(331), o, () => {
					var t = n;
					e.set(l, void 0), i()[t(306)](e.get(r).key);
				}), e[n(319)](t, o);
			}, v = (t) => {
				var n = a, i = Re();
				e[n(357)](n(331), i, () => e[n(346)](l, e[n(324)](r).key, !0)), e[n(319)](t, i);
			};
			e.if(g, (t) => {
				var n = a;
				e[n(324)](l) === e[n(324)](r)[n(333)] ? t(_) : t(v, -1);
			}), e[a(287)](m), e.reset(s);
			var y = e[a(288)](s, 2), b = e[a(293)](y, !0), x = e.sibling(b), S = (t) => {
				var n = a, i = e[n(356)]();
				e[n(312)]((t) => e[n(309)](i, " · Main: " + (t ?? "")), [() => e[n(324)](r)[n(297)][n(318)](", ")]), e[n(319)](t, i);
			};
			e.if(x, (t) => {
				var n = a;
				e[n(324)](r)[n(297)][n(281)] && t(S);
			}), e.reset(y), e[a(287)](o), e[a(312)](() => {
				var t = a;
				e[t(309)](p, e.get(r)[t(314)]), e.set_text(b, e[t(324)](r).school ?? t(354));
			}), e[a(357)](a(331), f, () => void i()[a(321)](e.get(r)[a(314)])), e[a(357)](a(331), h, () => i()[a(350)](e[a(324)](r)[a(314)])), e[a(319)](t, o);
		}, (t) => {
			var r = n, i = Be();
			e[r(319)](t, i);
		}), e[n(287)](d), e.bind_value(c, () => e[n(324)](a), (t) => e.set(a, t)), e[n(319)](t, o);
	}, le = (t) => {
		var n = He();
		e.append(t, n);
	};
	e.if(ce, (e) => {
		var t = r;
		i()[t(285)][t(281)] ? e(z) : e(le, -1);
	}), e[r(287)](p), e[r(312)](() => {
		var t = r;
		O[t(283)] = i().rosterBusy, e[t(309)](ne, e[t(324)](d) ? t(342) : t(315)), j[t(283)] = i()[t(330)] || !i()[t(285)][t(281)], M[t(283)] = i()[t(330)], N[t(283)] = i()[t(330)];
	}), e[r(279)](r(294), m, (e) => {
		e[r(344)]();
		let { name: t, school: n, mains: a, relation: o } = i().draft;
		i().saveAccount(t, {
			school: n,
			relation: o,
			mains: re(a, t)
		});
	}), e[r(286)](g, () => i()[r(365)][r(314)], (e) => i()[r(365)][r(314)] = e), e.bind_select_value(v, () => i()[r(365)].relation, (e) => i()[r(365)][r(329)] = e), e[r(338)](C, () => i().draft.school, (e) => i()[r(365)].school = e), e[r(286)](te, () => i()[r(365)].mains, (e) => i()[r(365)][r(297)] = e), e[r(357)]("click", k, () => i()[r(299)]()), e[r(357)](r(331), j, () => i()[r(298)]()), e[r(357)]("click", M, () => f(r(366))), e[r(357)]("click", N, () => f(r(317))), e.delegated(r(292), P, (t) => {
		var n = r;
		let a = t[n(280)].files?.[0];
		t[n(280)][n(362)] = "", a && (e[n(324)](s) === n(317) ? e.set(c, a, !0) : i()[n(349)](a, n(366)));
	}), e[r(319)](t, p), e[r(348)]();
}
e.delegate([J(331), J(292)]);
//#endregion
//#region packages/plugin-champions/src/Menu.svelte
var Y = Ke;
function Ke(e, t) {
	return e -= 313, qe()[e];
}
(function(e, t) {
	for (var n = Ke, r = e();;) try {
		if (-parseInt(n(401)) / 1 * (-parseInt(n(330)) / 2) + -parseInt(n(402)) / 3 * (parseInt(n(320)) / 4) + -parseInt(n(364)) / 5 + parseInt(n(327)) / 6 + parseInt(n(391)) / 7 + -parseInt(n(380)) / 8 + parseInt(n(333)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(qe, 185284);
function qe() {
	var e = /* @__PURE__ */ "Last updated: ,Edit account,click,Champions,updatedAt,<div class=\"svelte-1nd2j11\"><dt> </dt> <dd class=\"svelte-1nd2j11\"></dd></div>,title,<p>Leaderboard data is unavailable or out of date. Unranked means absent from the last saved\n          boards.</p>, <button class=\"link svelte-1nd2j11\" type=\"button\"> </button>,to_array,comment,searching,start,template_effect,enemy,toLocaleString,state,reset,nodeValue,test,player,name,length,1099850NKfHbH,<p>Unranked</p>,others,Enemy,plugin,relation,isSafeInteger,set_style,Add to accounts,account,each,ally,scrollIntoView,<div class=\"champions text-base svelte-1nd2j11\"><form class=\"svelte-1nd2j11\"><label class=\"svelte-1nd2j11\">Player name <input class=\"input svelte-1nd2j11\" maxlength=\"16\" required=\"\"/></label> <button class=\"btn preset-filled-primary-500\" type=\"submit\">Search</button></form> <form class=\"svelte-1nd2j11\"><label class=\"svelte-1nd2j11\">Leaderboard <select class=\"select svelte-1nd2j11\"></select></label> <label class=\"svelte-1nd2j11\">Rank <input class=\"input svelte-1nd2j11\" type=\"number\" min=\"1\" step=\"1\" required=\"\"/></label> <button class=\"btn preset-filled-primary-500\" type=\"submit\">Find rank</button></form> <!> <!> <!> <!> <footer class=\"svelte-1nd2j11\"><!> <p> </p> <!> <!> <!></footer> <!></div>,next,__value,1216352JqqZxx,<p role=\"status\">Looking up player…</p>,mains,from_html,get,value,isStale,append,label,bind_value,index,1454495FMQqbT,amount,lookup,remove_input_defaults,fields,lookupError,Ally,smooth,delegate,error,4127HqHnzG,321AiXTqD,<h3 class=\"svelte-1nd2j11\"> </h3> <!> <article data-account-details=\"\" class=\"svelte-1nd2j11\"><header class=\"svelte-1nd2j11\"><h4 class=\"svelte-1nd2j11\">Account</h4> <span data-account-name=\"\" class=\"svelte-1nd2j11\"> </span></header> <dl class=\"svelte-1nd2j11\"><div class=\"svelte-1nd2j11\"><dt>Ally or enemy</dt> <dd class=\"svelte-1nd2j11\"> </dd></div> <div class=\"svelte-1nd2j11\"><dt>School of magic</dt> <dd class=\"svelte-1nd2j11\"> </dd></div> <!></dl> <button class=\"btn preset-tonal-surface\" type=\"button\"> </button></article>,Never,child,<p> </p>,set_text,<p role=\"status\">Updating leaderboards…</p>,<option> </option>,nextUpdate,first_child,None,6340xCgQsx,<p role=\"alert\"> </p>,preventDefault,delegated,mob,sibling,accounts,1035066rJvPGn,Other accounts,derived,74eFQfMw,submit,event,1745082GCGQge,<div class=\"svelte-1nd2j11\"><dt> </dt> <dd class=\"svelte-1nd2j11\"> </dd></div>,Alt accounts,text,<article class=\"svelte-1nd2j11\"><h4 class=\"svelte-1nd2j11\"> </h4> <!></article>,Main accounts,pop,set".split(",");
	return qe = function() {
		return e;
	}, qe();
}
var Je = e[Y(383)](Y(316)), Ye = e[Y(383)](Y(381)), Xe = e[Y(383)](Y(321)), Ze = e[Y(383)]("<dl class=\"svelte-1nd2j11\"><div class=\"svelte-1nd2j11\"><dt>Rank</dt> <dd class=\"svelte-1nd2j11\"> </dd></div> <div class=\"svelte-1nd2j11\"><dt> </dt> <dd class=\"svelte-1nd2j11\"> </dd></div></dl>"), Qe = e.from_html(Y(365)), $e = e.from_html(Y(337)), et = e[Y(383)](Y(349), 1), tt = e[Y(383)](Y(346)), nt = e[Y(383)](Y(403), 1), rt = e[Y(383)](Y(334)), it = e[Y(383)]("<article data-mob-details=\"\" class=\"svelte-1nd2j11\"><h3 class=\"svelte-1nd2j11\"> </h3> <dl class=\"svelte-1nd2j11\"></dl> <p>Observations from NPC extras; values may vary.</p></article>"), at = e[Y(383)](Y(315)), ot = e.from_html(Y(313)), st = e[Y(383)](Y(348)), ct = e.from_html(Y(377));
function lt(t, n) {
	var r = Y;
	e.push(n, !0);
	let a = e[r(357)](""), o = e.state("skillful"), s = e[r(357)](1);
	i(t, {
		get plugin() {
			return n.Plugin;
		},
		title: r(344),
		children: (t, i) => {
			var c = r, l = ct(), u = e.child(l), d = e[c(405)](u), p = e[c(325)](e[c(405)](d));
			e[c(394)](p), e.reset(d), e[c(378)](2), e[c(358)](u);
			var m = e.sibling(u, 2), h = e[c(405)](m), g = e[c(325)](e[c(405)](h));
			e[c(374)](g, 21, () => y, e.index, (t, n) => {
				var r = c, i = Je(), a = e[r(405)](i, !0);
				e.reset(i);
				var o = {};
				e[r(354)](() => {
					var t = r;
					e.set_text(a, v[e[t(384)](n)][t(347)]), o !== (o = e[t(384)](n)) && (i[t(385)] = (i[t(379)] = e[t(384)](n)) ?? "");
				}), e.append(t, i);
			}), e[c(358)](g), e[c(358)](h);
			var _ = e[c(325)](h, 2), b = e[c(325)](e.child(_));
			e[c(394)](b), e[c(358)](_), e.next(2), e.reset(m);
			var x = e.sibling(m, 2), S = (t) => {
				var n = c, r = Ye();
				e[n(387)](t, r);
			};
			e.if(x, (e) => {
				var t = c;
				n[t(368)][t(352)] && e(S);
			});
			var C = e[c(325)](x, 2), w = (t) => {
				var r = c, i = Xe(), a = e[r(405)](i, !0);
				e[r(358)](i), e[r(354)](() => e[r(314)](a, n[r(368)][r(396)])), e[r(387)](t, i);
			};
			e.if(C, (e) => {
				n.plugin.lookupError && e(w);
			});
			var T = e[c(325)](C, 2), E = (t) => {
				var r = c;
				let i = e[r(329)](() => de(n.plugin[r(326)], n[r(368)][r(361)][r(362)]));
				var a = nt(), o = e[r(318)](a), s = e[r(405)](o, !0);
				e.reset(o);
				var l = e[r(325)](o, 2);
				e.each(l, 17, () => y, e.index, (t, i) => {
					var a = r;
					let o = e[a(329)](() => n[a(368)][a(361)][e[a(384)](i)]);
					var s = $e(), c = e.child(s), l = e[a(405)](c, !0);
					e[a(358)](c);
					var u = e[a(325)](c, 2), d = (t) => {
						var n = a, r = Ze(), s = e[n(405)](r), c = e[n(325)](e[n(405)](s), 2), l = e[n(405)](c);
						e[n(358)](c), e.reset(s);
						var u = e[n(325)](s, 2), d = e[n(405)](u), f = e.child(d, !0);
						e.reset(d);
						var p = e[n(325)](d, 2), m = e[n(405)](p, !0);
						e[n(358)](p), e[n(358)](u), e[n(358)](r), e[n(354)]((t, r) => {
							var a = n;
							e.set_text(l, "#" + (t ?? "")), e[a(314)](f, v[e.get(i)].value), e[a(314)](m, r);
						}, [() => e.get(o).rank[n(356)](), () => e[n(384)](o)[n(392)][n(356)]()]), e[n(387)](t, r);
					}, f = (t) => {
						var n = a, r = Qe();
						e[n(387)](t, r);
					};
					e.if(u, (t) => {
						e[a(384)](o) ? t(d) : t(f, -1);
					}), e[a(358)](s), e[a(354)](() => e[a(314)](l, v[e[a(384)](i)][a(347)])), e[a(387)](t, s);
				});
				var u = e[r(325)](l, 2), d = e.child(u), f = e[r(325)](e[r(405)](d), 2), p = e[r(405)](f, !0);
				e[r(358)](f), e[r(358)](d);
				var m = e.sibling(d, 2), h = e[r(405)](m), g = e[r(325)](e[r(405)](h), 2);
				let _;
				var b = e[r(405)](g, !0);
				e[r(358)](g), e.reset(h);
				var x = e[r(325)](h, 2), S = e.sibling(e[r(405)](x), 2), C = e[r(405)](S, !0);
				e[r(358)](S), e.reset(x);
				var w = e[r(325)](x, 2);
				e[r(374)](w, 17, () => [
					[r(338), e[r(384)](i)[r(382)]],
					[r(328), e[r(384)](i)[r(366)]],
					[r(335), e[r(384)](i).alts]
				], e[r(390)], (t, i) => {
					var a = r, o = e[a(329)](() => e[a(350)](e[a(384)](i), 2));
					let s = () => e[a(384)](o)[0], c = () => e[a(384)](o)[1];
					var l = e[a(351)](), u = e[a(318)](l), d = (t) => {
						var r = a, i = tt(), o = e[r(405)](i), l = e[r(405)](o, !0);
						e[r(358)](o);
						var u = e[r(325)](o, 2);
						e[r(374)](u, 21, c, e[r(390)], (t, i, a) => {
							var o = r;
							e[o(378)]();
							var s = et(), c = e.first_child(s, !0);
							c[o(359)] = a ? ", " : "";
							var l = e[o(325)](c), u = e[o(405)](l, !0);
							e[o(358)](l), e[o(354)](() => e[o(314)](u, e[o(384)](i))), e[o(323)](o(343), l, () => void n[o(368)].lookup(e[o(384)](i))), e.append(t, s);
						}, (t) => {
							var n = r;
							e[n(378)]();
							var i = e[n(336)](n(319));
							e[n(387)](t, i);
						}), e[r(358)](u), e[r(358)](i), e[r(354)](() => e[r(314)](l, s())), e[r(387)](t, i);
					};
					e.if(u, (e) => {
						var t = a;
						(c()[t(363)] || s() !== t(335)) && e(d);
					}), e[a(387)](t, l);
				}), e.reset(m);
				var T = e[r(325)](m, 2), E = e.child(T, !0);
				e.reset(T), e[r(358)](u), e[r(354)]((t) => {
					var a = r;
					e.set_text(s, n.plugin[a(361)][a(362)]), e[a(314)](p, e[a(384)](i)[a(362)]), _ = e[a(371)](g, "", _, { color: e[a(384)](i)[a(369)] ? Ee[e.get(i).relation] : void 0 }), e.set_text(b, e.get(i)[a(369)] === a(375) ? a(397) : e[a(384)](i)[a(369)] === a(355) ? a(367) : "Unknown"), e[a(314)](C, e[a(384)](i).school ?? "Unknown"), e.set_text(E, t);
				}, [() => n[r(368)][r(373)](e[r(384)](i)[r(362)]) ? r(342) : r(372)]), e.delegated(r(343), T, () => {
					var t = r;
					n[t(368)].edit(e[t(384)](i)[t(362)]), document.getElementById("champions-roster")?.[t(376)]({
						behavior: t(398),
						block: t(353)
					});
				}), e[r(387)](t, a);
			};
			e.if(T, (e) => {
				var t = c;
				n[t(368)][t(361)] && e(E);
			});
			var ee = e[c(325)](T, 2), te = (t) => {
				var r = c, i = it(), a = e[r(405)](i), o = e[r(405)](a, !0);
				e.reset(a);
				var s = e.sibling(a, 2);
				e[r(374)](s, 21, () => n[r(368)].mob[r(395)], e[r(390)], (t, n) => {
					var i = r, a = rt(), o = e[i(405)](a), s = e.child(o, !0);
					e[i(358)](o);
					var c = e[i(325)](o, 2), l = e[i(405)](c, !0);
					e[i(358)](c), e.reset(a), e[i(354)](() => {
						var t = i;
						e[t(314)](s, e[t(384)](n)[t(388)]), e[t(314)](l, e[t(384)](n)[t(385)]);
					}), e[i(387)](t, a);
				}), e[r(358)](s), e[r(378)](2), e[r(358)](i), e[r(354)](() => e[r(314)](o, n[r(368)].mob[r(362)])), e[r(387)](t, i);
			};
			e.if(ee, (e) => {
				var t = c;
				n.plugin[t(324)] && e(te);
			});
			var D = e[c(325)](ee, 2), O = e[c(405)](D), ne = (t) => {
				var n = c, r = at();
				e[n(387)](t, r);
			};
			e.if(O, (e) => {
				n[c(368)].loading && e(ne);
			});
			var k = e.sibling(O, 2), A = e[c(405)](k);
			e[c(358)](k);
			var j = e.sibling(k, 2), M = (t) => {
				var r = c, i = ot(), a = e[r(405)](i);
				e[r(358)](i), e[r(354)]((t) => e.set_text(a, "Next update: " + (t ?? "")), [() => new Date(n[r(368)][r(317)]())[r(356)]()]), e.append(t, i);
			};
			e.if(j, (e) => {
				var t = c;
				n[t(368)][t(345)] && e(M);
			});
			var N = e[c(325)](j, 2), P = (t) => {
				var n = c, r = st();
				e[n(387)](t, r);
			}, F = e[c(329)](() => n[c(368)][c(386)]());
			e.if(N, (t) => {
				e[c(384)](F) && t(P);
			});
			var re = e[c(325)](N, 2), I = (t) => {
				var r = c, i = Xe(), a = e.child(i, !0);
				e.reset(i), e[r(354)](() => e[r(314)](a, n.plugin[r(400)])), e[r(387)](t, i);
			};
			e.if(re, (e) => {
				var t = c;
				n[t(368)][t(400)] && e(I);
			}), e.reset(D), Ge(e[c(325)](D, 2), { get plugin() {
				return n.plugin;
			} }), e.reset(l), e[c(354)]((t) => e.set_text(A, c(341) + (t ?? "")), [() => n.plugin[c(345)] ? new Date(n.plugin[c(345)])[c(356)]() : c(404)]), e[c(332)](c(331), u, (t) => {
				var r = c;
				t[r(322)]();
				let i = f(e[r(384)](a));
				/^[a-z]{1,10}$/i[r(360)](i) && n.plugin[r(393)](i);
			}), e.bind_value(p, () => e.get(a), (t) => e[c(340)](a, t)), e[c(332)](c(331), m, (t) => {
				var r = c;
				t[r(322)](), e[r(384)](s) && Number[r(370)](e[r(384)](s)) && e[r(384)](s) > 0 && n[r(368)][r(393)]("", !0, e[r(384)](o), e.get(s));
			}), e.bind_select_value(g, () => e[c(384)](o), (t) => e[c(340)](o, t)), e[c(389)](b, () => e[c(384)](s), (t) => e[c(340)](s, t)), e.append(t, l);
		},
		$$slots: { default: !0 }
	}), e[r(339)]();
}
e[Y(399)](["click"]);
//#endregion
//#region packages/plugin-champions/src/Icon.svelte
var ut = dt;
(function(e, t) {
	for (var n = dt, r = e();;) try {
		if (parseInt(n(123)) / 1 * (-parseInt(n(134)) / 2) + parseInt(n(132)) / 3 * (parseInt(n(135)) / 4) + parseInt(n(126)) / 5 * (-parseInt(n(128)) / 6) + parseInt(n(131)) / 7 + -parseInt(n(124)) / 8 * (-parseInt(n(127)) / 9) + -parseInt(n(125)) / 10 * (parseInt(n(129)) / 11) + -parseInt(n(133)) / 12 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(ft, 901692);
function dt(e, t) {
	return e -= 123, ft()[e];
}
function ft() {
	var e = [
		"10431636iGBYHO",
		"82asGkhJ",
		"636964YohEfM",
		"2851sHpSOQ",
		"14103368nagnyf",
		"10QEibXH",
		"144745AyGjdf",
		"9OHsklC",
		"126bJJiEm",
		"2726559YfYAgD",
		"from_html",
		"1291906YdulIE",
		"15LUUObJ"
	];
	return ft = function() {
		return e;
	}, ft();
}
var pt = e[ut(130)]("<div class=\"sidebar-icon\" role=\"img\" aria-label=\"Champions\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" height=\"32px\" width=\"32px\"><path d=\"M6.5 21H3c-.55 0-1-.45-1-1V10c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1v10c0 .55-.45 1-1 1m7.25-18h-3.5c-.55 0-1 .45-1 1v16c0 .55.45 1 1 1h3.5c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1M21 11h-3.5c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1H21c.55 0 1-.45 1-1v-8c0-.55-.45-1-1-1\"></path></svg></div>");
function mt(t) {
	var n = pt();
	e.append(t, n);
}
//#endregion
//#region packages/plugin-champions/src/mob.ts
(function(e, t) {
	let n = ht, r = e();
	for (;;) try {
		if (parseInt(n(171)) / 1 + parseInt(n(169)) / 2 * (-parseInt(n(177)) / 3) + parseInt(n(183)) / 4 * (parseInt(n(189)) / 5) + -parseInt(n(179)) / 6 * (-parseInt(n(182)) / 7) + -parseInt(n(170)) / 8 * (parseInt(n(178)) / 9) + -parseInt(n(193)) / 10 * (-parseInt(n(175)) / 11) + -parseInt(n(181)) / 12 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(X, 883198);
function ht(e, t) {
	return e -= 169, X()[e];
}
function gt(e, t) {
	let n = ht, r = t && typeof t == "object" ? t : {};
	return {
		name: e,
		fields: [
			["minHp", n(180)],
			[n(192), "Maximum HP"],
			[n(188), "Base experience"],
			["challengeLevel", n(173)],
			[n(176), "Unique mob"],
			[n(185), n(174)],
			[n(184), n(186)],
			["averageSpawn", n(172)],
			[n(194), "Long respawn (minutes)"]
		][n(190)](([e, t]) => {
			let i = n, a = e in r ? r[e] : void 0;
			return {
				label: t,
				value: typeof a === i(195) && Number[i(187)](a) ? String(a) : typeof a === i(196) ? a ? "Yes" : "No" : i(191)
			};
		})
	};
}
function X() {
	let e = /* @__PURE__ */ "1631lqfDZZ.5796WspToK.fastSpawn.superFastSpawn.Fast respawn (minutes).isFinite.baseExp.85LjMEfM.map.unknown.maxHp.2076860fKTLMz.longSpawn.number.boolean.280454myZjEP.4000312GgAooK.1559562csmVBB.Average respawn (minutes).Challenge level.Super fast respawn (minutes).33GhxHBq.uniqueMob.3aacawl.18PkLJbr.8214MQZagd.Minimum HP.6032724LcXKwu".split(".");
	return X = function() {
		return e;
	}, X();
}
//#endregion
//#region packages/plugin-champions/src/sync.ts
(function(e, t) {
	let n = Z, r = e();
	for (;;) try {
		if (-parseInt(n(164)) / 1 + parseInt(n(166)) / 2 + -parseInt(n(153)) / 3 + -parseInt(n(162)) / 4 * (-parseInt(n(170)) / 5) + parseInt(n(171)) / 6 + parseInt(n(159)) / 7 * (-parseInt(n(154)) / 8) + -parseInt(n(152)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(xt, 828315);
function Z(e, t) {
	return e -= 151, xt()[e];
}
var _t, vt, Q = /* @__PURE__ */ new Set();
function yt(e) {
	let t = Z;
	return Object[t(165)]({
		name: e[t(158)],
		school: e.school,
		relation: e[t(160)],
		mains: Object[t(165)]([...e[t(163)]]),
		updated: Object[t(165)]({ ...e[t(167)] })
	});
}
function bt(e) {
	let t = Z, n = (t) => e(t);
	Q.add(n);
	try {
		n(vt);
	} catch (e) {
		throw Q[t(161)](n), e;
	}
	return () => Q.delete(n);
}
function xt() {
	let e = [
		"314248bjBUKi",
		"error",
		"has",
		"isArray",
		"name",
		"119KTxaQK",
		"relation",
		"delete",
		"4LzCuCH",
		"mains",
		"140656EWPWwi",
		"freeze",
		"3238060zUXLXA",
		"updated",
		"length",
		"Champions account subscriber failed",
		"6086930usDMVA",
		"933900LbOAxe",
		"map",
		"flatMap",
		"10446597sqgRwr",
		"583755Uzxewh"
	];
	return xt = function() {
		return e;
	}, xt();
}
async function St(e) {
	let t = Z;
	if (!_t || !Array[t(157)](e)) return 0;
	let n = e[t(151)]((e) => I(e) ?? []);
	return n[t(168)] ? _t.merge(n) : 0;
}
function Ct(e) {
	_t = e, e || wt(void 0);
}
function wt(e) {
	let t = Z;
	vt = e && Object[t(165)](e[t(172)](yt));
	for (let e of [...Q]) if (Q[t(156)](e)) try {
		e(vt);
	} catch (e) {
		console[t(155)](t(169), e);
	}
}
//#endregion
//#region packages/plugin-champions/src/plugin.svelte.ts
var $ = Et;
(function(e, t) {
	let n = Et, r = e();
	for (;;) try {
		if (-parseInt(n(268)) / 1 + parseInt(n(342)) / 2 + parseInt(n(405)) / 3 + parseInt(n(426)) / 4 + parseInt(n(397)) / 5 * (parseInt(n(218)) / 6) + parseInt(n(432)) / 7 + -parseInt(n(315)) / 8 * (parseInt(n(348)) / 9) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Tt, 763722);
function Tt() {
	let e = /* @__PURE__ */ "open(setAccounts(error(rosterStatus(putAccounts(school(pluginUtils(champions-accounts-(filter(isNameColor(Right(skill_total_color(player(account(set(onLoad(replace(profileId(Show the school of magic from your account list, such as \"Evo\" or \"Illu\", left of player names, below any ally or enemy letter.(Show player skill total(710468UczWJe(Tecla de detalles(rosterBusy(Champions database unavailable(Leaderboard update failed: (key(423xfXrhY(Show a green \"A\" left of ally names and a red \"E\" left of enemy names from your account list.(isStale(createElement(control(loading(get(bool( added, (query(target(code(translations(showSkillTotal(shortcut(skillTotalAlignment(rosterTask(relationOf(includes(map(application/json(isNpcName(textReady(test(database(stringify(draft(top(champions(persistent(mouseup(Account names are 1–10 letters.(Could not read the account list: (skill_total_above_name(Exported (getSnapshot(state(getBoundingClientRect(skillTotalColor(color(held(show_school_labels(showRelationLabels(Segure esta tecla e clique com o botão direito no nome de um jogador. Clique para gravar; Escape cancela.(sort(contextmenu(createObjectURL(head(then(235rtNFUp(dispose(Allow skill totals to share a row with labels from other plugins, such as damage.(No player found at that rank.(Show skill total above name(bind(searching(lookup(3863421BeIhqF(width(text(rel(catch(.json(lookup_key(Tecla de detalhes(cache(showIcon(revokeObjectURL(relations(Removed (Merged (preventDefault(Share skill total line(css(clientY(inputReady(resolve(localeCompare(2512872nwQDrp(Could not read Champions data: (some(message(int(changed(1406286HpLMsP(select(removeAccount(Show a player's skill total alongside their name.(177090GvBuaW(opened(skill_total_share_line(keyboard(accounts(observe(Show sidebar icon(getLayoutMap(activeElement(@duplicis/plugin-npc-extras(keydown(mergeShared(href(join(skill_total_cache_size(hotkey(onPersistentChange(names(remove(Choose the color of the level text above or beside player names.(lookupError(importAccounts(link( account(close(now(Skill total color(byRank(helpers(disposed(layout(saveAccount(mob(clearDraft(Show school labels(Segure a tecla de detalhes e clique com o botão direito em um nome para ver suas classificações. Atualizadas a cada hora.(#c2b3ff(profile(sidebar(exportAccounts(Saved (stopImmediatePropagation(proxy(canvas(deleteAccount(Show ally and enemy labels(stylesheet(rosterError(find(show_icon(1019227QesWmp(toISOString(download(every(space(relation(Default(reloadAccounts(right(name(height(schools(show_skill_total(forPlugin(own( updated.(schoolOf(removeEventListener(blur(function(appendChild(skill_total_alignment(Preferred side in a shared row. Default yields to the other label.(getMobInfo(snapshot(game(SubwindowId(syncQueue(Mantén la tecla de detalles y haz clic derecho en un nombre para ver sus clasificaciones. Se actualizan cada hora.(refresh(skillTotalShareLine(lookupKey(Left(values(session(. Previous data is retained; retrying in one minute.(left(showSchoolLabels(addEventListener(mousedown(button(clear(isEditableTarget(skillTotalAbove(Champions requires a Duplicis client with NPC name utilities(Show the sidebar icon to open Champions. Player-name shortcuts remain available when hidden.(updatedAt(353432gaLsWQ(Player details key(length(_hotkeys(onProfileCopy(config(repeat".split("(");
	return Tt = function() {
		return e;
	}, Tt();
}
function Et(e, t) {
	return e -= 215, Tt()[e];
}
var Dt = {
	input: $(387),
	default: $(254),
	i18n: { en: {
		display_name: $(244),
		description: $(237)
	} }
};
function Ot(e, t) {
	let n = $, r = URL[n(394)](new Blob([e], { type: n(368) })), i = document[n(351)]("a");
	i[n(230)] = r, i[n(270)] = t, i.click(), setTimeout(() => URL[n(415)](r), 3e4);
}
var kt = () => ({
	name: "",
	school: null,
	mains: "",
	relation: null
}), At = {
	default: !0,
	children: [
		$(220),
		"skill_total_alignment",
		$(333),
		$(232),
		$(381)
	],
	i18n: { en: {
		display_name: $(341),
		description: $(217)
	} }
}, jt = class i extends n {
	static [$(277)] = "@duplicis/plugin-champions";
	static icon = { component: mt };
	static menu = { component: lt };
	static async [$(319)](e, t) {
		let n = $, r = i.instance, a = r?.database ?? new _e(), o = () => !r && !a[n(377)], s = await a[n(222)](e);
		if (o() || (s[n(317)] && await a[n(326)](t, s, !0), o())) throw Error(n(345));
	}
	bind = {
		skillTotalAlignment: this[$(320)]($(289), $(215), {
			default: 1,
			values: [
				$(274),
				$(300),
				"Right"
			],
			i18n: { en: {
				display_name: "Skill total alignment",
				description: $(290)
			} }
		}),
		skillCacheSize: this[$(320)]($(232), $(430), {
			default: 64,
			min: 1,
			max: be,
			i18n: { en: {
				display_name: "Player skill cache size",
				description: "Maximum player skill totals kept in memory this session. Least recently used entries are evicted. Changes apply immediately. Default: 64."
			} }
		}),
		skillTotalColor: this[$(320)]($(333), $(407), Dt),
		skillTotalShareLine: this[$(320)]($(220), $(355), {
			default: !0,
			i18n: { en: {
				display_name: $(420),
				description: $(399)
			} }
		}),
		showSkillTotal: this[$(320)]($(280), $(355), At),
		skillTotalAbove: this.config($(381), $(355), {
			default: !0,
			i18n: { en: {
				display_name: $(401),
				description: "Place skill totals above player names instead of beside them."
			} }
		}),
		showRelationLabels: this.config("show_relation_labels", $(355), {
			default: !0,
			i18n: { en: {
				display_name: $(263),
				description: $(349)
			} }
		}),
		showSchoolLabels: this[$(320)]($(389), $(355), {
			default: !0,
			i18n: { en: {
				display_name: $(252),
				description: $(340)
			} }
		}),
		showIcon: this[$(320)]($(267), "bool", {
			default: !0,
			i18n: {
				en: {
					display_name: $(224),
					description: $(313)
				},
				es: {
					display_name: "Mostrar icono lateral",
					description: "Muestra el icono lateral para abrir Champions. Los atajos siguen disponibles al ocultarlo."
				},
				"pt-BR": {
					display_name: "Mostrar ícone lateral",
					description: "Mostra o ícone lateral para abrir Champions. Os atalhos continuam disponíveis ao ocultá-lo."
				}
			}
		}),
		lookupKey: this[$(320)]($(411), $(233), {
			default: "Control",
			i18n: {
				en: {
					display_name: $(316),
					description: "Hold this key and right-click a player or mob name on the main canvas. Click to record a key or combination; Escape cancels."
				},
				es: {
					display_name: $(343),
					description: "Mantén esta tecla y haz clic derecho en el nombre de un jugador. Pulsa para grabar; Escape cancela."
				},
				"pt-BR": {
					display_name: $(412),
					description: $(391)
				}
			}
		})
	};
	[$(372)] = new _e();
	[$(413)] = new ye(this.database);
	#e = e[$(384)]();
	get [$(334)]() {
		return e.get(this.#e);
	}
	set [$(334)](t) {
		e.set(this.#e, t);
	}
	#t = e[$(384)]();
	get [$(250)]() {
		return e[$(354)](this.#t);
	}
	set mob(t) {
		e[$(336)](this.#t, t);
	}
	#n = e[$(384)](!0);
	get [$(361)]() {
		return e[$(354)](this.#n);
	}
	set showSkillTotal(t) {
		e[$(336)](this.#n, t, !0);
	}
	#r = e[$(384)](!0);
	get [$(311)]() {
		return e[$(354)](this.#r);
	}
	set [$(311)](t) {
		e[$(336)](this.#r, t, !0);
	}
	#i = e[$(384)](!0);
	get skillTotalShareLine() {
		return e.get(this.#i);
	}
	set [$(298)](t) {
		e[$(336)](this.#i, t, !0);
	}
	#a = e[$(384)]($(304));
	get [$(363)]() {
		return e.get(this.#a);
	}
	set [$(363)](t) {
		e.set(this.#a, t, !0);
	}
	#o = e.state($(254));
	get [$(386)]() {
		return e[$(354)](this.#o);
	}
	set [$(386)](t) {
		e[$(336)](this.#o, t, !0);
	}
	#s = e[$(384)](!0);
	get [$(390)]() {
		return e[$(354)](this.#s);
	}
	set [$(390)](t) {
		e[$(336)](this.#s, t, !0);
	}
	#c = e[$(384)](!0);
	get [$(305)]() {
		return e[$(354)](this.#c);
	}
	set [$(305)](t) {
		e[$(336)](this.#c, t, !0);
	}
	#l = e.state([]);
	get [$(222)]() {
		return e[$(354)](this.#l);
	}
	set [$(222)](t) {
		e.set(this.#l, t);
	}
	#u = e.state(e[$(260)](kt()));
	get [$(374)]() {
		return e[$(354)](this.#u);
	}
	set draft(t) {
		e[$(336)](this.#u, t, !0);
	}
	#d = e.state(!1);
	get [$(344)]() {
		return e[$(354)](this.#d);
	}
	set [$(344)](t) {
		e[$(336)](this.#d, t, !0);
	}
	#f = e.state("");
	get rosterStatus() {
		return e[$(354)](this.#f);
	}
	set [$(325)](t) {
		e[$(336)](this.#f, t, !0);
	}
	#p = e.state("");
	get [$(265)]() {
		return e.get(this.#p);
	}
	set [$(265)](t) {
		e.set(this.#p, t, !0);
	}
	#m = e.state(!0);
	get [$(377)]() {
		return e.get(this.#m);
	}
	set [$(377)](t) {
		e[$(336)](this.#m, t, !0);
	}
	[$(255)] = 0;
	[$(416)] = /* @__PURE__ */ new Map();
	[$(279)] = /* @__PURE__ */ new Map();
	#h = e[$(384)](0);
	get [$(314)]() {
		return e[$(354)](this.#h);
	}
	set [$(314)](t) {
		e[$(336)](this.#h, t, !0);
	}
	#g = e[$(384)](!1);
	get [$(353)]() {
		return e[$(354)](this.#g);
	}
	set [$(353)](t) {
		e[$(336)](this.#g, t, !0);
	}
	#_ = e[$(384)](!1);
	get [$(403)]() {
		return e[$(354)](this.#_);
	}
	set [$(403)](t) {
		e[$(336)](this.#_, t, !0);
	}
	#v = e[$(384)]("");
	get error() {
		return e[$(354)](this.#v);
	}
	set [$(324)](t) {
		e[$(336)](this.#v, t, !0);
	}
	#y = e[$(384)]("");
	get [$(238)]() {
		return e[$(354)](this.#y);
	}
	set [$(238)](t) {
		e[$(336)](this.#y, t, !0);
	}
	[$(247)] = !1;
	[$(357)] = 0;
	[$(362)] = [$(352)];
	held = /* @__PURE__ */ new Map();
	[$(248)];
	[$(291)];
	[$(295)] = Promise[$(424)]();
	async [$(337)]() {
		let e = $, n = r[e(328)][e(281)](this);
		if (!(e(369) in n[e(235)]) || typeof n.names.isNpcName !== e(287)) throw Error(e(312));
		let i = n.names.isNpcName;
		u(n[e(235)]), this[e(255)] = n[e(339)] ?? 0;
		let a = (e) => i(e) === !0, o = e(227);
		try {
			let t = await import(o);
			typeof t[e(291)] == "function" && (this[e(291)] = t[e(291)]);
		} catch {}
		n[e(282)](() => this[e(398)]());
		for (let t of [
			e(361),
			"skillTotalAbove",
			e(298),
			e(390),
			e(305)
		]) this[t] = await this[e(402)][t].get(), this[e(402)][t].on(e(431), (e) => this[t] = e);
		let s = (t) => {
			let n = e;
			this[n(363)] = t === "Left" ? n(304) : t === n(332) ? n(276) : "default";
		};
		s(await this[e(402)][e(363)][e(354)]()), this[e(402)].skillTotalAlignment.on(e(431), s);
		let l = (t) => {
			let n = e;
			this[n(386)] = /^#[0-9a-f]{6}$/i[n(371)](t) ? t : n(254);
		};
		l(await this[e(402)][e(386)][e(354)]()), this[e(402)][e(386)].on("changed", l), await ke(this, n), Oe(this, n), this[e(372)].onPersistentChange = (t) => {
			let n = e;
			this[n(247)] || (this[n(377)] = t, t && this[n(275)]());
		};
		try {
			this[e(323)](await this[e(372)][e(222)](this[e(255)]));
		} catch (t) {
			this[e(265)] = e(380) + String(t);
		}
		this[e(377)] = this.database[e(377)], Ct({ merge: (t) => this[e(229)](t) }), n[e(282)](() => this[e(402)][e(299)][e(318)]?.());
		let d = document[e(351)](e(240));
		d[e(408)] = e(264), d[e(230)] = new URL([e(376), e(421)][e(231)]("."), import.meta.url)[e(230)], document[e(395)][e(288)](d), n[e(282)](() => d[e(236)]());
		let f = (e) => r.sidebar.setIconVisible(this, e);
		f(await this[e(402)].showIcon[e(354)]()), this.bind[e(414)].on(e(431), f);
		let p = (t) => {
			let n = e, r = h(t);
			r && (this[n(362)] = r), this[n(388)].clear();
		};
		p(await this[e(402)][e(299)].get()), this[e(402)][e(299)].on(e(431), p), navigator[e(221)]?.[e(225)]()[e(396)]((t) => {
			let n = e;
			this[n(247)] || (this[n(248)] = t);
		}).catch(() => {});
		let m = (t) => {
			let r = e;
			if (n[r(246)][r(310)](t, document[r(226)]) || t[r(321)]) return;
			let i = this[r(248)]?.[r(354)](t[r(359)]) ?? t[r(347)];
			this.held[r(336)](t[r(359)] || t[r(347)], i === " " ? r(272) : i.toLowerCase());
		}, g = (t) => {
			let n = e;
			this[n(388)].delete(t.code || t[n(347)]);
		}, _ = !1, v = () => {
			let t = e;
			this[t(388)][t(309)](), _ = !1;
		}, y = (t) => {
			let n = e;
			t[n(419)](), t[n(259)]();
		}, b = (i) => {
			let o = e;
			if (i.button !== 2 || i[o(358)] !== r[o(261)] || (_ = !1, n[o(246)][o(310)](i, document[o(226)]))) return;
			let s = [...this[o(388)][o(301)]()];
			if (!this[o(362)][o(271)]((e) => s[o(366)](e))) return;
			let l = n[o(302)][o(383)]();
			if (!l[o(370)] || !l[o(423)]) return;
			let u = r.canvas, d = u[o(385)]();
			if (!d[o(406)] || !d[o(278)]) return;
			let f = {
				x: (i.clientX - d[o(304)]) * u[o(406)] / d[o(406)],
				y: (i[o(422)] - d[o(375)]) * u[o(278)] / d[o(278)]
			};
			if (!r[o(293)]) return;
			let p = c(r[o(293)], f, n.text[o(383)](t[o(294)].MainCanvas), n.names[o(331)], a);
			p && (_ = !0, y(i), a(p) ? this.lookupMob(p) : this[o(404)](p));
		}, x = (t) => {
			t[e(308)] === 2 && _ && (y(t), _ = !1);
		}, S = (t) => {
			let n = e;
			t[n(358)] === r[n(261)] && (_ || this[n(362)][n(271)]((e) => [...this[n(388)][n(301)]()][n(366)](e))) && y(t);
		};
		document.addEventListener(e(228), m, !0), document[e(306)]("keyup", g, !0), document.addEventListener(e(307), b, !0), document[e(306)](e(378), x, !0), document.addEventListener(e(393), S, !0), window[e(306)](e(286), v), n[e(302)][e(223)](v), n[e(282)](() => {
			let t = e;
			document[t(285)]("keydown", m, !0), document[t(285)]("keyup", g, !0), document[t(285)](t(307), b, !0), document[t(285)](t(378), x, !0), document.removeEventListener("contextmenu", S, !0), window[t(285)]("blur", v);
		});
		let C = setInterval(() => {
			let t = e;
			this[t(297)]();
		}, 6e4);
		n[e(282)](() => clearInterval(C)), this[e(297)]();
	}
	async refresh() {
		let e = $;
		if (!(this[e(353)] || this[e(247)])) {
			this[e(353)] = !0;
			try {
				if (this[e(314)] = await this[e(372)][e(314)](), this.disposed || S(this[e(314)], Date[e(243)]())) return;
				this.error = "", this[e(314)] = await this.cache[e(297)](), this[e(334)] && !this[e(247)] && await this[e(404)](this.player[e(277)], !1);
			} catch (t) {
				this.disposed || (this[e(324)] = e(346) + (t instanceof Error ? t[e(429)] : String(t)) + e(303));
			} finally {
				this[e(247)] || (this[e(353)] = !1);
			}
		}
	}
	async [$(404)](e, t = !0, n, a) {
		let o = $, s = ++this.query;
		this.lookupError = "", this[o(403)] = !0, this.player = void 0, this[o(250)] = void 0, t && r[o(256)][o(219)]() !== this[o(277)] && r[o(256)][o(322)](i);
		try {
			let t = n && a ? await this.database[o(245)](n, a) : await this[o(372)][o(354)](e);
			if (this[o(247)] || s !== this[o(357)]) return;
			t ? this[o(334)] = t : n ? this.lookupError = o(400) : this[o(334)] = x(p(e));
		} catch (e) {
			!this[o(247)] && s === this[o(357)] && (this.lookupError = o(427) + String(e));
		} finally {
			!this.disposed && s === this[o(357)] && (this[o(403)] = !1);
		}
	}
	lookupMob(e) {
		let t = $;
		this[t(357)]++, this[t(403)] = !1, this.lookupError = "", this[t(334)] = void 0, this[t(250)] = gt(e, this[t(291)]?.(e)), r[t(256)][t(219)]() !== this.name && r[t(256)][t(322)](i);
	}
	[$(323)](e) {
		let t = $;
		this[t(222)] = [...e][t(392)]((e, n) => e[t(347)][t(425)](n[t(347)])), this[t(416)] = new Map(this[t(222)].flatMap((e) => e[t(273)] ? [[e.key, e[t(273)]]] : [])), this[t(279)] = new Map(this.accounts.flatMap((e) => e[t(327)] ? [[e[t(347)], e[t(327)]]] : [])), this[t(247)] || wt(this[t(222)]);
	}
	mergeShared(e) {
		let t = $, n = this[t(295)][t(396)](async () => {
			let n = t;
			if (this[n(247)]) return 0;
			let r = await this[n(372)][n(222)](this[n(255)]), i = se(r, e);
			if (!i[n(317)] || this.disposed) return 0;
			await this.database.putAccounts(this.profile, i);
			let a = new Map(r.map((e) => [e[n(347)], e]));
			for (let e of i) a[n(336)](e.key, e);
			return this[n(247)] || this[n(323)]([...a[n(301)]()]), i[n(317)];
		});
		return this[t(295)] = n[t(409)](() => void 0), n;
	}
	[$(275)]() {
		let e = $, t = this[e(295)][e(396)](async () => {
			let t = e;
			if (this[t(247)]) return;
			let n = await this[t(372)][t(222)](this[t(255)]);
			this[t(247)] || this.setAccounts(n);
		});
		return this[e(295)] = t[e(409)](() => void 0), t;
	}
	[$(365)](e) {
		let t = $;
		return this[t(416)][t(354)](A(e));
	}
	[$(284)](e) {
		let t = $;
		return this[t(279)][t(354)](A(e));
	}
	[$(335)](e) {
		let t = $, n = A(e);
		return this[t(222)][t(266)]((e) => e[t(347)] === n);
	}
	edit(e) {
		let t = $, n = this[t(335)](e);
		this[t(374)] = n ? {
			name: n.name,
			school: n.school,
			mains: n.mains.join(", "),
			relation: n[t(273)]
		} : {
			...kt(),
			name: p(e)
		};
	}
	[$(251)]() {
		let e = $;
		this[e(374)] = kt();
	}
	async [$(364)](e) {
		let t = $;
		if (!this.rosterBusy) {
			this[t(344)] = !0, this[t(265)] = "", this[t(325)] = "";
			try {
				let n = await e();
				this[t(247)] || (this[t(325)] = n);
			} catch (e) {
				this[t(247)] || (this[t(265)] = e instanceof Error ? e.message : String(e));
			} finally {
				this[t(247)] || (this[t(344)] = !1);
			}
		}
	}
	[$(249)](e, t) {
		let n = $;
		return this[n(364)](async () => {
			let r = n;
			if (!k(e)) throw Error(r(379));
			let i = ie(e, t, Date.now(), this[r(335)](e));
			return await this[r(372)].putAccounts(this[r(255)], [i]), this[r(323)]([...this.accounts[r(330)]((e) => e[r(347)] !== i[r(347)]), i]), this.clearDraft(), r(258) + i[r(277)] + ".";
		});
	}
	[$(216)](e) {
		let t = $;
		return this[t(364)](async () => {
			let n = t;
			await this[n(372)][n(262)](this.profile, e);
			let r = this[n(222)][n(266)]((t) => t[n(347)] === e);
			return this.setAccounts(this[n(222)][n(330)]((t) => t[n(347)] !== e)), n(417) + (r?.name ?? e) + ".";
		});
	}
	[$(257)]() {
		let t = $, n = (/* @__PURE__ */ new Date())[t(269)]().slice(0, 10);
		Ot(JSON[t(373)](le(e[t(292)](this[t(222)]), Date[t(243)]()), null, 2), t(329) + n + t(410)), this[t(265)] = "", this[t(325)] = t(382) + this.accounts[t(317)] + t(241) + (this.accounts[t(317)] === 1 ? "" : "s") + ".";
	}
	[$(239)](e, t) {
		let n = $;
		return this[n(364)](async () => {
			let r = n, i = ue(await e[r(407)]());
			if (t === r(338)) return await this[r(372)][r(326)](this[r(255)], i, !0), this.disposed || this[r(323)](i), "Replaced the account list with " + i.length + r(241) + (i[r(317)] === 1 ? "" : "s") + ".";
			let a = await this[r(372)][r(222)](this[r(255)]), o = se(a, i);
			await this[r(372)][r(326)](this[r(255)], o);
			let s = new Map(a[r(367)]((e) => [e[r(347)], e]));
			for (let e of o) s.set(e[r(347)], e);
			this[r(247)] || this[r(323)]([...s[r(301)]()]);
			let c = o[r(330)]((e) => !a[r(428)]((t) => t[r(347)] === e.key))[r(317)];
			return r(418) + i[r(317)] + r(241) + (i[r(317)] === 1 ? "" : "s") + ": " + c + r(356) + (o.length - c) + r(283);
		});
	}
	[$(350)]() {
		let e = $;
		return !S(this[e(314)], Date[e(243)]());
	}
	nextUpdate() {
		let e = $;
		return this[e(314)] + b;
	}
	dispose() {
		let e = $;
		this.disposed = !0, this[e(372)][e(234)] = void 0, Ct(void 0), this.query++, this.cache[e(398)](), this[e(388)][e(309)](), r[e(256)].opened() === this[e(277)] && r[e(256)][e(242)]();
	}
	onExit() {
		let e = $;
		this[e(398)]();
	}
};
//#endregion
//#region packages/plugin-champions/src/index.ts
jt[$(360)]({
	en: {
		display_name: $(376),
		description: "Hold the player details key and right-click a name to view cached leaderboard ranks. Leaderboards update hourly."
	},
	es: {
		display_name: $(376),
		description: $(296)
	},
	"pt-BR": {
		display_name: $(376),
		description: $(253)
	}
}), (function(e, t) {
	for (var n = Mt, r = e();;) try {
		if (-parseInt(n(127)) / 1 + parseInt(n(136)) / 2 + -parseInt(n(130)) / 3 * (parseInt(n(135)) / 4) + parseInt(n(128)) / 5 * (parseInt(n(129)) / 6) + parseInt(n(134)) / 7 + -parseInt(n(132)) / 8 + -parseInt(n(131)) / 9 * (parseInt(n(133)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Nt, 874808);
function Mt(e, t) {
	return e -= 127, Nt()[e];
}
function Nt() {
	var e = [
		"1039130dFHYyQ",
		"30yOztOB",
		"39EgbhRK",
		"9xmNXiq",
		"3275368SOJnWJ",
		"11726870OfDGcI",
		"4370401KkWEqN",
		"55844BwbvFR",
		"3369452fbHYSa",
		"709790VkpblC"
	];
	return Nt = function() {
		return e;
	}, Nt();
}
//#endregion
export { jt as ChampionsPlugin, jt as default, St as mergeSharedAccounts, bt as subscribeToAccounts };
