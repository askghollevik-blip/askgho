// Phone shell for Zoomies: view stack, touch input, and phone-native menus around the watch code.
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const LOGICAL = 454;
  const t = (e, n) => (globalThis.L ? L.t(e, n) : e);

  const App = {
    stack: [],
    dirty: true,
    app: null,
    dc: null,
    capture: null,
    busy: 0,

    start() {
      this.setupCanvas();
      this.setupInput();
      this.boot();
      const loop = () => {
        if (this.dirty) { this.dirty = false; this.draw(); }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
      document.addEventListener('visibilitychange', () => {
        const top = this.top();
        if (!top) return;
        if (document.hidden) { safe(() => top.view.onHide()); safe(() => G.save()); }
        else { safe(() => top.view.onShow()); this.chrome(); this.dirty = true; }
      });
      window.addEventListener('pagehide', () => safe(() => G.save()));
    },

    boot() {
      this.app = new DogApp();
      let init;
      try { init = this.app.getInitialView(); }
      catch (e) { console.error(e); showError(e); return; }
      this.push(init[0], init[1]);
    },

    restart() {
      for (const e of this.stack) safe(() => e.view.onHide());
      this.stack = [];
      G.dog = null; G.toasts = []; G.cards = []; G.levelUp = false; L.en = null;
      if (globalThis.Moments && Moments.clear) safe(() => Moments.clear());
      this.boot();
    },

    top() { return this.stack[this.stack.length - 1]; },

    push(v, d) {
      const prev = this.top();
      if (prev) safe(() => prev.view.onHide());
      this.stack.push({ view: v, delegate: d });
      safe(() => v.onLayout(this.dc));
      safe(() => v.onShow());
      this.dirty = true;
      this.chrome();
    },

    pop() {
      const e = this.stack.pop();
      if (e) safe(() => e.view.onHide());
      if (!this.stack.length) { this.restart(); return; }
      const top = this.top();
      safe(() => top.view.onLayout(this.dc));
      safe(() => top.view.onShow());
      this.dirty = true;
      this.chrome();
    },

    switchTo(v, d) {
      const e = this.stack.pop();
      if (e) safe(() => e.view.onHide());
      this.push(v, d);
    },

    // ---------- canvas
    setupCanvas() {
      const c = $('#screen');
      const ctx = c.getContext('2d');
      this.canvas = c;
      this.ctx = ctx;
      this.dc = new Dc(ctx, LOGICAL, LOGICAL);
      const resize = () => {
        const css = c.getBoundingClientRect().width || 360;
        const dpr = Math.min(window.devicePixelRatio || 1, 3);
        c.width = Math.round(css * dpr);
        c.height = Math.round(css * dpr);
        this.scale = c.width / LOGICAL;
        this.dirty = true;
      };
      this.resize = resize;
      new ResizeObserver(resize).observe(c);
      resize();
    },

    draw() {
      const top = this.top();
      if (!top || isSheetView(top.view)) return;
      const ctx = this.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
      try { top.view.onUpdate(this.dc); } catch (e) { console.error(e); showError(e); }
      this.dc.clearClip();
      if (top.view instanceof MainView) this.refreshTiles();
    },

    // ---------- input
    setupInput() {
      const c = $('#screen');
      let sx = 0, sy = 0, st = 0, down = false;
      c.addEventListener('pointerdown', e => { down = true; sx = e.clientX; sy = e.clientY; st = Date.now(); });
      c.addEventListener('pointerup', e => {
        if (!down) return; down = false;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        const r = c.getBoundingClientRect();
        if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx)) { this.swipe(dy < 0 ? WatchUi.SWIPE_UP : WatchUi.SWIPE_DOWN); return; }
        if (dx > 70 && Math.abs(dx) > Math.abs(dy)) { this.swipe(WatchUi.SWIPE_RIGHT); return; }
        if (dx < -70 && Math.abs(dx) > Math.abs(dy)) { this.swipe(WatchUi.SWIPE_LEFT); return; }
        const x = (e.clientX - r.left) / r.width * LOGICAL, y = (e.clientY - r.top) / r.height * LOGICAL;
        this.tap(x, y);
      });
      c.addEventListener('pointercancel', () => { down = false; });
      c.addEventListener('contextmenu', e => e.preventDefault());
    },

    act(fn) {
      try { fn(); } catch (e) { console.error(e); showError(e); }
      // A menu opened by a main-screen button closes again once the action is done.
      while (this.top() && this.top().transient) this.pop();
      this.dirty = true;
      this.chrome();
    },

    tap(x, y) {
      const top = this.top(); if (!top) return;
      const d = top.delegate;
      this.act(() => {
        let done = false;
        if (d && d.onTap) done = d.onTap({ getCoordinates: () => [Math.round(x), Math.round(y)], getType: () => 0 });
        if (done !== true && d && d.onSelect) d.onSelect();
      });
    },

    key(k) {
      const top = this.top(); if (!top) return;
      const d = top.delegate;
      this.act(() => {
        if (d && d.onKey && d.onKey({ getKey: () => k, getType: () => 0 }) === true) return;
        if (k === WatchUi.KEY_ENTER && d.onSelect) d.onSelect();
        else if (k === WatchUi.KEY_ESC) { if (d.onBack) d.onBack(); else WatchUi.popView(0); }
        else if (k === WatchUi.KEY_UP && d.onPreviousPage) d.onPreviousPage();
        else if (k === WatchUi.KEY_DOWN && d.onNextPage) d.onNextPage();
        else if (k === WatchUi.KEY_MENU && d.onMenu) d.onMenu();
      });
    },

    swipe(dir) {
      const top = this.top(); if (!top) return;
      const d = top.delegate;
      this.act(() => {
        if (d && d.onSwipe && d.onSwipe({ getDirection: () => dir }) === true) return;
        if (dir === WatchUi.SWIPE_UP && d.onNextPage) d.onNextPage();
        else if (dir === WatchUi.SWIPE_DOWN && d.onPreviousPage) d.onPreviousPage();
        else if (dir === WatchUi.SWIPE_RIGHT) { if (!(top.view instanceof MainView)) { if (d.onBack) d.onBack(); else WatchUi.popView(0); } }
      });
    },

    // ---------- the controls under the screen
    chrome() {
      const top = this.top();
      if (!top) return;
      const v = top.view;
      const main = $('#main');
      const sheet = $('#sheet');
      const ctl = $('#controls');
      document.documentElement.lang = L.isEn() ? 'en' : 'nb';
      if (v instanceof WatchUi.Confirmation) { this.confirm(top); return; }
      $('#dialog').hidden = true;
      if (v instanceof DogMenuView) { this.menuSheet(top); main.hidden = true; sheet.hidden = false; return; }
      if (v instanceof NameView) { this.nameSheet(top); main.hidden = true; sheet.hidden = false; return; }
      sheet.hidden = true;
      main.hidden = false;
      if (this.resize) requestAnimationFrame(this.resize);
      if (v instanceof MainView) { this.tiles(); return; }
      if (v instanceof WalkView) {
        ctl.className = 'controls walk';
        ctl.innerHTML = '';
        ctl.append(
          btn(t('Pause / finish', 'Pause / avslutt'), 'wide primary', () => this.key(WatchUi.KEY_ENTER)),
          note(t('Keep the app open while you walk. The phone only tracks the distance while Zoomies is on screen. The time always counts.',
                 'Ha appen åpen mens du går. Telefonen måler bare distansen mens Zoomies er på skjermen. Tiden teller uansett.')));
        return;
      }
      ctl.className = 'controls pad';
      ctl.innerHTML = '';
      ctl.append(
        btn('‹ ' + t('Back', 'Tilbake'), 'back', () => this.key(WatchUi.KEY_ESC)),
        btn('▲', 'arrow', () => this.key(WatchUi.KEY_UP), t('Up', 'Opp')),
        btn('OK', 'ok primary', () => this.key(WatchUi.KEY_ENTER)),
        btn('▼', 'arrow', () => this.key(WatchUi.KEY_DOWN), t('Down', 'Ned')),
        note(t('Tap the screen, or swipe up and down.', 'Trykk på skjermen, eller sveip opp og ned.')));
    },

    mainView() { for (let i = this.stack.length - 1; i >= 0; i--) if (this.stack[i].view instanceof MainView) return this.stack[i].view; return null; },

    // Builds the real action menu without showing it, so the buttons always match the watch menu.
    actionItems() {
      const mv = this.mainView();
      if (!mv || !G.dog) return [];
      this.capture = {};
      try { Menus.openActions(mv); } catch (e) { console.error(e); }
      const cap = this.capture; this.capture = null;
      return cap.menu ? cap.menu.items : [];
    },

    TILE_IDS: ['feed', 'pet', 'play', 'walk', 'games', 'wash', 'chal', 'shop'],

    tiles() {
      const ctl = $('#controls');
      ctl.className = 'controls grid';
      ctl.innerHTML = '';
      const items = this.actionItems();
      this.tileEls = {};
      for (const id of this.TILE_IDS) {
        const it = items.find(x => x.getId() === id);
        if (!it) continue;
        const el = tile(it, () => this.quick(id));
        this.tileEls[id] = el;
        ctl.append(el);
      }
      const more = document.createElement('button');
      more.className = 'tile more';
      more.innerHTML = `<span class="dots">•••</span><span class="lab">${esc(t('More', 'Mer'))}</span><span class="sub">${esc(t('Report, stats, settings', 'Rapport, statistikk, innstillinger'))}</span>`;
      more.onclick = () => this.act(() => {
        Menus.openActions(this.mainView());
        const top = this.top();
        if (top && top.view instanceof DogMenuView) top.view.items = top.view.items.filter(i => !this.TILE_IDS.includes(i.getId()));
        this.chrome();
      });
      ctl.append(more);
      this.lastTiles = Date.now();
    },

    refreshTiles() {
      if (!this.tileEls || Date.now() - this.lastTiles < 1500) return;
      this.lastTiles = Date.now();
      const items = this.actionItems();
      for (const it of items) {
        const el = this.tileEls[it.getId()];
        if (el) { const s = el.querySelector('.sub'); const txt = it.sub == null ? '' : String(it.sub); if (s.textContent !== txt) s.textContent = txt; }
      }
    },

    // A tile does exactly what picking the same line in the watch menu does.
    quick(id) {
      this.act(() => {
        const mv = this.mainView();
        Menus.openActions(mv);
        const entry = this.top();
        if (!(entry.view instanceof DogMenuView)) return;
        entry.transient = true;
        const idx = entry.view.findItemById(id);
        const it = entry.view.getItem(idx);
        entry.delegate.handler.onSelect(it);
      });
    },

    menuSheet(entry) {
      const m = entry.view;
      const sheet = $('#sheet');
      sheet.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'sheet-head';
      const back = btn('‹', 'icon-back', () => this.act(() => entry.delegate.handler.onBack()), t('Back', 'Tilbake'));
      const h = document.createElement('h1');
      h.textContent = m.title;
      head.append(back, h);
      const list = document.createElement('div');
      list.className = 'list';
      m.items.forEach((it, i) => {
        const row = document.createElement('button');
        row.className = 'row';
        row.append(iconCanvas(it, 48));
        const txt = document.createElement('span');
        txt.className = 'txt';
        txt.innerHTML = `<span class="lab">${esc(it.label)}</span>` + (it.sub != null && String(it.sub).length ? `<span class="sub">${esc(it.sub)}</span>` : '');
        row.append(txt);
        row.onclick = () => this.act(() => { m.focus = i; entry.delegate.handler.onSelect(it); });
        list.append(row);
      });
      sheet.append(head, list);
      if (entry.scrollKey !== m) { sheet.scrollTop = 0; entry.scrollKey = m; }
    },

    nameSheet(entry) {
      const v = entry.view;
      const sheet = $('#sheet');
      sheet.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'sheet-head';
      const h = document.createElement('h1');
      h.textContent = t('Name your dog', 'Gi hunden et navn');
      head.append(btn('‹', 'icon-back', () => this.act(() => WatchUi.popView(0)), t('Back', 'Tilbake')), h);
      const box = document.createElement('div');
      box.className = 'namebox';
      const p = document.createElement('p');
      p.textContent = Breeds.name(v.breed);
      const input = document.createElement('input');
      input.type = 'text'; input.maxLength = v.MAX_LEN; input.autocomplete = 'off'; input.autocapitalize = 'words';
      input.setAttribute('enterkeyhint', 'done');
      input.placeholder = t('Name', 'Navn');
      const clean = s => { s = s.replace(/[^\p{L}\- ]/gu, '').replace(/\s+/g, ' ').trimStart().slice(0, v.MAX_LEN); return s ? s[0].toUpperCase() + s.slice(1) : s; };
      const ok = btn(t('Bring them home', 'Ta med hjem'), 'wide primary', () => {
        const name = clean(input.value).trim();
        if (!name) { input.focus(); return; }
        this.act(() => Menus.adopt(v.breed, name));
      });
      const dice = btn('🎲 ' + t('Suggest a name', 'Foreslå et navn'), 'wide', () => {
        let i = Math.floor(Math.random() * v.IDEAS.length);
        if (i === v.lastIdea) i = (i + 1) % v.IDEAS.length;
        v.lastIdea = i;
        input.value = v.IDEAS[i];
      });
      input.addEventListener('input', () => { const c = clean(input.value); if (c !== input.value) input.value = c; });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') ok.click(); });
      const pic = document.createElement('canvas');
      pic.className = 'namepic';
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      pic.width = pic.height = Math.round(180 * dpr);
      const pctx = pic.getContext('2d');
      pctx.setTransform(pic.width / 454, 0, 0, pic.width / 454, 0, 0);
      safe(() => {
        const pdc = new Dc(pctx, 454, 454);
        Ui.drawBackdrop(pdc, 454, 454, 320, 0);
        DogArt.collar = 0; DogArt.bed = 0; DogArt.fat = 0; DogArt.dirt = 0;
        DogArt.draw(pdc, 227, 330, 454 * 0.2, v.breed, 0, DogArt.SIT, DogArt.FACE_HAPPY, 0, 3);
      });
      box.append(pic, p, input, dice, ok);
      sheet.append(head, box);
    },

    confirm(entry) {
      const dlg = $('#dialog');
      dlg.hidden = false;
      dlg.innerHTML = '';
      const card = document.createElement('div');
      card.className = 'card';
      const p = document.createElement('p');
      p.textContent = entry.view.message;
      const answer = yes => this.act(() => { WatchUi.popView(0); entry.delegate.onResponse(yes ? WatchUi.CONFIRM_YES : WatchUi.CONFIRM_NO); });
      const row = document.createElement('div');
      row.className = 'dlg-row';
      row.append(btn(t('No', 'Nei'), '', () => answer(false)), btn(t('Yes', 'Ja'), 'danger', () => answer(true)));
      card.append(p, row);
      dlg.append(card);
    },

    walkLock(on) {
      try {
        if (on && 'wakeLock' in navigator) navigator.wakeLock.request('screen').then(l => { this.lock = l; }).catch(() => {});
        else if (!on && this.lock) { this.lock.release(); this.lock = null; }
      } catch (e) {}
    },

    gpsError(err) {
      if (this.gpsWarned) return;
      this.gpsWarned = true;
      G.toast(t('No GPS right now, so only the time counts. On iPhone, allow location for Safari or Zoomies under Settings > Privacy > Location Services.',
                'Ingen GPS akkurat nå, så bare tiden teller. På iPhone kan du gi Safari eller Zoomies tilgang under Innstillinger > Personvern > Stedstjenester.'));
    },
  };
  globalThis.App = App;

  function isSheetView(v) { return v instanceof DogMenuView || v instanceof NameView; }
  function safe(fn) { try { return fn(); } catch (e) { console.error(e); } }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function btn(label, cls, fn, aria) {
    const b = document.createElement('button');
    b.className = 'btn ' + (cls || '');
    b.textContent = label;
    if (aria) b.setAttribute('aria-label', aria);
    b.onclick = fn;
    return b;
  }
  function note(text) { const p = document.createElement('p'); p.className = 'note'; p.textContent = text; return p; }
  function iconCanvas(it, size) {
    const c = document.createElement('canvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    c.width = c.height = Math.round(size * dpr);
    c.style.width = c.style.height = size + 'px';
    c.className = 'ico';
    const ctx = c.getContext('2d');
    const L0 = 64;
    ctx.setTransform(c.width / L0, 0, 0, c.width / L0, 0, 0);
    const dc = new Dc(ctx, L0, L0);
    dc.setColor(0x2A3C66, -1); dc.fillCircle(32, 32, 30);
    dc.setColor(it.color, -1); dc.setPenWidth(2.5); dc.drawCircle(32, 32, 29); dc.setPenWidth(1);
    try { it.drawIcon(dc, 32, 32, 30 * 0.6, it.color); } catch (e) { console.error(e); }
    return c;
  }
  function tile(it, fn) {
    const b = document.createElement('button');
    b.className = 'tile';
    b.append(iconCanvas(it, 40));
    const lab = document.createElement('span'); lab.className = 'lab'; lab.textContent = it.label;
    const sub = document.createElement('span'); sub.className = 'sub'; sub.textContent = it.sub == null ? '' : String(it.sub);
    b.append(lab, sub);
    b.onclick = fn;
    return b;
  }
  let errShown = false;
  function showError(e) {
    if (errShown) return; errShown = true;
    const d = $('#err');
    if (d) { d.hidden = false; d.textContent = 'Oops: ' + (e && e.message ? e.message : e); setTimeout(() => { d.hidden = true; errShown = false; }, 5000); }
  }

  // ---------- phone adjustments on top of the watch code
  function patch() {
    // Menus are captured (main-screen buttons) or shown as phone lists.
    DogMenu.push = function (m, handler, anim) {
      if (App.capture) { App.capture.menu = m; App.capture.handler = handler; return; }
      WatchUi.pushView(m, new DogMenuDelegate(m, handler), anim);
    };
    // No background reminders in a web app: hide that setting.
    const openSettings = Menus.openSettings;
    Menus.openSettings = function () {
      openSettings();
      const top = App.top();
      if (top && top.view instanceof DogMenuView) top.view.items = top.view.items.filter(i => i.getId() !== 'notify');
      App.chrome();
    };
    // A phone can't count steps from a web page, so the step goal never shows up as a challenge.
    const weight = Challenges.weight;
    Challenges.weight = function (dog, c) { return c === Challenges.STEPS ? 0 : weight(dog, c); };
    // Rain bonus and steps are watch-only.
    Exercise.isRaining = function () { return false; };
  }

  window.addEventListener('DOMContentLoaded', () => { patch(); App.start(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
