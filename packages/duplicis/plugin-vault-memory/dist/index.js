import { GameConstants as e, Plugin as t, client as n } from "@duplicis/core";
import { getChatSystem as r, registerCommand as i } from "@duplicis/plugin-chat-system";
import * as a from "svelte/internal/client";
import "svelte/internal/disclose-version";
import "svelte/internal/flags/legacy";
import { onMount as o } from "svelte";
import { PluginSideMenu as s } from "@duplicis/plugin-settings";
//#region \0rolldown/runtime.js
var c = u;
(function(e, t) {
	for (var n = u, r = e();;) try {
		if (parseInt(n(452)) / 1 + parseInt(n(455)) / 2 * (-parseInt(n(442)) / 3) + parseInt(n(456)) / 4 * (-parseInt(n(450)) / 5) + -parseInt(n(440)) / 6 * (parseInt(n(445)) / 7) + parseInt(n(441)) / 8 * (-parseInt(n(430)) / 9) + -parseInt(n(431)) / 10 + parseInt(n(425)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(l, 625046), Object[c(435)];
function l() {
	var e = /* @__PURE__ */ "2ipAozW,3818156BQwusx,prototype,48636951BaKNDo,getOwnPropertyNames,name,function,__esModule,203274nGawKs,10781440ohvHsP,hasOwnProperty,call,charCodeAt,create,getOwnPropertyDescriptor,length,undefined,Calling `require` for \",4253196VrBvXf,56jLnhmm,3093453LkOAUv,Module,base64,7NORSFw,object,defineProperty,bind,from,5WrTgJM,exports,134307itInTN,\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.,default".split(",");
	return l = function() {
		return e;
	}, l();
}
Object[c(447)], Object[c(436)], Object[c(426)], Object[c(457)][c(432)];
function u(e, t) {
	return e -= 425, l()[e];
}
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = u, r = t[n(437)], i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), a = 0, o = 0; a < r;) {
			var s = e[t[n(434)](a++)], c = e[t[n(434)](a++)], l = e[t[n(434)](a++)], d = e[t.charCodeAt(a++)];
			i[o++] = s << 2 | c >> 4, i[o++] = c << 4 | l >> 2, i[o++] = l << 6 | d;
		}
		return i;
	};
})(), ((e) => typeof require === c(438) ? typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require === c(438) ? e : require)[t] }) : e : require)(function(e) {
	var t = c;
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error(t(439) + e + t(453));
});
//#endregion
//#region packages/plugin-vault-memory/src/memory.ts
var d = D;
(function(e, t) {
	let n = D, r = e();
	for (;;) try {
		if (-parseInt(n(210)) / 1 * (parseInt(n(250)) / 2) + parseInt(n(269)) / 3 + -parseInt(n(280)) / 4 + -parseInt(n(275)) / 5 * (parseInt(n(231)) / 6) + parseInt(n(233)) / 7 * (-parseInt(n(220)) / 8) + parseInt(n(201)) / 9 + parseInt(n(223)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(y, 566395);
var f = () => ({ version: 1 }), p = (e) => !!e && typeof e === d(207) && !Array[d(249)](e);
function m(e) {
	let t = d;
	try {
		let n = JSON.parse(e);
		if (!p(n) || n[t(266)] !== 1) return;
		let r = f();
		p(n[t(217)]) && /^\d+$/[t(259)](String(n[t(217)].gold)) && (r[t(217)] = {
			gold: String(n[t(217)][t(234)]),
			lastUpdate: Number(n[t(217)][t(228)]) || 0
		});
		for (let e of [t(271), "gvault"]) {
			let i = n[e];
			if (!p(i) || typeof i[t(214)] != "string" || !i[t(214)] || !Number[t(247)](Number(i.lastUpdate)) || Number(i.lastUpdate) <= 0 || !/^\d+$/[t(259)](String(i[t(234)]))) continue;
			let a = Object[t(252)](null), o = p(i[t(211)]) ? i[t(211)] : {};
			for (let [e, n] of Object[t(276)](o)) [
				"lastUpdate",
				t(234),
				t(214)
			][t(200)](e) || typeof n === t(238) && n && /^[\w ()'-]+$/.test(e) && (a[e] = n);
			r[e] = {
				lastUpdate: Number(i[t(228)]),
				gold: String(i.gold),
				items: i[t(214)],
				categories: a,
				history: h(i[t(237)])
			};
		}
		return r;
	} catch {
		return;
	}
}
function h(e) {
	let t = d;
	if (!p(e)) return;
	let n = Object[t(252)](null);
	for (let [r, i] of Object[t(276)](e)) {
		if (!p(i) || typeof i[t(209)] !== t(238) || typeof i[t(278)] !== t(238) || !Array.isArray(i.points)) continue;
		let e = i.points[t(243)]((e) => p(e) && Number.isFinite(e[t(226)]) && Number(e[t(226)]) > 0 && typeof e.value === t(238) && /^\d+$/[t(259)](e.value));
		if (!e[t(251)] || e[t(218)]((n, r) => r > 0 && n[t(226)] < e[r - 1][t(226)])) continue;
		let a = (e) => e[t(216)](/,+$/, "");
		n[a(r)] || (n[a(r)] = {
			label: a(i[t(209)]),
			category: i[t(278)],
			points: e,
			delta: typeof i[t(258)] === t(238) && /^-?\d+$/[t(259)](i[t(258)]) ? i[t(258)] : void 0,
			scanDelta: typeof i[t(279)] === t(238) && /^-?\d+$/[t(259)](i[t(279)]) ? i.scanDelta : void 0
		});
	}
	return n;
}
function g(e, t) {
	let n = d;
	if (t === "day") return e - 1440 * 60 * 1e3;
	if (t === n(256)) return e - 10080 * 60 * 1e3;
	let r = new Date(e), i = r[n(241)]();
	r[n(202)](1), r[n(206)](r[n(253)]() - (t === n(203) ? 1 : 3));
	let a = new Date(r[n(270)](), r[n(253)]() + 1, 0)[n(241)]();
	return r[n(202)](Math[n(219)](i, a)), r.getTime();
}
var _ = (e) => g(e, "threeMonths");
function v(e) {
	let t = d;
	return [...e[t(244)](/(\d[\d,]*)\s+([a-z][a-z '-]*(?:\(\d+\))?)(?=\s*(?:,\s*|\band\s+|\n|[.:;]|\(max\b|$))/gi)].map((e) => ({
		value: e[1].replaceAll(",", ""),
		label: e[2][t(264)]()
	}));
}
function y() {
	let e = /* @__PURE__ */ "scanDelta,2687104LCSmrd, gold,You recall that ,match,split,floor,includes,3119076aUVqdg,setDate,month,map,flatMap,setMonth,object,delete,label,2226VrrJqI,categories,points,No ,items,toString,replace,bank,some,min,5274856asAmTN,day,get,9262120jNysdl,auto,format,time, contains ,lastUpdate,ies,toLowerCase,1123782GScBGz,keys,7rscJXv,gold,value, on:\n,history,string,just now,replaceAll,getDate,size,filter,matchAll,set, memory yet. Visit your ,isFinite,slice,isArray,118fvYDfT,length,create,getMonth,join,reduce,week,You recall that your ,delta,test,Item category not found in vault memory. Visit your vault to update it.,You last took inventory of your ,count,RelativeTimeFormat,trim,guild vault,version,h ago,push,2830149qnEBAS,getFullYear,vault,find,toLocaleString,m ago,5iZeFYv,entries,item:,category".split(",");
	return y = function() {
		return e;
	}, y();
}
function b(e) {
	let t = d, n = e[t(197)](/^Your (?:guild )?vault contains[^\n:]*[:\n]\s*([\s\S]*)$/)?.[1];
	return n ? n[t(198)](/\r?\n|,\s+(?:and\s+)?(?=\d[\d,]*\s)|\s+and\s+(?=\d[\d,]*\s)/)[t(205)]((e) => {
		let n = t, r = e[n(264)]()[n(197)](/^(?:and\s+)?(\d[\d,]*)\s+(.+?)[.,;]?$/);
		return r ? [{
			value: r[1][n(240)](",", ""),
			label: r[2].trim()
		}] : [];
	}) : [];
}
var x = (e) => e[d(255)]((e, t) => e + BigInt(t), 0n);
function S(e) {
	let t = d;
	if (!E(e) || !/\.\s*$/[t(259)](e)) return !1;
	let n = e.match(/^Your (?:guild )?vault contains (\d[\d,]*)\s/)?.[1], r = b(e);
	return !n || !r.length || x(r.map(({ value: e }) => e)) === x([n[t(240)](",", "")]);
}
function C(e) {
	let t = d, n = /* @__PURE__ */ new Map();
	for (let r of v(e[t(214)])) /^(gold|items?)$/i[t(259)](r[t(209)]) || n.set("category:" + r[t(209)][t(230)](), {
		...r,
		category: ""
	});
	for (let [r, i] of Object[t(276)](e.categories)) for (let e of b(i)) {
		let i = t(277) + r[t(230)]() + ":" + e.label[t(230)](), a = n.get(i);
		n.set(i, {
			...e,
			category: r,
			value: (BigInt(a?.[t(235)] ?? "0") + BigInt(e[t(235)])).toString()
		});
	}
	return n;
}
function w(e, t) {
	let n = d, r = (e) => {
		let t = D, [n, ...r] = e.toLowerCase()[t(198)](/(?= of | \(\d+\)$)/);
		return [
			n,
			n + "s",
			n + "es",
			n.replace(/y$/, t(229))
		].map((e) => e + r[t(254)](""));
	};
	return r(e)[n(200)](t[n(230)]()) || r(t)[n(200)](e[n(230)]());
}
function T(e, t) {
	let n = d, r = structuredClone(e?.history ?? Object[n(252)](null));
	if (e) for (let [t, i] of C(e)) r[t] ??= {
		label: i[n(209)],
		category: i[n(278)],
		points: [{
			time: e[n(228)],
			value: i[n(235)]
		}]
	};
	let i = C(t);
	for (let [e, t] of [...i]) {
		if (r[e]) continue;
		let a = Object[n(232)](r).find((i) => i[n(198)](":")[0] === e.split(":")[0] && w(r[i][n(278)], t.category) && w(r[i][n(209)], t[n(209)]));
		a && (i[n(208)](e), i[n(245)](a, t));
	}
	let a = _(t[n(228)]);
	for (let o of /* @__PURE__ */ new Set([...Object.keys(r), ...i[n(232)]()])) {
		let s = i[n(222)](o), c = r[o] ?? {
			label: s[n(209)],
			category: s[n(278)],
			points: []
		};
		s && (c[n(209)] = s.label, c[n(278)] = s.category), !c.points[n(251)] && e && c[n(212)][n(268)]({
			time: e.lastUpdate,
			value: "0"
		});
		let l = s?.[n(235)] ?? "0", u = c[n(212)].at(-1);
		if (u && t.lastUpdate < u[n(226)]) continue;
		c.scanDelta = u ? (BigInt(l) - BigInt(u[n(235)]))[n(215)]() : void 0, u?.[n(235)] === l ? u.time = t.lastUpdate : (u && (c[n(258)] = (BigInt(l) - BigInt(u.value))[n(215)]()), c[n(212)][n(268)]({
			time: t[n(228)],
			value: l
		}));
		let d = c[n(212)].findIndex((e) => e[n(226)] >= a);
		c[n(212)] = d < 0 ? c[n(212)][n(248)](-1) : c.points.slice(Math.max(0, d - 1)), r[o] = c;
	}
	return {
		...t,
		history: r
	};
}
function ee(e, t, n = "en") {
	let r = d, i = Math.max(0, Math[r(199)]((t - e) / 6e4));
	if (n !== "en") {
		let e = new Intl[r(263)](n, { numeric: r(224) });
		return i < 60 ? e[r(225)](-i, "minute") : i < 1440 ? e.format(-Math[r(199)](i / 60), "hour") : e[r(225)](-Math[r(199)](i / 1440), r(221));
	}
	return i < 1 ? r(239) : i < 60 ? i + r(274) : i < 1440 ? Math.floor(i / 60) + r(267) : Math[r(199)](i / 1440) + "d ago";
}
function E(e) {
	let t = d;
	if (/^Your guild vault contains\b/[t(259)](e)) return "gvault";
	if (/^Your vault contains\b/[t(259)](e)) return t(271);
}
function D(e, t) {
	return e -= 196, y()[e];
}
function O(e) {
	let t = d;
	if (!E(e) || !/\.\s*$/[t(259)](e)) return;
	let n = v(e)[t(204)](({ value: e, label: t }) => ({
		count: e,
		name: t
	}));
	if (!n[t(251)] && !/contains\s+(?:nothing|no items|0 items)\b/[t(259)](e)) return;
	let r = n.filter(({ name: e }) => !/^(?:gold|items?)$/i[t(259)](e))[t(204)](({ name: e }) => e);
	if (new Set(r)[t(242)] !== r[t(251)] || !r[t(251)] && n[t(218)](({ name: e, count: n }) => /^items?$/i.test(e) && /[1-9]/[t(259)](n))) return;
	let i = n.find(({ name: e }) => /^items?$/i.test(e))?.count;
	if (!(i && r[t(251)] && x(n[t(243)](({ name: e }) => !/^(?:gold|items?)$/i[t(259)](e))[t(204)](({ count: e }) => e)) !== BigInt(i))) return {
		gold: n.find(({ name: e }) => e === t(234))?.[t(262)] ?? "0",
		categories: r
	};
}
function k(e, t, n) {
	let r = d, i = e[t], a = t === r(271) ? r(271) : r(265);
	if (!i) return r(213) + a + r(246) + a + " to take inventory.";
	let o = [
		"items",
		r(234),
		r(228),
		...Object.keys(i.categories)
	], s = n[r(264)]()[r(230)](), c = (e) => [e.toLowerCase(), e.toLowerCase() + "s"], l = o[r(272)]((e) => c(e).includes(s)) ?? o.find((e) => c(e).some((e) => e[r(200)](s)));
	if (!l) return r(260);
	if (l === r(228)) return r(261) + a + r(236) + new Date(i[r(228)])[r(273)]();
	if (l === r(234)) return r(257) + a + r(227) + i[r(234)] + r(281);
	let u = l === "items" ? i[r(214)] : i[r(211)][l];
	return r(196) + u.charAt(0)[r(230)]() + u[r(248)](1);
}
//#endregion
//#region packages/plugin-vault-memory/src/controller.ts
var A = M;
(function(e, t) {
	let n = M, r = e();
	for (;;) try {
		if (parseInt(n(446)) / 1 + parseInt(n(445)) / 2 * (parseInt(n(437)) / 3) + parseInt(n(457)) / 4 * (parseInt(n(370)) / 5) + parseInt(n(371)) / 6 + parseInt(n(450)) / 7 * (-parseInt(n(390)) / 8) + parseInt(n(384)) / 9 + -parseInt(n(383)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(j, 960992);
function j() {
	let e = /* @__PURE__ */ "100acmXVH,items,active,Updating Vault Memory: ,setCommandPattern,remaining,Gomald escorts you to your guild vault.,vaultinventory,)(?:\\s+(.+))?$,keys,seen,owner,ready,setAutoGather,clear,revision,notify,getSnapshot,load,commands,vault,sessionId,memory,BottomMessage,showAbortedHint,resolve,storageReady,raw,delay,vaultmemory|vaultmem|vm,reset,Could not request vault inventory. The previous memory was kept.,length,placeholder,246245gBHxWu,547872DmYJsG,utils,scan,autoGather,then,draft,test,Vault memory update timed out. The previous memory was kept.,create,generation,serverPrompt,showHint,28904190JJkvUC,15364692GhxJim,showBankBalance,vaultmemory,forget,stop,timeout,13049944yDZGrr,categoryPosition,gvault, of ,Notification,status,interruptedScan,includes,dispose,text,toLowerCase,Gomald escorts you to your private vault.,bank,     Bank: ,set,request,----,push,clearTimeout,loaded,^(?:,scheduleCategory,type,mode,categories,countLines,add,match,transform,gvaultmemory|gvaultmem|gvm,category,splice,Hint,now,New,Could not load bank and vault memory,hint,cleanups,save,sendBufferedText,observe,getChat,has,pending,closed,kind,textReady,3wXnKxP,native,player,input,scanHint,setShowBankBalance,session,TextId,3015398qPOHdo,945230KmyNmi,command,report,register,7neWWjv,playerName,Vault Memory Updated.,trim,inputReady,You must be in your vault to take inventory.,catch".split(",");
	return j = function() {
		return e;
	}, j();
}
function M(e, t) {
	return e -= 337, j()[e];
}
var te = 5e3, N = A(365), P = A(419), ne = 0, re = class {
	[A(372)];
	[A(431)];
	[A(449)];
	[A(354)];
	[A(428)];
	[A(357)] = -1;
	[A(439)] = "";
	[A(380)] = 0;
	[A(351)] = 0;
	[A(362)] = !1;
	[A(358)] = f();
	[A(409)] = Promise[A(361)]();
	[A(373)];
	[A(396)] = !1;
	[A(389)];
	[A(364)];
	[A(426)];
	[A(427)] = [];
	[A(434)] = !1;
	[A(374)] = !0;
	[A(385)] = !0;
	[A(355)] = /* @__PURE__ */ new Map();
	constructor(t, n, r, i, a) {
		let o = A;
		this[o(372)] = t, this[o(431)] = n, this[o(449)] = r, this[o(354)] = i, this[o(428)] = a;
		let s = (e) => {
			let t = o;
			if (e.id !== this.sessionId || e[t(451)] !== this[t(439)]) {
				this[t(366)](), this[t(357)] = e.id, this.player = e.playerName, this[t(358)] = f(), this[t(362)] = !1;
				let n = this[t(380)];
				this.loaded = this.player ? this.load(this[t(439)]).then((e) => {
					let r = t;
					n === this[r(380)] && (this.memory = e, this[r(362)] = !0);
				})[t(456)](() => {
					let e = t;
					n === this[e(380)] && this[e(372)][e(448)](e(425));
				}) : Promise.resolve();
			}
			(!e[t(454)] || !e[t(436)]) && this.stop();
		};
		s(t[o(443)].getSnapshot()), this[o(427)][o(407)](t[o(443)][o(430)](s)), this[o(427)][o(407)](t[o(399)][o(418)]((t) => {
			let n = o;
			if (!this.native(t) || !this[n(348)]() || !this[n(373)] || t[n(363)].id !== e[n(444)][n(422)] || t[n(447)][n(399)] !== t.raw[n(399)]) return;
			let r = t[n(363)][n(399)] ? this[n(441)](this[n(373)], t[n(363)][n(399)]) : this[n(373)][n(369)];
			if (r) return {
				...t[n(447)],
				text: r,
				offset: this[n(372)].helpers[n(415)](r) + 1
			};
		}, { priority: 200 })), this[o(427)][o(407)](t[o(399)][o(418)]((t) => {
			let n = o;
			if (!(!this[n(385)] || !this[n(438)](t) || t[n(363)].id !== e[n(444)][n(359)]) && !/\bBank: \d+\s*$/[n(377)](t[n(363)][n(399)] ?? "")) return {
				...t.command,
				text: (t[n(447)][n(399)] ?? "") + n(403) + (this[n(358)][n(402)]?.gold ?? n(406))
			};
		}, { priority: 150 })), this[o(427)][o(407)](t[o(399)][o(430)]((e) => this.observe(e), "rendered")), this[o(340)]("vault", N), this[o(340)](o(392), P);
	}
	[A(349)](e) {
		this.autoGather = e, e || this.stop();
	}
	[A(442)](e) {
		let t = A;
		this[t(385)] = e;
	}
	[A(340)](e, t) {
		let n = A;
		if (this[n(434)] || !this.utils[n(338)]) return !1;
		let r;
		try {
			if (r = new RegExp(n(410) + t + n(344), "i"), !t[n(453)]() || r.test("")) return !1;
		} catch {
			return !1;
		}
		return this[n(355)].get(e)?.(), this.commands[n(404)](e, this[n(449)]({
			id: "vault-memory-" + e,
			owner: this[n(372)][n(347)],
			name: e === n(356) ? n(386) : "gvaultmemory",
			listed: !0,
			pattern: r,
			execute: ({ match: t }) => {
				let r = n;
				this.stop();
				let i = this[r(380)], a = this[r(351)];
				this.loaded[r(375)](() => {
					let n = r;
					!this[n(348)]() || !this.storageReady || i !== this[n(380)] || a !== this[n(351)] || (this[n(426)]?.(), this[n(426)] = this.getChat()?.[n(382)](k(this[n(358)], e, t.at(-1) ?? n(337)), { dismissServerMenu: !0 }));
				});
			}
		})), !0;
	}
	[A(438)](t) {
		let n = A;
		return t.source === "native" && t.windowId === e.SubwindowId.MainCanvas && t[n(363)][n(412)] === e.TextCommand[n(424)] && t.sessionId === this.sessionId;
	}
	ready() {
		let e = A, t = this.utils.session[e(353)]();
		return !this[e(434)] && this[e(372)][e(338)] && !!this[e(439)] && t.id === this[e(357)] && t[e(451)] === this[e(439)] && t[e(454)] && t[e(436)] && !!this[e(431)]() && this[e(431)]().getSnapshot()[e(413)] !== e(381);
	}
	[A(430)](t) {
		let n = A;
		if (!this[n(438)](t)) return;
		let r = t[n(363)][n(399)] ?? "";
		if (!this[n(348)]()) {
			this.stop();
			return;
		}
		if (t.raw.id === e[n(444)].ClearAll) {
			let e = !!this[n(373)] || this[n(396)];
			this[n(388)](), this.interruptedScan = e;
			return;
		}
		if (t[n(363)].id === e[n(444)][n(422)] && r && !this[n(373)] && (this.revision++, this[n(396)] = !1), t[n(363)].id === e[n(444)][n(359)]) {
			let e = r[n(417)](/\bBank: (\d+)\s*$/)?.[1];
			if (e !== void 0) {
				let t = !!this[n(373)] || this[n(396)];
				this[n(388)](), t && this.showAbortedHint();
				let r = this[n(380)];
				this[n(409)][n(375)](() => {
					let t = n;
					r !== this[t(380)] || this[t(434)] || !this.storageReady || (this[t(358)] = {
						...this[t(358)],
						bank: {
							gold: e,
							lastUpdate: Date[t(423)]()
						}
					}, this[t(428)](this[t(439)], this.memory));
				});
			}
		} else if (t[n(363)].id === e.TextId[n(394)]) {
			let e = r === n(401) ? "vault" : r === n(342) ? n(392) : void 0;
			if (e) {
				if (this[n(388)](), !this.autoGather) return;
				let t = {
					kind: e,
					pending: !1,
					remaining: [],
					seen: /* @__PURE__ */ new Set()
				};
				this[n(373)] = t, this[n(409)][n(375)](() => this[n(405)](t));
			} else if (r === n(455)) {
				let e = !!this[n(373)] || this[n(396)];
				this[n(388)](), e && this.showAbortedHint();
			}
		} else if (t.raw.id === e[n(444)][n(422)] && r && this[n(373)]) {
			let e = this[n(373)], i = this[n(441)](e, r);
			if (!i || t[n(447)].text !== i) {
				this[n(388)]();
				return;
			}
			if (!e.pending || e[n(346)][n(432)](r)) return;
			if (e[n(420)]) e[n(376)][n(414)][e.category] = r, e.categoryPosition++;
			else {
				let t = O(r);
				if (!t) {
					this[n(388)]();
					return;
				}
				e[n(376)] = {
					gold: t.gold,
					items: r,
					categories: Object[n(379)](null),
					lastUpdate: 0
				}, e[n(341)] = t.categories, e[n(391)] = /\d[\d,]* gold\b/[n(377)](r) ? 2 : 1;
			}
			e[n(369)] = i, e[n(346)][n(416)](r), e.pending = !1, this[n(408)](), e[n(420)] = e[n(341)].shift(), queueMicrotask(() => {
				let t = n;
				if (this[t(373)] === e) {
					if (!this.ready()) {
						this[t(388)]();
						return;
					}
					if (e[t(420)]) this[t(411)](e);
					else {
						let n = e[t(376)];
						n.lastUpdate = Date[t(423)](), this.memory = {
							...this[t(358)],
							[e[t(435)]]: T(this.memory[e.kind], n)
						}, this[t(388)](), this.save(this.player, this[t(358)]), this[t(426)]?.(), this[t(426)] = this[t(431)]()?.[t(382)]("Vault Memory Updated.", { dismissServerMenu: !0 });
					}
				}
			});
		}
	}
	[A(360)]() {
		let e = A;
		this[e(396)] = !0;
		let t = this.generation, n = this[e(351)];
		queueMicrotask(() => {
			let r = e;
			!this[r(396)] || t !== this[r(380)] || n !== this.revision || !this[r(348)]() || (this.interruptedScan = !1, this[r(426)]?.(), this[r(426)] = this.getChat()?.[r(382)]("Exited Vault\nVault Memory Update Aborted!", { dismissServerMenu: !0 }));
		});
	}
	[A(441)](e, t) {
		let n = A;
		if (E(t) !== e.kind) return;
		if (e[n(346)][n(432)](t)) return e[n(369)];
		if (!e[n(433)]) return;
		let r = 0, i;
		if (e[n(420)]) {
			let a = e.category.replace(/\s*\(\d+\)$/, "")[n(400)]().replace(/s$/, "");
			if (!t.toLowerCase()[n(397)](a) || !S(t)) return;
			r = Object[n(345)](e[n(376)][n(414)])[n(368)] + 1, i = r + e.remaining[n(368)];
		} else {
			let e = O(t);
			if (!e) return;
			i = e[n(414)][n(368)];
		}
		return r === i ? n(452) : n(339) + r + n(393) + i;
	}
	[A(411)](e) {
		let t = A, n = () => {
			let t = M;
			this[t(373)] === e && (this[t(364)] = setTimeout(() => {
				let n = t;
				this[n(364)] = void 0, this[n(405)](e);
			}, 200));
		};
		e[t(391)] % 6 == 0 && Object.keys(e.draft[t(414)])[t(368)] > 0 ? this[t(364)] = setTimeout(n, ne) : n();
	}
	[A(405)](e) {
		let t = A;
		if (this.scan !== e || e[t(433)]) return;
		if (!this[t(348)]() || !this[t(362)]) {
			this.stop();
			return;
		}
		e.pending = !0, this[t(389)] = setTimeout(() => {
			let n = t;
			this[n(373)] === e && (this[n(388)](), this[n(348)]() && this[n(431)]()?.[n(352)](n(378)));
		}, te);
		let n = e[t(420)] ? "vaultinventory " + e[t(420)] : t(343);
		this[t(372)][t(440)][t(429)](n)[t(395)] !== "ok" && (this[t(388)](), this[t(431)]()?.[t(352)](t(367)));
	}
	[A(408)]() {
		let e = A;
		this[e(389)] && clearTimeout(this[e(389)]), this[e(389)] = void 0;
	}
	[A(388)]() {
		let e = A;
		this.revision++, this[e(408)](), this[e(364)] !== void 0 && clearTimeout(this[e(364)]), this.delay = void 0, this.scan = void 0, this.interruptedScan = !1;
	}
	[A(387)](e, t) {
		let n = A;
		if (e.toLowerCase() !== this.player.toLowerCase()) return;
		this[n(373)]?.kind === t && this[n(388)]();
		let r = { ...this[n(358)] };
		delete r[t], this[n(358)] = r;
	}
	dismiss() {
		let e = A;
		this[e(388)]();
	}
	reset() {
		let e = A;
		this[e(380)]++, this.stop();
		let t = this.hint;
		this[e(426)] = void 0, t && queueMicrotask(t);
	}
	[A(398)]() {
		let e = A;
		this.closed = !0, this.reset();
		for (let t of this[e(355)].values()) t();
		this[e(355)][e(350)]();
		for (let t of this[e(427)][e(421)](0)) t();
	}
};
//#endregion
//#region packages/plugin-vault-memory/src/bindings.ts
function F() {
	let e = /* @__PURE__ */ "Prefijo sin distinguir mayúsculas. Predeterminado: ,1119920aXLALn,show_sidebar,Mostra o painel de memória. A coleta e os comandos continuam quando oculto.,14961989dQsSXK,Actualiza la memoria al entrar en tu bóveda privada o de gremio. Desactivar cancela el escaneo y conserva la memoria guardada.,show_bank_balance,Regex do prefixo do cofre,Regex del prefijo de bóveda,bool,Show vault sidebar,Show the vault memory sidebar. Memory gathering and recall commands continue when hidden.,Show the last remembered bank balance in the status bar when the bank does not provide it.,Automatically update memory when entering your private or guild vault. Disabling cancels an active scan and keeps saved memories.,. La categoría es opcional.,Regex del prefijo de bóveda de gremio,Muestra el panel de memoria. La recopilación y los comandos siguen activos al ocultarlo.,config,888936yHEpJP,251285pmTffb,guild_vault_command_pattern,. A categoria é opcional.,Mostrar painel do cofre,Regex do prefixo do cofre da guilda,. An optional item category is supported automatically.,text,Mostrar panel de bóveda,Guild vault command prefix regex,Vault command prefix regex,4757004EDryHW,374370oONGbU,Mostrar saldo fuera del banco,557803flqFfu,Mostra o último saldo registrado na barra de estado quando o banco não o fornece.,Case-insensitive prefix. Default: ,gather_on_entry,vault_command_pattern".split(",");
	return F = function() {
		return e;
	}, F();
}
var I = ie;
function ie(e, t) {
	return e -= 239, F()[e];
}
(function(e, t) {
	let n = ie, r = e();
	for (;;) try {
		if (-parseInt(n(243)) / 1 + -parseInt(n(249)) / 2 + parseInt(n(241)) / 3 + parseInt(n(266)) / 4 + parseInt(n(267)) / 5 + -parseInt(n(240)) / 6 + parseInt(n(252)) / 7 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(F, 624111);
var ae = (e) => ({
	showSidebar: e[I(265)](I(250), "bool", {
		default: !0,
		i18n: {
			en: {
				display_name: I(258),
				description: I(259)
			},
			es: {
				display_name: I(274),
				description: I(264)
			},
			"pt-BR": {
				display_name: I(270),
				description: I(251)
			}
		}
	}),
	showBankBalance: e[I(265)](I(254), I(257), {
		default: !0,
		i18n: {
			en: {
				display_name: "Show bank balance outside the bank",
				description: I(260)
			},
			es: {
				display_name: I(242),
				description: "Muestra el último saldo recordado en la barra de estado cuando el banco no lo proporciona."
			},
			"pt-BR": {
				display_name: "Mostrar saldo fora do banco",
				description: I(244)
			}
		}
	}),
	autoGather: e[I(265)](I(246), I(257), {
		default: !0,
		i18n: {
			en: {
				display_name: "Gather memory on entry",
				description: I(261)
			},
			es: {
				display_name: "Recopilar al entrar",
				description: I(253)
			},
			"pt-BR": {
				display_name: "Coletar ao entrar",
				description: "Atualiza a memória ao entrar no cofre privado ou da guilda. Desativar cancela a coleta e mantém a memória salva."
			}
		}
	}),
	vaultPattern: e[I(265)](I(247), I(273), {
		default: N,
		i18n: {
			en: {
				display_name: I(239),
				description: I(245) + N + I(272)
			},
			es: {
				display_name: I(256),
				description: I(248) + N + I(262)
			},
			"pt-BR": {
				display_name: I(255),
				description: "Prefixo sem distinguir maiúsculas. Padrão: " + N + I(269)
			}
		}
	}),
	guildPattern: e[I(265)](I(268), I(273), {
		default: P,
		i18n: {
			en: {
				display_name: I(275),
				description: I(245) + P + I(272)
			},
			es: {
				display_name: I(263),
				description: "Prefijo sin distinguir mayúsculas. Predeterminado: " + P + ". La categoría es opcional."
			},
			"pt-BR": {
				display_name: I(271),
				description: "Prefixo sem distinguir maiúsculas. Padrão: " + P + I(269)
			}
		}
	})
});
//#endregion
//#region packages/plugin-vault-memory/src/view.svelte.ts
function oe(e, t) {
	return e -= 461, R()[e];
}
var L = oe;
(function(e, t) {
	for (var n = oe, r = e();;) try {
		if (parseInt(n(463)) / 1 * (-parseInt(n(462)) / 2) + -parseInt(n(476)) / 3 + -parseInt(n(475)) / 4 + parseInt(n(461)) / 5 + parseInt(n(477)) / 6 + parseInt(n(471)) / 7 + parseInt(n(474)) / 8 * (parseInt(n(469)) / 9) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(R, 975613);
var se = class {
	#e = a.state("");
	get [L(468)]() {
		return a[L(472)](this.#e);
	}
	set current(e) {
		a[L(473)](this.#e, e, !0);
	}
	#t = a[L(467)]([]);
	get [L(465)]() {
		return a[L(472)](this.#t);
	}
	set [L(465)](e) {
		a[L(473)](this.#t, e);
	}
	#n = a[L(467)]({});
	get [L(470)]() {
		return a[L(472)](this.#n);
	}
	set memories(e) {
		a[L(473)](this.#n, e);
	}
	[L(466)](e, t) {
		var n = L;
		this[n(470)] = {
			...this[n(470)],
			[e[n(464)]()]: t
		};
	}
};
function R() {
	var e = [
		"8739504LvOLag",
		"1005090IfDLzB",
		"2bazORW",
		"871801vOUYcV",
		"toLowerCase",
		"characters",
		"remember",
		"state",
		"current",
		"36JIufHF",
		"memories",
		"8506498QsUvqX",
		"get",
		"set",
		"682208OTXhra",
		"260576dqPhza",
		"3904086QtGhHi"
	];
	return R = function() {
		return e;
	}, R();
}
//#endregion
//#region packages/plugin-vault-memory/src/components/Icon.svelte
var ce = le;
function z() {
	var e = [
		"781173JQIVoz",
		"init",
		"aria-label",
		"77NSHuhW",
		"706369ejPFNe",
		"21NKDsNN",
		"display_name",
		"1429232cJuRtY",
		"4UTziMI",
		"template_effect",
		"from_html",
		"4QLycaX",
		"9914830OLzWLC",
		"9LuFMXt",
		"4126128XJBuMQ",
		"9287412jEixcK",
		"6561515InbIlV",
		"pop"
	];
	return z = function() {
		return e;
	}, z();
}
(function(e, t) {
	for (var n = le, r = e();;) try {
		if (-parseInt(n(356)) / 1 * (parseInt(n(342)) / 2) + parseInt(n(352)) / 3 + parseInt(n(345)) / 4 * (-parseInt(n(350)) / 5) + -parseInt(n(348)) / 6 + parseInt(n(339)) / 7 * (-parseInt(n(341)) / 8) + parseInt(n(347)) / 9 * (-parseInt(n(346)) / 10) + parseInt(n(355)) / 11 * (parseInt(n(349)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(z, 737874);
function le(e, t) {
	return e -= 339, z()[e];
}
var ue = a[ce(344)]("<div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"28px\" height=\"28px\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M11,17.05V7.2Q9.98,6.6 8.83,6.3T6.5,6Q5.6,6 4.71,6.18T3,6.7v9.9q0.88-0.3 1.74-0.45T6.5,16q1.18,0 2.29,0.26T11,17.05ZM12,20q-1.2-0.95-2.6-1.48T6.5,18q-1.05,0-2.06,0.27T2.5,19.05q-0.52,0.27-1.01-0.03Q1,18.73 1,18.15V6.1Q1,5.82 1.14,5.57Q1.28,5.32 1.55,5.2Q2.7,4.6 3.95,4.3T6.5,4Q8.35,4 9.65,4.42t2.8,1.3q0.28,0.15 0.41,0.35T13,6.6V17.05q1.1-0.53 2.21-0.79T17.5,16q0.9,0 1.76,0.15T21,16.6V4.57q0.38,0.13 0.74,0.27T22.45,5.2q0.27,0.13 0.41,0.38T23,6.1V18.15q0,0.58-0.49,0.88q-0.49,0.3-1.01,0.03q-0.92-0.5-1.94-0.78T17.5,18q-1.5,0-2.9,0.52T12,20Zm3.5-6V3l3-1V13l-3,1ZM7,11.52Z\"></path></svg></div>");
function de(e, t) {
	var n = ce;
	a.push(t, !1), a[n(353)]();
	var r = ue();
	a[n(343)]((e) => a.set_attribute(r, n(354), e), [() => Q.t[n(340)]()]), a.append(e, r), a[n(351)]();
}
//#endregion
//#region packages/plugin-vault-memory/src/components/History.svelte
var B = fe;
function V() {
	var e = /* @__PURE__ */ "15176oIiykm,422675CwYCCu,reset,<details><summary> </summary> <table><thead><tr><th> </th><th> </th></tr></thead><tbody></tbody></table></details>,time,points,set_text,153HQKtzg,<circle r=\"3\" fill=\"var(--color-primary-500)\"><title> </title></circle>,from_svg,join,data-range,aria-label,toLocaleString,set_attribute,1561UDzDYS,now,value,sibling,108AdTVpk,ranges,derived,<figure><figcaption> </figcaption> <svg viewBox=\"0 0 350 165\" role=\"img\"><path d=\"M45 15V130H335\" fill=\"none\" stroke=\"currentColor\" opacity=\"0.4\"></path><text x=\"40\" y=\"24\" text-anchor=\"end\"> </text><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><path fill=\"none\" stroke=\"var(--color-primary-500)\" stroke-width=\"2\"></path><!><text x=\"45\" y=\"155\"> </text><text x=\"335\" y=\"155\" text-anchor=\"end\"> </text></svg> <!></figure>,template_effect,quantity,toLocaleDateString,map,each,length,observed,history_details,886058XnuSVd,max,281420aeMnSL,from_html,pop,append,get,73605jpaXcu,push,15169539Emhotm,label, — ,832044NRSYAF,index,data-start,5xZUbzg,child,series,range".split(",");
	return V = function() {
		return e;
	}, V();
}
function fe(e, t) {
	return e -= 410, V()[e];
}
(function(e, t) {
	for (var n = fe, r = e();;) try {
		if (-parseInt(n(434)) / 1 + parseInt(n(414)) / 2 + parseInt(n(421)) / 3 * (parseInt(n(452)) / 4) + -parseInt(n(429)) / 5 * (-parseInt(n(426)) / 6) + parseInt(n(448)) / 7 * (parseInt(n(433)) / 8) + -parseInt(n(440)) / 9 * (-parseInt(n(416)) / 10) + -parseInt(n(423)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(V, 343869);
var pe = a[B(442)](B(441)), me = a[B(417)]("<tr><td> </td><td> </td></tr>"), he = a.from_html(B(436)), ge = a.from_html(B(455));
function _e(e, t) {
	var n = B;
	a[n(422)](t, !0);
	let r = a.derived(() => g(t[n(449)], t.range)), i = a[n(454)](() => Q.t.ui[n(453)][t.range]()), o = a[n(454)](() => t[n(431)][n(438)].filter((e, i) => e.time >= a[n(420)](r) || t.series[n(438)][i + 1]?.time >= a[n(420)](r) || i === t[n(431)][n(438)][n(411)] - 1)), s = a[n(454)](() => Math[n(415)](1, ...a[n(420)](o).map((e) => Number(e[n(450)])))), c = (e) => 45 + Math.max(0, Math.min(1, (e - a[n(420)](r)) / (t.now - a[n(420)](r)))) * 290, l = (e) => 130 - Number(e) / a.get(s) * 110, u = a.derived(() => a.get(o)[n(459)]((e, t) => (t ? "H" : "M") + " " + c(e[n(437)]) + " " + (t ? "V " + l(e.value) : l(e[n(450)])))[n(443)](" "));
	var d = ge(), f = a[n(430)](d), p = a[n(430)](f);
	a[n(435)](f);
	var m = a.sibling(f, 2), h = a[n(451)](a[n(430)](m)), _ = a[n(430)](h, !0);
	a[n(435)](h);
	var v = a[n(451)](h, 2), y = a.sibling(v);
	a[n(410)](y, 17, () => a[n(420)](o), a[n(427)], (e, t) => {
		var r = n, i = pe(), o = a.child(i), s = a[r(430)](o);
		a[r(435)](o), a[r(435)](i), a.template_effect((e, n, o) => {
			var c = r;
			a[c(447)](i, "cx", e), a[c(447)](i, "cy", n), a[c(439)](s, (o ?? "") + ": " + (a[c(420)](t)[c(450)] ?? ""));
		}, [
			() => c(a[r(420)](t)[r(437)]),
			() => l(a.get(t)[r(450)]),
			() => new Date(a[r(420)](t).time)[r(446)]()
		]), a[r(419)](e, i);
	});
	var b = a[n(451)](y), x = a[n(430)](b, !0);
	a[n(435)](b);
	var S = a[n(451)](b), C = a.child(S, !0);
	a[n(435)](S), a[n(435)](m);
	var w = a[n(451)](m, 2), T = (e) => {
		var t = n, r = he(), i = a[t(430)](r), s = a.child(i, !0);
		a.reset(i);
		var c = a[t(451)](i, 2), l = a.child(c), u = a[t(430)](l), d = a[t(430)](u), f = a.child(d, !0);
		a[t(435)](d);
		var p = a[t(451)](d), m = a[t(430)](p, !0);
		a.reset(p), a.reset(u), a[t(435)](l);
		var h = a.sibling(l);
		a[t(410)](h, 21, () => a[t(420)](o), a.index, (e, n) => {
			var r = t, i = me(), o = a[r(430)](i), s = a[r(430)](o, !0);
			a.reset(o);
			var c = a.sibling(o), l = a[r(430)](c, !0);
			a[r(435)](c), a[r(435)](i), a.template_effect((e) => {
				var t = r;
				a[t(439)](s, e), a.set_text(l, a[t(420)](n)[t(450)]);
			}, [() => new Date(a[r(420)](n)[r(437)]).toLocaleString()]), a[r(419)](e, i);
		}), a[t(435)](h), a[t(435)](c), a[t(435)](r), a[t(456)]((e, n, r) => {
			var i = t;
			a[i(439)](s, e), a[i(439)](f, n), a[i(439)](m, r);
		}, [
			() => Q.t.ui[t(413)](),
			() => Q.t.ui[t(412)](),
			() => Q.t.ui.quantity()
		]), a[t(419)](e, r);
	};
	a.if(w, (e) => {
		var t = n;
		a.get(o)[t(411)] >= 2 && e(T);
	}), a[n(435)](d), a.template_effect((e, o, s, c) => {
		var l = n;
		a[l(439)](p, (t[l(431)][l(424)] ?? "") + l(425) + (a[l(420)](i) ?? "")), a[l(447)](m, l(445), e), a[l(447)](m, l(444), t[l(432)]), a[l(447)](m, l(428), a[l(420)](r)), a[l(439)](_, o), a[l(447)](v, "d", a[l(420)](u)), a.set_text(x, s), a[l(439)](C, c);
	}, [
		() => t[n(431)][n(424)] + " " + Q.t.ui[n(457)]() + n(425) + a.get(i),
		() => a[n(420)](s)[n(446)](),
		() => new Date(a[n(420)](r))[n(458)](),
		() => new Date(t[n(449)])[n(458)]()
	]), a.append(e, d), a[n(418)]();
}
//#endregion
//#region packages/plugin-vault-memory/src/components/Menu.svelte
function H(e, t) {
	return e -= 313, K()[e];
}
var U = H;
(function(e, t) {
	for (var n = H, r = e();;) try {
		if (parseInt(n(346)) / 1 + parseInt(n(408)) / 2 + parseInt(n(350)) / 3 * (parseInt(n(374)) / 4) + parseInt(n(364)) / 5 + parseInt(n(404)) / 6 + -parseInt(n(368)) / 7 * (-parseInt(n(355)) / 8) + -parseInt(n(366)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(K, 867236);
var W = a[U(337)]("<option> </option>"), G = a[U(337)](U(341)), ve = a[U(337)]("<span class=\"vault-delta\"> </span>"), ye = a[U(337)](U(361)), be = a[U(337)]("<ul class=\"vault-items\"></ul>"), xe = a[U(337)](U(381)), Se = a[U(337)](U(377)), Ce = a[U(337)]("<label> <select class=\"select\"></select></label> <label> <select class=\"select\"></select></label> <!> <p class=\"vault-note\"> </p>", 1), we = a[U(337)]("<div class=\"vault-forget\" role=\"alertdialog\"><p> </p> <div class=\"vault-forget-actions\"><button class=\"btn btn-sm preset-filled-error-500\" type=\"button\"> </button> <button class=\"btn btn-sm preset-tonal-surface\" type=\"button\"> </button></div></div>"), Te = a[U(337)]("<button class=\"btn btn-sm preset-tonal-error vault-forget-button\" type=\"button\"> </button>"), Ee = a[U(337)](U(391), 1), De = a[U(337)](U(398));
function Oe(e, t) {
	var n = U;
	a[n(395)](t, !0);
	let r = a[n(375)](""), i = a.state(n(335)), c = a.state(""), l = a.state(n(332)), u = a[n(375)](a[n(338)](Date.now())), d = a.state(""), f = a.derived(() => a[n(365)](r) || t[n(392)][n(382)][n(354)]), p = a[n(362)](() => t[n(392)][n(382)][n(348)][a[n(365)](f)]), m = a.derived(() => a.get(p)?.[a[n(365)](i)]), h = a.derived(() => a.get(m)?.[n(390)] ?? (a[n(365)](m) ? T(void 0, a.get(m))[n(390)] : void 0) ?? {}), g = a.derived(() => Object[n(367)](a[n(365)](h))[n(387)](([e]) => e[n(328)]("category:"))), _ = a[n(362)](() => a[n(365)](h)[a[n(365)](c)]);
	a[n(342)](() => {
		var e = n;
		a[e(365)](h)[a[e(365)](c)] || a.set(c, Object.keys(a[e(365)](h))[e(379)]((t) => t[e(328)](e(394))) ?? Object[e(406)](a.get(h))[0] ?? "", !0);
	}), o(() => {
		var e = n;
		let t = setInterval(() => a[e(352)](u, Date.now(), !0), 3e4);
		return () => clearInterval(t);
	});
	let v = (e) => e === void 0 ? "—" : BigInt(e) > 0n ? "+" + e : e;
	{
		let o = a[n(362)](() => Q.t.ui.title()), y = a[n(362)](() => Q.t.ui.settings());
		s(e, {
			get plugin() {
				return t[n(326)];
			},
			get title() {
				return a[n(365)](o);
			},
			get settingsLabel() {
				return a[n(365)](y);
			},
			children: (e, o) => {
				var s = n, y = De(), b = a[s(369)](y), x = a.child(b), S = a.sibling(x), C = a.child(S), T = a[s(369)](C);
				a[s(378)](C), C[s(314)] = C.__value = "";
				var E = a[s(405)](C);
				a.each(E, 17, () => t[s(392)][s(382)][s(315)], a[s(331)], (e, t) => {
					var n = s, r = W(), i = a.child(r, !0);
					a[n(378)](r);
					var o = {};
					a[n(353)](() => {
						var e = n;
						a.set_text(i, a[e(365)](t)), o !== (o = a[e(365)](t)) && (r[e(314)] = (r[e(323)] = a[e(365)](t)) ?? "");
					}), a[n(386)](e, r);
				}), a[s(378)](S), a[s(378)](b);
				var D = a.sibling(b, 2), O = a[s(369)](D), k = a.sibling(O), A = a[s(369)](k), j = a[s(369)](A, !0);
				a[s(378)](A), A[s(314)] = A[s(323)] = s(335);
				var M = a.sibling(A), te = a[s(369)](M, !0);
				a[s(378)](M), M[s(314)] = M[s(323)] = s(345), a[s(378)](k), a[s(378)](D);
				var N = a.sibling(D, 2), P = (e) => {
					var t = s, n = G(), r = a[t(369)](n);
					a[t(378)](n), a.template_effect((e, i, o, s, c) => {
						var l = t;
						a[l(380)](n, l(359), e), a.set_text(r, (i ?? "") + ": " + (a.get(p)[l(396)][l(344)] ?? "") + l(399) + (o ?? "") + l(349) + (s ?? "") + l(399) + (c ?? ""));
					}, [
						() => new Date(a[t(365)](p)[t(396)][t(334)])[t(321)](),
						() => Q.t.ui[t(396)](),
						() => Q.t.ui[t(344)](),
						() => Q.t.ui[t(372)](),
						() => ee(a[t(365)](p)[t(396)][t(334)], a[t(365)](u), Q.t.ui[t(339)]())
					]), a[t(386)](e, n);
				};
				a.if(N, (e) => {
					a[s(365)](p)?.bank && e(P);
				});
				var ne = a[s(405)](N, 2), re = (e) => {
					var n = s, r = Ee(), o = a.first_child(r), p = a[n(369)](o);
					a[n(378)](o);
					var y = a.sibling(o, 2), b = a[n(369)](y);
					a[n(378)](y);
					var x = a[n(405)](y, 2), S = a[n(369)](x, !0);
					a[n(378)](x);
					var C = a[n(405)](x, 2);
					a[n(356)](C, 21, () => a[n(365)](g), a.index, (e, t) => {
						var r = n, i = a[r(362)](() => a[r(336)](a[r(365)](t), 2));
						let o = () => a.get(i)[0], s = () => a[r(365)](i)[1], l = a.derived(() => Object[r(367)](a.get(h))[r(387)](([e, t]) => e[r(328)]("item:") && w(t[r(363)], s()[r(360)])));
						var u = Se(), d = a.child(u), f = a.child(d), p = a[r(369)](f, !0);
						a.reset(f);
						var g = a.sibling(f), _ = a[r(369)](g, !0);
						a[r(378)](g);
						var y = a.sibling(g), b = a.child(y, !0);
						a[r(378)](y), a.reset(d);
						var x = a[r(405)](d, 2), S = (e) => {
							var t = r, n = be();
							a.each(n, 21, () => a[t(365)](l), a[t(331)], (e, n) => {
								var r = t, i = a[r(362)](() => a[r(336)](a[r(365)](n), 2));
								let o = () => a[r(365)](i)[0], s = () => a.get(i)[1];
								var c = ye(), l = a[r(369)](c), u = a.child(l);
								a[r(378)](l);
								var d = a[r(405)](l, 2), f = (e) => {
									var t = r, n = ve(), i = a[t(369)](n, !0);
									a[t(378)](n), a[t(353)]((e, r) => {
										var o = t;
										a.set_attribute(n, o(333), e), a[o(383)](i, r);
									}, [() => s()[t(357)][t(328)]("-") ? t(407) : t(327), () => v(s()[t(357)])]), a.append(e, n);
								}, p = a.derived(() => s().scanDelta && BigInt(s()[r(357)]) !== 0n);
								a.if(d, (e) => {
									a[r(365)](p) && e(f);
								}), a[r(378)](c), a[r(353)]((e) => {
									var t = r;
									a[t(380)](c, "data-item", o()), a[t(383)](u, (e ?? "") + " " + (s()[t(360)] ?? ""));
								}, [() => s()[r(409)].at(-1)?.[r(314)] ?? "0"]), a.append(e, c);
							}), a.reset(n), a[t(386)](e, n);
						}, C = (e) => {
							var t = r, n = xe(), i = a[t(369)](n, !0);
							a[t(378)](n), a[t(353)]((e) => a[t(383)](i, e), [() => a[t(365)](m)[t(389)][s()[t(360)]] ?? Q.t.ui[t(317)]()]), a[t(386)](e, n);
						};
						a.if(x, (e) => {
							var t = r;
							a.get(l)[t(319)] ? e(S) : e(C, -1);
						});
						var T = a[r(405)](x, 2), ee = a[r(369)](T, !0);
						a[r(378)](T), a[r(378)](u), a.template_effect((e, t, n, i) => {
							var o = r;
							a[o(383)](p, s()[o(360)]), a.set_text(_, e), a[o(380)](y, "data-sign", t), a[o(383)](b, n), a[o(383)](ee, i);
						}, [
							() => s()[r(409)].at(-1)?.[r(314)] ?? "0",
							() => s()[r(401)]?.[r(328)]("-") ? r(407) : r(327),
							() => v(s()[r(401)]),
							() => Q.t.ui[r(402)]()
						]), a.delegated(r(397), T, () => a[r(352)](c, o(), !0)), a.append(e, u);
					}), a[n(378)](C);
					var T = a[n(405)](C, 2), E = (e) => {
						var t = n, r = G(), i = a[t(369)](r, !0);
						a.reset(r), a.template_effect((e) => a[t(383)](i, e), [() => Q.t.ui[t(320)]()]), a.append(e, r);
					};
					a.if(T, (e) => {
						a[n(365)](g).length || e(E);
					});
					var D = a[n(405)](T, 2), O = (e) => {
						var t = n, r = Ce(), i = a.first_child(r), o = a[t(369)](i), s = a[t(405)](o);
						a.each(s, 21, () => Object.entries(a[t(365)](h)), a[t(331)], (e, n) => {
							var r = t, i = a[r(362)](() => a[r(336)](a[r(365)](n), 2));
							let o = () => a.get(i)[0], s = () => a[r(365)](i)[1];
							var c = W(), l = a[r(369)](c);
							a[r(378)](c);
							var u = {};
							a[r(353)]((e) => {
								var t = r;
								a.set_text(l, (e ?? "") + t(329) + (s()[t(360)] ?? "")), u !== (u = o()) && (c.value = (c[t(323)] = o()) ?? "");
							}, [() => s()[r(363)] ? s().category : Q.t.ui[r(363)]()]), a.append(e, c);
						}), a[t(378)](s), a[t(378)](i);
						var d = a[t(405)](i, 2), f = a[t(369)](d), p = a[t(405)](f);
						a[t(356)](p, 20, () => [
							t(313),
							t(332),
							t(384),
							"threeMonths"
						], a[t(331)], (e, n) => {
							var r = t, i = W(), o = a[r(369)](i, !0);
							a[r(378)](i);
							var s = {};
							a[r(353)]((e) => {
								var t = r;
								a[t(383)](o, e), s !== (s = n) && (i[t(314)] = (i[t(323)] = n) ?? "");
							}, [() => Q.t.ui[r(400)][n]()]), a[r(386)](e, i);
						}), a[t(378)](p), a.reset(d);
						var m = a[t(405)](d, 2), g = (e) => {
							_e(e, {
								get series() {
									return a[H(365)](_);
								},
								get now() {
									return a[H(365)](u);
								},
								get range() {
									return a.get(l);
								}
							});
						};
						a.if(m, (e) => {
							a[t(365)](_) && e(g);
						});
						var v = a.sibling(m, 2), y = a[t(369)](v, !0);
						a[t(378)](v), a[t(353)]((e, n, r) => {
							var i = t;
							a[i(383)](o, (e ?? "") + " "), a[i(383)](f, (n ?? "") + " "), a[i(383)](y, r);
						}, [
							() => Q.t.ui[t(330)](),
							() => Q.t.ui[t(358)](),
							() => Q.t.ui[t(385)]()
						]), a.bind_select_value(s, () => a.get(c), (e) => a[t(352)](c, e)), a.bind_select_value(p, () => a[t(365)](l), (e) => a[t(352)](l, e)), a.append(e, r);
					}, k = a[n(362)](() => Object[n(406)](a.get(h))[n(319)]);
					a.if(D, (e) => {
						a[n(365)](k) && e(O);
					});
					var A = a[n(405)](D, 2), j = (e) => {
						var r = n, o = we(), s = a[r(369)](o), c = a[r(369)](s, !0);
						a[r(378)](s);
						var l = a[r(405)](s, 2), u = a[r(369)](l), p = a[r(369)](u, !0);
						a.reset(u);
						var m = a.sibling(u, 2), h = a[r(369)](m, !0);
						a[r(378)](m), a.reset(l), a.reset(o), a[r(353)]((e, t, n, i) => {
							var s = r;
							a[s(380)](o, s(388), e), a[s(383)](c, t), a.set_text(p, n), a[s(383)](h, i);
						}, [
							() => Q.t.ui.forget(),
							() => Q.t.ui[r(393)](),
							() => Q.t.ui[r(316)](),
							() => Q.t.ui[r(373)]()
						]), a[r(318)]("click", u, () => {
							var e = r;
							t[e(392)][e(371)](a[e(365)](f), a[e(365)](i)), a[e(352)](d, "");
						}), a[r(318)](r(397), m, () => a.set(d, "")), a[r(386)](e, o);
					}, M = (e) => {
						var t = n, r = Te(), o = a[t(369)](r, !0);
						a[t(378)](r), a[t(353)]((e) => a.set_text(o, e), [() => Q.t.ui[t(371)]()]), a.delegated("click", r, () => a[t(352)](d, a[t(365)](f) + ":" + a.get(i))), a.append(e, r);
					};
					a.if(A, (e) => {
						var t = n;
						a[t(365)](d) === a.get(f) + ":" + a[t(365)](i) ? e(j) : e(M, -1);
					}), a[n(353)]((e, t, r, i, s) => {
						var c = n;
						a[c(380)](o, c(359), e), a[c(383)](p, (t ?? "") + c(399) + (r ?? "")), a[c(383)](b, (i ?? "") + ": " + (a[c(365)](m)[c(344)] ?? "")), a[c(383)](S, s);
					}, [
						() => new Date(a[n(365)](m)[n(334)])[n(321)](),
						() => Q.t.ui[n(343)](),
						() => ee(a.get(m)[n(334)], a[n(365)](u), Q.t.ui.language()),
						() => Q.t.ui[n(324)](),
						() => Q.t.ui[n(322)]()
					]), a[n(386)](e, r);
				}, F = (e) => {
					var t = s, n = G(), r = a.child(n, !0);
					a[t(378)](n), a[t(353)]((e) => a[t(383)](r, e), [() => Q.t.ui[t(403)]()]), a.append(e, n);
				};
				a.if(ne, (e) => {
					a[s(365)](m) ? e(re) : e(F, -1);
				}), a[s(378)](y), a[s(353)]((e, n, r, i, o) => {
					var c = s;
					a[c(383)](x, (e ?? "") + " "), a[c(383)](T, "" + (n ?? "") + (t[c(392)][c(382)][c(354)] ? " (" + t[c(392)][c(382)][c(354)] + ")" : "")), a[c(383)](O, (r ?? "") + " "), a.set_text(j, i), a.set_text(te, o);
				}, [
					() => Q.t.ui[s(376)](),
					() => Q.t.ui.current(),
					() => Q.t.ui[s(370)](),
					() => Q.t.ui.private(),
					() => Q.t.ui[s(325)]()
				]), a[s(340)](S, () => a[s(365)](r), (e) => a.set(r, e)), a.bind_select_value(k, () => a[s(365)](i), (e) => a[s(352)](i, e)), a[s(386)](e, y);
			},
			$$slots: { default: !0 }
		});
	}
	a[n(351)]();
}
a[U(347)]([U(397)]);
function K() {
	var e = /* @__PURE__ */ "20NHiTIQ.state.character.<details><summary><span> </span><span> </span><span class=\"vault-delta\"> </span></summary> <!> <button class=\"btn\" type=\"button\"> </button></details>.reset.find.set_attribute.<pre> </pre>.view.set_text.month.history_note.append.filter.aria-label.categories.history.<p class=\"vault-freshness\"> </p> <p> </p> <p class=\"vault-note\"> </p> <div class=\"vault-categories\"></div> <!> <!> <!>.plugin.forget_prompt.item:.push.bank.click.<div class=\"vault-memory text-base\"><label> <select class=\"select\"><option> </option><!></select></label> <label> <select class=\"select\"><option> </option><option> </option></select></label> <!> <!></div>.\n        .ranges.delta.plot_category.no_memory.1924386WvtCfL.sibling.keys.loss.2804826UfhmAP.points.day.value.characters.forget_confirm.removed.delegated.length.empty.toLocaleString.changes.__value.vault_gold.guild.Plugin.gain.startsWith. / .plot.index.week.data-sign.lastUpdate.vault.to_array.from_html.proxy.language.bind_select_value.<p> </p>.user_effect.last_scan.gold.gvault.1490573MEdwwf.delegate.memories. · .639111taXQqM.pop.set.template_effect.current.146352AyzMSD.each.scanDelta.time_range.title.label.<li><span> </span> <!></li>.derived.category.339385wANmhQ.get.36913851tappcR.entries.238YWNEMm.child.storage.forget.observed.cancel".split(".");
	return K = function() {
		return e;
	}, K();
}
//#endregion
//#region packages/plugin-vault-memory/src/translations.ts
function q() {
	let e = /* @__PURE__ */ "Ajustes de memoria de bóveda,No hay inventario guardado para este personaje y almacén. Visita la bóveda para tomar inventario.,Cancel,Vault gold,42pQsceP,1 day,observed,Categoria,Los cambios muestran la última ganancia o pérdida observada. — indica que aún no hay comparación.,Last scanned,Olvidar esta bóveda,pt-BR,1 día,Olvidar,Gráfico de quantidade,22115YnSnGB,History details,Esquecer,113238zXkPtC,608UPYJFx,1 mês,Forget this vault,2026256VFrSUS,observado,gold,Categoría,Forget the saved inventory and history for this storage? Bank gold is kept. This cannot be undone.,Nenhum item restante.,1 month,Storage,Vault memory settings,3 meses,Armazenamento,Private vault,1500192ECObAg,Personagem,This vault is empty.,Guild vault,Esta bóveda está vacía.,Personaje,Cofre privado,Gráfico da categoria,Personagem atual,1 semana,Detalhes do histórico,Apenas inventários completos. Quantidades iguais atualizam a hora da última amostra. A atividade da guilda não é atribuída a um jogador.,Memória do cofre,1 week,No quedan objetos.,Último inventário,Changes show the last observed gain or loss. — means no comparison yet.,No items remaining.,Forget,7128390hVetKm,Bóveda del gremio,Oro de la bóveda,166509WfAubk,oro,Character,Plot category,Quantity,Esquecer o inventário e o histórico salvos deste armazenamento? O ouro do banco é mantido. Não é possível desfazer.,652NCOBmA,¿Olvidar el inventario y el historial guardados de este almacén? El oro del banco se conserva. No se puede deshacer.,Bank,Intervalo de tempo,Graficar cantidad,Nenhum inventário salvo para este personagem e armazenamento. Visite o cofre para fazer o inventário.,68GJpQZV,Time range,Cofre da guilda,ouro,Personaje actual,1 dia,Plot quantity,Banco,No saved vault inventory for this character and storage. Visit the vault to take inventory.,Cantidad,Vault memory".split(",");
	return q = function() {
		return e;
	}, q();
}
function ke(e, t) {
	return e -= 396, q()[e];
}
var J = ke;
(function(e, t) {
	let n = ke, r = e();
	for (;;) try {
		if (-parseInt(n(414)) / 1 * (-parseInt(n(457)) / 2) + -parseInt(n(413)) / 3 + -parseInt(n(463)) / 4 * (parseInt(n(410)) / 5) + parseInt(n(399)) / 6 * (-parseInt(n(451)) / 7) + -parseInt(n(417)) / 8 + -parseInt(n(429)) / 9 + parseInt(n(448)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(q, 211631);
var Ae = {
	en: {
		title: J(473),
		settings: J(425),
		character: J(453),
		current: "Current character",
		storage: J(424),
		private: J(428),
		guild: J(432),
		bank: J(459),
		gold: J(419),
		observed: J(401),
		last_scan: J(404),
		vault_gold: J(398),
		changes: J(445),
		removed: J(446),
		plot_category: J(454),
		empty: J(431),
		plot: J(469),
		category: "Category",
		history_note: "Completed scans only. Unchanged quantities move the latest sample time. Changes are observed totals; guild activity is not attributed to a player.",
		no_memory: J(471),
		time_range: J(464),
		ranges: {
			day: J(400),
			week: J(442),
			month: J(423),
			threeMonths: "3 months"
		},
		history_details: J(411),
		quantity: J(455),
		forget: J(416),
		forget_prompt: J(421),
		forget_confirm: J(447),
		cancel: J(397),
		language: "en"
	},
	es: {
		title: "Memoria de bóveda",
		settings: J(474),
		character: J(434),
		current: J(467),
		storage: "Almacén",
		private: "Bóveda privada",
		guild: J(449),
		bank: J(470),
		gold: J(452),
		observed: J(418),
		last_scan: "Último inventario",
		vault_gold: J(450),
		changes: J(403),
		removed: J(443),
		plot_category: "Graficar categoría",
		empty: J(433),
		plot: J(461),
		category: J(420),
		history_note: "Solo inventarios completos. Si la cantidad no cambia se actualiza la hora de la última muestra. La actividad del gremio no se atribuye a un jugador.",
		no_memory: J(396),
		time_range: "Intervalo de tiempo",
		ranges: {
			day: J(407),
			week: J(438),
			month: "1 mes",
			threeMonths: J(426)
		},
		history_details: "Detalles del historial",
		quantity: J(472),
		forget: J(405),
		forget_prompt: J(458),
		forget_confirm: J(408),
		cancel: "Cancelar",
		language: "es"
	},
	"pt-BR": {
		title: J(441),
		settings: "Configurações da memória do cofre",
		character: J(430),
		current: J(437),
		storage: J(427),
		private: J(435),
		guild: J(465),
		bank: J(470),
		gold: J(466),
		observed: "observado",
		last_scan: J(444),
		vault_gold: "Ouro do cofre",
		changes: "As mudanças mostram o último ganho ou perda observado. — indica que ainda não há comparação.",
		removed: J(422),
		plot_category: J(436),
		empty: "Este cofre está vazio.",
		plot: J(409),
		category: J(402),
		history_note: J(440),
		no_memory: J(462),
		time_range: J(460),
		ranges: {
			day: J(468),
			week: "1 semana",
			month: J(415),
			threeMonths: "3 meses"
		},
		history_details: J(439),
		quantity: "Quantidade",
		forget: "Esquecer este cofre",
		forget_prompt: J(456),
		forget_confirm: J(412),
		cancel: "Cancelar",
		language: J(406)
	}
}, Y = Me;
(function(e, t) {
	let n = Me, r = e();
	for (;;) try {
		if (-parseInt(n(372)) / 1 * (-parseInt(n(396)) / 2) + parseInt(n(421)) / 3 * (parseInt(n(384)) / 4) + parseInt(n(380)) / 5 + parseInt(n(432)) / 6 * (-parseInt(n(368)) / 7) + -parseInt(n(349)) / 8 + parseInt(n(348)) / 9 + -parseInt(n(391)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(X, 619649);
function X() {
	let e = /* @__PURE__ */ "52VhHQHa(observe(Lembra o ouro do banco e inventários. Use vaultmemory ou gvaultmemory com items, gold, lastUpdate ou uma categoria.(link(Could not load vault memory for (save(records(5265980rihdZI(get(map(forPlugin(report(2VKPmFA(guildPattern(setCommandPattern(remove(string(setAutoGather(vaultPattern(characters(join(catch(href(showBankBalance(bind(css(Regex de prefijo de bóveda inválida. El último patrón válido sigue activo.(pluginUtils(menu(load(getSnapshot(addEventListener(then(set(text(showSidebar(vault(200139orSiCj(isEditableTarget(Could not save bank and vault memory(onLoad(trim(sidebar(notify(includes(Invalid vault command prefix regex. The last valid pattern is still active.(removeEventListener(writes(148974ouzmwe(setShowBankBalance(name(dispose(pt-BR(controller(key(playerName(dismiss(Memoria del banco y la bóveda(view(11116557HJghSQ(7644288RdUxjm(all(createElement(onExit(gvault(vault memory(stylesheet(memories(filter(autoGather(changed(session(config(isArray(Recuerda el oro del banco e inventarios. Usa vaultmemory o gvaultmemory con items, gold, lastUpdate o una categoría.(resolve(memory:(toLowerCase(own(217kedTyZ(forget(exited(characterIndex(434540vBMvOK(record(current(append(setIconVisible(test(rel(binding(1672500gSXjoW(icon(sort(keydown".split("(");
	return X = function() {
		return e;
	}, X();
}
var Z = (e) => !!e[Y(425)]() && !/\d/[Y(377)](e), je = class extends t {
	static [Y(434)] = "@duplicis/plugin-bank-vault-memory";
	static [Y(381)] = { component: de };
	static [Y(412)] = { component: Oe };
	[Y(442)] = new se();
	characterIndex = this[Y(361)](Y(403), Y(418), {
		default: "[]",
		hidden: !0
	});
	[Y(370)] = !1;
	[Y(437)];
	[Y(390)] = /* @__PURE__ */ new Map();
	[Y(431)] = Promise[Y(364)]();
	[Y(408)] = ae(this);
	[Y(379)](e) {
		let t = Y;
		return this[t(361)](t(365) + e[t(366)](), t(418), {
			default: "",
			hidden: !0
		});
	}
	record(e) {
		let t = Y, n = e[t(366)](), r = this[t(390)].get(n);
		return !r && (r = this[t(379)](e), this[t(390)][t(417)](n, r)), r;
	}
	async [Y(413)](e) {
		let t = Y;
		if (!Z(e)) return f();
		await this[t(431)];
		let n = await this.record(e)[t(392)](), r = n ? m(n) ?? f() : f();
		return this[t(370)] || this[t(442)].remember(e, r), r;
	}
	[Y(389)](e, t) {
		let i = Y;
		if (!Z(e)) return;
		this.view.remember(e, t);
		let a = this[i(373)](e), o = JSON.stringify(t);
		this[i(431)] = this[i(431)][i(416)](() => a[i(417)](o))[i(405)](() => {
			let e = i;
			n[e(411)][e(394)](this)[e(395)](e(423)), r()?.[e(427)]("Could not save bank and vault memory to the database.");
		});
	}
	[Y(369)](e, t) {
		let n = Y, r = { ...this[n(442)][n(356)][e.toLowerCase()] ?? f() };
		delete r[t], this.controller?.[n(369)](e, t), this.save(e, r);
	}
	async [Y(424)]() {
		let e = Y, t = n[e(411)].forPlugin(this), a = document[e(351)](e(387));
		a[e(378)] = e(355), a[e(406)] = new URL([e(420), e(409)][e(404)]("."), import.meta.url).href, document.head[e(375)](a), t[e(367)](() => a[e(399)]());
		try {
			let t = JSON.parse(await this.characterIndex[e(392)]());
			Array[e(362)](t) && (this[e(442)][e(403)] = [...new Set(t[e(357)]((t) => typeof t === e(400) && Z(t)).map((t) => t[e(366)]()))][e(382)]());
		} catch {}
		await Promise.all(this[e(442)].characters[e(393)]((n) => this[e(413)](n)[e(405)](() => t[e(395)](e(388) + n))));
		let o = (n) => {
			let r = e;
			if (this[r(370)] || (this[r(442)][r(374)] = n.toLowerCase(), !Z(n) || this[r(442)].characters[r(428)](n.toLowerCase()))) return;
			this[r(442)][r(403)] = [...this[r(442)].characters, n.toLowerCase()].sort();
			let i = JSON.stringify(this[r(442)][r(403)]);
			this[r(431)] = this[r(431)][r(416)](() => this[r(371)][r(417)](i))[r(405)](() => t.report("Could not save vault character list"));
		};
		o(t[e(360)][e(414)]().playerName), t[e(367)](t[e(360)][e(385)]((t) => o(t[e(439)])));
		let s = (t) => n[e(426)][e(376)](this, t);
		s(await this[e(408)][e(419)][e(392)]()), this.bind[e(419)].on(e(359), s), t[e(367)](() => n[e(426)][e(376)](this, !0));
		let [c, l, u, d] = await Promise[e(350)]([
			this[e(408)][e(358)][e(392)](),
			this[e(408)][e(407)][e(392)](),
			this[e(408)][e(402)][e(392)](),
			this[e(408)][e(397)][e(392)]()
		]), f = this[e(437)] = new re(t, r, i, (t) => this[e(413)](t), (t, n) => this[e(389)](t, n));
		f[e(401)](c), f.setShowBankBalance(l);
		let p = (t, r) => {
			let i = e;
			!f[i(398)](t, r) && n[i(426)].toast({
				type: "error",
				title: Q.t.invalid_pattern()
			});
		};
		p(e(420), u), p(e(353), d), this[e(408)][e(358)].on(e(359), (e) => f.setAutoGather(e)), this[e(408)][e(407)].on("changed", (t) => f[e(433)](t)), this[e(408)][e(402)].on("changed", (t) => p(e(420), t)), this.bind[e(397)].on(e(359), (e) => p("gvault", e));
		let m = (n) => {
			let r = e;
			n[r(438)] === "Escape" && !t.helpers[r(422)](n, document.activeElement) && f[r(440)]();
		};
		window[e(415)](e(383), m, !0), t[e(367)](() => window[e(430)](e(383), m, !0)), t[e(367)](() => f[e(435)]());
	}
	async [Y(352)]() {
		let e = Y;
		this[e(370)] = !0, this[e(437)]?.[e(435)](), this[e(437)] = void 0, await this[e(431)];
	}
}, Q = je.translations({
	en: {
		ui: Ae.en,
		invalid_pattern: Y(429),
		display_name: Y(354),
		description: "Remember bank gold and vault inventories. Use vaultmemory or gvaultmemory followed by items, gold, lastUpdate, or a category."
	},
	es: {
		ui: Ae.es,
		invalid_pattern: Y(410),
		display_name: Y(441),
		description: Y(363)
	},
	"pt-BR": {
		ui: Ae[Y(436)],
		invalid_pattern: "Regex do prefixo do cofre inválida. O último padrão válido continua ativo.",
		display_name: "Memória do banco e do cofre",
		description: Y(386)
	}
});
function Me(e, t) {
	return e -= 348, X()[e];
}
//#endregion
//#region packages/plugin-vault-memory/src/index.ts
function $() {
	var e = [
		"115844cXQWpu",
		"5653720sPbXZi",
		"2enxvJr",
		"48LarvTm",
		"3UkWWQO",
		"5067XmDhdh",
		"114289aWCKiV",
		"3015145wYwasw",
		"2497385GEjJdE",
		"23942jbXquG",
		"7016VmeciI"
	];
	return $ = function() {
		return e;
	}, $();
}
(function(e, t) {
	for (var n = Ne, r = e();;) try {
		if (parseInt(n(296)) / 1 * (parseInt(n(292)) / 2) + parseInt(n(287)) / 3 * (-parseInt(n(294)) / 4) + -parseInt(n(290)) / 5 + parseInt(n(297)) / 6 * (parseInt(n(289)) / 7) + -parseInt(n(293)) / 8 * (-parseInt(n(288)) / 9) + parseInt(n(295)) / 10 + -parseInt(n(291)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})($, 354656);
function Ne(e, t) {
	return e -= 287, $()[e];
}
//#endregion
export { je as BankVaultMemoryPlugin, je as default };
