import * as e from "svelte/internal/client";
import { GameConstants as t, Plugin as n, client as r } from "@duplicis/core";
import "svelte/internal/disclose-version";
import "svelte/internal/flags/legacy";
import { PluginSideMenu as i } from "@duplicis/plugin-settings";
function a(e, t) {
	let n = {
		school: t ? e.updated.school : 0,
		mains: t ? e.updated.mains : 0,
		relation: e.updated.relation
	};
	if (n.school || n.mains || n.relation) return {
		name: e.name,
		school: t ? e.school : null,
		relation: e.relation,
		mains: t ? [...e.mains] : [],
		updated: n
	};
}
var o = class {
	sent = /* @__PURE__ */ new Map();
	changed(e, t) {
		let n = [];
		for (let r of e) {
			let e = a(r, t);
			if (!e) continue;
			let i = r.name.toLowerCase(), o = JSON.stringify(e);
			this.sent.get(i) !== o && (this.sent.set(i, o), n.push(e));
		}
		return n;
	}
	all(e, t) {
		return this.sent.clear(), this.changed(e, t);
	}
	reset() {
		this.sent.clear();
	}
};
function s(e, t = 250) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
// src/alerts.ts
function c({ area: e, realm: t }) {
	return `${e ? ` in ${e}` : ""}${t ? ` on the ${t} realm` : ""}`;
}
function l(e, t) {
	return `${e || "An ally"} is being attacked${c(t)}.`;
}
function u(e, t) {
	return `${e || "An ally"} died${c(t)}.`;
}
function d(e) {
	return `You are being attacked${c(e)}.`;
}
function f(e) {
	return e.length < 2 ? e[0] ?? "" : `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}`;
}
// src/bindings.ts
var p = (e, t) => ({ en: {
	display_name: e,
	description: t
} }), m = [
	"Toast",
	"In-game notification",
	"Both",
	"Neither"
], h = [
	"Default",
	"Left",
	"Right"
], g = 5e3, _ = "#ff6666";
function v(e) {
	return {
		relay: e.config("relay_url", "text", {
			default: "",
			placeholder: "https://ally-link.<your-account>.workers.dev",
			i18n: p("Relay address", "The address of your alliance’s Ally Link relay on Cloudflare. Everyone in the alliance uses the same one.")
		}),
		room: e.config("room_name", "text", {
			default: "",
			placeholder: "Your alliance’s room",
			i18n: p("Room name", "The name of your alliance’s room on the relay, as its owner set it up. Capitals and surrounding spaces do not matter.")
		}),
		passcode: e.config("room_passcode", "text", {
			default: "",
			placeholder: "The passcode for your room",
			i18n: p("Room passcode", "The passcode the relay’s owner set for your room. It never leaves your client: a hash of it lets you in, and it encrypts what you share.")
		}),
		connect: e.config("connect", "bool", {
			default: !0,
			children: ["update_interval"],
			i18n: p("Connect to your alliance", "Turn off to stop sharing and receiving for now.")
		}),
		interval: e.config("update_interval", "int", {
			default: 500,
			min: 250,
			max: g,
			i18n: p("Update interval (ms)", "How often your position, what you see and your HP are sent while they change. Pings, detect readings and kills are sent at once.")
		}),
		sharePosition: e.config("share_position", "bool", {
			default: !0,
			i18n: p("Share your position", "Send the area you are in and where you stand in it.")
		}),
		shareSightings: e.config("share_sightings", "bool", {
			default: !0,
			i18n: p("Share what you see", "Send the mobs, NPCs and players on your screen with their name tag IDs and positions. This also tells allies which area you are in.")
		}),
		sharePings: e.config("share_pings", "bool", {
			default: !0,
			i18n: p("Share your map pings", "Send the pings you place by right-clicking a map.")
		}),
		shareDetections: e.config("share_detections", "bool", {
			default: !0,
			i18n: p("Share detect creature readings", "Send where your detect creature scrolls place what they envision. Each reading includes where you stood.")
		}),
		shareDeaths: e.config("share_deaths", "bool", {
			default: !0,
			i18n: p("Alert allies when you die", "Send your character’s name and where you died, as Map placed it. Nothing is sent when Map does not know your area and position.")
		}),
		shareHp: e.config("share_hp", "bool", {
			default: !0,
			i18n: p("Share your HP", "Send your health as Numeric HP reads it.")
		}),
		shareKills: e.config("share_kills", "bool", {
			default: !0,
			i18n: p("Share boss kills", "Send each boss kill Auto Marker marks, and the recent kills it lists to allies who just joined.")
		}),
		shareCamps: e.config("share_camps", "bool", {
			default: !0,
			i18n: p("Share bosses you are camping", "Send the bosses you mark as camped in Auto Marker’s sidebar.")
		}),
		shareAccounts: e.config("share_accounts", "bool", {
			default: !0,
			children: ["share_account_details"],
			i18n: p("Share your ally and enemy list", "Send who is an ally or enemy in your Champions account list.")
		}),
		shareAccountDetails: e.config("share_account_details", "bool", {
			default: !1,
			i18n: p("Include schools and main accounts", "Also send each account’s school of magic and main accounts.")
		}),
		showAllies: e.config("show_allies", "bool", {
			default: !0,
			i18n: p("Show allies on your map", "Draw allies where they stand on Map’s views.")
		}),
		showSightings: e.config("show_ally_sightings", "bool", {
			default: !0,
			i18n: p("Show what allies see", "Draw the mobs, NPCs and players on allies’ screens, as Map’s nearby settings show them.")
		}),
		showPings: e.config("show_ally_pings", "bool", {
			default: !0,
			i18n: p("Show allies’ pings", "Show allies’ map pings, as Map’s ping settings show them.")
		}),
		showDetections: e.config("show_ally_detections", "bool", {
			default: !0,
			i18n: p("Show allies’ detect readings", "Shade allies’ detect creature readings, as Map’s detect settings shade them.")
		}),
		showDeaths: e.config("show_ally_deaths", "bool", {
			default: !0,
			i18n: p("Show allies’ deaths", "Alert you when an ally dies, with where, and mark the spot on Map’s views until you remove it. Click the marker and press Delete or Backspace to remove it.")
		}),
		showCamps: e.config("show_ally_camps", "bool", {
			default: !0,
			i18n: p("Show allies’ camps", "Highlight the bosses allies are camping in Auto Marker’s sidebar.")
		}),
		showHp: e.config("show_ally_hp", "bool", {
			default: !0,
			children: [
				"ally_hp_above_name",
				"ally_hp_share_line",
				"ally_hp_alignment",
				"ally_hp_color"
			],
			i18n: p("Show allies’ HP", "Show the HP allies share by their names on the game screen.")
		}),
		hpAbove: e.config("ally_hp_above_name", "bool", {
			default: !0,
			i18n: p("Show HP above name", "Place allies’ HP above their names instead of beside them.")
		}),
		hpShareLine: e.config("ally_hp_share_line", "bool", {
			default: !0,
			i18n: p("Share HP line", "Let HP share a row with labels from other plugins, such as Champions’ skill total. Turn off to give it a row of its own.")
		}),
		hpAlignment: e.config("ally_hp_alignment", "select", {
			default: 0,
			values: [...h],
			i18n: p("HP alignment", "Preferred side in a shared row. Default yields to the other label.")
		}),
		hpColor: e.config("ally_hp_color", "text", {
			default: _,
			input: "color",
			i18n: p("HP color", "The colour of allies’ HP.")
		}),
		killNotice: e.config("kill_notification", "select", {
			default: 0,
			values: [...m],
			i18n: p("Notify of allies’ boss kills", "How to tell you an ally marked a boss killed.")
		}),
		alertKey: e.config("alert_key", "hotkey", {
			default: "F8",
			i18n: p("Under attack key", "Press to alert your alliance that you are being attacked, with your area and realm. Press again to cancel it. Click the button and press a key or combination; Escape cancels recording.")
		}),
		alertSeconds: e.config("alert_seconds", "int", {
			default: 60,
			min: 5,
			max: 600,
			i18n: p("Show allies’ alerts for (seconds)", "How long an ally’s under attack or death alert stays on screen, unless you acknowledge or close it.")
		}),
		chatIndicator: e.config("ally_chat_indicator", "bool", {
			default: !0,
			i18n: p("Mark new alliance messages", "Show a ! on the chat window’s sidebar icon when an ally sends a message you have not seen.")
		}),
		receiveAccounts: e.config("receive_accounts", "bool", {
			default: !0,
			i18n: p("Merge allies’ ally and enemy lists", "Merge the lists allies share into your Champions account list. The most recent edit of each account wins; nothing is deleted.")
		})
	};
}
// src/connection.ts
var y = "ally-link.v1", b = {
	4401: "The passcode is wrong for this room.",
	4403: "This room is turned off on the relay.",
	4404: "No room with this name is set up on the relay."
}, x = 25e3, S = 1e3, C = 3e4;
function w(e, t, n) {
	let r;
	try {
		r = new URL(e.trim());
	} catch {
		return;
	}
	let i = {
		"https:": "wss:",
		"http:": "ws:",
		"wss:": "wss:",
		"ws:": "ws:"
	}[r.protocol];
	if (i) return r.protocol = i, r.pathname = `${r.pathname.replace(/\/+$/, "")}/rooms/${encodeURIComponent(t)}`, r.search = new URLSearchParams({ peer: n }).toString(), r.hash = "", r.toString();
}
function T(e) {
	try {
		let t = JSON.parse(e);
		if ((t.type === "join" || t.type === "leave") && typeof t.peer == "string") return {
			type: t.type,
			peer: t.peer
		};
		if (t.type === "welcome" && Array.isArray(t.peers)) return {
			type: "welcome",
			peers: t.peers.filter((e) => typeof e == "string")
		};
	} catch {}
}
var E = class {
	url;
	token;
	handlers;
	socket;
	retryTimer;
	keepAlive;
	delay = S;
	stopped = !0;
	constructor(e, t, n) {
		this.url = e, this.token = t, this.handlers = n;
	}
	get connected() {
		return this.socket?.readyState === WebSocket.OPEN;
	}
	start() {
		this.stopped && (this.stopped = !1, this.connect());
	}
	stop() {
		this.stopped = !0, clearTimeout(this.retryTimer), clearInterval(this.keepAlive);
		let e = this.socket;
		if (this.socket = void 0, e) {
			e.onopen = e.onclose = e.onmessage = e.onerror = null;
			try {
				e.close(1e3, "Ally Link stopped");
			} catch {}
		}
		this.handlers.status("off");
	}
	send(e) {
		if (!this.connected) return !1;
		try {
			return this.socket.send(e), !0;
		} catch {
			return !1;
		}
	}
	connect() {
		if (this.stopped) return;
		this.handlers.status("connecting");
		let e;
		try {
			e = new WebSocket(this.url, [y, `auth.${this.token}`]);
		} catch (e) {
			this.retry(e instanceof Error ? e.message : "The relay address was refused.");
			return;
		}
		e.binaryType = "arraybuffer", this.socket = e, e.onopen = () => {
			this.delay = S, clearInterval(this.keepAlive), this.keepAlive = setInterval(() => {
				e.readyState === WebSocket.OPEN && e.send("ping");
			}, x), this.handlers.status("connected"), this.handlers.open();
		}, e.onmessage = ({ data: e }) => {
			if (e instanceof ArrayBuffer) return this.handlers.frame(e);
			if (typeof e != "string" || e === "pong") return;
			let t = T(e);
			t && this.handlers.notice(t);
		}, e.onclose = ({ code: t, reason: n }) => {
			if (this.socket !== e) return;
			this.socket = void 0, clearInterval(this.keepAlive);
			let r = b[t];
			r ? (this.stopped = !0, clearTimeout(this.retryTimer), this.handlers.status("refused", r)) : this.retry(n || (t === 1006 ? "The relay could not be reached." : `Closed (${t}).`));
		}, e.onerror = () => {};
	}
	retry(e) {
		if (this.stopped) return;
		let t = this.delay * (.75 + Math.random() * .5);
		this.delay = Math.min(C, this.delay * 2), this.handlers.status("retrying", e), clearTimeout(this.retryTimer), this.retryTimer = setTimeout(() => this.connect(), t);
	}
}, D = 31e4, O = 12;
function k(e) {
	let t = e.normalize("NFC").trim().toLowerCase();
	return t && t.length <= 64 && !/[\u0000-\u001f\u007f]/.test(t) ? t : void 0;
}
async function A(e, t) {
	let n = `duplicis-ally-link:auth:v3:${e}:${t.normalize("NFC")}`;
	return function(e) {
		return [...new Uint8Array(e)].map((e) => e.toString(16).padStart(2, "0")).join("");
	}(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(n)));
}
async function j(e, t) {
	let n = await crypto.subtle.importKey("raw", new TextEncoder().encode(t.normalize("NFC")), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		hash: "SHA-256",
		salt: new TextEncoder().encode(`duplicis-ally-link:key:v3:${e}`),
		iterations: D
	}, n, 256), i = await crypto.subtle.importKey("raw", r, { name: "AES-GCM" }, !1, ["encrypt", "decrypt"]);
	return {
		room: e,
		token: await A(e, t),
		key: i
	};
}
async function M(e, t) {
	let n = crypto.getRandomValues(new Uint8Array(O)), r = new TextEncoder().encode(JSON.stringify(t)), i = new Uint8Array(await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: n
	}, e, r)), a = new Uint8Array(O + i.byteLength);
	return a.set(n), a.set(i, O), a.buffer;
}
async function ee(e, t) {
	if (!(t.byteLength <= O)) try {
		let n = await crypto.subtle.decrypt({
			name: "AES-GCM",
			iv: new Uint8Array(t, 0, O)
		}, e, new Uint8Array(t, O));
		return JSON.parse(new TextDecoder().decode(n));
	} catch {}
}
var te = 3e5, N = (e, t) => e.trim().toLowerCase() === t.trim().toLowerCase();
function ne(e, t, n, r) {
	return !N(e.boss, n.boss) || Math.abs(t - r) > 3e4 || e.realm !== "unknown" && n.realm !== "unknown" && !N(e.realm, n.realm) ? !1 : e.tagId !== void 0 && n.tagId !== void 0 ? e.tagId === n.tagId : e.textId !== void 0 && n.textId !== void 0 ? e.textId === n.textId : e.areas.length && n.areas.length && !e.areas.some((e) => n.areas.some((t) => N(e, t))) ? !1 : !e.ordinal || !n.ordinal || N(e.ordinal, n.ordinal);
}
function re(e, t) {
	return {
		...e,
		realm: e.realm === "unknown" ? t.realm : e.realm,
		areas: e.areas.length ? e.areas : t.areas,
		...e.ordinal || t.ordinal ? { ordinal: e.ordinal ?? t.ordinal } : {},
		...(e.tagId ?? t.tagId) === void 0 ? {} : { tagId: e.tagId ?? t.tagId },
		...(e.textId ?? t.textId) === void 0 ? {} : { textId: e.textId ?? t.textId }
	};
}
function P(e, t) {
	let n = e.ago;
	return typeof n == "number" && n >= 0 && n <= 6e5 ? t - n : t;
}
var ie = class {
	notices = [];
	nextId = 0;
	note(e, t, n, r = !1) {
		this.notices = this.notices.filter((e) => Math.abs(t - e.diedAt) <= te);
		let i = this.notices.find((n) => ne(n.kill, n.diedAt, e, t));
		if (!i) {
			let i = {
				id: ++this.nextId,
				kill: e,
				diedAt: t,
				by: n,
				own: r
			};
			return this.notices.push(i), {
				notice: i,
				fresh: !0,
				improved: !1
			};
		}
		let a = re(i.kill, e), o = JSON.stringify(a) !== JSON.stringify(i.kill);
		return i.kill = a, r && (i.own = !0), {
			notice: i,
			fresh: !1,
			improved: o
		};
	}
};
function ae(e, t) {
	var n;
	let r = t.ordinal ? `${t.ordinal} ${t.boss}` : t.boss, i = t.areas.length ? ` in ${t.areas.join(" or ")},` : " in";
	return `${e || "An ally"} marked ${r} killed${i} ${(n = t.realm) === "unknown" ? "an unknown realm" : `the ${n} realm`}.`;
}
function oe(e, t, n, r, i, a) {
	let o = /* @__PURE__ */ new Map();
	for (let e of t) {
		if (a - e.at > 15e3) continue;
		let t = r(e.name).toLowerCase();
		t && t !== i && o.set(t, e);
	}
	if (!o.size) return [];
	let s = [];
	for (let t of e) {
		if (!t.text) continue;
		let i = r(t.text).toLowerCase(), a = o.get(i);
		a && (a.id !== void 0 && a.id !== t.id && e.some((e) => e.id === a.id && !!e.text && r(e.text).toLowerCase() === i) || s.push({
			key: `hp:${t.id}`,
			targetId: t.id,
			name: t.text,
			text: `${a.current}/${a.max}`,
			position: n.above ? "above" : "right",
			shareLine: n.shareLine,
			alignment: n.alignment,
			color: n.color
		}));
	}
	return s;
}
var se = [
	"white",
	"black",
	"green",
	"red",
	"purple",
	"yellow",
	"cyan",
	"blue",
	"arcane knowledge",
	"arcane power",
	"arcane life",
	"arcane creation"
];
function F(e) {
	return se.includes(e) ? e : void 0;
}
var I = {
	text: 64,
	area: 128,
	sightings: 200,
	events: 20,
	accounts: 500,
	camps: 200,
	killLog: 100,
	reporters: 20,
	chat: 500,
	coordinate: 1e6
}, L = /* @__PURE__ */ new Set([
	"mob",
	"npc",
	"player"
]), ce = /* @__PURE__ */ new Set([
	"NW",
	"N",
	"NE",
	"W",
	"E",
	"SW",
	"S",
	"SE"
]), le = /* @__PURE__ */ new Set([
	"north",
	"northeast",
	"east",
	"southeast",
	"south",
	"southwest",
	"west",
	"northwest"
]), R = /^[A-Za-z0-9_-]{1,64}$/;
function z(e) {
	return e && typeof e == "object" && !Array.isArray(e) ? e : void 0;
}
function B(e, t = I.text) {
	if (typeof e != "string") return;
	let n = e.trim();
	return n && n.length <= t ? n : void 0;
}
function V(e) {
	return typeof e == "number" && Number.isFinite(e) && Math.abs(e) < I.coordinate ? e : void 0;
}
function H(e) {
	let t = z(e), n = V(t?.x), r = V(t?.y);
	return n === void 0 || r === void 0 ? void 0 : {
		x: n,
		y: r
	};
}
function U(e) {
	return Number.isSafeInteger(e) ? e : void 0;
}
function W(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
function ue(e) {
	let t = z(e), n = B(t?.area, I.area);
	if (t && n) return W({
		area: n,
		layout: t.layout === "standard" || t.layout === "widescreen" ? t.layout : void 0,
		position: H(t.position),
		id: U(t.id),
		color: B(t.color),
		realm: F(t.realm)
	});
}
function de(e) {
	let t = z(e), n = B(t?.area, I.area);
	if (t && n && Array.isArray(t.list)) return W({
		area: n,
		realm: F(t.realm),
		list: t.list.slice(0, I.sightings).flatMap((e) => function(e) {
			let t = z(e), n = B(t?.name), r = B(t?.color), i = V(t?.x), a = V(t?.y);
			if (t && L.has(t.kind) && n && r && i !== void 0 && a !== void 0) return W({
				id: U(t.id),
				kind: t.kind,
				name: n,
				color: r,
				x: i,
				y: a,
				edge: ce.has(t.edge) ? t.edge : void 0
			});
		}(e) ?? [])
	});
}
function et(e) {
	let t = z(e), { current: n, max: r } = t ?? {};
	if (!(!Number.isSafeInteger(n) || !Number.isSafeInteger(r) || r <= 0 || n < 0 || n > r)) return W({
		current: n,
		max: r,
		id: U(t.id)
	});
}
function G(e) {
	let t = z(e), n = B(t?.area, I.area), r = V(t?.x), i = V(t?.y);
	return n && r !== void 0 && i !== void 0 ? W({
		area: n,
		realm: F(t.realm),
		x: r,
		y: i
	}) : void 0;
}
function tt(e) {
	let t = G(e);
	return t && W({
		area: t.area,
		realm: t.realm,
		x: t.x,
		y: t.y
	});
}
function nt(e) {
	let t = z(e), n = B(t?.area, I.area), r = B(t?.name), i = H(t?.origin);
	if (!t || !n || !r || !i || !L.has(t.kind)) return;
	let a = t.kind, o = F(t.realm);
	if (t.yards === void 0 && t.direction === void 0) return W({
		area: n,
		realm: o,
		origin: i,
		name: r,
		kind: a
	});
	let s = t.yards;
	if (!(typeof s != "number" || !Number.isFinite(s) || s < 0 || !le.has(t.direction))) return W({
		area: n,
		realm: o,
		origin: i,
		name: r,
		kind: a,
		yards: s,
		direction: t.direction
	});
}
function K(e) {
	let t = z(e), n = B(t?.boss), r = B(t?.realm), i = t?.at;
	if (!t || !n || !r || typeof i != "number" || !Number.isFinite(i)) return;
	let a = Array.isArray(t.areas) ? t.areas.slice(0, 4).flatMap((e) => B(e, I.area) ?? []) : [], o = typeof t.ago == "number" && Number.isFinite(t.ago) && t.ago >= 0 ? t.ago : void 0;
	return W({
		boss: n,
		realm: r,
		areas: a,
		ordinal: B(t.ordinal, 8),
		at: i,
		ago: o,
		tagId: U(t.tagId),
		textId: U(t.textId)
	});
}
function rt(e) {
	if (Array.isArray(e)) return e.slice(0, I.camps).flatMap((e) => {
		let t = z(e), n = B(t?.boss), r = F(t?.realm);
		return n && r ? [{
			boss: n,
			realm: r
		}] : [];
	});
}
function it(e) {
	let t = K(e);
	if (t?.ago === void 0) return;
	let n = z(e)?.by;
	return {
		...t,
		by: Array.isArray(n) ? n.slice(0, I.reporters).flatMap((e) => B(e, 16) ?? []) : []
	};
}
function at(e) {
	let t = B(z(e)?.text, I.chat);
	return t ? { text: t } : void 0;
}
function ot(e) {
	let t = z(e), n = B(t?.id);
	if (t && n && R.test(n)) return W({
		id: n,
		area: B(t.area, I.area),
		realm: F(t.realm),
		cancel: t.cancel === !0 || void 0
	});
}
function st(e) {
	let t = z(e), n = B(t?.id), r = B(t?.to);
	return n && r && R.test(n) && R.test(r) ? {
		id: n,
		to: r
	} : void 0;
}
function q(e, t) {
	return e === null ? null : e === void 0 ? void 0 : t(e);
}
function J(e, t, n = I.events) {
	if (!Array.isArray(e)) return;
	let r = e.slice(0, n).flatMap((e) => t(e) ?? []);
	return r.length ? r : void 0;
}
function ct(e) {
	let t = z(e);
	if (t && t.v === 1 && typeof t.from == "string" && R.test(t.from) && !(!Number.isSafeInteger(t.seq) || t.seq < 0)) return W({
		v: 1,
		from: t.from,
		seq: t.seq,
		name: B(t.name, 16),
		hello: t.hello === !0 || void 0,
		view: q(t.view, ue),
		sightings: q(t.sightings, de),
		hp: q(t.hp, et),
		camps: q(t.camps, rt),
		killLog: J(t.killLog, it, I.killLog),
		pings: J(t.pings, G),
		detects: J(t.detects, nt),
		deaths: J(t.deaths, tt),
		kills: J(t.kills, K),
		chat: J(t.chat, at),
		alerts: J(t.alerts, ot),
		acks: J(t.acks, st),
		accounts: Array.isArray(t.accounts) ? t.accounts.slice(0, I.accounts) : void 0
	});
}
function lt(e, t) {
	return e === t || JSON.stringify(e) === JSON.stringify(t);
}
// src/providers.ts
async function Y(e, t) {
	try {
		let n = await import(
			/* @vite-ignore */
			e
);
		return t.every((e) => typeof n[e] == "function") ? n : void 0;
	} catch {}
}
async function ut() {
	let [e, t, n, r, i] = await Promise.all([
		Y("@duplicis/plugin-map", ["subscribeToMap"]),
		Y("@duplicis/plugin-numeric-hp", ["subscribeToHP"]),
		Y("@duplicis/plugin-champions", ["subscribeToAccounts", "mergeSharedAccounts"]),
		Y("@duplicis/plugin-auto-marker", ["observeMarkedKills"]),
		Y("@duplicis/plugin-chat-window", ["openChatChannel"])
	]);
	return {
		map: e,
		hp: t,
		champions: n,
		autoMarker: r,
		chatWindow: i
	};
}
// src/shortcut.ts
var X = [
	"Control",
	"Shift",
	"Alt",
	"Meta"
];
function dt(e) {
	if (typeof e != "string" || !e) return;
	let t = e.endsWith("+") ? [...e.slice(0, -1).split("+").filter(Boolean), "+"] : e.split("+"), n = t.pop();
	if (!n || n === "Escape") return;
	let r = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = X.find((t) => t.toLowerCase() === e.toLowerCase());
		if (!t) return;
		r.add(t);
	}
	return {
		key: n.toLowerCase(),
		modifiers: r
	};
}
function en(e, t) {
	var n, r;
	let i = t.key === "space" ? " " : t.key;
	if (!(n = [e.key === "Space" ? " " : e.key.toLowerCase()], (r = /^(?:Key|Digit)(.)$/.exec(e.code)?.[1]) && n.push(r.toLowerCase()), n).includes(i)) return !1;
	let a = {
		Control: e.ctrlKey,
		Shift: e.shiftKey,
		Alt: e.altKey,
		Meta: e.metaKey
	};
	return X.every((e) => e.toLowerCase() === i || a[e] === t.modifiers.has(e));
}
// src/Icon.svelte
var tn = e.from_html("<div class=\"sidebar-icon\" role=\"img\" aria-label=\"Ally Link\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" height=\"32px\" width=\"32px\"><path d=\"M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5\"></path></svg></div>");
function nn(t) {
	var n = tn();
	e.append(t, n);
}
// src/Menu.svelte
var Z = e.from_html("<p class=\"hint svelte-p9o308\"> </p>"), rn = e.from_html("<span class=\"hp svelte-p9o308\"> </span>"), an = e.from_html("<div class=\"detail svelte-p9o308\"> </div>"), on = e.from_html("<li class=\"svelte-p9o308\"><div class=\"row svelte-p9o308\"><strong> </strong> <!></div> <div class=\"row detail svelte-p9o308\"><span> </span> <span> </span></div> <!></li>"), sn = e.from_html("<ul class=\"allies svelte-p9o308\"></ul>"), cn = e.from_html("<p class=\"hint svelte-p9o308\">No allies are in this room yet.</p>"), ln = e.from_html("<li> <span class=\"detail svelte-p9o308\"> </span></li>"), un = e.from_html("<section class=\"svelte-p9o308\"><h3 class=\"svelte-p9o308\">Recent boss kills</h3> <ul class=\"kills svelte-p9o308\"></ul></section>"), dn = e.from_html("<li><strong> </strong> <span class=\"detail svelte-p9o308\"> </span></li>"), er = e.from_html("<div class=\"menu svelte-p9o308\"><section class=\"svelte-p9o308\"><p class=\"status svelte-p9o308\" role=\"status\"><span class=\"dot svelte-p9o308\" aria-hidden=\"true\"></span> </p> <!> <!> <div class=\"actions svelte-p9o308\"><button class=\"btn preset-tonal-surface\" type=\"button\">Connect</button> <button class=\"btn preset-tonal-surface\" type=\"button\">Disconnect</button></div></section> <section class=\"svelte-p9o308\"><h3 class=\"svelte-p9o308\">Under attack</h3> <button type=\"button\"> </button> <p class=\"hint svelte-p9o308\"> </p></section> <section class=\"svelte-p9o308\"><h3 class=\"svelte-p9o308\"> </h3> <!></section> <!> <section class=\"svelte-p9o308\"><h3 class=\"svelte-p9o308\">Shared from</h3> <ul class=\"sources svelte-p9o308\"></ul> <p class=\"hint svelte-p9o308\">Choose what you send and what you show in Ally Link’s settings. Allies’ map data follows\n        your own Map settings.</p></section></div>"), tr = {
	hash: "svelte-p9o308",
	code: "\n  /* The same frame as Map, Hotkeys and the other plugin menus. */.menu.svelte-p9o308 {display:grid;gap:0.75rem;padding:1rem;overflow-wrap:anywhere;}section.svelte-p9o308 {display:grid;gap:0.5rem;}h3.svelte-p9o308 {font-weight:600;}ul.svelte-p9o308 {display:grid;gap:0.5rem;}.allies.svelte-p9o308 li:where(.svelte-p9o308),\n  .sources.svelte-p9o308 li:where(.svelte-p9o308) {display:grid;gap:0.25rem;padding:0.75rem;border-radius:var(--radius-container, 0.5rem);background:light-dark(var(--color-surface-200), var(--color-surface-800));}.actions.svelte-p9o308 {display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;}.row.svelte-p9o308 {display:flex;justify-content:space-between;gap:0.5rem;}.hp.svelte-p9o308 {color:#ff6666;font-variant-numeric:tabular-nums;}.detail.svelte-p9o308,\n  .hint.svelte-p9o308 {opacity:0.8;}.missing.svelte-p9o308 {opacity:0.6;}.status.svelte-p9o308 {display:flex;align-items:center;gap:0.5rem;font-weight:600;}.dot.svelte-p9o308 {width:0.6rem;height:0.6rem;border-radius:50%;background:var(--color-surface-500);}[data-status='connected'].svelte-p9o308 .dot:where(.svelte-p9o308) {background:#4ade80;}[data-status='refused'].svelte-p9o308 .dot:where(.svelte-p9o308) {background:#f87171;}[data-status='connecting'].svelte-p9o308 .dot:where(.svelte-p9o308),\n  [data-status='retrying'].svelte-p9o308 .dot:where(.svelte-p9o308) {background:#facc15;}"
};
function nr(t, n) {
	e.push(n, !0), e.append_styles(t, tr);
	let r = e.derived(() => ({
		off: n.plugin.disconnected ? "Disconnected" : "Not connected",
		connecting: "Connecting…",
		connected: `Connected to ${n.plugin.roomName}`,
		retrying: "Reconnecting…",
		refused: "Refused by the relay"
	})[n.plugin.status]), a = e.derived(() => [
		{
			name: "Map",
			found: n.plugin.found.map,
			shares: "position, sightings, pings, detect readings and deaths"
		},
		{
			name: "Numeric HP",
			found: n.plugin.found.hp,
			shares: "HP"
		},
		{
			name: "Auto Marker",
			found: n.plugin.found.autoMarker,
			shares: "boss kills and camps"
		},
		{
			name: "Champions",
			found: n.plugin.found.champions,
			shares: "ally and enemy lists"
		},
		{
			name: "Chat Window",
			found: n.plugin.found.chatWindow,
			shares: "alliance chat"
		}
	]), o = e.state(e.proxy(Date.now()));
	e.user_effect(() => {
		let t = setInterval(() => e.set(o, Date.now(), !0), 5e3);
		return () => clearInterval(t);
	});
	function s(t) {
		let n = Math.max(0, Math.round((e.get(o) - t) / 1e3));
		return n < 5 ? "now" : `${n}s ago`;
	}
	i(t, {
		get plugin() {
			return n.Plugin;
		},
		title: "Ally Link",
		children: (t, i) => {
			var o = er(), c = e.child(o), l = e.child(c), u = e.sibling(e.child(l), 1, !0);
			e.reset(l);
			var d = e.sibling(l, 2), f = (t) => {
				var r = Z(), i = e.child(r, !0);
				e.reset(r), e.template_effect(() => e.set_text(i, n.plugin.setupHint)), e.append(t, r);
			};
			e.if(d, (e) => {
				n.plugin.setupHint && e(f);
			});
			var p = e.sibling(d, 2), m = (t) => {
				var r = Z(), i = e.child(r, !0);
				e.reset(r), e.template_effect(() => e.set_text(i, n.plugin.statusDetail)), e.append(t, r);
			};
			e.if(p, (e) => {
				n.plugin.statusDetail && n.plugin.status !== "connected" && e(m);
			});
			var h = e.sibling(p, 2), g = e.child(h), _ = e.sibling(g, 2);
			e.reset(h), e.reset(c);
			var v = e.sibling(c, 2), y = e.sibling(e.child(v), 2), b = e.child(y, !0);
			e.reset(y);
			var x = e.sibling(y, 2), S = e.child(x);
			e.reset(x), e.reset(v);
			var C = e.sibling(v, 2), w = e.child(C), T = e.child(w);
			e.reset(w);
			var E = e.sibling(w, 2), D = (t) => {
				var r = sn();
				e.each(r, 21, () => n.plugin.allies, (e) => e.id, (t, n) => {
					var r = on(), i = e.child(r), a = e.child(i), o = e.child(a, !0);
					e.reset(a);
					var c = e.sibling(a, 2), l = (t) => {
						var r = rn(), i = e.child(r);
						e.reset(r), e.template_effect(() => e.set_text(i, `${e.get(n).hp.current ?? ""}/${e.get(n).hp.max ?? ""}`)), e.append(t, r);
					};
					e.if(c, (t) => {
						e.get(n).hp && t(l);
					}), e.reset(i);
					var u = e.sibling(i, 2), d = e.child(u), f = e.child(d);
					e.reset(d);
					var p = e.sibling(d, 2), m = e.child(p, !0);
					e.reset(p), e.reset(u);
					var h = e.sibling(u, 2), g = (t) => {
						var r = an(), i = e.child(r);
						e.reset(r), e.template_effect(() => e.set_text(i, `Sees ${e.get(n).sightings ?? ""}
                  ${e.get(n).sightings === 1 ? "character" : "characters"}`)), e.append(t, r);
					};
					e.if(h, (t) => {
						e.get(n).sightings !== void 0 && t(g);
					}), e.reset(r), e.template_effect((t) => {
						e.set_text(o, e.get(n).name), e.set_text(f, `${e.get(n).area ?? "Area not shared" ?? ""}${e.get(n).area && !e.get(n).located ? " (no position)" : ""}${e.get(n).area ? e.get(n).crossRealm ? " · every realm" : e.get(n).realm ? ` · ${e.get(n).realm} realm` : " · realm unknown, not drawn" : ""}`), e.set_text(m, t);
					}, [() => s(e.get(n).seen)]), e.append(t, r);
				}), e.reset(r), e.append(t, r);
			}, O = (t) => {
				var n = cn();
				e.append(t, n);
			};
			e.if(E, (e) => {
				n.plugin.allies.length ? e(D) : n.plugin.status === "connected" && e(O, 1);
			}), e.reset(C);
			var k = e.sibling(C, 2), A = (t) => {
				var r = un(), i = e.sibling(e.child(r), 2);
				e.each(i, 21, () => n.plugin.recentKills, (e) => e.id, (t, n) => {
					var r = ln(), i = e.child(r), a = e.sibling(i), o = e.child(a, !0);
					e.reset(a), e.reset(r), e.template_effect((t) => {
						e.set_text(i, `${e.get(n).text ?? ""} `), e.set_text(o, t);
					}, [() => s(e.get(n).at)]), e.append(t, r);
				}), e.reset(i), e.reset(r), e.append(t, r);
			};
			e.if(k, (e) => {
				n.plugin.recentKills.length && e(A);
			});
			var j = e.sibling(k, 2), M = e.sibling(e.child(j), 2);
			e.each(M, 21, () => e.get(a), (e) => e.name, (t, n) => {
				var r = dn();
				let i;
				var a = e.child(r), o = e.child(a, !0);
				e.reset(a);
				var s = e.sibling(a, 2), c = e.child(s, !0);
				e.reset(s), e.reset(r), e.template_effect(() => {
					i = e.set_class(r, 1, "svelte-p9o308", null, i, { missing: !e.get(n).found }), e.set_text(o, e.get(n).name), e.set_text(c, e.get(n).found ? e.get(n).shares : "not installed: its data is left out");
				}), e.append(t, r);
			}), e.reset(M), e.next(2), e.reset(j), e.reset(o), e.template_effect(() => {
				e.set_attribute(l, "data-status", n.plugin.status), e.set_text(u, e.get(r)), g.disabled = n.plugin.status === "connected", _.disabled = n.plugin.status === "off" || n.plugin.status === "refused", e.set_class(y, 1, e.clsx(["btn", n.plugin.alertActive ? "preset-tonal-surface" : "preset-filled-error-500"])), y.disabled = n.plugin.status !== "connected" && !n.plugin.alertActive, e.set_text(b, n.plugin.alertActive ? "Cancel alert" : "Alert your alliance"), e.set_text(S, `Or press ${n.plugin.alertKeyName ?? ""}. Allies see where you are and can acknowledge it.`), e.set_text(T, `Allies (${n.plugin.allies.length ?? ""})`);
			}), e.delegated("click", g, () => n.plugin.connect()), e.delegated("click", _, () => n.plugin.disconnect()), e.delegated("click", y, () => n.plugin.toggleAlert()), e.append(t, o);
		},
		$$slots: { default: !0 }
	}), e.pop();
}
e.delegate(["click"]);
// src/plugin.svelte.ts
var rr = 1e4, ir = 3e4, ar = 245760, or = 800, sr = [
	"sharePosition",
	"shareSightings",
	"sharePings",
	"shareDetections",
	"shareDeaths",
	"shareHp",
	"shareKills",
	"shareCamps",
	"shareAccounts",
	"shareAccountDetails",
	"showAllies",
	"showSightings",
	"showPings",
	"showDetections",
	"showDeaths",
	"showCamps",
	"showHp",
	"hpAbove",
	"hpShareLine",
	"receiveAccounts",
	"chatIndicator"
], Q = (e) => Math.round(e), $ = class extends n {
	static name = "@duplicis/plugin-ally-link";
	static icon = { component: nn };
	static menu = { component: nr };
	bind = v(this);
	#e = e.state("off");
	get status() {
		return e.get(this.#e);
	}
	set status(t) {
		e.set(this.#e, t, !0);
	}
	#t = e.state("");
	get statusDetail() {
		return e.get(this.#t);
	}
	set statusDetail(t) {
		e.set(this.#t, t, !0);
	}
	#n = e.state("");
	get setupHint() {
		return e.get(this.#n);
	}
	set setupHint(t) {
		e.set(this.#n, t, !0);
	}
	#r = e.state([]);
	get allies() {
		return e.get(this.#r);
	}
	set allies(t) {
		e.set(this.#r, t);
	}
	#i = e.state([]);
	get recentKills() {
		return e.get(this.#i);
	}
	set recentKills(t) {
		e.set(this.#i, t);
	}
	#a = e.state("");
	get roomName() {
		return e.get(this.#a);
	}
	set roomName(t) {
		e.set(this.#a, t, !0);
	}
	#o = e.state(!1);
	get disconnected() {
		return e.get(this.#o);
	}
	set disconnected(t) {
		e.set(this.#o, t, !0);
	}
	#s = e.state(!1);
	get alertActive() {
		return e.get(this.#s);
	}
	set alertActive(t) {
		e.set(this.#s, t, !0);
	}
	#c = e.state(e.proxy("F8"));
	get alertKeyName() {
		return e.get(this.#c);
	}
	set alertKeyName(t) {
		e.set(this.#c, t, !0);
	}
	#l = e.state({
		map: !1,
		hp: !1,
		champions: !1,
		autoMarker: !1,
		chatWindow: !1
	});
	get found() {
		return e.get(this.#l);
	}
	set found(t) {
		e.set(this.#l, t);
	}
	flags = {
		sharePosition: !0,
		shareSightings: !0,
		sharePings: !0,
		shareDetections: !0,
		shareDeaths: !0,
		shareHp: !0,
		shareKills: !0,
		shareCamps: !0,
		shareAccounts: !0,
		shareAccountDetails: !1,
		showAllies: !0,
		showSightings: !0,
		showPings: !0,
		showDetections: !0,
		showDeaths: !0,
		showCamps: !0,
		showHp: !0,
		hpAbove: !0,
		hpShareLine: !0,
		receiveAccounts: !0,
		chatIndicator: !0
	};
	relay = "";
	room = "";
	passcode = "";
	connectEnabled = !0;
	interval = 500;
	hpAlignment = "default";
	hpColor = _;
	killNotice = "Toast";
	running = !1;
	providers = {};
	connection;
	keys;
	peerId = "";
	seq = 0;
	linkGeneration = 0;
	restartTimer;
	tickTimer;
	fullStateTimer;
	outgoing = Promise.resolve();
	incoming = Promise.resolve();
	lastSent = {};
	lastFull = 0;
	mapSnapshot;
	localSightings;
	stopSightings;
	localHp;
	localAccounts;
	localCamps;
	lastRoom;
	outbox = new o();
	notices = new ie();
	notification;
	chat;
	alertShortcut;
	alertSeconds = 60;
	sentAlert;
	allyAlerts = /* @__PURE__ */ new Map();
	peers = /* @__PURE__ */ new Map();
	allyHp = [];
	get utils() {
		return r.pluginUtils.forPlugin(this);
	}
	async onLoad() {
		let e = this.utils;
		this.running = !0;
		for (let e of sr) await this.watch(this.bind[e], (t) => {
			this.flags[e] !== t && (this.flags[e] = t, this.flagChanged(e));
		});
		if (await this.watch(this.bind.hpAlignment, (e) => {
			this.hpAlignment = e === "Left" ? "left" : e === "Right" ? "right" : "default";
		}), await this.watch(this.bind.hpColor, (e) => {
			this.hpColor = /^#[0-9a-f]{6}$/i.test(e) ? e : _;
		}), await this.watch(this.bind.killNotice, (e) => {
			this.killNotice = m.includes(e) ? e : "Toast";
		}), await this.watch(this.bind.alertKey, (e) => {
			this.alertShortcut = dt(e), this.alertKeyName = e || "F8";
		}), await this.watch(this.bind.alertSeconds, (e) => {
			this.alertSeconds = Number.isFinite(e) ? Math.min(600, Math.max(5, Math.round(e))) : 60;
		}), await this.watch(this.bind.interval, (e) => {
			this.interval = Number.isFinite(e) ? Math.min(g, Math.max(250, Math.round(e))) : 500, this.tickTimer && this.startTicking();
		}), await this.watch(this.bind.relay, (e) => {
			this.relay = e.trim(), this.scheduleRestart();
		}), await this.watch(this.bind.room, (e) => {
			this.room = e, this.scheduleRestart();
		}), await this.watch(this.bind.passcode, (e) => {
			this.passcode = e, this.scheduleRestart();
		}), await this.watch(this.bind.connect, (e) => {
			this.connectEnabled = e, this.scheduleRestart(0);
		}), this.providers = await ut(), !this.running) return;
		let { map: t, hp: n, champions: i, autoMarker: a, chatWindow: o } = this.providers;
		if (this.found = {
			map: !!t,
			hp: !!n,
			champions: !!i,
			autoMarker: !!a,
			chatWindow: !!o
		}, o) {
			let t = this.chat = o.openChatChannel({
				id: "ally-link",
				label: "Alliance",
				placeholder: "message your alliance...",
				empty: "Messages to and from your alliance will appear here. They are not said in the game.",
				maxLength: I.chat,
				send: (e) => this.sendChat(e)
			});
			e.own(() => t.close());
		}
		if (t) {
			e.own(t.subscribeToMap((e) => this.mapSnapshot = e));
			let n = t.observeMapPings?.((e) => {
				let t = F(e.realm) ?? this.ownRealm;
				this.flags.sharePings && this.send({ pings: [{
					area: e.area,
					...t ? { realm: t } : {},
					x: Q(e.point.x),
					y: Q(e.point.y)
				}] });
			});
			n && e.own(n);
			let r = t.observeMapDetections?.((e) => {
				if (!this.flags.shareDetections) return;
				let { area: t, origin: n, name: r, kind: i, yards: a, direction: o } = e, s = F(e.realm) ?? this.ownRealm;
				this.send({ detects: [{
					area: t,
					...s ? { realm: s } : {},
					origin: {
						x: Q(n.x),
						y: Q(n.y)
					},
					name: r,
					kind: i,
					...o && a !== void 0 ? {
						yards: a,
						direction: o
					} : {}
				}] });
			});
			r && e.own(r);
			let i = t.observeMapDeaths?.((e) => {
				if (!this.flags.shareDeaths) return;
				let t = F(e.realm) ?? this.ownRealm, n = {
					area: e.area,
					...t ? { realm: t } : {},
					x: Q(e.point.x),
					y: Q(e.point.y)
				};
				this.send({ deaths: [n] }, e.name);
			});
			i && e.own(i);
		}
		n && e.own(n.subscribeToHP((e) => this.localHp = e)), i && e.own(i.subscribeToAccounts((e) => {
			this.localAccounts = e, this.sendAccounts(!1);
		})), a && e.own(a.observeMarkedKills((e) => {
			let t = {
				boss: e.boss,
				realm: e.realm,
				areas: [...e.areas],
				...e.ordinal ? { ordinal: e.ordinal } : {},
				at: e.at,
				...e.tagId === void 0 ? {} : { tagId: e.tagId },
				...e.textId === void 0 ? {} : { textId: e.textId }
			}, { notice: n } = this.notices.note(t, e.at, this.characterName, !0);
			n.toast && r.sidebar.toastDismiss(n.toast), this.flags.shareKills && this.send({ kills: [{
				...t,
				ago: Math.max(0, Date.now() - e.at)
			}] });
		}));
		let s = a?.subscribeToCamps?.((e) => {
			this.localCamps = e.map(({ boss: e, realm: t }) => ({
				boss: e,
				realm: t
			}));
		});
		s && e.own(s), this.installHpLabels();
		let c = (e) => this.alertKeyDown(e);
		window.addEventListener("keydown", c, !0), e.own(() => window.removeEventListener("keydown", c, !0)), e.own(() => this.clearAlerts());
		let l = setInterval(() => this.expirePeers(), 5e3);
		e.own(() => clearInterval(l)), e.own(() => this.clearNotification()), this.scheduleRestart(0);
	}
	onExit() {
		this.running = !1, clearTimeout(this.restartTimer), this.stopLink(), this.stopSightings?.(), this.stopSightings = void 0, this.clearNotification(), this.chat?.close(), this.chat = void 0, this.clearAlerts(), r.sidebar.opened() === this.name && r.sidebar.close();
	}
	connect() {
		this.disconnected = !1, this.scheduleRestart(0);
	}
	disconnect() {
		this.disconnected = !0, clearTimeout(this.restartTimer), this.linkGeneration++, this.stopLink(), this.setupHint = "";
	}
	async watch(e, t) {
		t(await e.get()), e.on("changed", t), this.utils.own(() => e.off("changed", t));
	}
	flagChanged(e) {
		if (e === "shareSightings" && this.syncSightings(), (e === "shareAccounts" || e === "shareAccountDetails") && this.sendAccounts(!0), e === "showCamps") for (let e of this.peers.values()) this.showCamps(e);
		if (e.startsWith("show") && e !== "showHp" && e !== "showCamps") for (let e of this.peers.values()) this.showOnMap(e);
	}
	scheduleRestart(e = or) {
		clearTimeout(this.restartTimer), this.running && (this.restartTimer = setTimeout(() => void this.restartLink(), e));
	}
	async restartLink() {
		let e = ++this.linkGeneration;
		if (this.stopLink(), this.setupHint = "", !this.running || this.disconnected) return;
		if (!this.connectEnabled) return void (this.setupHint = "Connecting is turned off in settings.");
		if (!this.relay || !this.room.trim() || !this.passcode.trim()) return void (this.setupHint = "Enter the relay address, room name and room passcode in Ally Link’s settings.");
		let t = k(this.room);
		if (!t) return void (this.setupHint = "Room names are 1–64 characters, without line breaks.");
		this.status = "connecting", this.statusDetail = "";
		let n;
		try {
			n = await j(t, this.passcode);
		} catch {
			this.status = "off", this.setupHint = "Could not prepare encryption for the passcode.";
			return;
		}
		if (e !== this.linkGeneration || !this.running) return;
		this.peerId = crypto.randomUUID();
		let r = w(this.relay, n.room, this.peerId);
		r ? (this.lastRoom !== n.token && this.providers.autoMarker?.forgetAllyKills?.(), this.lastRoom = n.token, this.keys = n, this.roomName = this.room.trim(), this.connection = new E(r, n.token, {
			status: (t, n) => {
				e === this.linkGeneration && (this.status = t, this.statusDetail = n ?? "", this.syncSightings());
			},
			open: () => {
				e === this.linkGeneration && this.joined();
			},
			frame: (t) => {
				e === this.linkGeneration && this.receive(n, t);
			},
			notice: (t) => {
				e === this.linkGeneration && this.relayNotice(t);
			}
		}), this.connection.start(), this.startTicking()) : (this.status = "off", this.setupHint = "The relay address must start with https:// or wss://.");
	}
	stopLink() {
		clearInterval(this.tickTimer), clearTimeout(this.fullStateTimer), this.tickTimer = void 0, this.connection?.stop(), this.connection = void 0, this.keys = void 0, this.status = "off", this.statusDetail = "", this.lastSent = {}, this.lastFull = 0, this.outbox.reset();
		for (let e of [...this.peers.keys()]) this.dropPeer(e, !1);
		this.publishAllies(), this.syncSightings();
	}
	startTicking() {
		clearInterval(this.tickTimer), this.tickTimer = setInterval(() => this.tick(), this.interval);
	}
	joined() {
		this.lastSent = {}, this.lastFull = 0, this.send({ hello: !0 }), this.tick(), this.sendAccounts(!0), this.sendKillLog();
	}
	relayNotice(e) {
		e.type === "leave" && this.dropPeer(e.peer);
	}
	get ownRealm() {
		return F(this.utils.realm?.getSnapshot());
	}
	get characterName() {
		let { names: e, session: t } = this.utils;
		return e.characterName(t.getSnapshot().playerName);
	}
	syncSightings() {
		let e = this.providers.map, t = !!e?.observeMapSightings && this.flags.shareSightings && !!this.connection;
		t && !this.stopSightings ? this.stopSightings = e.observeMapSightings((e) => this.localSightings = e) : !t && this.stopSightings && (this.stopSightings(), this.stopSightings = void 0, this.localSightings = void 0);
	}
	currentState() {
		let e = this.utils.names.findPlayerText(), t = this.ownRealm, n = this.mapSnapshot, r = n?.area?.name, i = n?.status === "located" ? n.position : void 0, a = this.flags.sharePosition && n && r ? {
			area: r,
			...t ? { realm: t } : {},
			layout: n.layout,
			...i ? { position: {
				x: Q(i.x),
				y: Q(i.y)
			} } : {},
			...e ? { id: e.id } : {},
			...e?.color ? { color: e.color } : {}
		} : null, o = this.localSightings;
		return {
			view: a,
			sightings: this.flags.shareSightings && o ? {
				area: o.area,
				...t ? { realm: t } : {},
				list: o.sightings.slice(0, 200).map(({ id: e, kind: t, name: n, color: r, point: i, edge: a }) => ({
					...e === void 0 ? {} : { id: e },
					kind: t,
					name: n,
					color: r,
					x: Q(i.x),
					y: Q(i.y),
					...a ? { edge: a } : {}
				}))
			} : null,
			hp: this.flags.shareHp && this.localHp && this.localHp.max > 0 ? {
				current: this.localHp.current,
				max: this.localHp.max,
				...e ? { id: e.id } : {}
			} : null,
			camps: this.flags.shareCamps ? this.localCamps ?? null : null
		};
	}
	tick() {
		if (!this.connection?.connected) return;
		let e = this.currentState(), t = Date.now(), n = t - this.lastFull >= rr, r = {};
		for (let t of [
			"view",
			"sightings",
			"hp",
			"camps"
		]) (n || !lt(e[t], this.lastSent[t])) && (r[t] = e[t]);
		Object.keys(r).length && (n && (this.lastFull = t), this.lastSent = {
			...this.lastSent,
			...r
		}, this.send(r));
	}
	sendFullStateSoon() {
		this.fullStateTimer ||= setTimeout(() => {
			this.fullStateTimer = void 0, this.lastFull = 0, this.tick(), this.sendAccounts(!0), this.sendKillLog();
		}, 200 + Math.random() * 800);
	}
	sendAccounts(e) {
		if (!this.connection?.connected || !this.flags.shareAccounts || !this.localAccounts) return;
		let t = this.flags.shareAccountDetails, n = e ? this.outbox.all(this.localAccounts, t) : this.outbox.changed(this.localAccounts, t);
		for (let e of s(n)) this.send({ accounts: e });
	}
	sendKillLog() {
		if (!this.connection?.connected || !this.flags.shareKills) return;
		let e = Date.now(), t = (this.providers.autoMarker?.getRecentKills?.() ?? []).slice(0, I.killLog).map((t) => ({
			...t,
			ago: Math.max(0, e - t.at)
		}));
		t.length && this.send({ killLog: t });
	}
	sendChat(e) {
		let t = e.trim();
		if (!t) return "Type a message first.";
		if (t.length > I.chat) return `Messages are at most ${I.chat} characters.`;
		if (!this.connection?.connected) return this.setupHint || "Not connected to your alliance. Check Ally Link’s sidebar.";
		this.send({ chat: [{ text: t }] }), this.chat?.receive({
			author: this.characterName || "You",
			message: t,
			own: !0
		});
	}
	send(e, t = this.characterName) {
		let n = this.connection, r = this.keys;
		if (!n?.connected || !r) return;
		let i = {
			v: 1,
			from: this.peerId,
			seq: ++this.seq,
			name: t || void 0,
			...e
		};
		this.outgoing = this.outgoing.then(async () => {
			let e = await M(r.key, i);
			e.byteLength <= ar ? n.send(e) : console.warn("Ally Link message too large to send", e.byteLength);
		}).catch((e) => console.error("Ally Link could not send", e));
	}
	receive(e, t) {
		this.incoming = this.incoming.then(async () => {
			let n = ct(await ee(e.key, t));
			n && this.running && this.keys === e && this.apply(n);
		}).catch((e) => console.error("Ally Link could not read a message", e));
	}
	apply(e) {
		if (e.from === this.peerId) return;
		let t = Date.now(), n = this.peers.get(e.from);
		if (n && e.seq <= n.seq) return;
		n || (n = {
			id: e.from,
			name: "",
			seq: -1,
			seen: t
		}, this.peers.set(n.id, n)), n.seq = e.seq, n.seen = t;
		let r = !!e.name && e.name !== n.name;
		e.name && (n.name = e.name), e.view !== void 0 && (n.view = e.view ?? void 0), e.sightings !== void 0 && (n.sightings = e.sightings ?? void 0), e.hp !== void 0 && (n.hp = e.hp ?? void 0), e.camps !== void 0 && (n.camps = e.camps ?? void 0), (e.camps !== void 0 || r) && this.showCamps(n);
		let i = n.name || "Ally", a = this.providers.map;
		if ((e.view !== void 0 || e.sightings !== void 0 || e.name) && this.showOnMap(n), this.flags.showPings) for (let t of e.pings ?? []) this.drawable(t.area, t.realm) && a?.addMapPing?.({
			area: t.area,
			point: {
				x: t.x,
				y: t.y
			},
			name: i,
			realm: t.realm
		});
		if (this.flags.showDetections) for (let t of e.detects ?? []) this.drawable(t.area, t.realm) && a?.addMapDetection?.({
			...t,
			by: i
		});
		for (let t of e.alerts ?? []) this.allyAlert(n, t);
		if (this.flags.showDeaths) for (let t of e.deaths ?? []) this.allyDied(n, t);
		for (let t of e.acks ?? []) t.to === this.peerId && this.acknowledged(i, t.id);
		for (let n of e.kills ?? []) this.killNoticed(i, n, t);
		let o = [...(e.kills ?? []).map((e) => ({
			...e,
			at: P(e, t),
			by: [i]
		})), ...(e.killLog ?? []).map((e) => ({
			...e,
			at: t - (e.ago ?? 0),
			by: e.by.length ? e.by : [i]
		}))].map(({ ago: e, ...t }) => t);
		o.length && this.providers.autoMarker?.addAllyKills?.(o);
		for (let { text: t } of e.chat ?? []) this.chat?.receive({
			author: i,
			message: t,
			unread: this.flags.chatIndicator
		});
		e.accounts?.length && this.flags.receiveAccounts && this.providers.champions?.mergeSharedAccounts(e.accounts).catch((e) => {
			console.error("Ally Link could not merge accounts", e);
		}), e.hello && this.sendFullStateSoon(), this.publishAllies();
	}
	showOnMap(e) {
		let t = this.providers.map?.setMapPeer;
		if (!t) return;
		let n = e.view?.area ?? e.sightings?.area, r = e.view?.realm ?? e.sightings?.realm, i = this.flags.showAllies && e.view?.area === n ? e.view?.position : void 0, a = this.flags.showSightings && e.sightings && e.sightings.area === n && (e.sightings.realm === r || this.crossRealm(n)) ? e.sightings.list.map(({ id: e, kind: t, name: n, color: r, x: i, y: a, edge: o }) => ({
			...e === void 0 ? {} : { id: e },
			kind: t,
			name: n,
			color: r,
			point: {
				x: i,
				y: a
			},
			...o ? { edge: o } : {}
		})) : void 0;
		if (!n || !this.drawable(n, r) || !e.name || !i && !a?.length) return t(e.id, void 0);
		t(e.id, {
			name: e.name,
			area: n,
			...r ? { realm: r } : {},
			...e.view?.color ? { nameColor: e.view.color } : {},
			...e.view?.id === void 0 ? {} : { id: e.view.id },
			...i ? { position: i } : {},
			...a ? { sightings: a } : {}
		});
	}
	showCamps(e) {
		this.providers.autoMarker?.setAllyCamps?.(e.id, this.flags.showCamps && e.camps ? {
			name: e.name || "An ally",
			camps: e.camps
		} : void 0);
	}
	crossRealm(e) {
		return !!e && !!this.providers.map?.isCrossRealmArea?.(e);
	}
	drawable(e, t) {
		return !!t || this.crossRealm(e);
	}
	dropPeer(e, t = !0) {
		this.peers.delete(e) && (this.providers.map?.setMapPeer?.(e, void 0), this.providers.autoMarker?.setAllyCamps?.(e, void 0), t && this.publishAllies());
	}
	expirePeers() {
		let e = Date.now();
		for (let t of [...this.peers.values()]) e - t.seen > ir && this.dropPeer(t.id, !1);
		this.publishAllies();
	}
	publishAllies() {
		let e = [...this.peers.values()].filter((e) => e.name);
		this.allies = e.map((e) => ({
			id: e.id,
			name: e.name,
			area: e.view?.area ?? e.sightings?.area,
			realm: e.view?.realm ?? e.sightings?.realm,
			crossRealm: this.crossRealm(e.view?.area ?? e.sightings?.area),
			located: !!e.view?.position,
			sightings: e.sightings?.list.length,
			hp: e.hp && {
				current: e.hp.current,
				max: e.hp.max
			},
			seen: e.seen
		})).sort((e, t) => e.name.localeCompare(t.name)), this.allyHp = e.flatMap((e) => e.hp ? [{
			...e.hp,
			name: e.name,
			at: e.seen
		}] : []);
	}
	installHpLabels() {
		let e = this.utils;
		e.nameLabels?.register && e.nameLabels.register((t) => {
			if (!this.flags.showHp || !this.allyHp.length) return [];
			let n = e.names.plainName(e.session.getSnapshot().playerName).toLowerCase();
			return oe(t, this.allyHp, {
				above: this.flags.hpAbove,
				shareLine: this.flags.hpShareLine,
				alignment: this.hpAlignment,
				color: this.hpColor
			}, e.names.plainName, n, Date.now());
		});
	}
	killNoticed(e, n, i) {
		let { notice: a, fresh: o, improved: s } = this.notices.note(n, P(n, i), e);
		if (a.own || !o && !s) return;
		let c = ae(a.by, a.kill);
		if (!o) {
			this.recentKills = this.recentKills.map((e) => e.id === a.id ? {
				...e,
				text: c
			} : e), a.toast && r.sidebar.toastVisible(a.toast) && r.sidebar.toastUpdate(a.toast, { title: c });
			return;
		}
		this.recentKills = [{
			id: a.id,
			text: c,
			at: a.diedAt
		}, ...this.recentKills].slice(0, 5);
		let l = this.killNotice;
		if ((l === "Toast" || l === "Both") && (a.toast = r.sidebar.toast({
			type: "info",
			title: c,
			duration: 6e3
		})), l === "In-game notification" || l === "Both") {
			this.clearNotification();
			let { dispose: e } = this.utils.text.display({
				id: t.TextId.Notification,
				text: c,
				intent: "notification"
			}), n = setTimeout(() => this.clearNotification(), 4e3);
			this.notification = {
				dispose: e,
				timer: n
			};
		}
	}
	alertKeyDown(e) {
		let t = this.alertShortcut;
		t && en(e, t) && (this.utils.helpers.isEditableTarget(e, document.activeElement) || (e.preventDefault(), e.stopPropagation(), e.repeat || this.toggleAlert()));
	}
	toggleAlert() {
		if (this.sentAlert?.timer) return this.cancelAlert();
		if (!this.connection?.connected) return void r.sidebar.toast({
			type: "warning",
			title: "Not connected to your alliance",
			description: "Your alert was not sent."
		});
		let e = crypto.randomUUID(), t = this.mapSnapshot?.area?.name, n = this.ownRealm, i = {
			id: e,
			...t ? { area: t } : {},
			...n ? { realm: n } : {}
		};
		this.send({ alerts: [i] }), this.sentAlert?.ackToast && r.sidebar.toastDismiss(this.sentAlert.ackToast);
		let a = this.alertSeconds * 1e3;
		this.sentAlert = {
			id: e,
			acks: [],
			timer: setTimeout(() => this.alertEnded(e), a),
			toast: r.sidebar.toast({
				type: "warning",
				title: "Your alliance was alerted",
				description: `${d(i)} Press ${this.alertKeyName} again to cancel.`,
				duration: a
			})
		}, this.alertActive = !0;
	}
	cancelAlert() {
		let e = this.sentAlert;
		if (e) {
			clearTimeout(e.timer), this.send({ alerts: [{
				id: e.id,
				cancel: !0
			}] });
			for (let t of [e.toast, e.ackToast]) t && r.sidebar.toastDismiss(t);
			this.sentAlert = void 0, this.alertActive = !1, r.sidebar.toast({
				type: "info",
				title: "Your alert was cancelled",
				duration: 4e3
			});
		}
	}
	alertEnded(e) {
		this.sentAlert?.id === e && (this.sentAlert.timer = void 0, this.alertActive = !1);
	}
	acknowledged(e, t) {
		let n = this.sentAlert;
		n?.id !== t || n.acks.includes(e) || (n.acks = [...n.acks, e], n.ackToast && r.sidebar.toastDismiss(n.ackToast), n.ackToast = r.sidebar.toast({
			type: "success",
			title: "Your alert was acknowledged",
			description: `By ${f(n.acks)}.`,
			duration: Math.max(15e3, this.alertSeconds * 1e3)
		}));
	}
	allyAlert(e, t) {
		let n = `${e.id}:${t.id}`, i = e.name || "An ally", a = this.allyAlerts.get(n);
		if (t.cancel) {
			if (!a) return;
			this.dropAllyAlert(n), r.sidebar.toast({
				type: "info",
				title: `${i} cancelled their alert`,
				duration: 5e3
			});
			return;
		}
		if (a) return;
		let o = {
			label: "Acknowledge",
			onClick: () => {
				this.send({ acks: [{
					id: t.id,
					to: e.id
				}] }), this.dropAllyAlert(n);
			}
		}, s = this.providers.map, c = t.area, u = c && s?.previewMapArea ? {
			label: "View",
			dismiss: !1,
			onClick: () => s.previewMapArea?.(c, t.realm)
		} : void 0, d = this.alertSeconds * 1e3, f = r.sidebar.toast({
			type: "error",
			title: l(i, t),
			duration: d,
			action: o,
			meta: { actions: u ? [u, o] : [o] }
		});
		this.allyAlerts.set(n, {
			toast: f,
			name: i,
			timer: setTimeout(() => this.allyAlerts.delete(n), d)
		});
	}
	allyDied(e, t) {
		let n = e.name || "An ally", i = this.providers.map;
		e.name && this.drawable(t.area, t.realm) && i?.addMapDeath?.({
			area: t.area,
			point: {
				x: t.x,
				y: t.y
			},
			name: e.name,
			realm: t.realm
		});
		let a = i?.previewMapArea ? {
			label: "View",
			onClick: () => i.previewMapArea?.(t.area, t.realm)
		} : void 0;
		r.sidebar.toast({
			type: "error",
			title: u(n, t),
			duration: this.alertSeconds * 1e3,
			...a ? {
				action: a,
				meta: { actions: [a] }
			} : {}
		});
	}
	dropAllyAlert(e) {
		let t = this.allyAlerts.get(e);
		t && (clearTimeout(t.timer), r.sidebar.toastDismiss(t.toast), this.allyAlerts.delete(e));
	}
	clearAlerts() {
		clearTimeout(this.sentAlert?.timer), this.sentAlert = void 0, this.alertActive = !1;
		for (let e of [...this.allyAlerts.keys()]) this.dropAllyAlert(e);
	}
	clearNotification() {
		this.notification &&= (clearTimeout(this.notification.timer), this.notification.dispose?.(), void 0);
	}
};
$.translations({
	en: {
		display_name: "Ally Link",
		description: "Share your map, pings, detect readings, deaths, HP, boss kills and ally list with your alliance."
	},
	es: {
		display_name: "Ally Link",
		description: "Comparte tu mapa, marcas, lecturas de detección, vida, jefes abatidos y lista de aliados con tu alianza."
	},
	"pt-BR": {
		display_name: "Ally Link",
		description: "Compartilhe seu mapa, marcações, leituras de detecção, vida, chefes abatidos e lista de aliados com sua aliança."
	}
});
export { $ as AllyLinkPlugin, $ as default };
