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
		if (-parseInt(n(173)) / 1 * (parseInt(n(156)) / 2) + -parseInt(n(153)) / 3 * (-parseInt(n(148)) / 4) + -parseInt(n(171)) / 5 + -parseInt(n(160)) / 6 + parseInt(n(150)) / 7 + -parseInt(n(157)) / 8 * (-parseInt(n(172)) / 9) + parseInt(n(154)) / 10 * (-parseInt(n(149)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(l, 981325), Object[c(163)];
function l() {
	var e = /* @__PURE__ */ "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.,prototype,name,defineProperty,call,40900jSuyrB,440638XJNNaw,9904440rTFWBE,length,base64,429UgvziO,60BCtQwy,getOwnPropertyNames,2hinfuN,6896jPdqFm,charCodeAt,bind,212160vQtyoH,default,toStringTag,create,object,enumerable,__esModule,getOwnPropertyDescriptor,from,exports,apply,8702470BZltee,17613xlxDFb,1566502UDOTOK,undefined".split(",");
	return l = function() {
		return e;
	}, l();
}
Object[c(146)], Object[c(167)], Object[c(155)], Object[c(176)].hasOwnProperty;
function u(e, t) {
	return e -= 145, l()[e];
}
(() => {
	for (var e = /* @__PURE__ */ new Uint8Array(128), t = 0; t < 64; t++) e[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
	return (t) => {
		for (var n = u, r = t[n(151)], i = new Uint8Array((r - (t[r - 1] == "=") - (t[r - 2] == "=")) * 3 / 4 | 0), a = 0, o = 0; a < r;) {
			var s = e[t.charCodeAt(a++)], c = e[t[n(158)](a++)], l = e[t[n(158)](a++)], d = e[t.charCodeAt(a++)];
			i[o++] = s << 2 | c >> 4, i[o++] = c << 4 | l >> 2, i[o++] = l << 6 | d;
		}
		return i;
	};
})(), ((e) => typeof require === c(174) ? typeof Proxy === c(174) ? e : new Proxy(e, { get: (e, t) => (typeof require === c(174) ? e : require)[t] }) : require)(function(e) {
	var t = c;
	if (typeof require !== t(174)) return require[t(170)](this, arguments);
	throw Error("Calling `require` for \"" + e + t(175));
});
//#endregion
//#region packages/plugin-vault-memory/src/memory.ts
function d(e, t) {
	return e -= 231, _()[e];
}
var f = d;
(function(e, t) {
	let n = d, r = e();
	for (;;) try {
		if (-parseInt(n(236)) / 1 * (-parseInt(n(271)) / 2) + parseInt(n(233)) / 3 * (-parseInt(n(251)) / 4) + -parseInt(n(259)) / 5 + parseInt(n(295)) / 6 + -parseInt(n(231)) / 7 + -parseInt(n(284)) / 8 + parseInt(n(245)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(_, 724037);
var p = () => ({ version: 1 }), m = (e) => !!e && typeof e === f(283) && !Array[f(247)](e);
function h(e) {
	let t = f;
	try {
		let n = JSON[t(237)](e);
		if (!m(n) || n[t(304)] !== 1) return;
		let r = p();
		m(n[t(294)]) && /^\d+$/.test(String(n[t(294)][t(278)])) && (r[t(294)] = {
			gold: String(n[t(294)].gold),
			lastUpdate: Number(n[t(294)].lastUpdate) || 0
		});
		for (let e of [t(262), "gvault"]) {
			let i = n[e];
			if (!m(i) || typeof i[t(303)] != "string" || !i[t(303)] || !Number[t(234)](Number(i[t(249)])) || Number(i[t(249)]) <= 0 || !/^\d+$/[t(274)](String(i.gold))) continue;
			let a = Object[t(302)](null), o = m(i[t(257)]) ? i[t(257)] : {};
			for (let [e, n] of Object[t(301)](o)) [
				t(249),
				"gold",
				t(303)
			][t(267)](e) || typeof n === t(314) && n && /^[\w ()'-]+$/[t(274)](e) && (a[e] = n);
			r[e] = {
				lastUpdate: Number(i[t(249)]),
				gold: String(i[t(278)]),
				items: i[t(303)],
				categories: a,
				history: g(i[t(293)])
			};
		}
		return r;
	} catch {
		return;
	}
}
function g(e) {
	let t = f;
	if (!m(e)) return;
	let n = Object[t(302)](null);
	for (let [r, i] of Object[t(301)](e)) {
		if (!m(i) || typeof i[t(311)] !== t(314) || typeof i[t(266)] !== t(314) || !Array[t(247)](i[t(239)])) continue;
		let e = i[t(239)][t(286)]((e) => m(e) && Number.isFinite(e.time) && Number(e[t(287)]) > 0 && typeof e[t(275)] === t(314) && /^\d+$/[t(274)](e[t(275)]));
		if (!e[t(309)] || e[t(285)]((n, r) => r > 0 && n[t(287)] < e[r - 1][t(287)])) continue;
		let a = (e) => e.replace(/,+$/, "");
		n[a(r)] || (n[a(r)] = {
			label: a(i[t(311)]),
			category: i[t(266)],
			points: e,
			delta: typeof i[t(238)] == "string" && /^-?\d+$/[t(274)](i.delta) ? i[t(238)] : void 0,
			scanDelta: typeof i[t(242)] === t(314) && /^-?\d+$/[t(274)](i[t(242)]) ? i[t(242)] : void 0
		});
	}
	return n;
}
function _() {
	let e = /* @__PURE__ */ " on:\n,find,test,value,You last took inventory of your ,match,gold,map,size,just now,category:,object,7926272oJQUCD,some,filter,time,matchAll,gvault,push,day,Item category not found in vault memory. Visit your vault to update it.,history,bank,3366534OSfibe,flatMap,auto,getTime, contains , to take inventory.,entries,create,items,version,max,split,getMonth,keys,length,RelativeTimeFormat,label,trim,toLowerCase,string,You recall that ,delete,format,260029QymKhY,charAt,1524YxvtJw,isFinite,setMonth,6HkMiIk,parse,delta,points,m ago,guild vault,scanDelta,reduce,getDate,13061097WdrPfx,d ago,isArray,get,lastUpdate,floor,3992QgzvQc,replace,join,item:,threeMonths,min,categories,set,2168070ZkdKVR, memory yet. Visit your ,count,vault,slice,replaceAll,toString,category,includes,setDate, gold,minute,226748YfONWb".split(",");
	return _ = function() {
		return e;
	}, _();
}
function v(e, t) {
	let n = f;
	if (t === n(291)) return e - 1440 * 60 * 1e3;
	if (t === "week") return e - 10080 * 60 * 1e3;
	let r = new Date(e), i = r[n(244)]();
	r[n(268)](1), r[n(235)](r[n(307)]() - (t === "month" ? 1 : 3));
	let a = new Date(r.getFullYear(), r[n(307)]() + 1, 0)[n(244)]();
	return r[n(268)](Math[n(256)](i, a)), r[n(298)]();
}
var y = (e) => v(e, f(255));
function b(e) {
	let t = f;
	return [...e[t(288)](/(\d[\d,]*)\s+([a-z][a-z '-]*(?:\(\d+\))?)(?=\s*(?:,\s*|\band\s+|\n|[.:;]|\(max\b|$))/gi)].map((e) => ({
		value: e[1][t(264)](",", ""),
		label: e[2][t(312)]()
	}));
}
function x(e) {
	let t = f, n = e[t(277)](/^Your (?:guild )?vault contains[^\n:]*[:\n]\s*([\s\S]*)$/)?.[1];
	return n ? n[t(306)](/\r?\n|,\s+(?:and\s+)?(?=\d[\d,]*\s)|\s+and\s+(?=\d[\d,]*\s)/)[t(296)]((e) => {
		let n = t, r = e[n(312)]()[n(277)](/^(?:and\s+)?(\d[\d,]*)\s+(.+?)[.,;]?$/);
		return r ? [{
			value: r[1][n(264)](",", ""),
			label: r[2][n(312)]()
		}] : [];
	}) : [];
}
var S = (e) => e[f(243)]((e, t) => e + BigInt(t), 0n);
function C(e) {
	let t = f;
	if (!D(e) || !/\.\s*$/.test(e)) return !1;
	let n = e[t(277)](/^Your (?:guild )?vault contains (\d[\d,]*)\s/)?.[1], r = x(e);
	return !n || !r[t(309)] || S(r[t(279)](({ value: e }) => e)) === S([n[t(264)](",", "")]);
}
function w(e) {
	let t = f, n = /* @__PURE__ */ new Map();
	for (let r of b(e[t(303)])) /^(gold|items?)$/i[t(274)](r.label) || n[t(258)](t(282) + r.label[t(313)](), {
		...r,
		category: ""
	});
	for (let [r, i] of Object[t(301)](e.categories)) for (let e of x(i)) {
		let i = t(254) + r[t(313)]() + ":" + e[t(311)][t(313)](), a = n[t(248)](i);
		n.set(i, {
			...e,
			category: r,
			value: (BigInt(a?.value ?? "0") + BigInt(e[t(275)])).toString()
		});
	}
	return n;
}
function T(e, t) {
	let n = f, r = (e) => {
		let t = d, [n, ...r] = e[t(313)]().split(/(?= of | \(\d+\)$)/);
		return [
			n,
			n + "s",
			n + "es",
			n[t(252)](/y$/, "ies")
		][t(279)]((e) => e + r[t(253)](""));
	};
	return r(e).includes(t[n(313)]()) || r(t)[n(267)](e[n(313)]());
}
function E(e, t) {
	let n = f, r = structuredClone(e?.[n(293)] ?? Object[n(302)](null));
	if (e) for (let [t, i] of w(e)) r[t] ??= {
		label: i.label,
		category: i[n(266)],
		points: [{
			time: e[n(249)],
			value: i[n(275)]
		}]
	};
	let i = w(t);
	for (let [e, t] of [...i]) {
		if (r[e]) continue;
		let a = Object.keys(r)[n(273)]((i) => i[n(306)](":")[0] === e[n(306)](":")[0] && T(r[i][n(266)], t[n(266)]) && T(r[i][n(311)], t[n(311)]));
		a && (i[n(316)](e), i[n(258)](a, t));
	}
	let a = y(t[n(249)]);
	for (let o of /* @__PURE__ */ new Set([...Object[n(308)](r), ...i[n(308)]()])) {
		let s = i[n(248)](o), c = r[o] ?? {
			label: s[n(311)],
			category: s.category,
			points: []
		};
		s && (c.label = s.label, c[n(266)] = s[n(266)]), !c[n(239)].length && e && c.points[n(290)]({
			time: e[n(249)],
			value: "0"
		});
		let l = s?.[n(275)] ?? "0", u = c[n(239)].at(-1);
		if (u && t[n(249)] < u[n(287)]) continue;
		c[n(242)] = u ? (BigInt(l) - BigInt(u[n(275)]))[n(265)]() : void 0, u?.value === l ? u[n(287)] = t.lastUpdate : (u && (c.delta = (BigInt(l) - BigInt(u[n(275)]))[n(265)]()), c[n(239)][n(290)]({
			time: t.lastUpdate,
			value: l
		}));
		let d = c[n(239)].findIndex((e) => e.time >= a);
		c[n(239)] = d < 0 ? c[n(239)][n(263)](-1) : c[n(239)][n(263)](Math[n(305)](0, d - 1)), r[o] = c;
	}
	return {
		...t,
		history: r
	};
}
function ee(e, t, n = "en") {
	let r = f, i = Math.max(0, Math[r(250)]((t - e) / 6e4));
	if (n !== "en") {
		let e = new Intl[r(310)](n, { numeric: r(297) });
		return i < 60 ? e[r(317)](-i, r(270)) : i < 1440 ? e[r(317)](-Math[r(250)](i / 60), "hour") : e.format(-Math[r(250)](i / 1440), r(291));
	}
	return i < 1 ? r(281) : i < 60 ? i + r(240) : i < 1440 ? Math[r(250)](i / 60) + "h ago" : Math.floor(i / 1440) + r(246);
}
function D(e) {
	let t = f;
	if (/^Your guild vault contains\b/[t(274)](e)) return t(289);
	if (/^Your vault contains\b/.test(e)) return t(262);
}
function O(e) {
	let t = f;
	if (!D(e) || !/\.\s*$/[t(274)](e)) return;
	let n = b(e)[t(279)](({ value: e, label: t }) => ({
		count: e,
		name: t
	}));
	if (!n[t(309)] && !/contains\s+(?:nothing|no items|0 items)\b/[t(274)](e)) return;
	let r = n[t(286)](({ name: e }) => !/^(?:gold|items?)$/i.test(e))[t(279)](({ name: e }) => e);
	if (new Set(r)[t(280)] !== r.length || !r[t(309)] && n[t(285)](({ name: e, count: n }) => /^items?$/i[t(274)](e) && /[1-9]/.test(n))) return;
	let i = n[t(273)](({ name: e }) => /^items?$/i[t(274)](e))?.[t(261)];
	if (!(i && r.length && S(n.filter(({ name: e }) => !/^(?:gold|items?)$/i[t(274)](e)).map(({ count: e }) => e)) !== BigInt(i))) return {
		gold: n[t(273)](({ name: e }) => e === t(278))?.[t(261)] ?? "0",
		categories: r
	};
}
function k(e, t, n) {
	let r = f, i = e[t], a = r(t === "vault" ? 262 : 241);
	if (!i) return "No " + a + r(260) + a + r(300);
	let o = [
		r(303),
		r(278),
		"lastUpdate",
		...Object[r(308)](i[r(257)])
	], s = n.trim().toLowerCase(), c = (e) => [e[r(313)](), e[r(313)]() + "s"], l = o[r(273)]((e) => c(e)[r(267)](s)) ?? o.find((e) => c(e)[r(285)]((e) => e[r(267)](s)));
	if (!l) return r(292);
	if (l === "lastUpdate") return r(276) + a + r(272) + new Date(i[r(249)]).toLocaleString();
	if (l === r(278)) return "You recall that your " + a + r(299) + i[r(278)] + r(269);
	let u = l === "items" ? i[r(303)] : i.categories[l];
	return r(315) + u[r(232)](0).toLowerCase() + u[r(263)](1);
}
//#endregion
//#region packages/plugin-vault-memory/src/controller.ts
var A = N;
(function(e, t) {
	let n = N, r = e();
	for (;;) try {
		if (-parseInt(n(348)) / 1 + parseInt(n(389)) / 2 * (parseInt(n(427)) / 3) + parseInt(n(409)) / 4 * (parseInt(n(454)) / 5) + parseInt(n(371)) / 6 * (parseInt(n(363)) / 7) + -parseInt(n(410)) / 8 + parseInt(n(417)) / 9 * (parseInt(n(343)) / 10) + parseInt(n(365)) / 11 * (-parseInt(n(415)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(P, 387706);
var j = 5e3, M = A(436);
function N(e, t) {
	return e -= 340, P()[e];
}
function P() {
	let e = /* @__PURE__ */ "textReady,scan,stop,^(?:,forget,setCommandPattern,pending,set,kind,items,MainCanvas,4BTDWnZ,dismiss,ClearAll,Could not request vault inventory. The previous memory was kept.,Exited Vault\nVault Memory Update Aborted!,catch,Hint,add,vaultmemory,text,closed,vaultinventory ,Could not load bank and vault memory,has,trim,Notification,splice,load,SubwindowId,vault,1486180rRCNBV,844024wTegmm,clearTimeout,length,scanHint,register,420IHVlVG,player,2038779McMvyI,then,storageReady,reset,rendered,categoryPosition,match,getSnapshot,active,generation,160950MPQGqA,gold,test,seen,placeholder,save,inputReady,native,session,vaultmemory|vaultmem|vm,TextId,replace,command,sessionId,loaded,keys,request,BottomMessage,getChat,cleanups,owner,playerName,timeout,Updating Vault Memory: ,categories,showAbortedHint,now,5fvxaQo,type,observe,showBankBalance,scheduleCategory,windowId,dispose,revision,Gomald escorts you to your private vault.,transform,gvaultmemory,draft,lastUpdate,commands,Vault Memory Updated.,serverPrompt,interruptedScan,remaining,10CJKnQR,Gomald escorts you to your guild vault.,vaultinventory,source,setAutoGather,605978weqAvE,countLines,showHint,delay,resolve,memory,raw,gvaultmemory|gvaultmem|gvm,gvault,hint,get,vault-memory-, of ,setShowBankBalance,ready,14viqoiZ,utils,53339EKvpBp,bank,create,You must be in your vault to take inventory.,toLowerCase,shift,1690578axQNPs,push,)(?:\\s+(.+))?$,category,----,autoGather,helpers".split(",");
	return P = function() {
		return e;
	}, P();
}
var F = A(355), te = 0, ne = class {
	[A(364)];
	[A(445)];
	[A(414)];
	[A(406)];
	save;
	sessionId = -1;
	[A(416)] = "";
	generation = 0;
	revision = 0;
	[A(419)] = !1;
	memory = p();
	[A(441)] = Promise[A(352)]();
	[A(379)];
	[A(341)] = !1;
	[A(449)];
	[A(351)];
	[A(357)];
	[A(446)] = [];
	[A(399)] = !1;
	[A(376)] = !0;
	[A(457)] = !0;
	[A(467)] = /* @__PURE__ */ new Map();
	constructor(t, n, r, i, a) {
		let o = A;
		this[o(364)] = t, this[o(445)] = n, this[o(414)] = r, this[o(406)] = i, this[o(432)] = a;
		let s = (e) => {
			let t = o;
			if (e.id !== this[t(440)] || e.playerName !== this.player) {
				this[t(420)](), this[t(440)] = e.id, this.player = e[t(448)], this[t(353)] = p(), this[t(419)] = !1;
				let n = this.generation;
				this.loaded = this[t(416)] ? this.load(this.player)[t(418)]((e) => {
					let r = t;
					n === this[r(426)] && (this[r(353)] = e, this[r(419)] = !0);
				})[t(394)](() => {
					let e = t;
					n === this[e(426)] && this[e(364)].report(e(401));
				}) : Promise[t(352)]();
			}
			(!e[t(433)] || !e[t(378)]) && this[t(380)]();
		};
		s(t[o(435)][o(424)]()), this.cleanups.push(t[o(435)].observe(s)), this.cleanups[o(372)](t[o(398)][o(463)]((t) => {
			let n = o;
			if (!this[n(434)](t) || !this[n(362)]() || !this[n(379)] || t[n(354)].id !== e[n(437)][n(395)] || t[n(439)][n(398)] !== t[n(354)][n(398)]) return;
			let r = t[n(354)][n(398)] ? this[n(413)](this[n(379)], t.raw[n(398)]) : this[n(379)][n(431)];
			if (r) return {
				...t[n(439)],
				text: r,
				offset: this[n(364)][n(377)][n(349)](r) + 1
			};
		}, { priority: 200 })), this.cleanups[o(372)](t[o(398)][o(463)]((t) => {
			let n = o;
			if (!(!this.showBankBalance || !this[n(434)](t) || t[n(354)].id !== e[n(437)][n(444)]) && !/\bBank: \d+\s*$/[n(429)](t[n(354)][n(398)] ?? "")) return {
				...t[n(439)],
				text: (t[n(439)][n(398)] ?? "") + "     Bank: " + (this[n(353)][n(366)]?.[n(428)] ?? n(375))
			};
		}, { priority: 150 })), this[o(446)][o(372)](t[o(398)][o(456)]((e) => this[o(456)](e), o(421))), this[o(383)]("vault", M), this.setCommandPattern(o(356), F);
	}
	[A(347)](e) {
		this.autoGather = e, e || this.stop();
	}
	[A(361)](e) {
		let t = A;
		this[t(457)] = e;
	}
	[A(383)](e, t) {
		let n = A;
		if (this.closed || !this[n(364)][n(425)]) return !1;
		let r;
		try {
			if (r = new RegExp(n(381) + t + n(373), "i"), !t[n(403)]() || r[n(429)]("")) return !1;
		} catch {
			return !1;
		}
		return this[n(467)][n(358)](e)?.(), this[n(467)][n(385)](e, this[n(414)]({
			id: n(359) + e,
			owner: this.utils[n(447)],
			name: e === n(408) ? n(397) : n(464),
			listed: !0,
			pattern: r,
			execute: ({ match: t }) => {
				let r = n;
				this[r(380)]();
				let i = this[r(426)], a = this[r(461)];
				this[r(441)][r(418)](() => {
					let n = r;
					!this[n(362)]() || !this[n(419)] || i !== this[n(426)] || a !== this.revision || (this[n(357)]?.(), this[n(357)] = this[n(445)]()?.showHint(k(this[n(353)], e, t.at(-1) ?? n(387)), { dismissServerMenu: !0 }));
				});
			}
		})), !0;
	}
	[A(434)](t) {
		let n = A;
		return t[n(346)] === n(434) && t[n(459)] === e[n(407)][n(388)] && t[n(354)][n(455)] === e.TextCommand.New && t[n(440)] === this[n(440)];
	}
	[A(362)]() {
		let e = A, t = this.utils[e(435)].getSnapshot();
		return !this[e(399)] && this[e(364)][e(425)] && !!this[e(416)] && t.id === this[e(440)] && t[e(448)] === this[e(416)] && t[e(433)] && t.textReady && !!this.getChat() && this[e(445)]()[e(424)]().mode !== e(340);
	}
	[A(456)](t) {
		let n = A;
		if (!this.native(t)) return;
		let r = t[n(354)].text ?? "";
		if (!this.ready()) {
			this.stop();
			return;
		}
		if (t[n(354)].id === e[n(437)][n(391)]) {
			let e = !!this[n(379)] || this[n(341)];
			this[n(380)](), this[n(341)] = e;
			return;
		}
		if (t[n(354)].id === e[n(437)][n(395)] && r && !this[n(379)] && (this[n(461)]++, this.interruptedScan = !1), t[n(354)].id === e.TextId[n(444)]) {
			let e = r[n(423)](/\bBank: (\d+)\s*$/)?.[1];
			if (e !== void 0) {
				let t = !!this[n(379)] || this.interruptedScan;
				this[n(380)](), t && this[n(452)]();
				let r = this[n(426)];
				this.loaded[n(418)](() => {
					let t = n;
					r !== this[t(426)] || this[t(399)] || !this[t(419)] || (this[t(353)] = {
						...this[t(353)],
						bank: {
							gold: e,
							lastUpdate: Date[t(453)]()
						}
					}, this[t(432)](this[t(416)], this[t(353)]));
				});
			}
		} else if (t[n(354)].id === e[n(437)][n(404)]) {
			let e = r === n(462) ? n(408) : r === n(344) ? "gvault" : void 0;
			if (e) {
				if (this[n(380)](), !this[n(376)]) return;
				let t = {
					kind: e,
					pending: !1,
					remaining: [],
					seen: /* @__PURE__ */ new Set()
				};
				this.scan = t, this[n(441)][n(418)](() => this[n(443)](t));
			} else if (r === n(368)) {
				let e = !!this[n(379)] || this.interruptedScan;
				this[n(380)](), e && this[n(452)]();
			}
		} else if (t[n(354)].id === e[n(437)][n(395)] && r && this[n(379)]) {
			let e = this.scan, i = this[n(413)](e, r);
			if (!i || t.command[n(398)] !== i) {
				this[n(380)]();
				return;
			}
			if (!e.pending || e.seen[n(402)](r)) return;
			if (e[n(374)]) e.draft[n(451)][e[n(374)]] = r, e[n(422)]++;
			else {
				let t = O(r);
				if (!t) {
					this[n(380)]();
					return;
				}
				e[n(465)] = {
					gold: t[n(428)],
					items: r,
					categories: Object[n(367)](null),
					lastUpdate: 0
				}, e[n(342)] = t[n(451)], e[n(422)] = /\d[\d,]* gold\b/[n(429)](r) ? 2 : 1;
			}
			e[n(431)] = i, e[n(430)][n(396)](r), e[n(384)] = !1, this[n(411)](), e[n(374)] = e[n(342)][n(370)](), queueMicrotask(() => {
				let t = n;
				if (this[t(379)] === e) {
					if (!this.ready()) {
						this[t(380)]();
						return;
					}
					if (e.category) this[t(458)](e);
					else {
						let n = e[t(465)];
						n[t(466)] = Date.now(), this[t(353)] = {
							...this.memory,
							[e[t(386)]]: E(this[t(353)][e[t(386)]], n)
						}, this[t(380)](), this.save(this.player, this[t(353)]), this[t(357)]?.(), this[t(357)] = this[t(445)]()?.[t(350)](t(468), { dismissServerMenu: !0 });
					}
				}
			});
		}
	}
	[A(452)]() {
		let e = A;
		this.interruptedScan = !0;
		let t = this.generation, n = this[e(461)];
		queueMicrotask(() => {
			let r = e;
			!this[r(341)] || t !== this.generation || n !== this.revision || !this[r(362)]() || (this[r(341)] = !1, this[r(357)]?.(), this[r(357)] = this[r(445)]()?.showHint(r(393), { dismissServerMenu: !0 }));
		});
	}
	scanHint(e, t) {
		let n = A;
		if (D(t) !== e[n(386)]) return;
		if (e[n(430)][n(402)](t)) return e[n(431)];
		if (!e[n(384)]) return;
		let r = 0, i;
		if (e[n(374)]) {
			let a = e[n(374)][n(438)](/\s*\(\d+\)$/, "")[n(369)]()[n(438)](/s$/, "");
			if (!t[n(369)]().includes(a) || !C(t)) return;
			r = Object[n(442)](e[n(465)][n(451)])[n(412)] + 1, i = r + e[n(342)][n(412)];
		} else {
			let e = O(t);
			if (!e) return;
			i = e[n(451)][n(412)];
		}
		return r === i ? "Vault Memory Updated." : n(450) + r + n(360) + i;
	}
	[A(458)](e) {
		let t = A, n = () => {
			let t = N;
			this[t(379)] === e && (this[t(351)] = setTimeout(() => {
				let n = t;
				this[n(351)] = void 0, this[n(443)](e);
			}, 200));
		};
		e[t(422)] % 6 == 0 && Object[t(442)](e[t(465)][t(451)])[t(412)] > 0 ? this[t(351)] = setTimeout(n, te) : n();
	}
	[A(443)](e) {
		let t = A;
		if (this[t(379)] !== e || e[t(384)]) return;
		if (!this[t(362)]() || !this.storageReady) {
			this[t(380)]();
			return;
		}
		e[t(384)] = !0, this.timeout = setTimeout(() => {
			let n = t;
			this.scan === e && (this[n(380)](), this[n(362)]() && this.getChat()?.notify("Vault memory update timed out. The previous memory was kept."));
		}, j);
		let n = e[t(374)] ? t(400) + e[t(374)] : t(345);
		this[t(364)].input.sendBufferedText(n).status !== "ok" && (this[t(380)](), this[t(445)]()?.notify(t(392)));
	}
	[A(411)]() {
		let e = A;
		this[e(449)] && clearTimeout(this[e(449)]), this[e(449)] = void 0;
	}
	stop() {
		let e = A;
		this[e(461)]++, this[e(411)](), this[e(351)] !== void 0 && clearTimeout(this[e(351)]), this.delay = void 0, this[e(379)] = void 0, this[e(341)] = !1;
	}
	[A(382)](e, t) {
		let n = A;
		if (e[n(369)]() !== this[n(416)].toLowerCase()) return;
		this[n(379)]?.[n(386)] === t && this[n(380)]();
		let r = { ...this[n(353)] };
		delete r[t], this[n(353)] = r;
	}
	[A(390)]() {
		let e = A;
		this[e(380)]();
	}
	reset() {
		let e = A;
		this[e(426)]++, this[e(380)]();
		let t = this.hint;
		this[e(357)] = void 0, t && queueMicrotask(t);
	}
	[A(460)]() {
		let e = A;
		this[e(399)] = !0, this[e(420)]();
		for (let t of this[e(467)].values()) t();
		this[e(467)].clear();
		for (let t of this[e(446)][e(405)](0)) t();
	}
};
//#endregion
//#region packages/plugin-vault-memory/src/bindings.ts
function I() {
	let e = /* @__PURE__ */ "2875900tbCecF,Mostrar panel de bóveda,Muestra el último saldo recordado en la barra de estado cuando el banco no lo proporciona.,vault_command_pattern,Guild vault command prefix regex,Case-insensitive prefix. Default: ,2452860EucTPV,6003107qcznEj,Actualiza la memoria al entrar en tu bóveda privada o de gremio. Desactivar cancela el escaneo y conserva la memoria guardada.,text,144571tFkHta,68566KlCeSe,12aUPulf,Show the vault memory sidebar. Memory gathering and recall commands continue when hidden.,Show vault sidebar,5179848NXFOsr,config,Show bank balance outside the bank,34MAlPMP,Gather memory on entry,Prefixo sem distinguir maiúsculas. Padrão: ,915wqbKEE,. La categoría es opcional.,show_sidebar,. A categoria é opcional.,Regex del prefijo de bóveda,Atualiza a memória ao entrar no cofre privado ou da guilda. Desativar cancela a coleta e mantém a memória salva.,14622vlgLZJ,Mostrar saldo fora do banco,Prefijo sin distinguir mayúsculas. Predeterminado: ,168aoRsnC,Mostrar saldo fuera del banco,bool,Vault command prefix regex,Mostra o último saldo registrado na barra de estado quando o banco não o fornece.,Regex del prefijo de bóveda de gremio,3TWvugc,Recopilar al entrar,Regex do prefixo do cofre".split(",");
	return I = function() {
		return e;
	}, I();
}
var L = re;
function re(e, t) {
	return e -= 230, I()[e];
}
(function(e, t) {
	let n = re, r = e();
	for (;;) try {
		if (parseInt(n(252)) / 1 * (-parseInt(n(259)) / 2) + parseInt(n(238)) / 3 * (parseInt(n(256)) / 4) + -parseInt(n(262)) / 5 * (-parseInt(n(268)) / 6) + -parseInt(n(251)) / 7 * (parseInt(n(232)) / 8) + parseInt(n(247)) / 9 + -parseInt(n(241)) / 10 + -parseInt(n(248)) / 11 * (-parseInt(n(253)) / 12) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(I, 672285);
var ie = (e) => ({
	showSidebar: e[L(257)](L(264), L(234), {
		default: !0,
		i18n: {
			en: {
				display_name: L(255),
				description: L(254)
			},
			es: {
				display_name: L(242),
				description: "Muestra el panel de memoria. La recopilación y los comandos siguen activos al ocultarlo."
			},
			"pt-BR": {
				display_name: "Mostrar painel do cofre",
				description: "Mostra o painel de memória. A coleta e os comandos continuam quando oculto."
			}
		}
	}),
	showBankBalance: e[L(257)]("show_bank_balance", "bool", {
		default: !0,
		i18n: {
			en: {
				display_name: L(258),
				description: "Show the last remembered bank balance in the status bar when the bank does not provide it."
			},
			es: {
				display_name: L(233),
				description: L(243)
			},
			"pt-BR": {
				display_name: L(230),
				description: L(236)
			}
		}
	}),
	autoGather: e.config("gather_on_entry", L(234), {
		default: !0,
		i18n: {
			en: {
				display_name: L(260),
				description: "Automatically update memory when entering your private or guild vault. Disabling cancels an active scan and keeps saved memories."
			},
			es: {
				display_name: L(239),
				description: L(249)
			},
			"pt-BR": {
				display_name: "Coletar ao entrar",
				description: L(267)
			}
		}
	}),
	vaultPattern: e[L(257)](L(244), L(250), {
		default: M,
		i18n: {
			en: {
				display_name: L(235),
				description: L(246) + M + ". An optional item category is supported automatically."
			},
			es: {
				display_name: L(266),
				description: L(231) + M + L(263)
			},
			"pt-BR": {
				display_name: L(240),
				description: L(261) + M + L(265)
			}
		}
	}),
	guildPattern: e[L(257)]("guild_vault_command_pattern", L(250), {
		default: F,
		i18n: {
			en: {
				display_name: L(245),
				description: L(246) + F + ". An optional item category is supported automatically."
			},
			es: {
				display_name: L(237),
				description: L(231) + F + ". La categoría es opcional."
			},
			"pt-BR": {
				display_name: "Regex do prefixo do cofre da guilda",
				description: "Prefixo sem distinguir maiúsculas. Padrão: " + F + ". A categoria é opcional."
			}
		}
	})
});
//#endregion
//#region packages/plugin-vault-memory/src/view.svelte.ts
function ae(e, t) {
	return e -= 233, z()[e];
}
var R = ae;
(function(e, t) {
	for (var n = ae, r = e();;) try {
		if (parseInt(n(236)) / 1 + parseInt(n(237)) / 2 * (-parseInt(n(245)) / 3) + -parseInt(n(238)) / 4 + parseInt(n(247)) / 5 + parseInt(n(234)) / 6 + parseInt(n(240)) / 7 * (parseInt(n(241)) / 8) + parseInt(n(233)) / 9 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(z, 799450);
function z() {
	var e = [
		"9817096FXSMjo",
		"set",
		"state",
		"current",
		"4206ilfZzU",
		"memories",
		"1449140QHSmmA",
		"1503981tGiSgy",
		"1548240kjlZUg",
		"get",
		"354506rzjAHB",
		"1588sstWVC",
		"1535928kCRCIo",
		"characters",
		"7RFQldY"
	];
	return z = function() {
		return e;
	}, z();
}
var oe = class {
	#e = a[R(243)]("");
	get [R(244)]() {
		return a.get(this.#e);
	}
	set [R(244)](e) {
		a.set(this.#e, e, !0);
	}
	#t = a.state([]);
	get [R(239)]() {
		return a[R(235)](this.#t);
	}
	set characters(e) {
		a.set(this.#t, e);
	}
	#n = a[R(243)]({});
	get [R(246)]() {
		return a.get(this.#n);
	}
	set [R(246)](e) {
		a[R(242)](this.#n, e);
	}
	remember(e, t) {
		var n = R;
		this[n(246)] = {
			...this[n(246)],
			[e.toLowerCase()]: t
		};
	}
}, B = se;
(function(e, t) {
	for (var n = se, r = e();;) try {
		if (parseInt(n(410)) / 1 + parseInt(n(412)) / 2 * (-parseInt(n(400)) / 3) + parseInt(n(405)) / 4 * (parseInt(n(409)) / 5) + parseInt(n(407)) / 6 * (-parseInt(n(401)) / 7) + -parseInt(n(414)) / 8 + -parseInt(n(402)) / 9 * (parseInt(n(411)) / 10) + parseInt(n(418)) / 11 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(V, 722609);
function V() {
	var e = [
		"display_name",
		"16OuRpxu",
		"aria-label",
		"6dgOKta",
		"from_html",
		"120065ajSzGU",
		"753548GmNfCx",
		"10JfSBtu",
		"2beBQYa",
		"template_effect",
		"5196208MingNi",
		"init",
		"push",
		"<div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"28px\" height=\"28px\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M11,17.05V7.2Q9.98,6.6 8.83,6.3T6.5,6Q5.6,6 4.71,6.18T3,6.7v9.9q0.88-0.3 1.74-0.45T6.5,16q1.18,0 2.29,0.26T11,17.05ZM12,20q-1.2-0.95-2.6-1.48T6.5,18q-1.05,0-2.06,0.27T2.5,19.05q-0.52,0.27-1.01-0.03Q1,18.73 1,18.15V6.1Q1,5.82 1.14,5.57Q1.28,5.32 1.55,5.2Q2.7,4.6 3.95,4.3T6.5,4Q8.35,4 9.65,4.42t2.8,1.3q0.28,0.15 0.41,0.35T13,6.6V17.05q1.1-0.53 2.21-0.79T17.5,16q0.9,0 1.76,0.15T21,16.6V4.57q0.38,0.13 0.74,0.27T22.45,5.2q0.27,0.13 0.41,0.38T23,6.1V18.15q0,0.58-0.49,0.88q-0.49,0.3-1.01,0.03q-0.92-0.5-1.94-0.78T17.5,18q-1.5,0-2.9,0.52T12,20Zm3.5-6V3l3-1V13l-3,1ZM7,11.52Z\"></path></svg></div>",
		"29716005HzsQMz",
		"append",
		"2082612HoQljp",
		"9496921CcQqGg",
		"1152117rOexow",
		"pop"
	];
	return V = function() {
		return e;
	}, V();
}
function se(e, t) {
	return e -= 400, V()[e];
}
var ce = a[B(408)](B(417));
function le(e, t) {
	var n = B;
	a[n(416)](t, !1), a[n(415)]();
	var r = ce();
	a[n(413)]((e) => a.set_attribute(r, n(406), e), [() => Q.t[n(404)]()]), a[n(419)](e, r), a[n(403)]();
}
//#endregion
//#region packages/plugin-vault-memory/src/components/History.svelte
var H = he;
(function(e, t) {
	for (var n = he, r = e();;) try {
		if (-parseInt(n(318)) / 1 * (-parseInt(n(340)) / 2) + parseInt(n(353)) / 3 * (parseInt(n(350)) / 4) + -parseInt(n(364)) / 5 + -parseInt(n(336)) / 6 * (parseInt(n(365)) / 7) + parseInt(n(363)) / 8 + parseInt(n(355)) / 9 + parseInt(n(346)) / 10 * (parseInt(n(345)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(U, 582989);
var ue = a[H(338)](H(321)), de = a[H(322)](H(362)), fe = a[H(322)]("<details><summary> </summary> <table><thead><tr><th> </th><th> </th></tr></thead><tbody></tbody></table></details>"), pe = a[H(322)](H(361));
function me(e, t) {
	var n = H;
	a[n(347)](t, !0);
	let r = a.derived(() => v(t.now, t[n(359)])), i = a.derived(() => Q.t.ui[n(323)][t[n(359)]]()), o = a[n(357)](() => t.series.points[n(319)]((e, i) => e.time >= a.get(r) || t.series[n(348)][i + 1]?.[n(324)] >= a[n(329)](r) || i === t[n(341)][n(348)][n(320)] - 1)), s = a.derived(() => Math[n(356)](1, ...a[n(329)](o)[n(334)]((e) => Number(e.value)))), c = (e) => 45 + Math[n(356)](0, Math[n(325)](1, (e - a[n(329)](r)) / (t[n(368)] - a[n(329)](r)))) * 290, l = (e) => 130 - Number(e) / a[n(329)](s) * 110, u = a[n(357)](() => a[n(329)](o).map((e, t) => (t ? "H" : "M") + " " + c(e[n(324)]) + " " + (t ? "V " + l(e[n(344)]) : l(e[n(344)])))[n(358)](" "));
	var d = pe(), f = a.child(d), p = a[n(360)](f);
	a[n(342)](f);
	var m = a[n(328)](f, 2), h = a[n(328)](a[n(360)](m)), g = a[n(360)](h, !0);
	a[n(342)](h);
	var _ = a.sibling(h, 2), y = a[n(328)](_);
	a.each(y, 17, () => a[n(329)](o), a[n(327)], (e, t) => {
		var r = n, i = ue(), o = a[r(360)](i), s = a[r(360)](o);
		a[r(342)](o), a[r(342)](i), a[r(366)]((e, n, o) => {
			var c = r;
			a[c(332)](i, "cx", e), a[c(332)](i, "cy", n), a[c(367)](s, (o ?? "") + ": " + (a[c(329)](t)[c(344)] ?? ""));
		}, [
			() => c(a[r(329)](t).time),
			() => l(a[r(329)](t)[r(344)]),
			() => new Date(a.get(t)[r(324)])[r(335)]()
		]), a.append(e, i);
	});
	var b = a.sibling(y), x = a.child(b, !0);
	a[n(342)](b);
	var S = a[n(328)](b), C = a[n(360)](S, !0);
	a[n(342)](S), a[n(342)](m);
	var w = a[n(328)](m, 2), T = (e) => {
		var t = n, r = fe(), i = a.child(r), s = a[t(360)](i, !0);
		a[t(342)](i);
		var c = a[t(328)](i, 2), l = a[t(360)](c), u = a[t(360)](l), d = a.child(u), f = a[t(360)](d, !0);
		a[t(342)](d);
		var p = a[t(328)](d), m = a[t(360)](p, !0);
		a[t(342)](p), a[t(342)](u), a[t(342)](l);
		var h = a[t(328)](l);
		a[t(351)](h, 21, () => a[t(329)](o), a[t(327)], (e, n) => {
			var r = t, i = de(), o = a.child(i), s = a[r(360)](o, !0);
			a[r(342)](o);
			var c = a[r(328)](o), l = a.child(c, !0);
			a[r(342)](c), a[r(342)](i), a[r(366)]((e) => {
				a.set_text(s, e), a.set_text(l, a.get(n).value);
			}, [() => new Date(a[r(329)](n)[r(324)])[r(335)]()]), a[r(354)](e, i);
		}), a[t(342)](h), a.reset(c), a[t(342)](r), a[t(366)]((e, n, r) => {
			var i = t;
			a[i(367)](s, e), a.set_text(f, n), a[i(367)](m, r);
		}, [
			() => Q.t.ui[t(330)](),
			() => Q.t.ui[t(337)](),
			() => Q.t.ui[t(339)]()
		]), a[t(354)](e, r);
	};
	a.if(w, (e) => {
		var t = n;
		a[t(329)](o)[t(320)] >= 2 && e(T);
	}), a[n(342)](d), a[n(366)]((e, o, s, c) => {
		var l = n;
		a[l(367)](p, (t.series[l(331)] ?? "") + l(343) + (a[l(329)](i) ?? "")), a[l(332)](m, l(352), e), a[l(332)](m, l(333), t[l(359)]), a[l(332)](m, l(326), a.get(r)), a.set_text(g, o), a[l(332)](_, "d", a.get(u)), a[l(367)](x, s), a.set_text(C, c);
	}, [
		() => t.series.label + " " + Q.t.ui[n(339)]() + n(343) + a[n(329)](i),
		() => a[n(329)](s).toLocaleString(),
		() => new Date(a[n(329)](r)).toLocaleDateString(),
		() => new Date(t[n(368)]).toLocaleDateString()
	]), a[n(354)](e, d), a[n(349)]();
}
function he(e, t) {
	return e -= 318, U()[e];
}
function U() {
	var e = /* @__PURE__ */ "5463432jXBwat,max,derived,join,range,child,<figure><figcaption> </figcaption> <svg viewBox=\"0 0 350 165\" role=\"img\"><path d=\"M45 15V130H335\" fill=\"none\" stroke=\"currentColor\" opacity=\"0.4\"></path><text x=\"40\" y=\"24\" text-anchor=\"end\"> </text><text x=\"40\" y=\"134\" text-anchor=\"end\">0</text><path fill=\"none\" stroke=\"var(--color-primary-500)\" stroke-width=\"2\"></path><!><text x=\"45\" y=\"155\"> </text><text x=\"335\" y=\"155\" text-anchor=\"end\"> </text></svg> <!></figure>,<tr><td> </td><td> </td></tr>,4975736fwljbP,3518155DGBFsT,413VGcpIe,template_effect,set_text,now,8FmtJce,filter,length,<circle r=\"3\" fill=\"var(--color-primary-500)\"><title> </title></circle>,from_html,ranges,time,min,data-start,index,sibling,get,history_details,label,set_attribute,data-range,map,toLocaleString,108132WwjuYh,observed,from_svg,quantity,134104ppZckS,series,reset, — ,value,9427rwAcWz,4070YoiHAQ,push,points,pop,27728cqupwx,each,aria-label,102yvSFNX,append".split(",");
	return U = function() {
		return e;
	}, U();
}
//#endregion
//#region packages/plugin-vault-memory/src/components/Menu.svelte
var W = K;
function G() {
	var e = /* @__PURE__ */ "user_effect.2132790aQGGpG.startsWith.removed.<p> </p>.Plugin.lastUpdate.\n        .3090pgtCai.proxy.first_child.observed.character.history_note.current.delegate.push.points.<details><summary><span> </span><span> </span><span class=\"vault-delta\"> </span></summary> <!> <button class=\"btn\" type=\"button\"> </button></details>.sibling.<span class=\"vault-delta\"> </span>.ranges.scanDelta.set.<div class=\"vault-memory text-base\"><label> <select class=\"select\"><option> </option><!></select></label> <label> <select class=\"select\"><option> </option><option> </option></select></label> <!> <!></div>.category:.month.208rjogYN.derived.__value.category.130797bErVUX.guild.aria-label.index.to_array.gain.template_effect.reset.last_scan.threeMonths.entries.1384776thmlVg.bind_select_value.<label> <select class=\"select\"></select></label> <label> <select class=\"select\"></select></label> <!> <p class=\"vault-note\"> </p>.3745076Ptxpgx.get.delegated.5QUEMQh.day.characters.data-item.child.<button class=\"btn btn-sm preset-tonal-error vault-forget-button\" type=\"button\"> </button>.from_html.15890rFvImj.memories.length.settings.plot.gold.data-sign.forget.now. / .gvault.view.language.filter.state.label.append.storage.item:.set_text.bank.private.each.<option> </option>.keys.plugin.forget_confirm.empty.changes.no_memory.week.click.416646kFHqjz.categories.set_attribute.1363764VTRYEY.value.forget_prompt.toLocaleString.<li><span> </span> <!></li>.vault.title".split(".");
	return G = function() {
		return e;
	}, G();
}
(function(e, t) {
	for (var n = K, r = e();;) try {
		if (parseInt(n(436)) / 1 + parseInt(n(488)) / 2 + -parseInt(n(439)) / 3 + -parseInt(n(491)) / 4 * (parseInt(n(494)) / 5) + -parseInt(n(454)) / 6 * (-parseInt(n(501)) / 7) + -parseInt(n(473)) / 8 * (parseInt(n(477)) / 9) + parseInt(n(447)) / 10 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(G, 722648);
function K(e, t) {
	return e -= 426, G()[e];
}
var ge = a[W(500)](W(427)), _e = a[W(500)](W(450)), ve = a.from_html(W(466)), ye = a.from_html(W(443)), be = a[W(500)]("<ul class=\"vault-items\"></ul>"), xe = a[W(500)]("<pre> </pre>"), Se = a[W(500)](W(464)), Ce = a.from_html(W(490), 1), we = a[W(500)]("<div class=\"vault-forget\" role=\"alertdialog\"><p> </p> <div class=\"vault-forget-actions\"><button class=\"btn btn-sm preset-filled-error-500\" type=\"button\"> </button> <button class=\"btn btn-sm preset-tonal-surface\" type=\"button\"> </button></div></div>"), Te = a[W(500)](W(499)), Ee = a[W(500)]("<p class=\"vault-freshness\"> </p> <p> </p> <p class=\"vault-note\"> </p> <div class=\"vault-categories\"></div> <!> <!> <!>", 1), De = a[W(500)](W(470));
function Oe(e, t) {
	var n = W;
	a[n(462)](t, !0);
	let r = a[n(515)](""), i = a.state(n(444)), c = a[n(515)](""), l = a[n(515)](n(434)), u = a[n(515)](a[n(455)](Date[n(509)]())), d = a[n(515)](""), f = a[n(474)](() => a[n(492)](r) || t[n(429)][n(512)].current), p = a[n(474)](() => t[n(429)][n(512)][n(502)][a[n(492)](f)]), m = a[n(474)](() => a[n(492)](p)?.[a[n(492)](i)]), h = a[n(474)](() => a[n(492)](m)?.history ?? (a[n(492)](m) ? E(void 0, a.get(m)).history : void 0) ?? {}), g = a[n(474)](() => Object[n(487)](a[n(492)](h))[n(514)](([e]) => e[n(448)](n(471)))), _ = a[n(474)](() => a.get(h)[a.get(c)]);
	a[n(446)](() => {
		var e = n;
		a.get(h)[a.get(c)] || a[e(469)](c, Object[e(428)](a.get(h)).find((t) => t[e(448)](e(519))) ?? Object[e(428)](a[e(492)](h))[0] ?? "", !0);
	}), o(() => {
		var e = n;
		let t = setInterval(() => a[e(469)](u, Date[e(509)](), !0), 3e4);
		return () => clearInterval(t);
	});
	let v = (e) => e === void 0 ? "—" : BigInt(e) > 0n ? "+" + e : e;
	{
		let o = a[n(474)](() => Q.t.ui[n(445)]()), y = a[n(474)](() => Q.t.ui[n(504)]());
		s(e, {
			get plugin() {
				return t[n(451)];
			},
			get title() {
				return a[n(492)](o);
			},
			get settingsLabel() {
				return a[n(492)](y);
			},
			children: (e, o) => {
				var s = n, y = De(), b = a[s(498)](y), x = a[s(498)](b), S = a[s(465)](x), C = a[s(498)](S), w = a[s(498)](C);
				a[s(484)](C), C[s(440)] = C[s(475)] = "";
				var E = a[s(465)](C);
				a[s(426)](E, 17, () => t[s(429)][s(512)][s(496)], a[s(480)], (e, t) => {
					var n = s, r = ge(), i = a[n(498)](r, !0);
					a[n(484)](r);
					var o = {};
					a[n(483)](() => {
						var e = n;
						a[e(520)](i, a[e(492)](t)), o !== (o = a[e(492)](t)) && (r[e(440)] = (r[e(475)] = a[e(492)](t)) ?? "");
					}), a.append(e, r);
				}), a[s(484)](S), a.reset(b);
				var D = a[s(465)](b, 2), O = a[s(498)](D), k = a[s(465)](O), A = a[s(498)](k), j = a[s(498)](A, !0);
				a[s(484)](A), A[s(440)] = A.__value = "vault";
				var M = a[s(465)](A), N = a.child(M, !0);
				a[s(484)](M), M[s(440)] = M[s(475)] = s(511), a.reset(k), a[s(484)](D);
				var P = a.sibling(D, 2), F = (e) => {
					var t = s, n = _e(), r = a[t(498)](n);
					a[t(484)](n), a[t(483)]((e, i, o, s, c) => {
						var l = t;
						a[l(438)](n, l(445), e), a[l(520)](r, (i ?? "") + ": " + (a[l(492)](p)[l(521)][l(506)] ?? "") + l(453) + (o ?? "") + " · " + (s ?? "") + l(453) + (c ?? ""));
					}, [
						() => new Date(a[t(492)](p).bank.lastUpdate)[t(442)](),
						() => Q.t.ui[t(521)](),
						() => Q.t.ui.gold(),
						() => Q.t.ui[t(457)](),
						() => ee(a[t(492)](p)[t(521)][t(452)], a.get(u), Q.t.ui[t(513)]())
					]), a.append(e, n);
				};
				a.if(P, (e) => {
					a[s(492)](p)?.bank && e(F);
				});
				var te = a[s(465)](P, 2), ne = (e) => {
					var n = s, r = Ee(), o = a[n(456)](r), p = a[n(498)](o);
					a[n(484)](o);
					var y = a.sibling(o, 2), b = a[n(498)](y);
					a[n(484)](y);
					var x = a.sibling(y, 2), S = a[n(498)](x, !0);
					a[n(484)](x);
					var C = a[n(465)](x, 2);
					a[n(426)](C, 21, () => a.get(g), a.index, (e, t) => {
						var r = n, i = a[r(474)](() => a[r(481)](a[r(492)](t), 2));
						let o = () => a[r(492)](i)[0], s = () => a.get(i)[1], l = a[r(474)](() => Object[r(487)](a[r(492)](h))[r(514)](([e, t]) => e[r(448)](r(519)) && T(t[r(476)], s()[r(516)])));
						var u = Se(), d = a[r(498)](u), f = a.child(d), p = a[r(498)](f, !0);
						a.reset(f);
						var g = a[r(465)](f), _ = a[r(498)](g, !0);
						a[r(484)](g);
						var y = a[r(465)](g), b = a[r(498)](y, !0);
						a[r(484)](y), a[r(484)](d);
						var x = a[r(465)](d, 2), S = (e) => {
							var t = r, n = be();
							a[t(426)](n, 21, () => a[t(492)](l), a[t(480)], (e, n) => {
								var r = t, i = a[r(474)](() => a.to_array(a.get(n), 2));
								let o = () => a.get(i)[0], s = () => a[r(492)](i)[1];
								var c = ye(), l = a[r(498)](c), u = a[r(498)](l);
								a[r(484)](l);
								var d = a[r(465)](l, 2), f = (e) => {
									var t = r, n = ve(), i = a.child(n, !0);
									a.reset(n), a[t(483)]((e, r) => {
										var o = t;
										a[o(438)](n, o(507), e), a.set_text(i, r);
									}, [() => s()[t(468)][t(448)]("-") ? "loss" : t(482), () => v(s()[t(468)])]), a[t(517)](e, n);
								}, p = a[r(474)](() => s().scanDelta && BigInt(s()[r(468)]) !== 0n);
								a.if(d, (e) => {
									a.get(p) && e(f);
								}), a[r(484)](c), a.template_effect((e) => {
									var t = r;
									a[t(438)](c, t(497), o()), a[t(520)](u, (e ?? "") + " " + (s().label ?? ""));
								}, [() => s()[r(463)].at(-1)?.[r(440)] ?? "0"]), a[r(517)](e, c);
							}), a[t(484)](n), a[t(517)](e, n);
						}, C = (e) => {
							var t = r, n = xe(), i = a[t(498)](n, !0);
							a[t(484)](n), a[t(483)]((e) => a[t(520)](i, e), [() => a.get(m)[t(437)][s()[t(516)]] ?? Q.t.ui[t(449)]()]), a[t(517)](e, n);
						};
						a.if(x, (e) => {
							a.get(l).length ? e(S) : e(C, -1);
						});
						var w = a[r(465)](x, 2), E = a[r(498)](w, !0);
						a[r(484)](w), a[r(484)](u), a[r(483)]((e, t, n, i) => {
							var o = r;
							a[o(520)](p, s().label), a.set_text(_, e), a[o(438)](y, o(507), t), a[o(520)](b, n), a[o(520)](E, i);
						}, [
							() => s()[r(463)].at(-1)?.[r(440)] ?? "0",
							() => s().delta?.startsWith("-") ? "loss" : r(482),
							() => v(s().delta),
							() => Q.t.ui.plot_category()
						]), a[r(493)](r(435), w, () => a[r(469)](c, o(), !0)), a.append(e, u);
					}), a[n(484)](C);
					var w = a[n(465)](C, 2), E = (e) => {
						var t = n, r = _e(), i = a.child(r, !0);
						a[t(484)](r), a[t(483)]((e) => a[t(520)](i, e), [() => Q.t.ui[t(431)]()]), a.append(e, r);
					};
					a.if(w, (e) => {
						var t = n;
						a[t(492)](g)[t(503)] || e(E);
					});
					var D = a[n(465)](w, 2), O = (e) => {
						var t = n, r = Ce(), i = a[t(456)](r), o = a[t(498)](i), s = a.sibling(o);
						a.each(s, 21, () => Object.entries(a[t(492)](h)), a.index, (e, n) => {
							var r = t, i = a[r(474)](() => a[r(481)](a.get(n), 2));
							let o = () => a[r(492)](i)[0], s = () => a[r(492)](i)[1];
							var c = ge(), l = a[r(498)](c);
							a.reset(c);
							var u = {};
							a[r(483)]((e) => {
								var t = r;
								a[t(520)](l, (e ?? "") + t(510) + (s().label ?? "")), u !== (u = o()) && (c[t(440)] = (c[t(475)] = o()) ?? "");
							}, [() => s().category ? s().category : Q.t.ui[r(476)]()]), a.append(e, c);
						}), a.reset(s), a[t(484)](i);
						var d = a[t(465)](i, 2), f = a[t(498)](d), p = a.sibling(f);
						a[t(426)](p, 20, () => [
							t(495),
							t(434),
							t(472),
							t(486)
						], a[t(480)], (e, n) => {
							var r = t, i = ge(), o = a.child(i, !0);
							a[r(484)](i);
							var s = {};
							a[r(483)]((e) => {
								var t = r;
								a[t(520)](o, e), s !== (s = n) && (i.value = (i[t(475)] = n) ?? "");
							}, [() => Q.t.ui[r(467)][n]()]), a[r(517)](e, i);
						}), a[t(484)](p), a.reset(d);
						var m = a.sibling(d, 2), g = (e) => {
							me(e, {
								get series() {
									return a[K(492)](_);
								},
								get now() {
									return a.get(u);
								},
								get range() {
									return a.get(l);
								}
							});
						};
						a.if(m, (e) => {
							a[t(492)](_) && e(g);
						});
						var v = a[t(465)](m, 2), y = a.child(v, !0);
						a[t(484)](v), a[t(483)]((e, n, r) => {
							var i = t;
							a.set_text(o, (e ?? "") + " "), a[i(520)](f, (n ?? "") + " "), a[i(520)](y, r);
						}, [
							() => Q.t.ui[t(505)](),
							() => Q.t.ui.time_range(),
							() => Q.t.ui[t(459)]()
						]), a[t(489)](s, () => a.get(c), (e) => a[t(469)](c, e)), a[t(489)](p, () => a[t(492)](l), (e) => a[t(469)](l, e)), a[t(517)](e, r);
					}, k = a[n(474)](() => Object[n(428)](a[n(492)](h)).length);
					a.if(D, (e) => {
						a[n(492)](k) && e(O);
					});
					var A = a.sibling(D, 2), j = (e) => {
						var r = n, o = we(), s = a[r(498)](o), c = a.child(s, !0);
						a[r(484)](s);
						var l = a.sibling(s, 2), u = a.child(l), p = a[r(498)](u, !0);
						a[r(484)](u);
						var m = a[r(465)](u, 2), h = a[r(498)](m, !0);
						a[r(484)](m), a[r(484)](l), a[r(484)](o), a[r(483)]((e, t, n, i) => {
							var s = r;
							a[s(438)](o, s(479), e), a[s(520)](c, t), a[s(520)](p, n), a[s(520)](h, i);
						}, [
							() => Q.t.ui[r(508)](),
							() => Q.t.ui[r(441)](),
							() => Q.t.ui[r(430)](),
							() => Q.t.ui.cancel()
						]), a[r(493)](r(435), u, () => {
							var e = r;
							t.plugin[e(508)](a[e(492)](f), a[e(492)](i)), a[e(469)](d, "");
						}), a[r(493)](r(435), m, () => a[r(469)](d, "")), a.append(e, o);
					}, M = (e) => {
						var t = n, r = Te(), o = a[t(498)](r, !0);
						a[t(484)](r), a[t(483)]((e) => a[t(520)](o, e), [() => Q.t.ui[t(508)]()]), a[t(493)](t(435), r, () => a[t(469)](d, a.get(f) + ":" + a[t(492)](i))), a.append(e, r);
					};
					a.if(A, (e) => {
						var t = n;
						a.get(d) === a[t(492)](f) + ":" + a.get(i) ? e(j) : e(M, -1);
					}), a[n(483)]((e, t, r, i, s) => {
						var c = n;
						a[c(438)](o, c(445), e), a[c(520)](p, (t ?? "") + c(453) + (r ?? "")), a.set_text(b, (i ?? "") + ": " + (a[c(492)](m)[c(506)] ?? "")), a[c(520)](S, s);
					}, [
						() => new Date(a[n(492)](m)[n(452)])[n(442)](),
						() => Q.t.ui[n(485)](),
						() => ee(a[n(492)](m)[n(452)], a[n(492)](u), Q.t.ui[n(513)]()),
						() => Q.t.ui.vault_gold(),
						() => Q.t.ui[n(432)]()
					]), a[n(517)](e, r);
				}, I = (e) => {
					var t = s, n = _e(), r = a.child(n, !0);
					a.reset(n), a.template_effect((e) => a[t(520)](r, e), [() => Q.t.ui[t(433)]()]), a.append(e, n);
				};
				a.if(te, (e) => {
					a[s(492)](m) ? e(ne) : e(I, -1);
				}), a[s(484)](y), a.template_effect((e, n, r, i, o) => {
					var c = s;
					a[c(520)](x, (e ?? "") + " "), a[c(520)](w, "" + (n ?? "") + (t[c(429)][c(512)][c(460)] ? " (" + t[c(429)][c(512)][c(460)] + ")" : "")), a[c(520)](O, (r ?? "") + " "), a[c(520)](j, i), a[c(520)](N, o);
				}, [
					() => Q.t.ui[s(458)](),
					() => Q.t.ui.current(),
					() => Q.t.ui[s(518)](),
					() => Q.t.ui[s(522)](),
					() => Q.t.ui[s(478)]()
				]), a[s(489)](S, () => a[s(492)](r), (e) => a.set(r, e)), a[s(489)](k, () => a[s(492)](i), (e) => a[s(469)](i, e)), a[s(517)](e, y);
			},
			$$slots: { default: !0 }
		});
	}
	a.pop();
}
a[W(461)]([W(435)]);
//#endregion
//#region packages/plugin-vault-memory/src/translations.ts
var q = ke;
function ke(e, t) {
	return e -= 232, J()[e];
}
(function(e, t) {
	let n = ke, r = e();
	for (;;) try {
		if (parseInt(n(302)) / 1 * (parseInt(n(248)) / 2) + parseInt(n(256)) / 3 + -parseInt(n(237)) / 4 * (parseInt(n(283)) / 5) + parseInt(n(247)) / 6 * (-parseInt(n(235)) / 7) + -parseInt(n(234)) / 8 * (-parseInt(n(309)) / 9) + parseInt(n(292)) / 10 * (parseInt(n(232)) / 11) + -parseInt(n(295)) / 12 === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(J, 564993);
function J() {
	let e = /* @__PURE__ */ "5019UrqoQR,Last scanned,4ezgPVP,Último inventario,As mudanças mostram o último ganho ou perda observado. — indica que ainda não há comparação.,Olvidar,observado,Esquecer,Category,Completed scans only. Unchanged quantities move the latest sample time. Changes are observed totals; guild activity is not attributed to a player.,Los cambios muestran la última ganancia o pérdida observada. — indica que aún no hay comparación.,Changes show the last observed gain or loss. — means no comparison yet.,1578jZHVQs,1777976VRtfiz,Categoría,3 meses,Cancel,1 semana,Private vault,Plot category,Detalhes do histórico,668376RWUDih,Vault memory,1 day,1 week,observed,ouro,Personagem,Vault memory settings,Configurações da memória do cofre,1 día,Personaje,¿Olvidar el inventario y el historial guardados de este almacén? El oro del banco se conserva. No se puede deshacer.,Esquecer o inventário e o histórico salvos deste armazenamento? O ouro do banco é mantido. Não é possível desfazer.,No items remaining.,pt-BR,Esquecer este cofre,Olvidar esta bóveda,Vault gold,Banco,Guild vault,Graficar cantidad,Apenas inventários completos. Quantidades iguais atualizam a hora da última amostra. A atividade da guilda não é atribuída a um jogador.,Time range,Este cofre está vazio.,Cancelar,Esta bóveda está vacía.,Forget this vault,4207070lbUQrz,Bóveda del gremio,Storage,No saved vault inventory for this character and storage. Visit the vault to take inventory.,Quantity,Memoria de bóveda,Bank,Ouro do cofre,Personagem atual,6020TGzWbw,Forget,Character,5242056UVaxMy,oro,Nenhum item restante.,Memória do cofre,3 months,Forget the saved inventory and history for this storage? Bank gold is kept. This cannot be undone.,Último inventário,1ErgMlF,Intervalo de tiempo,Plot quantity,Oro de la bóveda,Categoria,1 mês,Graficar categoría,3978432JlFtqg,Ajustes de memoria de bóveda,Gráfico de quantidade,8734aryRBK,1 month,8vaWnxL".split(",");
	return J = function() {
		return e;
	}, J();
}
var Ae = {
	en: {
		title: q(257),
		settings: q(263),
		character: q(294),
		current: "Current character",
		storage: q(285),
		private: q(253),
		guild: q(275),
		bank: q(289),
		gold: "gold",
		observed: q(260),
		last_scan: q(236),
		vault_gold: q(273),
		changes: q(246),
		removed: q(269),
		plot_category: q(254),
		empty: "This vault is empty.",
		plot: q(304),
		category: q(243),
		history_note: q(244),
		no_memory: q(286),
		time_range: q(278),
		ranges: {
			day: q(258),
			week: q(259),
			month: q(233),
			threeMonths: q(299)
		},
		history_details: "History details",
		quantity: q(287),
		forget: q(282),
		forget_prompt: q(300),
		forget_confirm: q(293),
		cancel: q(251),
		language: "en"
	},
	es: {
		title: q(288),
		settings: q(310),
		character: q(266),
		current: "Personaje actual",
		storage: "Almacén",
		private: "Bóveda privada",
		guild: q(284),
		bank: q(274),
		gold: q(296),
		observed: q(241),
		last_scan: q(238),
		vault_gold: q(305),
		changes: q(245),
		removed: "No quedan objetos.",
		plot_category: q(308),
		empty: q(281),
		plot: q(276),
		category: q(249),
		history_note: "Solo inventarios completos. Si la cantidad no cambia se actualiza la hora de la última muestra. La actividad del gremio no se atribuye a un jugador.",
		no_memory: "No hay inventario guardado para este personaje y almacén. Visita la bóveda para tomar inventario.",
		time_range: q(303),
		ranges: {
			day: q(265),
			week: q(252),
			month: "1 mes",
			threeMonths: q(250)
		},
		history_details: "Detalles del historial",
		quantity: "Cantidad",
		forget: q(272),
		forget_prompt: q(267),
		forget_confirm: q(240),
		cancel: q(280),
		language: "es"
	},
	"pt-BR": {
		title: q(298),
		settings: q(264),
		character: q(262),
		current: q(291),
		storage: "Armazenamento",
		private: "Cofre privado",
		guild: "Cofre da guilda",
		bank: q(274),
		gold: q(261),
		observed: q(241),
		last_scan: q(301),
		vault_gold: q(290),
		changes: q(239),
		removed: q(297),
		plot_category: "Gráfico da categoria",
		empty: q(279),
		plot: q(311),
		category: q(306),
		history_note: q(277),
		no_memory: "Nenhum inventário salvo para este personagem e armazenamento. Visite o cofre para fazer o inventário.",
		time_range: "Intervalo de tempo",
		ranges: {
			day: "1 dia",
			week: q(252),
			month: q(307),
			threeMonths: q(250)
		},
		history_details: q(255),
		quantity: "Quantidade",
		forget: q(271),
		forget_prompt: q(268),
		forget_confirm: q(242),
		cancel: "Cancelar",
		language: q(270)
	}
}, Y = je;
(function(e, t) {
	let n = je, r = e();
	for (;;) try {
		if (parseInt(n(358)) / 1 + parseInt(n(363)) / 2 * (-parseInt(n(354)) / 3) + parseInt(n(347)) / 4 * (-parseInt(n(388)) / 5) + parseInt(n(351)) / 6 * (-parseInt(n(403)) / 7) + parseInt(n(386)) / 8 + -parseInt(n(340)) / 9 + -parseInt(n(310)) / 10 * (-parseInt(n(398)) / 11) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})(X, 718710);
function je(e, t) {
	return e -= 310, X()[e];
}
function X() {
	let e = /* @__PURE__ */ "helpers(addEventListener(invalid_pattern(Could not load vault memory for (showBankBalance(stringify(record(trim(10092576NAIxOU(name(752300ZvKZwn(keydown(then(removeEventListener(test(css(observe(Remember bank gold and vault inventories. Use vaultmemory or gvaultmemory followed by items, gold, lastUpdate, or a category.(guildPattern(catch(6887694BzlAAy(head(Memoria del banco y la bóveda(string(changed(147QsGavQ(showSidebar(notify(getSnapshot(remove(translations(40wXeqEw(exited(href(setCommandPattern(toLowerCase(vaultPattern(sort(dismiss(report(characters(sidebar(all(save(Memória do banco e do cofre(gvault(autoGather(includes(isArray(text(writes(setShowBankBalance(stylesheet(createElement(records(Invalid vault command prefix regex. The last valid pattern is still active.(forget(Could not save bank and vault memory to the database.(setIconVisible(Could not save vault character list(icon(5972787GoJMkY(session(forPlugin(dispose(resolve(controller(Could not save bank and vault memory(8mYgRkF(binding(remember(load(381768lKHbBX(setAutoGather(get(890727GxrveK(join(Recuerda el oro del banco e inventarios. Usa vaultmemory o gvaultmemory con items, gold, lastUpdate o una categoría.(memory:(440909ISVVqh(activeElement(bind(config(@duplicis/plugin-bank-vault-memory(8lMyXCe(playerName(menu(Escape(characterIndex(key(view(vault(Regex de prefijo de bóveda inválida. El último patrón válido sigue activo.(own(parse(memories(map(onExit(pluginUtils".split("(");
	return X = function() {
		return e;
	}, X();
}
var Z = (e) => !!e[Y(385)]() && !/\d/[Y(392)](e), Me = class extends t {
	static [Y(387)] = Y(362);
	static [Y(339)] = { component: le };
	static [Y(365)] = { component: Oe };
	view = new oe();
	[Y(367)] = this[Y(361)](Y(319), Y(328), {
		default: "[]",
		hidden: !0
	});
	[Y(311)] = !1;
	controller;
	[Y(333)] = /* @__PURE__ */ new Map();
	writes = Promise[Y(344)]();
	[Y(360)] = ie(this);
	[Y(348)](e) {
		let t = Y;
		return this[t(361)](t(357) + e[t(314)](), t(328), {
			default: "",
			hidden: !0
		});
	}
	[Y(384)](e) {
		let t = Y, n = e.toLowerCase(), r = this[t(333)][t(353)](n);
		return !r && (r = this.binding(e), this.records.set(n, r)), r;
	}
	async [Y(350)](e) {
		let t = Y;
		if (!Z(e)) return p();
		await this.writes;
		let n = await this[t(384)](e).get(), r = n ? h(n) ?? p() : p();
		return this[t(311)] || this.view[t(349)](e, r), r;
	}
	save(e, t) {
		let i = Y;
		if (!Z(e)) return;
		this[i(369)][i(349)](e, t);
		let a = this.record(e), o = JSON[i(383)](t);
		this.writes = this.writes[i(390)](() => a.set(o)).catch(() => {
			let e = i;
			n[e(377)][e(342)](this)[e(318)](e(346)), r()?.[e(405)](e(336));
		});
	}
	[Y(335)](e, t) {
		let n = Y, r = { ...this[n(369)][n(374)][e[n(314)]()] ?? p() };
		delete r[t], this[n(345)]?.[n(335)](e, t), this.save(e, r);
	}
	async onLoad() {
		let e = Y, t = n[e(377)][e(342)](this), a = document[e(332)]("link");
		a.rel = e(331), a[e(312)] = new URL([e(370), e(393)][e(355)]("."), import.meta.url)[e(312)], document[e(399)].append(a), t[e(372)](() => a[e(407)]());
		try {
			let t = JSON[e(373)](await this[e(367)][e(353)]());
			Array[e(327)](t) && (this[e(369)][e(319)] = [...new Set(t.filter((t) => typeof t === e(401) && Z(t))[e(375)]((t) => t[e(314)]()))].sort());
		} catch {}
		await Promise[e(321)](this[e(369)][e(319)][e(375)]((n) => this[e(350)](n)[e(397)](() => t[e(318)](e(381) + n))));
		let o = (n) => {
			let r = e;
			if (this[r(311)] || (this.view.current = n[r(314)](), !Z(n) || this[r(369)][r(319)][r(326)](n[r(314)]()))) return;
			this[r(369)].characters = [...this[r(369)].characters, n[r(314)]()][r(316)]();
			let i = JSON[r(383)](this[r(369)].characters);
			this[r(329)] = this[r(329)][r(390)](() => this.characterIndex.set(i))[r(397)](() => t[r(318)](r(338)));
		};
		o(t[e(341)][e(406)]()[e(364)]), t[e(372)](t[e(341)][e(394)]((t) => o(t[e(364)])));
		let s = (t) => n[e(320)][e(337)](this, t);
		s(await this[e(360)][e(404)][e(353)]()), this[e(360)][e(404)].on(e(402), s), t[e(372)](() => n[e(320)][e(337)](this, !0));
		let [c, l, u, d] = await Promise[e(321)]([
			this[e(360)].autoGather[e(353)](),
			this.bind[e(382)][e(353)](),
			this[e(360)][e(315)][e(353)](),
			this[e(360)][e(396)][e(353)]()
		]), f = this[e(345)] = new ne(t, r, i, (t) => this[e(350)](t), (t, n) => this[e(322)](t, n));
		f[e(352)](c), f.setShowBankBalance(l);
		let p = (t, r) => {
			let i = e;
			!f[i(313)](t, r) && n[i(320)].toast({
				type: "error",
				title: Q.t[i(380)]()
			});
		};
		p(e(370), u), p(e(324), d), this[e(360)][e(325)].on(e(402), (t) => f[e(352)](t)), this[e(360)].showBankBalance.on("changed", (t) => f[e(330)](t)), this[e(360)][e(315)].on(e(402), (t) => p(e(370), t)), this[e(360)].guildPattern.on(e(402), (t) => p(e(324), t));
		let m = (n) => {
			let r = e;
			n[r(368)] === r(366) && !t[r(378)].isEditableTarget(n, document[r(359)]) && f[r(317)]();
		};
		window[e(379)](e(389), m, !0), t[e(372)](() => window[e(391)](e(389), m, !0)), t[e(372)](() => f[e(343)]());
	}
	async [Y(376)]() {
		let e = Y;
		this[e(311)] = !0, this[e(345)]?.dispose(), this[e(345)] = void 0, await this[e(329)];
	}
}, Q = Me[Y(408)]({
	en: {
		ui: Ae.en,
		invalid_pattern: Y(334),
		display_name: "vault memory",
		description: Y(395)
	},
	es: {
		ui: Ae.es,
		invalid_pattern: Y(371),
		display_name: Y(400),
		description: Y(356)
	},
	"pt-BR": {
		ui: Ae["pt-BR"],
		invalid_pattern: "Regex do prefixo do cofre inválida. O último padrão válido continua ativo.",
		display_name: Y(323),
		description: "Lembra o ouro do banco e inventários. Use vaultmemory ou gvaultmemory com items, gold, lastUpdate ou uma categoria."
	}
});
//#endregion
//#region packages/plugin-vault-memory/src/index.ts
function $() {
	var e = [
		"4138736pQlRqW",
		"1259148lCNvPd",
		"5Ouvfdq",
		"618337VKTaGB",
		"822644SAYXJC",
		"30wtUVxO",
		"361016mcbPdf",
		"721518LSfstH",
		"1253295VlohYR",
		"8jQNvdq"
	];
	return $ = function() {
		return e;
	}, $();
}
(function(e, t) {
	for (var n = Ne, r = e();;) try {
		if (-parseInt(n(311)) / 1 + parseInt(n(304)) / 2 + parseInt(n(305)) / 3 + -parseInt(n(302)) / 4 * (parseInt(n(310)) / 5) + -parseInt(n(309)) / 6 + parseInt(n(308)) / 7 * (parseInt(n(307)) / 8) + parseInt(n(306)) / 9 * (parseInt(n(303)) / 10) === t) break;
		r.push(r.shift());
	} catch {
		r.push(r.shift());
	}
})($, 396171);
function Ne(e, t) {
	return e -= 302, $()[e];
}
//#endregion
export { Me as BankVaultMemoryPlugin, Me as default };
