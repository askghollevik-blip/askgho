// Toybox shim: runs the transpiled Zoomies watch code in a browser.
(function () {
  'use strict';
  const G_ = globalThis;
  const def = (proto, name, fn) => Object.defineProperty(proto, name, { value: fn, writable: true, configurable: true, enumerable: false });

  // ---------- Lang helpers
  G_.__div = function (a, b) {
    if (Number.isInteger(a) && Number.isInteger(b)) { if (b === 0) return 0; return Math.trunc(a / b); }
    return a / b;
  };
  G_.__len = function (s) { return s == null ? 0 : s.length; };
  G_.__newArr = function (n) { return new Array(n).fill(null); };
  G_.__has = function (obj, name) {
    if (obj === G_.Toybox) return G_.Toybox[name] !== false && G_.Toybox[name] !== undefined;
    if (obj == null) return false;
    return obj[name] !== undefined && obj[name] !== null;
  };
  G_.__T = {
    Dictionary: { [Symbol.hasInstance]: x => x != null && typeof x === 'object' && !Array.isArray(x) && !(x instanceof MCObject) },
    Number: { [Symbol.hasInstance]: x => typeof x === 'number' && Number.isInteger(x) },
    Long: { [Symbol.hasInstance]: x => typeof x === 'number' && Number.isInteger(x) },
    Float: { [Symbol.hasInstance]: x => typeof x === 'number' },
    Double: { [Symbol.hasInstance]: x => typeof x === 'number' },
    String: { [Symbol.hasInstance]: x => typeof x === 'string' },
    Boolean: { [Symbol.hasInstance]: x => typeof x === 'boolean' },
    Method: { [Symbol.hasInstance]: x => typeof x === 'function' },
  };

  const NP = Number.prototype, SP = String.prototype, AP = Array.prototype, BP = Boolean.prototype;
  def(NP, 'toNumber', function () { return Math.trunc(this); });
  def(NP, 'toLong', function () { return Math.trunc(this); });
  def(NP, 'toFloat', function () { return Number(this); });
  def(NP, 'toDouble', function () { return Number(this); });
  def(NP, 'abs', function () { return Math.abs(this); });
  def(NP, 'equals', function (o) { return Number(this) === o; });
  def(NP, 'format', function (f) {
    const v = Number(this);
    const m = /^%(0?)(\d*)(?:\.(\d+))?([dfxXis])$/.exec(f);
    if (!m) return String(v);
    let s;
    if (m[4] === 'd' || m[4] === 'i') s = String(Math.trunc(v));
    else if (m[4] === 'f') s = v.toFixed(m[3] !== undefined ? Number(m[3]) : 6);
    else if (m[4] === 'x') s = Math.trunc(v).toString(16);
    else if (m[4] === 'X') s = Math.trunc(v).toString(16).toUpperCase();
    else s = String(v);
    const width = Number(m[2] || 0);
    while (s.length < width) s = (m[1] ? '0' : ' ') + s;
    return s;
  });
  def(SP, 'equals', function (o) { return String(this) === o; });
  def(SP, 'find', function (s) { const i = String(this).indexOf(s); return i < 0 ? null : i; });
  def(SP, 'toLower', function () { return String(this).toLowerCase(); });
  def(SP, 'toUpper', function () { return String(this).toUpperCase(); });
  def(SP, 'toNumber', function () { const n = parseInt(this, 10); return isNaN(n) ? null : n; });
  def(SP, 'toFloat', function () { const n = parseFloat(this); return isNaN(n) ? null : n; });
  def(SP, 'size', function () { return this.length; });
  def(SP, 'toCharArray', function () { return Array.from(String(this)); });
  const origSub = SP.substring;
  def(SP, 'substring', function (a, b) { return origSub.call(this, a == null ? 0 : a, b == null ? this.length : b); });
  def(BP, 'equals', function (o) { return Boolean(this) === o; });
  def(AP, 'size', function () { return this.length; });
  def(AP, 'add', function (x) { this.push(x); return this; });
  def(AP, 'addAll', function (x) { for (const v of x) this.push(v); return this; });
  def(AP, 'remove', function (x) { const i = this.indexOf(x); if (i >= 0) { this.splice(i, 1); return true; } return false; });
  def(AP, 'removeAll', function (x) { let r = false; let i; while ((i = this.indexOf(x)) >= 0) { this.splice(i, 1); r = true; } return r; });
  const origSlice = AP.slice;
  def(AP, 'slice', function (a, b) { return origSlice.call(this, a == null ? 0 : a, b == null ? this.length : b); });

  // ---------- Base classes
  class MCObject {
    constructor(...args) { this.__fields(); this.initialize(...args); }
    __fields() {}
    initialize() {}
    method(n) { const f = this[n].bind(this); return f; }
  }
  G_.MCObject = MCObject;

  class View extends MCObject {
    onLayout(dc) {}
    onShow() {}
    onHide() {}
    onUpdate(dc) {}
  }
  class InputDelegate extends MCObject {}
  class BehaviorDelegate extends InputDelegate {
    onBack() { WatchUi.popView(WatchUi.SLIDE_RIGHT); return true; }
  }
  class Menu2InputDelegate extends MCObject {
    onBack() { WatchUi.popView(WatchUi.SLIDE_RIGHT); }
    onSelect(item) {}
  }
  class ConfirmationDelegate extends MCObject {}
  class Confirmation extends View {
    initialize(msg) { this.message = msg; }
  }
  class AppBase extends MCObject {}
  class GlanceView extends View {}
  class ServiceDelegate extends MCObject {}
  const bases = { View, BehaviorDelegate, InputDelegate, Menu2InputDelegate, ConfirmationDelegate, AppBase, GlanceView, ServiceDelegate };
  G_.__base = function (name) { const k = name.split('.').pop(); if (!bases[k]) throw new Error('no base ' + name); return bases[k]; };

  // ---------- Graphics + canvas dc
  const Graphics = {
    COLOR_TRANSPARENT: -1, COLOR_WHITE: 0xFFFFFF, COLOR_BLACK: 0x000000, COLOR_RED: 0xFF0000, COLOR_GREEN: 0x00FF00,
    COLOR_BLUE: 0x00AAFF, COLOR_YELLOW: 0xFFAA00, COLOR_ORANGE: 0xFF5500, COLOR_LT_GRAY: 0xAAAAAA, COLOR_DK_GRAY: 0x555555,
    FONT_XTINY: 0, FONT_TINY: 1, FONT_SMALL: 2, FONT_MEDIUM: 3, FONT_LARGE: 4,
    FONT_NUMBER_MILD: 5, FONT_NUMBER_MEDIUM: 6, FONT_NUMBER_HOT: 7, FONT_NUMBER_THAI_HOT: 8,
    FONT_GLANCE: 9, FONT_GLANCE_NUMBER: 10,
    TEXT_JUSTIFY_RIGHT: 0, TEXT_JUSTIFY_CENTER: 1, TEXT_JUSTIFY_LEFT: 2, TEXT_JUSTIFY_VCENTER: 4,
    ARC_COUNTER_CLOCKWISE: 0, ARC_CLOCKWISE: 1,
  };
  G_.Graphics = Graphics;
  // [px size, line height, weight] at a 454 px wide screen
  const FONTS = [[27, 38, 600], [32, 47, 600], [37, 54, 700], [42, 60, 700], [50, 70, 700], [64, 70, 700], [84, 90, 700], [100, 110, 700], [120, 130, 700], [30, 38, 600], [40, 46, 700]];
  const FAMILY = "ui-rounded, 'SF Pro Rounded', -apple-system, system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
  const hex = c => '#' + ((c >>> 0) & 0xFFFFFF).toString(16).padStart(6, '0');

  class Dc {
    constructor(ctx, w, h) { this.ctx = ctx; this.w = w; this.h = h; this.fg = 0xFFFFFF; this.bg = 0; this.pen = 1; }
    getWidth() { return this.w; }
    getHeight() { return this.h; }
    setAntiAlias() {}
    setColor(fg, bg) { this.fg = fg; if (bg !== undefined) this.bg = bg; }
    setPenWidth(p) { this.pen = p; }
    clear() { const c = this.ctx; if (this.bg === -1) { c.clearRect(0, 0, this.w, this.h); return; } c.fillStyle = hex(this.bg); c.fillRect(0, 0, this.w, this.h); }
    _fill() { if (this.fg === -1) return false; this.ctx.fillStyle = hex(this.fg); return true; }
    _stroke() { if (this.fg === -1) return false; this.ctx.strokeStyle = hex(this.fg); this.ctx.lineWidth = this.pen; return true; }
    fillCircle(x, y, r) { if (!this._fill() || r <= 0) return; const c = this.ctx; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
    drawCircle(x, y, r) { if (!this._stroke()) return; const c = this.ctx; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, Math.PI * 2); c.stroke(); }
    fillEllipse(x, y, a, b) { if (!this._fill() || a <= 0 || b <= 0) return; const c = this.ctx; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, Math.PI * 2); c.fill(); }
    drawEllipse(x, y, a, b) { if (!this._stroke()) return; const c = this.ctx; c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), 0, 0, Math.PI * 2); c.stroke(); }
    fillRectangle(x, y, w, h) { if (!this._fill()) return; this.ctx.fillRect(x, y, w, h); }
    drawRectangle(x, y, w, h) { if (!this._stroke()) return; this.ctx.strokeRect(x, y, w, h); }
    _rr(x, y, w, h, r) { const c = this.ctx; r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    fillRoundedRectangle(x, y, w, h, r) { if (!this._fill() || w <= 0 || h <= 0) return; this._rr(x, y, w, h, r); this.ctx.fill(); }
    drawRoundedRectangle(x, y, w, h, r) { if (!this._stroke()) return; this._rr(x, y, w, h, r); this.ctx.stroke(); }
    fillPolygon(pts) { if (!this._fill() || !pts || pts.length < 2) return; const c = this.ctx; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fill(); }
    drawLine(x1, y1, x2, y2) { if (!this._stroke()) return; const c = this.ctx; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.lineCap = 'butt'; }
    drawPoint(x, y) { if (!this._fill()) return; this.ctx.fillRect(x, y, 1, 1); }
    drawArc(x, y, r, dir, a0, a1) {
      if (!this._stroke()) return; const c = this.ctx; c.lineCap = 'butt';
      c.beginPath(); c.arc(x, y, Math.max(0, r), -a0 * Math.PI / 180, -a1 * Math.PI / 180, dir === Graphics.ARC_COUNTER_CLOCKWISE); c.stroke();
    }
    _font(f) { const d = FONTS[f] || FONTS[0]; this.ctx.font = `${d[2]} ${d[0]}px ${FAMILY}`; return d; }
    getFontHeight(f) { return (FONTS[f] || FONTS[0])[1]; }
    getTextWidthInPixels(t, f) { this._font(f); return Math.ceil(this.ctx.measureText(String(t)).width); }
    getTextDimensions(t, f) { return [this.getTextWidthInPixels(t, f), this.getFontHeight(f)]; }
    drawText(x, y, f, t, just) {
      if (t == null) return;
      t = String(t);
      const d = this._font(f);
      const c = this.ctx;
      if (this.fg === -1) return;
      c.fillStyle = hex(this.fg);
      const j = just & 3;
      c.textAlign = j === 0 ? 'right' : (j === 1 ? 'center' : 'left');
      c.textBaseline = 'middle';
      const lines = t.split('\n');
      let yy = (just & 4) ? y - (lines.length - 1) * d[1] / 2 : y + d[1] / 2;
      for (const ln of lines) { c.fillText(ln, x, yy + 1); yy += d[1]; }
    }
    setClip(x, y, w, h) { const c = this.ctx; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); this._clip = true; }
    clearClip() { if (this._clip) { this.ctx.restore(); this._clip = false; } }
  }
  G_.Dc = Dc;

  // ---------- Time
  class Duration { constructor(s) { this.s = s; } value() { return this.s; } add(d) { return new Duration(this.s + d.value()); } }
  class Moment {
    constructor(s) { this.s = s; }
    value() { return this.s; }
    add(d) { return new Moment(this.s + d.value()); }
    subtract(m) { return m instanceof Moment ? new Duration(Math.abs(this.s - m.s)) : new Moment(this.s - m.value()); }
    compare(m) { return this.s - m.s; }
    greaterThan(m) { return this.s > m.s; }
    lessThan(m) { return this.s < m.s; }
  }
  const Gregorian = {
    info(m, fmt) {
      const d = new Date(m.value() * 1000);
      return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours(), min: d.getMinutes(), sec: d.getSeconds(), day_of_week: d.getDay() + 1 };
    },
    utcInfo(m, fmt) { const d = new Date(m.value() * 1000); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), min: d.getUTCMinutes(), sec: d.getUTCSeconds(), day_of_week: d.getUTCDay() + 1 }; },
    moment(o) { return new Moment(Math.floor(new Date(o.year, (o.month || 1) - 1, o.day || 1, o.hour || 0, o.minute || 0, o.second || 0).getTime() / 1000)); },
  };
  G_.__timeOffset = 0; // seconds, for testing
  G_.Time = {
    now() { return new Moment(Math.floor(Date.now() / 1000) + G_.__timeOffset); },
    today() { const d = new Date((Math.floor(Date.now() / 1000) + G_.__timeOffset) * 1000); d.setHours(0, 0, 0, 0); return new Moment(Math.floor(d.getTime() / 1000)); },
    Moment, Duration, Gregorian, FORMAT_SHORT: 0, FORMAT_MEDIUM: 1, FORMAT_LONG: 2,
  };
  G_.Gregorian = Gregorian;

  // ---------- Math (seeded rand like Toybox)
  let seed = (Date.now() & 0x7fffffff) || 1;
  G_.Math = Object.assign(Object.create(Math), {
    rand() { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return seed; },
    srand(s) { seed = (Math.trunc(s) & 0x7fffffff) || 1; },
    toRadians(d) { return d * Math.PI / 180; },
    toDegrees(r) { return r * 180 / Math.PI; },
  });

  // ---------- System
  const t0 = performance.now();
  G_.System = {
    LANGUAGE_NOB: 1, LANGUAGE_ENG: 2,
    getTimer() { return Math.floor(performance.now() - t0) + 100000; },
    getDeviceSettings() {
      const nb = /^(nb|no|nn)\b/i.test(navigator.language || '');
      return { screenWidth: 454, screenHeight: 454, screenShape: 1, isTouchScreen: true, systemLanguage: nb ? 1 : 2, is24Hour: true };
    },
    exit() { App.restart(); },
    println(s) { console.log(s); },
    getClockTime() { const d = new Date(); return { hour: d.getHours(), min: d.getMinutes(), sec: d.getSeconds() }; },
  };

  // ---------- Storage
  const PREFIX = 'zoomies:';
  const mem = {};
  let ls = null;
  try { ls = window.localStorage; ls.setItem(PREFIX + '_t', '1'); ls.removeItem(PREFIX + '_t'); } catch (e) { ls = null; }
  G_.__storageOk = !!ls;
  const raw = {
    get(k) { try { if (ls) return ls.getItem(k); } catch (e) {} return k in mem ? mem[k] : null; },
    set(k, v) { mem[k] = v; try { if (ls) ls.setItem(k, v); } catch (e) {} },
    del(k) { delete mem[k]; try { if (ls) ls.removeItem(k); } catch (e) {} },
    keys() { const s = new Set(Object.keys(mem)); try { if (ls) for (let i = 0; i < ls.length; i++) s.add(ls.key(i)); } catch (e) {} return [...s]; },
  };
  G_.Application = {
    AppBase,
    Storage: {
      getValue(k) { const v = raw.get(PREFIX + k); try { return v == null ? null : JSON.parse(v); } catch (e) { return null; } },
      setValue(k, v) { raw.set(PREFIX + k, JSON.stringify(v)); },
      deleteValue(k) { raw.del(PREFIX + k); },
      clearValues() { raw.keys().filter(k => k.startsWith(PREFIX)).forEach(k => raw.del(k)); },
    },
    getApp() { return App.app; },
  };

  // ---------- Timer
  class TTimer {
    start(cb, ms, rep) { this.stop(); this.id = rep ? setInterval(cb, ms) : setTimeout(cb, ms); this.rep = rep; }
    stop() { if (this.id != null) { (this.rep ? clearInterval : clearTimeout)(this.id); this.id = null; } }
  }
  G_.Timer = { Timer: TTimer };

  // ---------- Attention
  class VibeProfile { constructor(d, ms) { this.ms = ms; } }
  G_.Attention = { VibeProfile, vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p.map(x => x.ms)); } catch (e) {} } };

  // ---------- Position + activity recording (GPS walk)
  const rec = { session: null, dist: 0, last: null, timer: 0, since: 0 };
  function haversine(a, b) {
    const R = 6371000, toR = Math.PI / 180;
    const dLat = (b[0] - a[0]) * toR, dLon = (b[1] - a[1]) * toR;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * toR) * Math.cos(b[0] * toR) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }
  let watchId = null;
  G_.Position = {
    LOCATION_DISABLE: 0, LOCATION_ONE_SHOT: 1, LOCATION_CONTINUOUS: 2,
    QUALITY_NOT_AVAILABLE: 0, QUALITY_LAST_KNOWN: 1, QUALITY_POOR: 2, QUALITY_USABLE: 3, QUALITY_GOOD: 4,
    enableLocationEvents(type, cb) {
      if (watchId != null && navigator.geolocation) { navigator.geolocation.clearWatch(watchId); watchId = null; }
      if (type === 0 || !navigator.geolocation) return;
      watchId = navigator.geolocation.watchPosition(p => {
        const acc = p.coords.accuracy;
        const q = acc <= 20 ? 4 : (acc <= 60 ? 3 : 2);
        const deg = [p.coords.latitude, p.coords.longitude];
        if (rec.session && rec.session.recording && q >= 3) {
          if (rec.last) {
            const d = haversine(rec.last, deg);
            if (d > Math.max(3, acc * 0.5)) { rec.dist += d; rec.last = deg; }
          } else rec.last = deg;
        }
        try { cb({ accuracy: q, position: { toDegrees: () => deg } }); } catch (e) { console.error(e); }
        App.dirty = true;
      }, err => { App.gpsError(err); }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 30000 });
    },
  };
  class Session {
    constructor() { this.recording = false; rec.session = this; rec.dist = 0; rec.last = null; rec.timer = 0; }
    start() { if (!this.recording) { this.recording = true; rec.since = Date.now(); rec.last = null; App.walkLock(true); } }
    stop() { if (this.recording) { rec.timer += Date.now() - rec.since; this.recording = false; App.walkLock(false); } }
    isRecording() { return this.recording; }
    save() { this.stop(); rec.session = null; return true; }
    discard() { this.stop(); rec.session = null; return true; }
  }
  G_.ActivityRecording = { createSession(o) { return new Session(); } };
  G_.Activity = {
    SPORT_WALKING: 11, SPORT_RUNNING: 1, SPORT_HIKING: 17,
    getActivityInfo() {
      if (!rec.session) return null;
      const t = rec.timer + (rec.session.recording ? Date.now() - rec.since : 0);
      return { timerTime: t, elapsedDistance: rec.dist };
    },
  };
  G_.ActivityMonitor = { getInfo() { return { steps: null }; } };
  G_.Background = { registerForTemporalEvent() {}, exit() {} };
  G_.Toybox = {
    Attention: true, ActivityRecording: true, Position: true, Background: false, UserProfile: false, Weather: false,
    Notifications: false, ActivityMonitor: true, Activity: true,
  };

  // ---------- WatchUi with a view stack
  const WatchUi = {
    SLIDE_IMMEDIATE: 0, SLIDE_LEFT: 1, SLIDE_RIGHT: 2, SLIDE_DOWN: 3, SLIDE_UP: 4, SLIDE_BLINK: 5,
    KEY_ENTER: 4, KEY_ESC: 5, KEY_UP: 13, KEY_DOWN: 8, KEY_MENU: 7,
    SWIPE_UP: 0, SWIPE_RIGHT: 1, SWIPE_DOWN: 2, SWIPE_LEFT: 3,
    CONFIRM_NO: 0, CONFIRM_YES: 1,
    View, BehaviorDelegate, InputDelegate, Menu2InputDelegate, ConfirmationDelegate, Confirmation, GlanceView,
    pushView(v, d, anim) { App.push(v, d, anim); return true; },
    popView(anim) { App.pop(anim); },
    switchToView(v, d, anim) { App.switchTo(v, d, anim); return true; },
    requestUpdate() { App.dirty = true; },
  };
  G_.WatchUi = WatchUi;
})();
