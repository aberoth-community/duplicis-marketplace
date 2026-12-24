import * as e from "svelte/internal/client";
import { GameConstants as t, Plugin as n, client as r } from "@duplicis/core";
import "svelte/internal/disclose-version";
import { PluginSideMenu as i } from "@duplicis/plugin-settings";
import "svelte/internal/flags/legacy";
//#region \0rolldown/runtime.js
var a = o;
(function(e, t) {
	for (var n = o, r = e();;) try {
		if (parseInt(n(243)) / 1 + parseInt(n(253)) / 2 * (-parseInt(n(230)) / 3) + -parseInt(n(239)) / 4 + parseInt(n(227)) / 5 + parseInt(n(251)) / 6 * (parseInt(n(233)) / 7) + parseInt(n(252)) / 8 * (parseInt(n(224)) / 9) + parseInt(n(245)) / 10 * (-parseInt(n(241)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(s, 307461);
function o(e, t) {
	return e -= 224, s()[e];
}
Object[a(232)], Object[a(240)], Object[a(246)], Object[a(237)], Object[a(255)], Object.prototype[a(244)];
function s() {
	var e = /* @__PURE__ */ "1531624SjgrlE,7618hOzQMf,undefined,getPrototypeOf,name,base64,apply,9jWQNRI,function,length,2028575ZJHIRQ,\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.,call,279hgEUen,object,create,479129AUzFGp,toStringTag,default,exports,getOwnPropertyNames,Calling `require` for \",43272FVnanm,defineProperty,2442syrudC,charCodeAt,291505UTtcgr,hasOwnProperty,12820aqJTal,getOwnPropertyDescriptor,bind,enumerable,__esModule,module.exports,6rRgjcU".split(",");
	return s = function() {
		return e;
	}, s();
}
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = o, r = t.length, i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), a = 0, s = 0; a < r;) {
			var c = e[t[n(242)](a++)], l = e[t.charCodeAt(a++)], u = e[t[n(242)](a++)], d = e[t.charCodeAt(a++)];
			i[s++] = c << 2 | l >> 4, i[s++] = l << 4 | u >> 2, i[s++] = u << 6 | d;
		}
		return i;
	};
})(), ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require === a(254) ? e : require)[t] }) : e)(function(e) {
	var t = a;
	if (typeof require !== t(254)) return require[t(258)](this, arguments);
	throw Error(t(238) + e + t(228));
});
//#endregion
//#region packages/plugin-champions/src/input.ts
function c(e, t) {
	return e -= 152, l()[e];
}
(function(e, t) {
	let n = c, r = e();
	for (;;) try {
		if (-parseInt(n(182)) / 1 + parseInt(n(157)) / 2 + -parseInt(n(165)) / 3 + parseInt(n(172)) / 4 * (parseInt(n(154)) / 5) + -parseInt(n(162)) / 6 + parseInt(n(164)) / 7 * (-parseInt(n(175)) / 8) + parseInt(n(155)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(l, 886027);
function l() {
	let e = /* @__PURE__ */ "map.character.split.escape.space.2168768YrQJUu.filter.slice.166184SLuzZi.endsWith.plain.toLowerCase.add.color.test.1698413BZPtoD.charAt.toUpperCase.height.5HoRcNt.49364964SzCNXY.trim.1034548pWESdi.length.every.replace.function.10118790OtecxD.size.301oXMQxs.4140954nEIqUG.text".split(".");
	return l = function() {
		return e;
	}, l();
}
function u(e, t, n, r, i) {
	let a = c;
	if (e.Bq?.(t.x, t.y) !== 0) return;
	let o = e.Bb?.[0];
	if (!o) return;
	let s = /* @__PURE__ */ new Set();
	for (let e of n) {
		let n = p(e[a(166)] ?? "");
		if (!e.text || !i(n) && !/^[a-z]{1,10}$/i[a(181)](n) || !r(e[a(180)])) continue;
		let c = o.DA?.[e.id];
		if (!c || c.H1 !== e.text || !c.Cq || !c.Cs) continue;
		let l = o.x + c.Cq.x + c.Cs.x, u = o.y + c.Cq.y + c.Cs.y;
		[
			l,
			u,
			c.Cs.width,
			c.Cs[a(153)]
		][a(159)](Number.isFinite) && t.x >= l && t.x <= l + c.Cs.width && t.y >= u && t.y <= u + c.Cs[a(153)] && s[a(179)](n);
	}
	return s[a(163)] === 1 ? [...s][0] : void 0;
}
var d = {};
function f(e) {
	let t = c, { plainName: n, characterName: r } = e ?? {};
	d = {
		plain: typeof n == "function" ? n : void 0,
		character: typeof r === t(161) ? r : void 0
	};
}
function p(e) {
	let t = c;
	return d.plain ? d[t(177)](e) : e[t(160)](/\*/g, "")[t(156)]()[t(160)](/!+$/, "")[t(156)]();
}
function m(e) {
	let t = c;
	if (d[t(168)]) return d[t(168)](e);
	let n = p(e);
	return n[t(183)](0)[t(152)]() + n[t(174)](1).toLowerCase();
}
function h(e) {
	let t = c;
	if (!e) return;
	let n = (e[t(176)]("+") ? [...e[t(174)](0, -1)[t(169)]("+")[t(173)](Boolean), "+"] : e[t(169)]("+"))[t(167)]((e) => e === " " || e[t(178)]() === t(171) ? t(171) : e[t(178)]());
	return n[t(158)] && n[t(159)]((e) => e && e !== t(170)) ? n : void 0;
}
//#endregion
//#region packages/plugin-champions/src/leaderboards.ts
var g = v;
(function(e, t) {
	let n = v, r = e();
	for (;;) try {
		if (-parseInt(n(339)) / 1 + parseInt(n(355)) / 2 * (-parseInt(n(327)) / 3) + -parseInt(n(349)) / 4 * (parseInt(n(340)) / 5) + parseInt(n(338)) / 6 * (parseInt(n(322)) / 7) + -parseInt(n(333)) / 8 + parseInt(n(324)) / 9 * (-parseInt(n(332)) / 10) + -parseInt(n(362)) / 11 * (-parseInt(n(352)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(C, 965849);
var _ = {
	skillful: {
		title: g(344),
		value: g(336),
		file: g(354)
	},
	wealthiest: {
		title: "Wealthiest",
		value: g(325),
		file: g(341)
	},
	valiant: {
		title: "Most Valiant",
		value: g(360),
		file: g(342)
	},
	righteous: {
		title: g(364),
		value: g(323),
		file: g(353)
	}
};
function v(e, t) {
	return e -= 320, C()[e];
}
var y = Object[g(337)](_), b = 3600 * 1e3;
function x(e) {
	return {
		key: e[g(329)](),
		name: e,
		skillful: null,
		wealthiest: null,
		valiant: null,
		righteous: null
	};
}
function S(e, t) {
	return Number[g(326)](e) && e > 0 && t >= e && t - e < 36e5;
}
function C() {
	let e = /* @__PURE__ */ "matchAll(Skill total(keys(18iskYgV(1045083TxWYhn(1902995aZRbux(Wealthiest_More.html(Most_Valiant_More.html(Invalid (Most Skillful(replace(Unexpected leaderboard columns(includes(replaceAll(8nBwcfn(length(amount(12ykDWet(Most_Righteous.html(Most_Skillful_More.html(74GWpGdX( page(get(set(trim(Enemies vanquished(Invalid leaderboard rank, value or duplicate name(49594985UNiLcE(match(Most Righteous(test(isSafeInteger(3054751xYDeBE(Criminals jailed(450SWCrdC(Gold(isFinite(38205XXXByC(add(toLowerCase(title(has(182980tUSNbD(13276712VVKeJy(rank".split("(");
	return C = function() {
		return e;
	}, C();
}
function w(e, t) {
	let n = g;
	if (e[n(363)](/<h2\b[^>]*>([^<]+)<\/h2>/i)?.[1]?.[n(359)]() !== _[t][n(330)] || !/<\/table>/i.test(e) || !/<\/html>/i[n(320)](e)) throw Error(n(343) + _[t].title + n(356));
	let r = [], i = /* @__PURE__ */ new Set(), a = 1;
	for (let t of e[n(335)](/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
		let e = [...t[1][n(335)](/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((e) => e[1][n(359)]());
		if (e[n(350)] !== 3) throw Error(n(346));
		if (/<b>\s*Rank\s*<\/b>/i.test(e[0])) continue;
		let [, o, s] = e, c = p(o), l = e[0][n(345)](/^<a\b[^>]*>(\d+)<\/a>$/i, "$1");
		if (!/^\d+$/[n(320)](l) || !/^[a-z-]{1,10}$/i[n(320)](c) || !/^\d[\d,]*$/[n(320)](s)) throw Error("Invalid leaderboard row");
		let u = {
			name: c,
			rank: Number(l),
			amount: Number(s[n(348)](",", ""))
		};
		if (u[n(334)] !== a++ || !Number[n(321)](u[n(351)]) || i[n(331)](c[n(329)]())) throw Error(n(361));
		c[n(347)]("-") || (i[n(328)](c.toLowerCase()), r.push(u));
	}
	if (!r[n(350)]) throw Error("Empty leaderboard");
	return r;
}
function T(e) {
	let t = g, n = /* @__PURE__ */ new Map();
	for (let r of y) for (let i of e[r]) {
		let e = i.name.toLowerCase(), a = n[t(357)](e) ?? x(i.name);
		a[r] = {
			rank: i[t(334)],
			amount: i[t(351)]
		}, n[t(358)](e, a);
	}
	return [...n.values()];
}
//#endregion
//#region packages/plugin-champions/src/roster.ts
var E = se;
(function(e, t) {
	let n = se, r = e();
	for (;;) try {
		if (-parseInt(n(311)) / 1 + parseInt(n(277)) / 2 * (-parseInt(n(288)) / 3) + -parseInt(n(292)) / 4 * (-parseInt(n(290)) / 5) + parseInt(n(271)) / 6 + parseInt(n(301)) / 7 * (-parseInt(n(302)) / 8) + -parseInt(n(262)) / 9 * (parseInt(n(314)) / 10) + parseInt(n(279)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(z, 384097);
var D = [
	E(306),
	E(305),
	E(291),
	E(268),
	"Transmutation",
	E(274),
	E(315),
	"Illusion"
], ee = {
	Divination: E(296),
	Enchantment: E(289),
	Evocation: "Evo",
	Necromancy: E(266),
	Transmutation: E(312),
	Conjuration: E(282),
	Abjuration: E(313),
	Illusion: E(281)
}, O = [
	E(267),
	E(304),
	"relation"
], k = E(316), te = /^[a-z]{1,10}$/i, A = (e) => typeof e === E(298) && te.test(p(e)), j = (e) => p(e)[E(307)]();
function M(e) {
	return D[E(283)](e);
}
function N(e) {
	return e === "ally" || e === E(318);
}
function P(e) {
	let t = E;
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math[t(303)](e) : 0;
}
function F(e, t) {
	let n = E, r = new Set(t ? [j(t)] : []), i = [];
	for (let t of e) {
		if (!A(t)) continue;
		let e = j(t);
		r[n(273)](e) || (r[n(284)](e), i[n(295)](m(t)));
	}
	return i;
}
function ne(e, t) {
	let n = E;
	return F(e.split(/[\s,;]+/)[n(286)](Boolean), t);
}
function I(e) {
	let t = E;
	if (!e || typeof e !== t(300)) return;
	let n = e;
	if (!A(n[t(264)])) return;
	let r = m(n[t(264)]), i = n.updated && typeof n.updated === t(300) ? n[t(317)] : {}, a = M(n[t(267)]) ? n[t(267)] : null, o = Array[t(278)](n[t(304)]) ? F(n[t(304)], r) : [], s = N(n[t(308)]) ? n.relation : null;
	return {
		key: j(r),
		name: r,
		school: a,
		mains: o,
		relation: s,
		updated: {
			school: P(i.school),
			mains: P(i[t(304)]),
			relation: P(i[t(308)])
		}
	};
}
function re(e, t, n, r) {
	let i = E, a = m(e), o = {
		school: t[i(267)],
		mains: F(t[i(304)], a),
		relation: t[i(308)]
	}, s = {
		school: 0,
		mains: 0,
		relation: 0,
		...r?.[i(317)]
	};
	for (let e of O) (r ? !L(r[e], o[e]) : !R(o[e])) && (s[e] = n);
	return {
		key: j(a),
		name: a,
		...o,
		updated: s
	};
}
function L(e, t) {
	let n = E;
	return Array[n(278)](e) && Array[n(278)](t) ? e[n(270)] === t.length && e.every((e, n) => j(e) === j(t[n])) : e === t;
}
var R = (e) => e === null || Array.isArray(e) && e[E(270)] === 0, ie = /* @__PURE__ */ new Set([E(304), "relation"]);
function z() {
	let e = /* @__PURE__ */ "Conj,includes,add,localeCompare,filter,parse,117gQWleL,Ench,12235PZsPdA,Evocation,680JEJthe,The account list was made by a newer version of Champions.,some,push,Div,values,string,map,object,14YhVtJa,25448qCdNIS,trunc,mains,Enchantment,Divination,toLowerCase,relation,number,every,64311VIbpMZ,Trans,Abj,3022210gsXrnc,Abjuration,duplicis-champions-accounts,updated,enemy,The file is not a Champions account list.,set,18whEkmx,format,name,key,Nec,school,Necromancy,sort,length,61890HupOhq,max,has,Conjuration,get,version,18726KUTENT,isArray,10978704hFmFNE,accounts,Illu".split(",");
	return z = function() {
		return e;
	}, z();
}
function B(e, t) {
	let n = E;
	if (!e) return t;
	let r = {
		...e,
		updated: { ...e[n(317)] }
	};
	for (let i of O) {
		let a = t[i], o = t[n(317)][i], s = e[n(317)][i];
		if (R(a) && (!ie[n(273)](i) || o === 0)) continue;
		let c = R(e[i]) && (s === 0 || !ie[n(273)](i));
		(o > s || c && !R(a)) && (r[i] = a, r[n(317)][i] = Math[n(272)](t[n(317)][i], e.updated[i]));
	}
	return r;
}
function ae(e, t) {
	let n = E, r = new Map(e.map((e) => [e.key, e])), i = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = i.get(e[n(265)]) ?? r[n(275)](e[n(265)]), a = B(t, e);
		a !== t && !oe(a, t) && i.set(e[n(265)], a);
	}
	return [...i[n(297)]()];
}
function oe(e, t) {
	let n = E;
	return !!t && O[n(310)]((r) => L(e[r], t[r]) && e.updated[r] === t[n(317)][r]);
}
function se(e, t) {
	return e -= 260, z()[e];
}
function ce(e, t) {
	let n = E;
	return {
		format: k,
		version: 1,
		exportedAt: t,
		accounts: [...e][n(269)]((e, t) => e[n(265)].localeCompare(t[n(265)]))
	};
}
function le(e) {
	let t = E, n;
	try {
		n = JSON[t(287)](e);
	} catch {
		throw Error("The file is not valid JSON.");
	}
	let r = n;
	if (!r || r[t(263)] !== k || !Array[t(278)](r.accounts)) throw Error(t(260));
	if (typeof r.version !== t(309) || r[t(276)] > 1) throw Error(t(293));
	let i = /* @__PURE__ */ new Map();
	for (let e of r[t(280)]) {
		let n = I(e);
		n && i[t(261)](n[t(265)], B(i[t(275)](n[t(265)]), n));
	}
	return [...i[t(297)]()];
}
function ue(e, t) {
	let n = E, r = j(t), i = e.find((e) => e.key === r), a = i?.[n(304)] ?? [], o = new Set(a[n(299)](j)), s = (e, t) => e[n(285)](t), c = e.filter((e) => e[n(265)] !== r && e.mains[n(294)]((e) => o[n(273)](j(e)))).map((e) => e[n(264)])[n(269)](s), l = e[n(286)]((e) => e[n(304)][n(294)]((e) => j(e) === r)).map((e) => e[n(264)])[n(269)](s);
	return {
		name: i?.[n(264)] ?? m(t),
		school: i?.[n(267)] ?? null,
		relation: i?.[n(308)] ?? null,
		mains: a,
		others: c,
		alts: l
	};
}
//#endregion
//#region packages/plugin-champions/src/storage.ts
var V = he;
(function(e, t) {
	let n = he, r = e();
	for (;;) try {
		if (-parseInt(n(221)) / 1 + -parseInt(n(224)) / 2 * (parseInt(n(238)) / 3) + -parseInt(n(201)) / 4 + parseInt(n(247)) / 5 * (-parseInt(n(243)) / 6) + -parseInt(n(204)) / 7 * (-parseInt(n(208)) / 8) + parseInt(n(254)) / 9 + parseInt(n(266)) / 10 * (parseInt(n(272)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(me, 137338);
var de = 1e4, fe = [
	250,
	500,
	1e3,
	2e3
], H = (e) => JSON[V(277)](JSON[V(250)](e)), pe = (e) => new Promise((t) => setTimeout(t, e));
function me() {
	let e = /* @__PURE__ */ "Champions database unavailable; keeping data in memory,result,10gkJsOa,Champions transaction aborted,metadata,connect,objectStore,onversionchange,3849241bHivDJ,now,memory,connecting,.rank,parse,createIndex,readonly,oncomplete,flatMap,remember,delete,267696wIzvGz,values,deleteAccount,769391HPzbEO,Rank,duplicis-champions,onsuccess,8FKXTlw,has,attempt,close,accounts,readwrite,keys,changes,filter,name,onPersistentChange,set,clear,32251xSjsue,error,index,2KgyZGs,replaced,rank,Amount,oldVersion,bound,key,get,memoryChanges,opened,reopen,map,put,add,646587ndsRst,open,putAccounts,transaction,Champions write-back aborted,6654rOwcZr,getAll,onabort,Could not save Champions data kept in memory,790SCwqpF,abort,warn,stringify,Champions database upgrade is blocked,profileAccounts,persistent,1506780uqlCwU,profile,updatedAt,memoryAccounts,retryAt,createObjectStore,known,writeBack,players,onerror".split(",");
	return me = function() {
		return e;
	}, me();
}
function he(e, t) {
	return e -= 197, me()[e];
}
var ge = class {
	[V(274)];
	[V(258)] = 0;
	[V(275)];
	[V(233)] = !1;
	[V(260)] = /* @__PURE__ */ new Map();
	[V(218)];
	get [V(253)]() {
		let e = V;
		return !this[e(274)];
	}
	[V(269)]() {
		let e = V, t = (this.connecting ?? Promise.resolve()).then(() => this[e(210)]());
		return this.connecting = t, t;
	}
	async attempt() {
		let e = V, t = this[e(274)];
		if (t && Date.now() < this.retryAt) return t;
		let n;
		try {
			n = await this[e(234)](!t && this[e(233)]);
		} catch (n) {
			return this.retryAt = Date[e(273)]() + de, t || (console[e(249)](e(264), n), this[e(274)] = {
				updatedAt: 0,
				players: /* @__PURE__ */ new Map(),
				accounts: new Map([...this[e(260)]][e(235)](([t, n]) => [t, new Map(n[e(235)]((t) => [t[e(230)], H(t)]))])),
				changes: /* @__PURE__ */ new Map()
			}, this[e(218)]?.(!1), this[e(274)]);
		}
		if (this.opened = !0, !t) return n;
		try {
			await this.writeBack(n, t);
		} catch (r) {
			return n.close(), this.retryAt = Date[e(273)]() + de, console[e(249)](e(246), r), t;
		}
		return this[e(274)] = void 0, this[e(218)]?.(!0), n;
	}
	async [V(234)](e) {
		let t = V;
		for (let n of e ? fe : []) try {
			return await this[t(239)]();
		} catch {
			await pe(n);
		}
		return this[t(239)]();
	}
	[V(261)](e, t) {
		return new Promise((n, r) => {
			let i = he, a = e[i(241)]([
				i(262),
				"metadata",
				i(252)
			], i(213));
			a[i(197)] = () => n(), a[i(245)] = () => r(a.error ?? Error(i(242)));
			try {
				if (t.updatedAt) {
					let e = a[i(270)](i(268))[i(231)](i(256));
					e[i(207)] = () => {
						let n = i;
						if (t.updatedAt <= (e.result ?? 0)) return;
						let r = a[n(270)]("players");
						r.clear();
						for (let e of t[n(262)][n(202)]()) r[n(236)](e);
						a.objectStore(n(268))[n(236)](t[n(256)], "updatedAt");
					};
				}
				let e = a.objectStore(i(252));
				for (let [n, { replaced: r, keys: a }] of t.changes) {
					let o = this[i(257)](t, n);
					if (r) {
						e[i(200)](IDBKeyRange.bound([n], [n, []]));
						for (let t of o[i(202)]()) e.put({
							...t,
							profile: n
						});
						continue;
					}
					let s = e[i(223)](i(255)).getAll(n);
					s[i(207)] = () => {
						let t = i, r = s[t(265)][t(198)]((e) => I(e) ?? []), c = [...a][t(198)]((e) => o.get(e) ?? []);
						for (let i of ae(r, c)) e[t(236)]({
							...i,
							profile: n
						});
						for (let r of a) o[t(209)](r) || e[t(200)]([n, r]);
					};
				}
			} catch (e) {
				a[i(248)](), r(e);
			}
		});
	}
	memoryChanges(e, t) {
		let n = V, r = e.changes[n(231)](t);
		return r || e[n(215)][n(219)](t, r = {
			replaced: !1,
			keys: /* @__PURE__ */ new Set()
		}), r;
	}
	[V(257)](e, t) {
		let n = V, r = e[n(212)].get(t);
		return r || e[n(212)][n(219)](t, r = /* @__PURE__ */ new Map()), r;
	}
	[V(239)]() {
		return new Promise((e, t) => {
			let n = he, r = indexedDB[n(239)](n(206), 3);
			r.onupgradeneeded = (e) => {
				let t = n, i = r[t(265)];
				if (e[t(228)] < 1) {
					let e = i[t(259)](t(262), { keyPath: t(230) });
					e[t(278)]("name", t(217));
					for (let n of y) e[t(278)](n + "Rank", n + t(276)), e.createIndex(n + t(227), n + ".amount");
					i[t(259)]("metadata");
				}
				e[t(228)] < 2 && i[t(259)](t(212), { keyPath: t(230) }), e[t(228)] < 3 && i[t(259)](t(252), { keyPath: ["profile", t(230)] })[t(278)](t(255), t(255));
			}, r.onerror = () => t(r.error), r.onblocked = () => t(Error(n(251))), r.onsuccess = () => {
				let t = n;
				r[t(265)][t(271)] = () => r[t(265)][t(211)](), e(r.result);
			};
		});
	}
	async transaction(e, t, n, r) {
		let i = V, a = await this[i(269)]();
		if (!(a instanceof IDBDatabase)) return r(a);
		try {
			return await new Promise((r, o) => {
				let s = i, c = a.transaction(e, t);
				c.onabort = () => o(c[s(222)] ?? Error(s(267))), c[s(263)] = () => o(c.error);
				let l;
				try {
					l = n(c);
				} catch (e) {
					c[s(248)](), o(e);
					return;
				}
				c.oncomplete = () => r(l());
			});
		} finally {
			a[i(211)]();
		}
	}
	async [V(256)]() {
		let e = V;
		return this[e(241)]([e(268)], e(279), (t) => {
			let n = e, r = t[n(270)](n(268))[n(231)](n(256));
			return () => r[n(265)] ?? 0;
		}, (t) => t[e(256)]);
	}
	async [V(231)](e) {
		let t = V;
		return this[t(241)](["players"], "readonly", (n) => {
			let r = t, i = n[r(270)](r(262))[r(231)](j(e));
			return () => i[r(265)];
		}, (n) => n[t(262)][t(231)](j(e)));
	}
	async byRank(e, t) {
		let n = V;
		return this[n(241)]([n(262)], n(279), (r) => {
			let i = n, a = r.objectStore("players")[i(223)](e + i(205))[i(231)](t);
			return () => a[i(265)];
		}, (r) => [...r.players[n(202)]()].find((r) => r[e]?.[n(226)] === t));
	}
	async replace(e, t) {
		let n = V;
		await this[n(241)]([n(262), "metadata"], "readwrite", (r) => {
			let i = n, a = r[i(270)](i(262));
			a[i(220)]();
			for (let t of e) a.put(t);
			return r[i(270)](i(268))[i(236)](t, "updatedAt"), () => void 0;
		}, (r) => {
			let i = n;
			r.players = new Map(e.map((e) => [e[i(230)], H(e)])), r[i(256)] = t;
		});
	}
	async [V(212)](e) {
		let t = V;
		return this.transaction([t(252), "accounts"], "readwrite", (n) => {
			let r = t, i = n[r(270)](r(252)), a = n[r(270)](r(212)), o = [], s = a.getAll();
			return s[r(207)] = () => {
				let t = r;
				for (let n of s.result) {
					let r = I(n);
					r && i[t(236)]({
						...r,
						profile: e
					});
				}
				a[t(220)]();
				let n = i[t(223)](t(255))[t(244)](e);
				n[t(207)] = () => {
					let e = t;
					o = n[e(265)][e(198)]((e) => I(e) ?? []);
				};
			}, () => {
				let t = r;
				return this[t(260)][t(219)](e, o), o;
			};
		}, (n) => [...this.memoryAccounts(n, e).values()][t(235)](H));
	}
	async [V(240)](e, t, n = !1) {
		let r = V;
		await this.transaction([r(252)], r(213), (i) => {
			let a = r, o = i[a(270)](a(252));
			n && o[a(200)](IDBKeyRange[a(229)]([e], [e, []]));
			for (let n of t) o[a(236)]({
				...H(n),
				profile: e
			});
			return () => this[a(199)](e, t, n);
		}, (i) => {
			let a = r, o = this[a(257)](i, e), s = this[a(232)](i, e);
			n && (o[a(220)](), s[a(225)] = !0);
			for (let e of t) o[a(219)](e[a(230)], H(e)), s[a(214)].add(e[a(230)]);
		});
	}
	async [V(203)](e, t) {
		let n = V;
		await this[n(241)]([n(252)], n(213), (r) => {
			let i = n;
			return r[i(270)](i(252))[i(200)]([e, t]), () => {
				let n = i, r = this.known[n(231)](e);
				r && this[n(260)].set(e, r[n(216)]((e) => e[n(230)] !== t));
			};
		}, (r) => {
			let i = n;
			this[i(257)](r, e)[i(200)](t), this[i(232)](r, e).keys[i(237)](t);
		});
	}
	[V(199)](e, t, n) {
		let r = V, i = this[r(260)][r(231)](e);
		if (!i && !n) return;
		let a = new Map((n ? [] : i ?? []).map((e) => [e[r(230)], e]));
		for (let e of t) a[r(219)](e[r(230)], H(e));
		this[r(260)].set(e, [...a[r(202)]()]);
	}
}, U = _e;
(function(e, t) {
	let n = _e, r = e();
	for (;;) try {
		if (-parseInt(n(488)) / 1 * (-parseInt(n(477)) / 2) + -parseInt(n(487)) / 3 + parseInt(n(475)) / 4 + -parseInt(n(479)) / 5 + parseInt(n(485)) / 6 * (parseInt(n(491)) / 7) + parseInt(n(495)) / 8 * (parseInt(n(476)) / 9) + parseInt(n(497)) / 10 * (-parseInt(n(480)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(W, 160544);
function _e(e, t) {
	return e -= 470, W()[e];
}
function W() {
	let e = /* @__PURE__ */ "duplicis-champions-refresh.status.1101020BBiydb.765uTkBmT.75094eVTxWE.request.675850qgrIid.22fiOrML.signal.dispose.text.any.115470UkSnTE.omit.297636FrLOOH.2tiSUim.abort.replace.7UvxOSh.store.locks.timeout.5456sATerX.now.163190pnlEMg.throwIfAborted.refresh.: HTTP ".split(".");
	return W = function() {
		return e;
	}, W();
}
var ve = class {
	[U(492)];
	[U(478)];
	now;
	[U(489)] = new AbortController();
	constructor(e, t = (...e) => fetch(...e), n = Date[U(496)]) {
		let r = U;
		this[r(492)] = e, this[r(478)] = t, this[r(496)] = n;
	}
	async [U(471)]() {
		let e = U;
		return navigator[e(493)][e(478)](e(473), { signal: this[e(489)][e(481)] }, async () => {
			let t = e, n = await this[t(492)].updatedAt();
			if (S(n, this.now())) return n;
			let r = {};
			for (let e of y) {
				this[t(489)][t(481)][t(470)]();
				let n = await this[t(478)]("https://aberoth.com/highscore/" + _[e].file, {
					cache: "no-store",
					credentials: t(486),
					signal: AbortSignal[t(484)]([this[t(489)][t(481)], AbortSignal[t(494)](6e4)])
				});
				if (!n.ok) throw Error(_[e].title + t(472) + n[t(474)]);
				r[e] = w(await n[t(483)](), e);
			}
			this[t(489)][t(481)][t(470)]();
			let i = this[t(496)]();
			return await this[t(492)][t(490)](T(r), i), i;
		});
	}
	[U(482)]() {
		let e = U;
		this[e(489)].abort();
	}
}, G = ye;
(function(e, t) {
	let n = ye, r = e();
	for (;;) try {
		if (parseInt(n(450)) / 1 * (parseInt(n(456)) / 2) + -parseInt(n(444)) / 3 + parseInt(n(452)) / 4 + parseInt(n(459)) / 5 + -parseInt(n(465)) / 6 * (-parseInt(n(447)) / 7) + -parseInt(n(457)) / 8 * (-parseInt(n(469)) / 9) + parseInt(n(453)) / 10 * (-parseInt(n(461)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(K, 628879);
function ye(e, t) {
	return e -= 441, K()[e];
}
var be = 4096;
function xe(e) {
	return typeof e == "number" && Number[ye(443)](e) && e >= 1 && e <= 4096;
}
var Se = class {
	[G(462)];
	[G(467)];
	[G(466)];
	entries = /* @__PURE__ */ new Map();
	disposed = !1;
	constructor(e, t = 64, n = Date[G(466)]) {
		let r = G;
		if (this[r(462)] = e, this.capacity = t, this[r(466)] = n, !xe(t)) throw RangeError(r(451));
	}
	get [G(464)]() {
		let e = G;
		return this[e(441)][e(464)];
	}
	resize(e) {
		let t = G;
		if (!xe(e)) throw RangeError(t(451));
		this[t(467)] = e, this[t(445)]();
	}
	[G(445)]() {
		let e = G;
		if (!(this.entries[e(464)] <= this[e(467)])) {
			for (let [t, n] of this[e(441)]) if (n[e(468)] || this[e(441)][e(454)](t), this.entries[e(464)] <= this[e(467)]) break;
		}
	}
	[G(442)](e) {
		let t = G;
		if (this.disposed) return;
		let n = e[t(445)]().toLowerCase(), r = this[t(441)][t(442)](n);
		if (r) return this[t(441)][t(454)](n), this[t(441)][t(463)](n, r), !r[t(468)] && r.retryAt !== void 0 && this[t(466)]() >= r[t(455)] && this[t(458)](n, e, r), r[t(449)];
		if (this[t(441)].size >= this.capacity) {
			for (let [e, n] of this[t(441)]) if (!n[t(468)]) {
				this[t(441)][t(454)](e);
				break;
			}
			if (this.entries[t(464)] >= this[t(467)]) return;
		}
		return r = { pending: !0 }, this[t(441)][t(463)](n, r), this.load(n, e, r), r[t(449)];
	}
	async [G(458)](e, t, n) {
		let r = G;
		n[r(468)] = !0;
		try {
			let i = await this.read(t);
			this[r(441)][r(442)](e) === n && (n[r(449)] = i, n[r(455)] = void 0);
		} catch {
			this[r(441)][r(442)](e) === n && (n[r(449)] = null, n[r(455)] = this[r(466)]() + 5e3);
		} finally {
			n[r(468)] = !1, this[r(445)]();
		}
	}
	[G(448)]() {
		let e = G;
		this.entries[e(448)]();
	}
	[G(460)]() {
		let e = G;
		this[e(446)] = !0, this[e(448)]();
	}
};
function K() {
	let e = /* @__PURE__ */ "entries.get.isInteger.658842qvTxel.trim.disposed.7NqfghY.clear.value.20391KZRVVz.Invalid cache capacity.1966784HSfuTH.10UtPoQH.delete.retryAt.114HrkpXr.8023976IYCegZ.load.1862995aIDGAv.dispose.34238303gFGZUt.read.set.size.5588922fBDwkQ.now.capacity.pending.9MewXGN".split(".");
	return K = function() {
		return e;
	}, K();
}
//#endregion
//#region packages/plugin-champions/src/name-labels.ts
var q = Ce;
(function(e, t) {
	let n = Ce, r = e();
	for (;;) try {
		if (parseInt(n(158)) / 1 + -parseInt(n(173)) / 2 + -parseInt(n(166)) / 3 + -parseInt(n(165)) / 4 * (parseInt(n(174)) / 5) + parseInt(n(142)) / 6 + -parseInt(n(151)) / 7 * (-parseInt(n(179)) / 8) + -parseInt(n(156)) / 9 * (-parseInt(n(172)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(J, 173342);
function Ce(e, t) {
	return e -= 134, J()[e];
}
function J() {
	let e = /* @__PURE__ */ "toLowerCase.skillTotalColor.observe.#4ade80.get.clear.#e8483c.#f4f1e1.top.textReady.skillTotalAbove.getSnapshot.names.bind.text.273402etonIi.skillCacheSize.showRelationLabels.Champions name labels require a client with shared name labels.???.#bdb43c.Lvl: .session.database.693ddGLvH.updatedAt.skillful.ally.schoolOf.36rLhWPC.length.232039GQjLTu.register.test.resize.showSchoolLabels.right.#b86ad8.8252dqEOna.458697msmZNR.dispose.#4a86f0.isNpcName.push.#2fbcbc.1087720AnkOGZ.651806CzZDHt.445fzhCUL.skill:.skillTotalShareLine.relation:.#5cc95c.9944XQOaVi.changed".split(".");
	return J = function() {
		return e;
	}, J();
}
function we(e) {
	let t = Ce, n = e.nameLabels;
	if (!n?.[t(159)]) throw Error(t(145));
	return n;
}
var Te = {
	ally: q(184),
	enemy: "#f87171"
}, Ee = {
	Divination: q(134),
	Evocation: "#b8b8b8",
	Enchantment: q(178),
	Necromancy: q(187),
	Transmutation: q(164),
	Conjuration: q(147),
	Abjuration: q(171),
	Illusion: q(168)
};
function De(e, t) {
	let n = q;
	we(t)[n(159)]((r) => {
		let i = n, a = [], o = e[i(144)], s = e[i(162)];
		if (!o && !s || !e.accounts[i(157)]) return a;
		let c = p(t[i(149)][i(138)]().playerName).toLowerCase();
		for (let n of r) {
			let r = p(n[i(141)] ?? "");
			if (!n.text || !/^[a-z]{1,10}$/i[i(160)](r) || t[i(139)][i(169)](r) || r[i(181)]() === c) continue;
			let l = s ? e[i(155)](r) : void 0;
			l && a[i(170)]({
				key: "school:" + n.id,
				targetId: n.id,
				name: n.text,
				text: ee[l],
				position: "left",
				shareLine: !0,
				alignment: i(163),
				color: Ee[l],
				priority: -1,
				scale: .4,
				spacing: .15
			});
			let u = o ? e.relationOf(r) : void 0;
			u && a[i(170)]({
				key: i(177) + n.id,
				targetId: n.id,
				name: n[i(141)],
				text: u === i(154) ? "A" : "E",
				position: "left",
				shareLine: !0,
				alignment: i(163),
				color: Te[u],
				priority: -1,
				scale: .4,
				spacing: .15,
				verticalAlign: i(135)
			});
		}
		return a;
	});
}
async function Oe(e, t) {
	let n = q, r = we(t), i = e.updatedAt, a = new Se(async (t) => (await e[n(150)][n(185)](t))?.[n(153)]?.amount ?? null), o = (e) => a[n(161)](xe(e) ? e : 64);
	o(await e.bind[n(143)].get()), e[n(140)][n(143)].on("changed", o);
	let s = t[n(149)][n(138)]();
	t.session[n(183)]((e) => {
		let t = n;
		(e.id !== s.id || !e[t(136)] && s[t(136)]) && a[t(186)](), s = e;
	}), t.own(() => {
		let t = n;
		e[t(140)][t(143)].off(t(180), o), a[t(167)]();
	}), r[n(159)]((r) => {
		let o = n;
		i !== e[o(152)] && (i = e[o(152)], a.clear());
		let s = [];
		if (e.showSkillTotal) for (let n of r) {
			let r = p(n[o(141)] ?? "");
			if (!n[o(141)] || !/^[a-z]{1,10}$/i[o(160)](r) || t[o(139)][o(169)](r)) continue;
			let i = a[o(185)](r);
			i !== void 0 && s[o(170)]({
				key: o(175) + n.id,
				targetId: n.id,
				name: n.text,
				text: o(148) + (i ?? o(146)),
				position: e[o(137)] ? "above" : o(163),
				shareLine: e[o(176)],
				alignment: e.skillTotalAlignment,
				color: e[o(182)]
			});
		}
		return s;
	});
}
//#endregion
//#region packages/plugin-champions/src/Roster.svelte
var Y = ke;
(function(e, t) {
	for (var n = ke, r = e();;) try {
		if (-parseInt(n(543)) / 1 * (parseInt(n(513)) / 2) + -parseInt(n(531)) / 3 + -parseInt(n(557)) / 4 + parseInt(n(555)) / 5 + parseInt(n(556)) / 6 * (-parseInt(n(500)) / 7) + parseInt(n(516)) / 8 * (-parseInt(n(552)) / 9) + parseInt(n(581)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Ae, 577733);
function ke(e, t) {
	return e -= 500, Ae()[e];
}
function Ae() {
	var e = /* @__PURE__ */ "title(<button class=\"btn btn-sm preset-tonal-surface\" type=\"button\">Remove</button>(<p role=\"status\"> </p>(value(Update account(exportAccounts(prop(submit(template_effect(key(2122pTEDDT(Replace all (set_style(delegated(rosterStatus(enemy(filter(set_attribute(reset(6201QefeJB(state(child(61645AkkJyc(234492rIfEkt(3879908kssbob(event(change(sibling(<p>No accounts yet. Add one above or merge a file from an ally.</p>(files(accounts(Add account(remove_input_defaults(set_text(<option> </option>(length(draft(? Export first to keep a\n        copy, or use Merge file to combine them.(<section class=\"roster svelte-cofnx9\" aria-labelledby=\"champions-roster\"><h3 id=\"champions-roster\" class=\"svelte-cofnx9\">Accounts</h3> <form class=\"svelte-cofnx9\"><label class=\"svelte-cofnx9\">Account name <input class=\"input svelte-cofnx9\" maxlength=\"16\" required=\"\"/></label> <label class=\"svelte-cofnx9\">Ally or enemy <select class=\"select svelte-cofnx9\"><option>Unknown</option><option>Ally</option><option>Enemy</option></select></label> <label class=\"svelte-cofnx9\">School of magic <select class=\"select svelte-cofnx9\"><option>Unknown</option><!></select></label> <label class=\"svelte-cofnx9\">Main accounts <input class=\"input svelte-cofnx9\" placeholder=\"Separate names with commas\"/></label> <div class=\"actions svelte-cofnx9\"><button class=\"btn preset-filled-primary-500\" type=\"submit\"> </button> <button class=\"btn preset-tonal-surface\" type=\"button\">Clear</button></div></form> <div class=\"actions svelte-cofnx9\" role=\"group\" aria-label=\"Share account list\"><button class=\"btn preset-tonal-surface\" type=\"button\">Export</button> <button class=\"btn preset-tonal-surface\" type=\"button\">Merge file</button> <button class=\"btn preset-tonal-surface\" type=\"button\">Replace from file</button></div> <input class=\"hidden svelte-cofnx9\" type=\"file\" accept=\"application/json,.json\"/> <!> <!> <!> <!> <!></section>(bind_select_value(Enemy(__value(pop(rosterError(click(first_child(saveAccount(name(44477300qsJfKr(ally(append(school(21jWIDmJ(from_html(preventDefault(text(derived(set(currentTarget(toLowerCase(<button class=\"btn btn-sm preset-filled-error-500\" type=\"button\">Confirm</button>(importAccounts(edit(trim(Ally(926hBNokO(account(mains(12120UBCzpb(replace(bind_value(clearDraft( · Main: (push(relation(persistent(bind_this(disabled(get(merge(includes(<label class=\"svelte-cofnx9\">Filter accounts <input class=\"input svelte-cofnx9\" type=\"search\"/></label> <ul class=\"svelte-cofnx9\"></ul>(rosterBusy(2306346bowZWK(each".split("(");
	return Ae = function() {
		return e;
	}, Ae();
}
var je = e.from_html(Y(567)), Me = e[Y(501)]("<div class=\"confirm svelte-cofnx9\" role=\"group\" aria-label=\"Confirm replacing\"><p> </p> <div class=\"actions svelte-cofnx9\"><button class=\"btn preset-filled-error-500\" type=\"button\">Replace</button> <button class=\"btn preset-tonal-surface\" type=\"button\">Cancel</button></div></div>"), Ne = e[Y(501)]("<p role=\"note\">Another Duplicis window is using the saved account list. Changes made here are saved once it\n      is free again, but are lost if this window closes first.</p>"), Pe = e[Y(501)](Y(535)), Fe = e[Y(501)]("<p role=\"alert\"> </p>"), Ie = e[Y(501)]("<b> </b>"), Le = e[Y(501)](Y(508)), Re = e.from_html(Y(534)), ze = e[Y(501)]("<li class=\"svelte-cofnx9\"><div class=\"row svelte-cofnx9\"><span class=\"name svelte-cofnx9\"><!> <button class=\"link svelte-cofnx9\" type=\"button\"> </button></span> <span class=\"actions svelte-cofnx9\"><button class=\"btn btn-sm preset-tonal-surface\" type=\"button\">Edit</button> <!></span></div> <small class=\"svelte-cofnx9\"> <!></small></li>"), Be = e[Y(501)]("<li class=\"svelte-cofnx9\">No accounts match.</li>"), Ve = e.from_html(Y(529), 1), He = e.from_html(Y(561)), Ue = e.from_html(Y(571));
function We(t, n) {
	var r = Y;
	e[r(521)](n, !0);
	let i = e[r(539)](n, "plugin", 7), a = e[r(553)](""), o = e[r(553)](void 0), s = e[r(553)]("merge"), c = e.state(void 0), l = e[r(553)](void 0), u = e[r(504)](() => {
		var t = r;
		let n = e[t(526)](a)[t(511)]().toLowerCase();
		return n ? i()[t(563)][t(549)]((e) => e.key[t(528)](n) || e[t(515)].some((e) => e[t(507)]()[t(528)](n)) || e[t(584)]?.[t(507)]().includes(n) || e[t(522)]?.[t(528)](n)) : i()[t(563)];
	}), d = e[r(504)](() => i()[r(514)](i().draft[r(580)]));
	function f(t) {
		var n = r;
		e.set(s, t, !0), e[n(505)](c, void 0), e.get(o)?.[n(577)]();
	}
	var p = Ue(), m = e[r(560)](e[r(554)](p), 2), h = e[r(554)](m), g = e[r(560)](e.child(h));
	e[r(565)](g), e[r(551)](h);
	var _ = e[r(560)](h, 2), v = e[r(560)](e.child(_)), y = e.child(v);
	y.value = (y[r(574)] = null, "");
	var b = e[r(560)](y);
	b.value = b.__value = r(582);
	var x = e.sibling(b);
	x[r(536)] = x[r(574)] = r(548), e[r(551)](v), e.reset(_);
	var S = e[r(560)](_, 2), C = e.sibling(e[r(554)](S)), w = e[r(554)](C);
	w[r(536)] = (w[r(574)] = null, "");
	var T = e[r(560)](w);
	e[r(532)](T, 17, () => D, e.index, (t, n) => {
		var i = r, a = je(), o = e[i(554)](a, !0);
		e[i(551)](a);
		var s = {};
		e[i(541)](() => {
			var t = i;
			e.set_text(o, e.get(n)), s !== (s = e[t(526)](n)) && (a[t(536)] = (a.__value = e[t(526)](n)) ?? "");
		}), e[i(583)](t, a);
	}), e[r(551)](C), e.reset(S);
	var E = e.sibling(S, 2), ee = e[r(560)](e.child(E));
	e[r(565)](ee), e[r(551)](E);
	var O = e[r(560)](E, 2), k = e[r(554)](O), te = e[r(554)](k, !0);
	e[r(551)](k);
	var A = e[r(560)](k, 2);
	e.reset(O), e.reset(m);
	var j = e[r(560)](m, 2), M = e[r(554)](j), N = e[r(560)](M, 2), P = e[r(560)](N, 2);
	e.reset(j);
	var F = e[r(560)](j, 2);
	e[r(524)](F, (t) => e.set(o, t), () => e[r(526)](o));
	var I = e[r(560)](F, 2), re = (t) => {
		var n = r;
		let a = e[n(504)](() => e[n(526)](c));
		var o = Me(), s = e[n(554)](o), l = e[n(554)](s);
		e[n(551)](s);
		var u = e[n(560)](s, 2), d = e.child(u), f = e[n(560)](d, 2);
		e[n(551)](u), e[n(551)](o), e.template_effect(() => e[n(566)](l, n(544) + (i()[n(563)][n(568)] ?? "") + " saved accounts with " + (e[n(526)](a)[n(580)] ?? "") + n(570))), e.delegated(n(577), d, () => {
			var t = n;
			e[t(505)](c, void 0), i()[t(509)](e[t(526)](a), t(517));
		}), e[n(546)](n(577), f, () => e[n(505)](c, void 0)), e[n(583)](t, o);
	};
	e.if(I, (t) => {
		e[r(526)](c) && t(re);
	});
	var L = e[r(560)](I, 2), R = (t) => {
		var n = r, i = Ne();
		e[n(583)](t, i);
	};
	e.if(L, (e) => {
		var t = r;
		i()[t(523)] || e(R);
	});
	var ie = e[r(560)](L, 2), z = (t) => {
		var n = r, a = Pe(), o = e[n(554)](a, !0);
		e[n(551)](a), e.template_effect(() => e[n(566)](o, i().rosterStatus)), e[n(583)](t, a);
	};
	e.if(ie, (e) => {
		var t = r;
		i()[t(547)] && e(z);
	});
	var B = e[r(560)](ie, 2), ae = (t) => {
		var n = r, a = Fe(), o = e.child(a, !0);
		e[n(551)](a), e[n(541)](() => e.set_text(o, i()[n(576)])), e[n(583)](t, a);
	};
	e.if(B, (e) => {
		var t = r;
		i()[t(576)] && e(ae);
	});
	var oe = e[r(560)](B, 2), se = (t) => {
		var n = r, o = Ve(), s = e[n(578)](o), c = e.sibling(e.child(s));
		e[n(565)](c), e[n(551)](s);
		var d = e.sibling(s, 2);
		e[n(532)](d, 21, () => e[n(526)](u), (e) => e.key, (t, r) => {
			var a = n, o = ze(), s = e[a(554)](o), c = e[a(554)](s), u = e[a(554)](c), d = (t) => {
				var n = a, i = Ie();
				let o;
				var s = e[n(554)](i, !0);
				e.reset(i), e[n(541)](() => {
					var t = n;
					e[t(550)](i, t(533), e[t(526)](r).relation === t(582) ? t(512) : t(573)), o = e[t(545)](i, "", o, { color: Te[e[t(526)](r)[t(522)]] }), e[t(566)](s, e.get(r)[t(522)] === t(582) ? "A" : "E");
				}), e[n(583)](t, i);
			};
			e.if(u, (t) => {
				var n = a;
				e[n(526)](r)[n(522)] && t(d);
			});
			var f = e[a(560)](u, 2), p = e.child(f, !0);
			e[a(551)](f), e[a(551)](c);
			var m = e.sibling(c, 2), h = e[a(554)](m), g = e.sibling(h, 2), _ = (t) => {
				var n = a, o = Le();
				e[n(541)](() => o[n(525)] = i()[n(530)]), e[n(546)](n(577), o, () => {
					var t = n;
					e[t(505)](l, void 0), i().removeAccount(e[t(526)](r).key);
				}), e[n(583)](t, o);
			}, v = (t) => {
				var n = a, i = Re();
				e[n(546)](n(577), i, () => e[n(505)](l, e[n(526)](r).key, !0)), e.append(t, i);
			};
			e.if(g, (t) => {
				var n = a;
				e[n(526)](l) === e[n(526)](r)[n(542)] ? t(_) : t(v, -1);
			}), e[a(551)](m), e.reset(s);
			var y = e[a(560)](s, 2), b = e[a(554)](y, !0), x = e[a(560)](b), S = (t) => {
				var n = a, i = e[n(503)]();
				e[n(541)]((t) => e.set_text(i, n(520) + (t ?? "")), [() => e[n(526)](r)[n(515)].join(", ")]), e[n(583)](t, i);
			};
			e.if(x, (t) => {
				var n = a;
				e[n(526)](r)[n(515)][n(568)] && t(S);
			}), e[a(551)](y), e[a(551)](o), e.template_effect(() => {
				var t = a;
				e.set_text(p, e[t(526)](r)[t(580)]), e[t(566)](b, e.get(r)[t(584)] ?? "Unknown school");
			}), e[a(546)]("click", f, () => void i().lookup(e.get(r)[a(580)])), e[a(546)](a(577), h, () => i()[a(510)](e[a(526)](r)[a(580)])), e[a(583)](t, o);
		}, (t) => {
			var n = Be();
			e.append(t, n);
		}), e[n(551)](d), e[n(518)](c, () => e[n(526)](a), (t) => e[n(505)](a, t)), e[n(583)](t, o);
	}, ce = (t) => {
		var n = r, i = He();
		e[n(583)](t, i);
	};
	e.if(oe, (e) => {
		var t = r;
		i()[t(563)][t(568)] ? e(se) : e(ce, -1);
	}), e[r(551)](p), e[r(541)](() => {
		var t = r;
		k[t(525)] = i()[t(530)], e[t(566)](te, e[t(526)](d) ? t(537) : t(564)), M[t(525)] = i()[t(530)] || !i()[t(563)][t(568)], N[t(525)] = i().rosterBusy, P[t(525)] = i()[t(530)];
	}), e[r(558)](r(540), m, (e) => {
		var t = r;
		e[t(502)]();
		let { name: n, school: a, mains: o, relation: s } = i().draft;
		i()[t(579)](n, {
			school: a,
			relation: s,
			mains: ne(o, n)
		});
	}), e[r(518)](g, () => i()[r(569)][r(580)], (e) => i()[r(569)][r(580)] = e), e[r(572)](v, () => i()[r(569)][r(522)], (e) => i()[r(569)][r(522)] = e), e[r(572)](C, () => i()[r(569)][r(584)], (e) => i()[r(569)][r(584)] = e), e[r(518)](ee, () => i()[r(569)][r(515)], (e) => i()[r(569)][r(515)] = e), e[r(546)](r(577), A, () => i()[r(519)]()), e[r(546)]("click", M, () => i()[r(538)]()), e.delegated("click", N, () => f("merge")), e[r(546)](r(577), P, () => f(r(517))), e.delegated(r(559), F, (t) => {
		var n = r;
		let a = t[n(506)][n(562)]?.[0];
		t[n(506)][n(536)] = "", a && (e[n(526)](s) === n(517) ? e.set(c, a, !0) : i().importAccounts(a, n(527)));
	}), e[r(583)](t, p), e[r(575)]();
}
e.delegate(["click", Y(559)]);
//#endregion
//#region packages/plugin-champions/src/Menu.svelte
var X = Ge;
function Ge(e, t) {
	return e -= 140, ct()[e];
}
(function(e, t) {
	for (var n = Ge, r = e();;) try {
		if (parseInt(n(232)) / 1 * (-parseInt(n(171)) / 2) + -parseInt(n(169)) / 3 + parseInt(n(197)) / 4 * (-parseInt(n(200)) / 5) + parseInt(n(166)) / 6 + parseInt(n(199)) / 7 * (-parseInt(n(228)) / 8) + -parseInt(n(142)) / 9 * (parseInt(n(188)) / 10) + -parseInt(n(149)) / 11 * (-parseInt(n(154)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(ct, 272422);
var Ke = e[X(150)](X(143)), qe = e[X(150)](X(182)), Je = e[X(150)](X(161)), Ye = e[X(150)](X(207)), Xe = e[X(150)](X(176)), Ze = e[X(150)](X(192)), Qe = e.from_html(X(162), 1), $e = e[X(150)](X(144)), et = e[X(150)](X(196), 1), tt = e[X(150)]("<div class=\"svelte-1nd2j11\"><dt> </dt> <dd class=\"svelte-1nd2j11\"> </dd></div>"), nt = e[X(150)]("<article data-mob-details=\"\" class=\"svelte-1nd2j11\"><h3 class=\"svelte-1nd2j11\"> </h3> <dl class=\"svelte-1nd2j11\"></dl> <p>Observations from NPC extras; values may vary.</p></article>"), rt = e[X(150)]("<p role=\"status\">Updating leaderboards…</p>"), it = e[X(150)](X(181)), at = e[X(150)](X(164)), ot = e[X(150)](X(175));
function st(t, n) {
	var r = X;
	e[r(158)](n, !0);
	let a = e[r(223)](""), o = e.state("skillful"), s = e[r(223)](1);
	i(t, {
		get plugin() {
			return n[r(217)];
		},
		title: "Champions",
		children: (t, i) => {
			var c = r, l = ot(), u = e[c(146)](l), d = e[c(146)](u), f = e[c(145)](e.child(d));
			e.remove_input_defaults(f), e[c(165)](d), e[c(220)](2), e[c(165)](u);
			var m = e[c(145)](u, 2), h = e[c(146)](m), g = e[c(145)](e.child(h));
			e[c(185)](g, 21, () => y, e[c(152)], (t, n) => {
				var r = c, i = Ke(), a = e[r(146)](i, !0);
				e[r(165)](i);
				var o = {};
				e[r(204)](() => {
					var t = r;
					e[t(148)](a, _[e[t(222)](n)][t(147)]), o !== (o = e[t(222)](n)) && (i[t(179)] = (i[t(163)] = e.get(n)) ?? "");
				}), e[r(190)](t, i);
			}), e[c(165)](g), e[c(165)](h);
			var v = e.sibling(h, 2), b = e[c(145)](e.child(v));
			e[c(225)](b), e.reset(v), e.next(2), e[c(165)](m);
			var x = e[c(145)](m, 2), S = (t) => {
				var n = c, r = qe();
				e[n(190)](t, r);
			};
			e.if(x, (e) => {
				var t = c;
				n[t(178)][t(170)] && e(S);
			});
			var C = e[c(145)](x, 2), w = (t) => {
				var r = c, i = Je(), a = e.child(i, !0);
				e[r(165)](i), e.template_effect(() => e.set_text(a, n[r(178)].lookupError)), e[r(190)](t, i);
			};
			e.if(C, (e) => {
				var t = c;
				n[t(178)][t(157)] && e(w);
			});
			var T = e[c(145)](C, 2), E = (t) => {
				var r = c;
				let i = e[r(202)](() => ue(n[r(178)].accounts, n[r(178)].player[r(219)]));
				var a = et(), o = e[r(174)](a), s = e[r(146)](o, !0);
				e[r(165)](o);
				var l = e[r(145)](o, 2);
				e[r(185)](l, 17, () => y, e[r(152)], (t, i) => {
					var a = r;
					let o = e[a(202)](() => n[a(178)][a(153)][e.get(i)]);
					var s = Ze(), c = e[a(146)](s), l = e[a(146)](c, !0);
					e[a(165)](c);
					var u = e[a(145)](c, 2), d = (t) => {
						var n = a, r = Ye(), s = e[n(146)](r), c = e[n(145)](e[n(146)](s), 2), l = e[n(146)](c);
						e.reset(c), e[n(165)](s);
						var u = e.sibling(s, 2), d = e[n(146)](u), f = e.child(d, !0);
						e.reset(d);
						var p = e[n(145)](d, 2), m = e[n(146)](p, !0);
						e[n(165)](p), e[n(165)](u), e[n(165)](r), e[n(204)]((t, r) => {
							var a = n;
							e[a(148)](l, "#" + (t ?? "")), e[a(148)](f, _[e[a(222)](i)].value), e[a(148)](m, r);
						}, [() => e.get(o)[n(167)][n(155)](), () => e[n(222)](o)[n(156)][n(155)]()]), e.append(t, r);
					}, f = (t) => {
						var n = a, r = Xe();
						e[n(190)](t, r);
					};
					e.if(u, (t) => {
						e[a(222)](o) ? t(d) : t(f, -1);
					}), e[a(165)](s), e[a(204)](() => e[a(148)](l, _[e[a(222)](i)][a(147)])), e[a(190)](t, s);
				});
				var u = e[r(145)](l, 2), d = e[r(146)](u), f = e[r(145)](e.child(d), 2), p = e[r(146)](f, !0);
				e[r(165)](f), e.reset(d);
				var m = e[r(145)](d, 2), h = e[r(146)](m), g = e.sibling(e[r(146)](h), 2);
				let v;
				var b = e[r(146)](g, !0);
				e.reset(g), e.reset(h);
				var x = e[r(145)](h, 2), S = e[r(145)](e[r(146)](x), 2), C = e[r(146)](S, !0);
				e.reset(S), e[r(165)](x);
				var w = e[r(145)](x, 2);
				e.each(w, 17, () => [
					["Main accounts", e[r(222)](i).mains],
					[r(231), e[r(222)](i)[r(211)]],
					[r(206), e[r(222)](i).alts]
				], e[r(152)], (t, i) => {
					var a = r, o = e[a(202)](() => e[a(208)](e[a(222)](i), 2));
					let s = () => e.get(o)[0], c = () => e.get(o)[1];
					var l = e[a(227)](), u = e.first_child(l), d = (t) => {
						var r = a, i = $e(), o = e[r(146)](i), l = e[r(146)](o, !0);
						e[r(165)](o);
						var u = e[r(145)](o, 2);
						e[r(185)](u, 21, c, e.index, (t, i, a) => {
							var o = r;
							e[o(220)]();
							var s = Qe(), c = e[o(174)](s, !0);
							c[o(173)] = a ? ", " : "";
							var l = e[o(145)](c), u = e[o(146)](l, !0);
							e.reset(l), e.template_effect(() => e[o(148)](u, e[o(222)](i))), e[o(209)](o(195), l, () => void n[o(178)][o(213)](e.get(i))), e[o(190)](t, s);
						}, (t) => {
							var n = r;
							e.next();
							var i = e.text(n(191));
							e.append(t, i);
						}), e[r(165)](u), e[r(165)](i), e.template_effect(() => e[r(148)](l, s())), e[r(190)](t, i);
					};
					e.if(u, (e) => {
						var t = a;
						(c().length || s() !== t(206)) && e(d);
					}), e[a(190)](t, l);
				}), e.reset(m);
				var T = e[r(145)](m, 2), E = e[r(146)](T, !0);
				e[r(165)](T), e[r(165)](u), e.template_effect((t) => {
					var a = r;
					e[a(148)](s, n[a(178)].player[a(219)]), e[a(148)](p, e[a(222)](i)[a(219)]), v = e[a(160)](g, "", v, { color: e[a(222)](i).relation ? Te[e[a(222)](i).relation] : void 0 }), e[a(148)](b, e[a(222)](i)[a(172)] === a(226) ? "Ally" : e.get(i).relation === "enemy" ? "Enemy" : a(140)), e[a(148)](C, e[a(222)](i).school ?? "Unknown"), e[a(148)](E, t);
				}, [() => n[r(178)].account(e[r(222)](i)[r(219)]) ? "Edit account" : r(203)]), e.delegated(r(195), T, () => {
					var t = r;
					n[t(178)][t(216)](e.get(i)[t(219)]), document[t(183)](t(186))?.[t(215)]({
						behavior: t(212),
						block: t(201)
					});
				}), e[r(190)](t, a);
			};
			e.if(T, (e) => {
				var t = c;
				n[t(178)][t(153)] && e(E);
			});
			var D = e.sibling(T, 2), ee = (t) => {
				var r = c, i = nt(), a = e[r(146)](i), o = e.child(a, !0);
				e[r(165)](a);
				var s = e[r(145)](a, 2);
				e.each(s, 21, () => n[r(178)].mob[r(141)], e[r(152)], (t, n) => {
					var i = r, a = tt(), o = e.child(a), s = e[i(146)](o, !0);
					e.reset(o);
					var c = e[i(145)](o, 2), l = e.child(c, !0);
					e[i(165)](c), e[i(165)](a), e[i(204)](() => {
						var t = i;
						e[t(148)](s, e[t(222)](n)[t(168)]), e[t(148)](l, e[t(222)](n)[t(179)]);
					}), e[i(190)](t, a);
				}), e[r(165)](s), e[r(220)](2), e[r(165)](i), e[r(204)](() => e[r(148)](o, n[r(178)].mob[r(219)])), e[r(190)](t, i);
			};
			e.if(D, (e) => {
				var t = c;
				n[t(178)][t(214)] && e(ee);
			});
			var O = e.sibling(D, 2), k = e[c(146)](O), te = (t) => {
				var n = rt();
				e.append(t, n);
			};
			e.if(k, (e) => {
				var t = c;
				n.plugin[t(230)] && e(te);
			});
			var A = e[c(145)](k, 2), j = e[c(146)](A);
			e[c(165)](A);
			var M = e[c(145)](A, 2), N = (t) => {
				var r = c, i = it(), a = e[r(146)](i);
				e[r(165)](i), e[r(204)]((t) => e[r(148)](a, "Next update: " + (t ?? "")), [() => new Date(n.plugin[r(193)]())[r(155)]()]), e[r(190)](t, i);
			};
			e.if(M, (e) => {
				var t = c;
				n[t(178)][t(189)] && e(N);
			});
			var P = e[c(145)](M, 2), F = (t) => {
				var n = c, r = at();
				e[n(190)](t, r);
			}, ne = e[c(202)](() => n.plugin[c(218)]());
			e.if(P, (t) => {
				e[c(222)](ne) && t(F);
			});
			var I = e.sibling(P, 2), re = (t) => {
				var r = c, i = Je(), a = e.child(i, !0);
				e[r(165)](i), e[r(204)](() => e[r(148)](a, n[r(178)][r(159)])), e[r(190)](t, i);
			};
			e.if(I, (e) => {
				var t = c;
				n.plugin[t(159)] && e(re);
			}), e[c(165)](O), We(e[c(145)](O, 2), { get plugin() {
				return n.plugin;
			} }), e[c(165)](l), e.template_effect((t) => e[c(148)](j, c(194) + (t ?? "")), [() => n[c(178)][c(189)] ? new Date(n.plugin.updatedAt).toLocaleString() : c(224)]), e[c(229)](c(187), u, (t) => {
				var r = c;
				t[r(151)]();
				let i = p(e.get(a));
				/^[a-z]{1,10}$/i[r(180)](i) && n[r(178)].lookup(i);
			}), e.bind_value(f, () => e[c(222)](a), (t) => e.set(a, t)), e[c(229)]("submit", m, (t) => {
				var r = c;
				t[r(151)](), e.get(s) && Number[r(205)](e[r(222)](s)) && e[r(222)](s) > 0 && n[r(178)].lookup("", !0, e[r(222)](o), e[r(222)](s));
			}), e[c(184)](g, () => e[c(222)](o), (t) => e[c(177)](o, t)), e[c(221)](b, () => e[c(222)](s), (t) => e.set(s, t)), e[c(190)](t, l);
		},
		$$slots: { default: !0 }
	}), e[r(198)]();
}
e[X(210)](["click"]);
function ct() {
	var e = /* @__PURE__ */ "<p>Leaderboard data is unavailable or out of date. Unranked means absent from the last saved\n          boards.</p>,reset,1596540olSxiD,rank,label,495933auHmOM,searching,22978SxbRNR,relation,nodeValue,first_child,<div class=\"champions text-base svelte-1nd2j11\"><form class=\"svelte-1nd2j11\"><label class=\"svelte-1nd2j11\">Player name <input class=\"input svelte-1nd2j11\" maxlength=\"16\" required=\"\"/></label> <button class=\"btn preset-filled-primary-500\" type=\"submit\">Search</button></form> <form class=\"svelte-1nd2j11\"><label class=\"svelte-1nd2j11\">Leaderboard <select class=\"select svelte-1nd2j11\"></select></label> <label class=\"svelte-1nd2j11\">Rank <input class=\"input svelte-1nd2j11\" type=\"number\" min=\"1\" step=\"1\" required=\"\"/></label> <button class=\"btn preset-filled-primary-500\" type=\"submit\">Find rank</button></form> <!> <!> <!> <!> <footer class=\"svelte-1nd2j11\"><!> <p> </p> <!> <!> <!></footer> <!></div>,<p>Unranked</p>,set,plugin,value,test,<p> </p>,<p role=\"status\">Looking up player…</p>,getElementById,bind_select_value,each,champions-roster,submit,660oGBXKg,updatedAt,append,None,<article class=\"svelte-1nd2j11\"><h4 class=\"svelte-1nd2j11\"> </h4> <!></article>,nextUpdate,Last updated: ,click,<h3 class=\"svelte-1nd2j11\"> </h3> <!> <article data-account-details=\"\" class=\"svelte-1nd2j11\"><header class=\"svelte-1nd2j11\"><h4 class=\"svelte-1nd2j11\">Account</h4> <span data-account-name=\"\" class=\"svelte-1nd2j11\"> </span></header> <dl class=\"svelte-1nd2j11\"><div class=\"svelte-1nd2j11\"><dt>Ally or enemy</dt> <dd class=\"svelte-1nd2j11\"> </dd></div> <div class=\"svelte-1nd2j11\"><dt>School of magic</dt> <dd class=\"svelte-1nd2j11\"> </dd></div> <!></dl> <button class=\"btn preset-tonal-surface\" type=\"button\"> </button></article>,752ALLPdK,pop,49mPsYPL,35XyJXEK,start,derived,Add to accounts,template_effect,isSafeInteger,Alt accounts,<dl class=\"svelte-1nd2j11\"><div class=\"svelte-1nd2j11\"><dt>Rank</dt> <dd class=\"svelte-1nd2j11\"> </dd></div> <div class=\"svelte-1nd2j11\"><dt> </dt> <dd class=\"svelte-1nd2j11\"> </dd></div></dl>,to_array,delegated,delegate,others,smooth,lookup,mob,scrollIntoView,edit,Plugin,isStale,name,next,bind_value,get,state,Never,remove_input_defaults,ally,comment,182296DTChPU,event,loading,Other accounts,23FLqrFK,Unknown,fields,6894YBnoLE,<option> </option>,<div class=\"svelte-1nd2j11\"><dt> </dt> <dd class=\"svelte-1nd2j11\"></dd></div>,sibling,child,title,set_text,4323AQNbkL,from_html,preventDefault,index,player,19764AXcWPL,toLocaleString,amount,lookupError,push,error,set_style,<p role=\"alert\"> </p>, <button class=\"link svelte-1nd2j11\" type=\"button\"> </button>,__value".split(",");
	return ct = function() {
		return e;
	}, ct();
}
//#endregion
//#region packages/plugin-champions/src/Icon.svelte
var lt = dt;
(function(e, t) {
	for (var n = dt, r = e();;) try {
		if (parseInt(n(476)) / 1 * (-parseInt(n(481)) / 2) + -parseInt(n(482)) / 3 + parseInt(n(474)) / 4 + -parseInt(n(473)) / 5 + -parseInt(n(477)) / 6 + parseInt(n(479)) / 7 * (parseInt(n(478)) / 8) + -parseInt(n(484)) / 9 * (-parseInt(n(480)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(ut, 457033);
function ut() {
	var e = [
		"4874346yEqZUw",
		"50296uLsPVT",
		"756svRUTN",
		"7928930qRiSKn",
		"2dStYfZ",
		"1862745PXeFbd",
		"from_html",
		"18TezNiU",
		"574280yXbnSV",
		"1301132mqJHnY",
		"<div class=\"sidebar-icon\" role=\"img\" aria-label=\"Champions\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" height=\"32px\" width=\"32px\"><path d=\"M6.5 21H3c-.55 0-1-.45-1-1V10c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1v10c0 .55-.45 1-1 1m7.25-18h-3.5c-.55 0-1 .45-1 1v16c0 .55.45 1 1 1h3.5c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1M21 11h-3.5c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1H21c.55 0 1-.45 1-1v-8c0-.55-.45-1-1-1\"></path></svg></div>",
		"584870coJEqD"
	];
	return ut = function() {
		return e;
	}, ut();
}
function dt(e, t) {
	return e -= 473, ut()[e];
}
var ft = e[lt(483)](lt(475));
function pt(t) {
	var n = ft();
	e.append(t, n);
}
//#endregion
//#region packages/plugin-champions/src/mob.ts
function mt(e, t) {
	return e -= 211, gt()[e];
}
(function(e, t) {
	let n = mt, r = e();
	for (;;) try {
		if (parseInt(n(231)) / 1 * (parseInt(n(235)) / 2) + -parseInt(n(221)) / 3 * (parseInt(n(226)) / 4) + parseInt(n(211)) / 5 + parseInt(n(225)) / 6 + -parseInt(n(217)) / 7 + -parseInt(n(218)) / 8 + parseInt(n(223)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(gt, 272042);
function ht(e, t) {
	let n = mt, r = t && typeof t == "object" ? t : {};
	return {
		name: e,
		fields: [
			["minHp", n(212)],
			[n(213), n(220)],
			[n(216), n(224)],
			[n(232), "Challenge level"],
			["uniqueMob", "Unique mob"],
			[n(229), n(230)],
			[n(222), n(227)],
			["averageSpawn", "Average respawn (minutes)"],
			[n(214), n(234)]
		][n(236)](([e, t]) => {
			let i = n, a = e in r ? r[e] : void 0;
			return {
				label: t,
				value: typeof a === i(215) && Number.isFinite(a) ? String(a) : typeof a === i(219) ? a ? i(228) : "No" : i(233)
			};
		})
	};
}
function gt() {
	let e = /* @__PURE__ */ "Base experience.340974Azgzgf.4zTcTMi.Fast respawn (minutes).Yes.superFastSpawn.Super fast respawn (minutes).8504MCLaiT.challengeLevel.unknown.Long respawn (minutes).50XKvtyt.map.409725mEieOg.Minimum HP.maxHp.longSpawn.number.baseExp.2871393Mkfhrn.485744deZqBG.boolean.Maximum HP.1166337CXpngp.fastSpawn.7023276gjNtzr".split(".");
	return gt = function() {
		return e;
	}, gt();
}
//#endregion
//#region packages/plugin-champions/src/sync.ts
(function(e, t) {
	let n = Q, r = e();
	for (;;) try {
		if (-parseInt(n(145)) / 1 + parseInt(n(156)) / 2 * (parseInt(n(153)) / 3) + parseInt(n(146)) / 4 + parseInt(n(142)) / 5 * (parseInt(n(143)) / 6) + parseInt(n(159)) / 7 * (parseInt(n(157)) / 8) + parseInt(n(151)) / 9 * (-parseInt(n(152)) / 10) + parseInt(n(154)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(bt, 370139);
var _t, vt, Z = /* @__PURE__ */ new Set();
function Q(e, t) {
	return e -= 139, bt()[e];
}
function yt(e) {
	let t = Q;
	return Object[t(144)]({
		name: e.name,
		school: e[t(150)],
		relation: e.relation,
		mains: Object[t(144)]([...e[t(139)]]),
		updated: Object[t(144)]({ ...e.updated })
	});
}
function bt() {
	let e = [
		"107937WrvQWA",
		"330zkCows",
		"3834AifGUV",
		"1809258WiDDfR",
		"add",
		"1034JADqxt",
		"7400QHyuOS",
		"map",
		"847daMfQu",
		"length",
		"mains",
		"has",
		"merge",
		"10CxaDuK",
		"1336752jDlBPP",
		"freeze",
		"660684gMVtNc",
		"175516bUgIdY",
		"delete",
		"error",
		"Champions account subscriber failed",
		"school"
	];
	return bt = function() {
		return e;
	}, bt();
}
function xt(e) {
	let t = Q, n = (t) => e(t);
	Z[t(155)](n);
	try {
		n(vt);
	} catch (e) {
		throw Z[t(147)](n), e;
	}
	return () => Z.delete(n);
}
async function St(e) {
	let t = Q;
	if (!_t || !Array.isArray(e)) return 0;
	let n = e.flatMap((e) => I(e) ?? []);
	return n[t(160)] ? _t[t(141)](n) : 0;
}
function Ct(e) {
	_t = e, e || wt(void 0);
}
function wt(e) {
	let t = Q;
	vt = e && Object[t(144)](e[t(158)](yt));
	for (let e of [...Z]) if (Z[t(140)](e)) try {
		e(vt);
	} catch (e) {
		console[t(148)](t(149), e);
	}
}
//#endregion
//#region packages/plugin-champions/src/plugin.svelte.ts
var $ = Tt;
(function(e, t) {
	let n = Tt, r = e();
	for (;;) try {
		if (-parseInt(n(591)) / 1 + -parseInt(n(515)) / 2 + parseInt(n(507)) / 3 * (parseInt(n(616)) / 4) + -parseInt(n(514)) / 5 + -parseInt(n(596)) / 6 + parseInt(n(561)) / 7 * (-parseInt(n(597)) / 8) + parseInt(n(639)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Et, 825070);
function Tt(e, t) {
	return e -= 443, Et()[e];
}
function Et() {
	let e = /* @__PURE__ */ "Segure esta tecla e clique com o botão direito no nome de um jogador. Clique para gravar; Escape cancela.(showRelationLabels(helpers(blur(Show school labels(Show player skill total(removeAccount(Muestra el icono lateral para abrir Champions. Los atajos siguen disponibles al ocultarlo.(dispose(every(proxy(Show ally and enemy labels(Show skill total above name(MainCanvas(disposed(rosterBusy(syncQueue(isEditableTarget(resolve(error(Champions database unavailable(Show the school of magic from your account list, such as \"Evo\" or \"Illu\", left of player names, below any ally or enemy letter.(activeElement(lookupError(get(.json(lookupKey(skillTotalAlignment(href(length(keyboard(Tecla de detalles(showSchoolLabels(select(some(layout(deleteAccount(clearDraft(stringify(database(9821pJyyeY(message(own(bind(createElement(champions-accounts-(revokeObjectURL(show_relation_labels(observe(draft(Show the sidebar icon to open Champions. Player-name shortcuts remain available when hidden.(_hotkeys(isNpcName(stylesheet(skillTotalColor(rosterTask(width(mains(held(Mantén la tecla de detalles y haz clic derecho en un nombre para ver sus clasificaciones. Se actualizan cada hora.(target(bool(Saved (code(text(names(Allow skill totals to share a row with labels from other plugins, such as damage.(Segure a tecla de detalhes e clique com o botão direito em um nome para ver suas classificações. Atualizadas a cada hora.(loading(opened(788052BuiukX(show_school_labels(filter(mouseup(head(5503734WWfDhq(8888bFISQl(Hold the player details key and right-click a name to view cached leaderboard ranks. Leaderboards update hourly.(importAccounts(onPersistentChange(SubwindowId(left(now(changed(name(rosterStatus(lookupMob(lookup_key(key(getLayoutMap(isStale(test(Champions requires a Duplicis client with NPC name utilities(relations(persistent(960028GiLSpN(setIconVisible(localeCompare(clientY(Could not read Champions data: (accounts(mergeShared(lookup(button(icon(open(Player details key(Player skill cache size(Mostrar ícone lateral(relation(school(Default(refresh(application/json(height(setAccounts(replace(download(54520191lmiNao(keyup(control(onProfileCopy( added, (skillTotalAbove(cache(config(Control(canvas(onLoad(saveAccount(map(click(function(clear(clientX(show_skill_total(join(then(addEventListener(preventDefault(skill_total_above_name(exportAccounts(Account names are 1–10 letters.(Mostra o ícone lateral para abrir Champions. Os atalhos continuam disponíveis ao ocultá-lo.(nextUpdate(Choose the color of the level text above or beside player names.(schoolOf(Maximum player skill totals kept in memory this session. Least recently used entries are evicted. Changes apply immediately. Default: 64.(query(hotkey(menu(session(toLowerCase(sidebar(sort(onExit(searching(Show a player's skill total alongside their name.(removeEventListener(slice(default(snapshot(Left(skill_total_cache_size(skill_total_alignment(toISOString(profile(reloadAccounts(createObjectURL(state(rosterError(flatMap(Right(set(schools(Skill total color(find(getSnapshot(shortcut(Hold this key and right-click a player or mob name on the main canvas. Click to record a key or combination; Escape cancels.(rel(Tecla de detalhes(getBoundingClientRect(showSkillTotal(Could not read the account list: (account(game(getMobInfo(Merged (skill_total_share_line(@duplicis/plugin-npc-extras(player(mob(right(mousedown(#c2b3ff(byRank(3YzYSxH(edit(contextmenu(catch(forPlugin( account(champions(8032130RYDjCT(1204472IpOIKz(updatedAt(skill_total_color(values(relationOf(putAccounts".split("(");
	return Et = function() {
		return e;
	}, Et();
}
var Dt = {
	input: "color",
	default: $(505),
	i18n: { en: {
		display_name: $(485),
		description: $(455)
	} }
};
function Ot(e, t) {
	let n = $, r = URL[n(478)](new Blob([e], { type: n(634) })), i = document[n(565)]("a");
	i.href = r, i[n(638)] = t, i[n(652)](), setTimeout(() => URL[n(567)](r), 3e4);
}
var kt = () => ({
	name: "",
	school: null,
	mains: "",
	relation: null
}), At = {
	default: !0,
	children: [
		"skill_total_share_line",
		"skill_total_alignment",
		"skill_total_color",
		$(473),
		$(450)
	],
	i18n: { en: {
		display_name: $(526),
		description: $(467)
	} }
}, jt = class i extends n {
	static [$(605)] = "@duplicis/plugin-champions";
	static [$(625)] = { component: pt };
	static [$(460)] = { component: st };
	static async [$(642)](e, t) {
		let n = $, r = i.instance, a = r?.database ?? new ge(), o = () => !r && !a[n(615)], s = await a[n(621)](e);
		if (o() || (s[n(550)] && await a.putAccounts(t, s, !0), o())) throw Error(n(541));
	}
	[$(564)] = {
		skillTotalAlignment: this[$(646)]($(474), $(554), {
			default: 1,
			values: [
				$(632),
				$(472),
				"Right"
			],
			i18n: { en: {
				display_name: "Skill total alignment",
				description: "Preferred side in a shared row. Default yields to the other label."
			} }
		}),
		skillCacheSize: this[$(646)]($(473), "int", {
			default: 64,
			min: 1,
			max: be,
			i18n: { en: {
				display_name: $(628),
				description: $(457)
			} }
		}),
		skillTotalColor: this[$(646)]($(517), "text", Dt),
		skillTotalShareLine: this[$(646)]($(499), $(582), {
			default: !0,
			i18n: { en: {
				display_name: "Share skill total line",
				description: $(587)
			} }
		}),
		showSkillTotal: this.config($(445), $(582), At),
		skillTotalAbove: this[$(646)]($(450), "bool", {
			default: !0,
			i18n: { en: {
				display_name: $(533),
				description: "Place skill totals above player names instead of beside them."
			} }
		}),
		showRelationLabels: this[$(646)]($(568), $(582), {
			default: !0,
			i18n: { en: {
				display_name: $(532),
				description: "Show a green \"A\" left of ally names and a red \"E\" left of enemy names from your account list."
			} }
		}),
		showSchoolLabels: this[$(646)]($(592), "bool", {
			default: !0,
			i18n: { en: {
				display_name: $(525),
				description: $(542)
			} }
		}),
		showIcon: this[$(646)]("show_icon", $(582), {
			default: !0,
			i18n: {
				en: {
					display_name: "Show sidebar icon",
					description: $(571)
				},
				es: {
					display_name: "Mostrar icono lateral",
					description: $(528)
				},
				"pt-BR": {
					display_name: $(629),
					description: $(453)
				}
			}
		}),
		lookupKey: this[$(646)]($(608), $(459), {
			default: $(647),
			i18n: {
				en: {
					display_name: $(627),
					description: $(489)
				},
				es: {
					display_name: $(552),
					description: "Mantén esta tecla y haz clic derecho en el nombre de un jugador. Pulsa para grabar; Escape cancela."
				},
				"pt-BR": {
					display_name: $(491),
					description: $(521)
				}
			}
		})
	};
	database = new ge();
	cache = new ve(this.database);
	#e = e[$(479)]();
	get player() {
		return e[$(545)](this.#e);
	}
	set [$(501)](t) {
		e.set(this.#e, t);
	}
	#t = e[$(479)]();
	get [$(502)]() {
		return e.get(this.#t);
	}
	set mob(t) {
		e[$(483)](this.#t, t);
	}
	#n = e[$(479)](!0);
	get [$(493)]() {
		return e.get(this.#n);
	}
	set showSkillTotal(t) {
		e.set(this.#n, t, !0);
	}
	#r = e[$(479)](!0);
	get [$(644)]() {
		return e.get(this.#r);
	}
	set [$(644)](t) {
		e[$(483)](this.#r, t, !0);
	}
	#i = e.state(!0);
	get skillTotalShareLine() {
		return e[$(545)](this.#i);
	}
	set skillTotalShareLine(t) {
		e[$(483)](this.#i, t, !0);
	}
	#a = e[$(479)]("left");
	get [$(548)]() {
		return e[$(545)](this.#a);
	}
	set [$(548)](t) {
		e.set(this.#a, t, !0);
	}
	#o = e[$(479)]($(505));
	get skillTotalColor() {
		return e[$(545)](this.#o);
	}
	set [$(575)](t) {
		e[$(483)](this.#o, t, !0);
	}
	#s = e[$(479)](!0);
	get [$(522)]() {
		return e[$(545)](this.#s);
	}
	set [$(522)](t) {
		e[$(483)](this.#s, t, !0);
	}
	#c = e[$(479)](!0);
	get [$(553)]() {
		return e.get(this.#c);
	}
	set [$(553)](t) {
		e[$(483)](this.#c, t, !0);
	}
	#l = e[$(479)]([]);
	get [$(621)]() {
		return e.get(this.#l);
	}
	set accounts(t) {
		e[$(483)](this.#l, t);
	}
	#u = e.state(e[$(531)](kt()));
	get [$(570)]() {
		return e[$(545)](this.#u);
	}
	set draft(t) {
		e[$(483)](this.#u, t, !0);
	}
	#d = e.state(!1);
	get [$(536)]() {
		return e[$(545)](this.#d);
	}
	set rosterBusy(t) {
		e[$(483)](this.#d, t, !0);
	}
	#f = e[$(479)]("");
	get [$(606)]() {
		return e[$(545)](this.#f);
	}
	set rosterStatus(t) {
		e[$(483)](this.#f, t, !0);
	}
	#p = e[$(479)]("");
	get [$(480)]() {
		return e[$(545)](this.#p);
	}
	set [$(480)](t) {
		e[$(483)](this.#p, t, !0);
	}
	#m = e[$(479)](!0);
	get [$(615)]() {
		return e.get(this.#m);
	}
	set persistent(t) {
		e[$(483)](this.#m, t, !0);
	}
	profile = 0;
	[$(614)] = /* @__PURE__ */ new Map();
	[$(484)] = /* @__PURE__ */ new Map();
	#h = e.state(0);
	get [$(516)]() {
		return e[$(545)](this.#h);
	}
	set [$(516)](t) {
		e[$(483)](this.#h, t, !0);
	}
	#g = e[$(479)](!1);
	get [$(589)]() {
		return e[$(545)](this.#g);
	}
	set [$(589)](t) {
		e.set(this.#g, t, !0);
	}
	#_ = e[$(479)](!1);
	get [$(466)]() {
		return e[$(545)](this.#_);
	}
	set [$(466)](t) {
		e.set(this.#_, t, !0);
	}
	#v = e[$(479)]("");
	get [$(540)]() {
		return e[$(545)](this.#v);
	}
	set error(t) {
		e[$(483)](this.#v, t, !0);
	}
	#y = e[$(479)]("");
	get lookupError() {
		return e[$(545)](this.#y);
	}
	set lookupError(t) {
		e[$(483)](this.#y, t, !0);
	}
	disposed = !1;
	[$(458)] = 0;
	[$(488)] = [$(641)];
	[$(579)] = /* @__PURE__ */ new Map();
	[$(556)];
	getMobInfo;
	[$(537)] = Promise[$(539)]();
	async [$(649)]() {
		let e = $, n = r.pluginUtils[e(511)](this);
		if (!("isNpcName" in n[e(586)]) || typeof n[e(586)][e(573)] !== e(653)) throw Error(e(613));
		let i = n.names[e(573)];
		f(n[e(586)]), this.profile = n.profileId ?? 0;
		let a = (e) => i(e) === !0, o = e(500);
		try {
			let t = await import(o);
			typeof t[e(497)] === e(653) && (this[e(497)] = t.getMobInfo);
		} catch {}
		n[e(563)](() => this[e(529)]());
		for (let t of [
			e(493),
			"skillTotalAbove",
			"skillTotalShareLine",
			e(522),
			"showSchoolLabels"
		]) this[t] = await this[e(564)][t].get(), this[e(564)][t].on(e(604), (e) => this[t] = e);
		let s = (t) => {
			let n = e;
			this.skillTotalAlignment = t === n(472) ? n(602) : t === n(482) ? n(503) : n(470);
		};
		s(await this[e(564)][e(548)].get()), this.bind.skillTotalAlignment.on("changed", s);
		let c = (t) => {
			let n = e;
			this[n(575)] = /^#[0-9a-f]{6}$/i[n(612)](t) ? t : n(505);
		};
		c(await this[e(564)].skillTotalColor[e(545)]()), this[e(564)].skillTotalColor.on("changed", c), await Oe(this, n), De(this, n), this.database[e(600)] = (t) => {
			let n = e;
			this[n(535)] || (this[n(615)] = t, t && this[n(477)]());
		};
		try {
			this[e(636)](await this.database[e(621)](this.profile));
		} catch (t) {
			this[e(480)] = e(494) + String(t);
		}
		this[e(615)] = this[e(560)][e(615)], Ct({ merge: (t) => this[e(622)](t) }), n[e(563)](() => this[e(564)][e(547)][e(572)]?.());
		let l = document[e(565)]("link");
		l[e(490)] = e(574), l.href = new URL([e(513), "css"][e(446)]("."), import.meta.url)[e(549)], document[e(595)].appendChild(l), n.own(() => l.remove());
		let d = (t) => r[e(463)][e(617)](this, t);
		d(await this[e(564)].showIcon[e(545)]()), this[e(564)].showIcon.on("changed", d);
		let p = (t) => {
			let n = e, r = h(t);
			r && (this[n(488)] = r), this.held[n(443)]();
		};
		p(await this[e(564)][e(547)].get()), this[e(564)][e(547)].on(e(604), p), navigator[e(551)]?.[e(610)]()[e(447)]((t) => {
			let n = e;
			this[n(535)] || (this[n(556)] = t);
		})[e(510)](() => {});
		let m = (t) => {
			let r = e;
			if (n[r(523)][r(538)](t, document[r(543)]) || t.repeat) return;
			let i = this.layout?.[r(545)](t[r(584)]) ?? t.key;
			this.held[r(483)](t.code || t[r(609)], i === " " ? "space" : i[r(462)]());
		}, g = (t) => {
			let n = e;
			this[n(579)].delete(t[n(584)] || t[n(609)]);
		}, _ = !1, v = () => {
			let t = e;
			this[t(579)][t(443)](), _ = !1;
		}, y = (t) => {
			t[e(449)](), t.stopImmediatePropagation();
		}, b = (i) => {
			let o = e;
			if (i[o(624)] !== 2 || i.target !== r[o(648)] || (_ = !1, n[o(523)][o(538)](i, document[o(543)]))) return;
			let s = [...this[o(579)].values()];
			if (!this[o(488)][o(530)]((e) => s.includes(e))) return;
			let c = n.session[o(487)]();
			if (!c.textReady || !c.inputReady) return;
			let l = r.canvas, d = l[o(492)]();
			if (!d[o(577)] || !d.height) return;
			let f = {
				x: (i[o(444)] - d[o(602)]) * l.width / d[o(577)],
				y: (i[o(619)] - d.top) * l[o(635)] / d[o(635)]
			};
			if (!r[o(496)]) return;
			let p = u(r[o(496)], f, n[o(585)][o(487)](t[o(601)][o(534)]), n[o(586)].isNameColor, a);
			p && (_ = !0, y(i), a(p) ? this.lookupMob(p) : this[o(623)](p));
		}, x = (e) => {
			e.button === 2 && _ && (y(e), _ = !1);
		}, S = (t) => {
			let n = e;
			t[n(581)] === r[n(648)] && (_ || this[n(488)][n(530)]((e) => [...this.held[n(518)]()].includes(e))) && y(t);
		};
		document.addEventListener("keydown", m, !0), document[e(448)](e(640), g, !0), document[e(448)]("mousedown", b, !0), document[e(448)](e(594), x, !0), document[e(448)](e(509), S, !0), window[e(448)](e(524), v), n[e(461)][e(569)](v), n[e(563)](() => {
			let t = e;
			document[t(468)]("keydown", m, !0), document[t(468)]("keyup", g, !0), document[t(468)](t(504), b, !0), document[t(468)](t(594), x, !0), document[t(468)]("contextmenu", S, !0), window.removeEventListener(t(524), v);
		});
		let C = setInterval(() => {
			let t = e;
			this[t(633)]();
		}, 6e4);
		n[e(563)](() => clearInterval(C)), this[e(633)]();
	}
	async [$(633)]() {
		let e = $;
		if (!(this[e(589)] || this[e(535)])) {
			this[e(589)] = !0;
			try {
				if (this[e(516)] = await this[e(560)][e(516)](), this.disposed || S(this.updatedAt, Date.now())) return;
				this[e(540)] = "", this[e(516)] = await this[e(645)].refresh(), this[e(501)] && !this.disposed && await this[e(623)](this[e(501)][e(605)], !1);
			} catch (t) {
				this[e(535)] || (this[e(540)] = "Leaderboard update failed: " + (t instanceof Error ? t[e(562)] : String(t)) + ". Previous data is retained; retrying in one minute.");
			} finally {
				this[e(535)] || (this[e(589)] = !1);
			}
		}
	}
	async lookup(e, t = !0, n, a) {
		let o = $, s = ++this[o(458)];
		this.lookupError = "", this[o(466)] = !0, this[o(501)] = void 0, this.mob = void 0, t && r[o(463)][o(590)]() !== this[o(605)] && r[o(463)][o(626)](i);
		try {
			let t = n && a ? await this.database[o(506)](n, a) : await this[o(560)][o(545)](e);
			if (this[o(535)] || s !== this.query) return;
			t ? this.player = t : n ? this[o(544)] = "No player found at that rank." : this.player = x(m(e));
		} catch (e) {
			!this[o(535)] && s === this[o(458)] && (this[o(544)] = o(620) + String(e));
		} finally {
			!this[o(535)] && s === this[o(458)] && (this[o(466)] = !1);
		}
	}
	[$(607)](e) {
		let t = $;
		this[t(458)]++, this.searching = !1, this[t(544)] = "", this[t(501)] = void 0, this.mob = ht(e, this.getMobInfo?.(e)), r.sidebar[t(590)]() !== this.name && r[t(463)].open(i);
	}
	[$(636)](e) {
		let t = $;
		this.accounts = [...e][t(464)]((e, n) => e[t(609)][t(618)](n[t(609)])), this.relations = new Map(this[t(621)].flatMap((e) => e.relation ? [[e.key, e[t(630)]]] : [])), this[t(484)] = new Map(this[t(621)][t(481)]((e) => e.school ? [[e[t(609)], e[t(631)]]] : [])), this[t(535)] || wt(this[t(621)]);
	}
	[$(622)](e) {
		let t = $, n = this[t(537)][t(447)](async () => {
			let n = t;
			if (this[n(535)]) return 0;
			let r = await this.database[n(621)](this.profile), i = ae(r, e);
			if (!i.length || this[n(535)]) return 0;
			await this[n(560)].putAccounts(this.profile, i);
			let a = new Map(r[n(651)]((e) => [e[n(609)], e]));
			for (let e of i) a[n(483)](e[n(609)], e);
			return this[n(535)] || this.setAccounts([...a[n(518)]()]), i.length;
		});
		return this[t(537)] = n[t(510)](() => void 0), n;
	}
	[$(477)]() {
		let e = $, t = this[e(537)][e(447)](async () => {
			let t = e;
			if (this.disposed) return;
			let n = await this.database[t(621)](this[t(476)]);
			this[t(535)] || this[t(636)](n);
		});
		return this[e(537)] = t.catch(() => void 0), t;
	}
	[$(519)](e) {
		let t = $;
		return this[t(614)].get(j(e));
	}
	[$(456)](e) {
		let t = $;
		return this[t(484)][t(545)](j(e));
	}
	[$(495)](e) {
		let t = $, n = j(e);
		return this[t(621)][t(486)]((e) => e[t(609)] === n);
	}
	[$(508)](e) {
		let t = $, n = this.account(e);
		this.draft = n ? {
			name: n[t(605)],
			school: n[t(631)],
			mains: n[t(578)][t(446)](", "),
			relation: n.relation
		} : {
			...kt(),
			name: m(e)
		};
	}
	[$(558)]() {
		let e = $;
		this[e(570)] = kt();
	}
	async [$(576)](e) {
		let t = $;
		if (!this[t(536)]) {
			this[t(536)] = !0, this.rosterError = "", this.rosterStatus = "";
			try {
				let n = await e();
				this[t(535)] || (this.rosterStatus = n);
			} catch (e) {
				this.disposed || (this[t(480)] = e instanceof Error ? e[t(562)] : String(e));
			} finally {
				this[t(535)] || (this[t(536)] = !1);
			}
		}
	}
	[$(650)](e, t) {
		let n = $;
		return this[n(576)](async () => {
			let r = n;
			if (!A(e)) throw Error(r(452));
			let i = re(e, t, Date[r(603)](), this[r(495)](e));
			return await this[r(560)][r(520)](this[r(476)], [i]), this[r(636)]([...this.accounts[r(593)]((e) => e.key !== i[r(609)]), i]), this[r(558)](), r(583) + i[r(605)] + ".";
		});
	}
	[$(527)](e) {
		let t = $;
		return this[t(576)](async () => {
			let n = t;
			await this[n(560)][n(557)](this[n(476)], e);
			let r = this[n(621)].find((t) => t.key === e);
			return this[n(636)](this[n(621)][n(593)]((t) => t[n(609)] !== e)), "Removed " + (r?.name ?? e) + ".";
		});
	}
	[$(451)]() {
		let t = $, n = (/* @__PURE__ */ new Date())[t(475)]()[t(469)](0, 10);
		Ot(JSON[t(559)](ce(e[t(471)](this.accounts), Date[t(603)]()), null, 2), t(566) + n + t(546)), this.rosterError = "", this[t(606)] = "Exported " + this.accounts[t(550)] + t(512) + (this[t(621)][t(550)] === 1 ? "" : "s") + ".";
	}
	[$(599)](e, t) {
		let n = $;
		return this[n(576)](async () => {
			let r = n, i = le(await e[r(585)]());
			if (t === r(637)) return await this.database[r(520)](this[r(476)], i, !0), this[r(535)] || this[r(636)](i), "Replaced the account list with " + i[r(550)] + r(512) + (i.length === 1 ? "" : "s") + ".";
			let a = await this[r(560)].accounts(this[r(476)]), o = ae(a, i);
			await this[r(560)][r(520)](this[r(476)], o);
			let s = new Map(a[r(651)]((e) => [e[r(609)], e]));
			for (let e of o) s[r(483)](e[r(609)], e);
			this[r(535)] || this.setAccounts([...s[r(518)]()]);
			let c = o[r(593)]((e) => !a[r(555)]((t) => t[r(609)] === e[r(609)]))[r(550)];
			return r(498) + i.length + r(512) + (i[r(550)] === 1 ? "" : "s") + ": " + c + r(643) + (o[r(550)] - c) + " updated.";
		});
	}
	[$(611)]() {
		let e = $;
		return !S(this[e(516)], Date[e(603)]());
	}
	[$(454)]() {
		let e = $;
		return this[e(516)] + b;
	}
	[$(529)]() {
		let e = $;
		this[e(535)] = !0, this[e(560)][e(600)] = void 0, Ct(void 0), this[e(458)]++, this[e(645)][e(529)](), this[e(579)].clear(), r.sidebar[e(590)]() === this[e(605)] && r[e(463)].close();
	}
	[$(465)]() {
		let e = $;
		this[e(529)]();
	}
};
//#endregion
//#region packages/plugin-champions/src/index.ts
jt.translations({
	en: {
		display_name: $(513),
		description: $(598)
	},
	es: {
		display_name: $(513),
		description: $(580)
	},
	"pt-BR": {
		display_name: $(513),
		description: $(588)
	}
}), (function(e, t) {
	for (var n = Mt, r = e();;) try {
		if (-parseInt(n(468)) / 1 + -parseInt(n(466)) / 2 * (parseInt(n(467)) / 3) + parseInt(n(460)) / 4 + -parseInt(n(469)) / 5 * (-parseInt(n(465)) / 6) + -parseInt(n(462)) / 7 * (-parseInt(n(464)) / 8) + parseInt(n(470)) / 9 + -parseInt(n(463)) / 10 * (parseInt(n(461)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(Nt, 267218);
function Mt(e, t) {
	return e -= 460, Nt()[e];
}
function Nt() {
	var e = [
		"1356383wuacbQ",
		"10sgOqkG",
		"16pcKqIR",
		"1228638VorjNF",
		"159476ISnShc",
		"6VyliBN",
		"502455nPxaHA",
		"5OyLZgN",
		"135810CdfjaC",
		"1733732SkkuZo",
		"1228535tGuVCH"
	];
	return Nt = function() {
		return e;
	}, Nt();
}
//#endregion
export { jt as ChampionsPlugin, jt as default, St as mergeSharedAccounts, xt as subscribeToAccounts };
