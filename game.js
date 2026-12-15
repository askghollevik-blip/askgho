// Generated from the Zoomies watch source (Monkey C) by mc2js.js. Do not edit by hand.
var Achievements = globalThis.Achievements = globalThis.Achievements || ({});
var Breeds = globalThis.Breeds = globalThis.Breeds || ({});
var Care = globalThis.Care = globalThis.Care || ({});
var Challenges = globalThis.Challenges = globalThis.Challenges || ({});
var DogArt = globalThis.DogArt = globalThis.DogArt || ({});
var DogMenu = globalThis.DogMenu = globalThis.DogMenu || ({});
var Events = globalThis.Events = globalThis.Events || ({});
var Exercise = globalThis.Exercise = globalThis.Exercise || ({});
var G = globalThis.G = globalThis.G || ({});
var Games = globalThis.Games = globalThis.Games || ({});
var L = globalThis.L = globalThis.L || ({});
var Menus = globalThis.Menus = globalThis.Menus || ({});
var Moments = globalThis.Moments = globalThis.Moments || ({});
var Needs = globalThis.Needs = globalThis.Needs || ({});
var Progress = globalThis.Progress = globalThis.Progress || ({});
var Report = globalThis.Report = globalThis.Report || ({});
var Shop = globalThis.Shop = globalThis.Shop || ({});
var Snapshot = globalThis.Snapshot = globalThis.Snapshot || ({});
var Store = globalThis.Store = globalThis.Store || ({});
var Ui = globalThis.Ui = globalThis.Ui || ({});
class BreedSelectView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.index = 0;
    this.frame = 0;
    this.timer = null;
    this.intro = true;
  }
  initialize() {
    super.initialize();
  }
  onShow() {
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 150, true);
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
  }
  tick() {
    this.frame += 1;
    WatchUi.requestUpdate();
  }
  move(d) {
    this.intro = false;
    this.index = (this.index + d + Breeds.COUNT) % Breeds.COUNT;
    WatchUi.requestUpdate();
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    Ui.antiAlias(dc);
    var gy = (h * 0.50).toNumber();
    Ui.drawBackdrop(dc, w, h, gy, 0);
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    Ui.drawTitle(dc, this.intro ? L.t("Choose your dog", "Velg hunden din") : this.index + 1 + " / " + Breeds.COUNT, (h * 0.10).toNumber(), null, false);
    DogArt.draw(dc, __div(w, 2), gy, w * 0.09, this.index, 2, DogArt.SIT, DogArt.FACE_OK, this.frame, 2);
    var y = gy + (w * 0.02).toNumber();
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    y += Ui.drawTitle(dc, Breeds.name(this.index), y, null, true) + 2;
    var fh = dc.getFontHeight(Graphics.FONT_XTINY) - 6;
    var dr = w * 0.011 + 1;
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    dc.drawText((w * 0.42).toNumber(), y, Graphics.FONT_XTINY, L.t("Energy", "Energi"), Graphics.TEXT_JUSTIFY_RIGHT);
    Ui.drawDots(dc, w * 0.58, y + __div(fh, 2), Breeds.ENERGY[this.index], 5, dr, Ui.C_EX);
    y += fh;
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    dc.drawText((w * 0.42).toNumber(), y, Graphics.FONT_XTINY, L.t("Effort", "Innsats"), Graphics.TEXT_JUSTIFY_RIGHT);
    Ui.drawDots(dc, w * 0.58, y + __div(fh, 2), Breeds.DIFFICULTY[this.index], 5, dr, Ui.C_FOOD);
    y += fh;
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, y, Graphics.FONT_XTINY, Breeds.diffText(this.index), null);
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    var ax = (w * 0.06).toNumber();
    var ay = (h * 0.40).toNumber();
    dc.fillPolygon([[ax + 2, ay - 8], [ax + 11, ay - 20], [ax + 20, ay - 8]]);
    dc.fillPolygon([[ax + 2, ay + 8], [ax + 11, ay + 20], [ax + 20, ay + 8]]);
  }
}
globalThis.BreedSelectView = BreedSelectView;
class BreedSelectDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSwipe(evt) {
    var d = evt.getDirection();
    if (d == WatchUi.SWIPE_UP) {
      this.view.move(1);
      return true;
    }
    if (d == WatchUi.SWIPE_DOWN) {
      this.view.move(-1);
      return true;
    }
    return false;
  }
  onSelect() {
    var b = this.view.index;
    var v = new InfoView(Breeds.name(b), this.breedPages(b));
    v.setFooter(L.t("OK: choose", "OK: velg"));
    WatchUi.pushView(v, new InfoDelegate(v, b), WatchUi.SLIDE_LEFT);
    return true;
  }
  breedPages(b) {
    return [Breeds.personality(b), L.t("Exercise: ", "Mosjon: ") + Breeds.exText(b) + L.t(" a day\nBrain work: ", " om dagen\nHjernetrim: ") + Breeds.mindText(b), L.t("Food: ", "Mat: ") + Breeds.feedText(b) + L.t("\nSocial needs: ", "\nSosialt behov: ") + Breeds.socialText(b), L.t("Effort: ", "Innsats: ") + Breeds.diffText(b) + L.t(".\nEvery dog is unique. These are typical values.", ".\nHver hund er unik. Dette er typiske verdier.")];
  }
}
globalThis.BreedSelectDelegate = BreedSelectDelegate;
class CardsView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.cards = null;
    this.rehomed = null;
    this.page = 0;
  }
  initialize(c, r) {
    super.initialize();
    this.cards = c;
    this.rehomed = r;
  }
  next() {
    this.page += 1;
    if (this.page >= this.cards.size()) {
      G.cards = [];
      if (this.rehomed) {
        var bv = new BreedSelectView();
        WatchUi.switchToView(bv, new BreedSelectDelegate(bv), WatchUi.SLIDE_LEFT);
      } else {
        WatchUi.popView(WatchUi.SLIDE_DOWN);
      }
      return;
    }
    WatchUi.requestUpdate();
  }
  back() {
    if (this.page > 0) {
      this.page -= 1;
      WatchUi.requestUpdate();
    }
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    dc.setColor(Ui.CARD, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(__div(w, 2), __div(h, 2), (w * 0.46).toNumber());
    var c = this.cards[this.page];
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var ty = (h * 0.13).toNumber();
    var top = ty + Ui.drawTitle(dc, c[0], ty, null, true) + 6;
    Ui.drawWrapped(dc, c[1], Graphics.FONT_XTINY, __div(w, 2), top, w * 0.76, h * 0.58, Ui.TEXT);
    if (this.cards.size() > 1) {
      Ui.drawDots(dc, __div(w, 2), h * 0.9, this.page + 1, this.cards.size(), w * 0.009 + 1, Ui.MUTED);
    }
    dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, (h * 0.8).toNumber(), Graphics.FONT_XTINY, this.page == this.cards.size() - 1 ? L.t("OK", "OK") : L.t("OK: next", "OK: neste"), null);
  }
}
globalThis.CardsView = CardsView;
class CardsDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onSelect() {
    this.view.next();
    return true;
  }
  onNextPage() {
    this.view.next();
    return true;
  }
  onPreviousPage() {
    this.view.back();
    return true;
  }
  onTap(evt) {
    this.view.next();
    return true;
  }
  onBack() {
    this.view.next();
    return true;
  }
}
globalThis.CardsDelegate = CardsDelegate;
class ChallengesView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.cursor = 0;
  }
  initialize() {
    super.initialize();
  }
  move(d) {
    this.cursor = (this.cursor + d + 3) % 3;
    WatchUi.requestUpdate();
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var dog = G.dog;
    Challenges.ensureToday(dog);
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var y = (h * 0.09).toNumber();
    y += Ui.drawTitle(dc, L.t("Today", "I dag"), y, null, true) + 4;
    var rf = Graphics.FONT_XTINY;
    var fh = dc.getFontHeight(rf);
    var rowH = fh + (h * 0.03).toNumber();
    var x0 = (w * 0.13).toNumber();
    var rw = (w * 0.74).toNumber();
    for (var i = 0; i < 3; i++) {
      var t = dog.ch[i];
      var done = Challenges.isDone(dog, i);
      var sel = i == this.cursor;
      dc.setColor(sel ? Ui.CARD : Ui.BG, Graphics.COLOR_TRANSPARENT);
      dc.fillRoundedRectangle(x0, y, rw, rowH - 4, __div(rowH, 2).toNumber());
      var cx = x0 + __div(rowH, 2);
      var cy = y + __div(rowH - 4, 2);
      var r = (fh * 0.36).toNumber();
      if (done) {
        dc.setColor(0x3DDC84, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(cx, cy, r);
        dc.setColor(Ui.BG, Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth(3);
        dc.drawLine(cx - __div(r, 2), cy, cx - __div(r, 6), cy + __div(r, 2));
        dc.drawLine(cx - __div(r, 6), cy + __div(r, 2), cx + __div(r, 2), cy - __div(r, 3));
        dc.setPenWidth(1);
      } else {
        dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth(2);
        dc.drawCircle(cx, cy, r);
        dc.setPenWidth(1);
      }
      dc.setColor(done ? Ui.MUTED : Ui.TEXT, Graphics.COLOR_TRANSPARENT);
      var rew = "+" + Challenges.REWARD[t][3];
      var rewW = dc.getTextWidthInPixels("+00", rf);
      var nx = cx + r + 8;
      var nameW = x0 + rw - 12 - rewW - 8 - nx;
      var nf = Ui.fitFont(dc, Challenges.name(t), nameW, [Graphics.FONT_XTINY]);
      dc.drawText(nx, cy, nf, Challenges.name(t), Graphics.TEXT_JUSTIFY_LEFT | Graphics.TEXT_JUSTIFY_VCENTER);
      dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
      dc.drawText(x0 + rw - 12, cy, rf, rew, Graphics.TEXT_JUSTIFY_RIGHT | Graphics.TEXT_JUSTIFY_VCENTER);
      y += rowH;
    }
    y += 2;
    Ui.drawWrapped(dc, Challenges.desc(dog, dog.ch[this.cursor]), Graphics.FONT_XTINY, __div(w, 2), y, w * 0.72, h * 0.2, Ui.MUTED);
    var n = Challenges.doneCount(dog);
    var chest = dog.chChest ? L.t("Daily chest opened!", "Dagens kiste er åpnet!") : L.t("Chest: ", "Kiste: ") + n + "/3";
    dc.setColor(dog.chChest ? 0x3DDC84 : Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, (h * 0.83).toNumber(), Graphics.FONT_XTINY, chest, null);
  }
}
globalThis.ChallengesView = ChallengesView;
class ChallengesDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    this.view.move(1);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.ChallengesDelegate = ChallengesDelegate;
class CountView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.S_DROP = 0;
    this.S_ANSWER = 1;
    this.S_REVEAL = 2;
    this.S_END = 3;
    this.ROUNDS = 3;
    this.w = 0;
    this.h = 0;
    this.timer = null;
    this.state = 0;
    this.t = 0;
    this.round = 0;
    this.wins = 0;
    this.count = 0;
    this.dropped = 0;
    this.gap = 8;
    this.decoys = [];
    this.answers = [0, 0, 0];
    this.cursor = 1;
    this.picked = -1;
    this.result = "";
    this.lastInput = 0;
  }
  initialize() {
    super.initialize();
    Math.srand(System.getTimer());
    this.newRound();
  }
  onLayout(dc) {
    this.w = dc.getWidth();
    this.h = dc.getHeight();
  }
  onShow() {
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 70, true);
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
  }
  rnd(n) {
    return __div(Math.rand(), 256) % n;
  }
  newRound() {
    this.count = 4 + this.round * 2 + this.rnd(3);
    this.gap = 9 - this.round * 2;
    this.dropped = 0;
    var balls = this.round == 0 ? 0 : this.round + 1;
    this.decoys = [];
    for (var i = 0; i < this.count + balls; i++) {
      this.decoys.add(false);
    }
    var placed = 0;
    while (placed < balls) {
      var k = 1 + this.rnd(this.count + balls - 1);
      if (!this.decoys[k]) {
        this.decoys[k] = true;
        placed += 1;
      }
    }
    this.state = this.S_DROP;
    this.t = -8;
    this.picked = -1;
    var c = this.rnd(3);
    this.answers = [this.count - 1, this.count, this.count + 1];
    if (c == 0) {
      this.answers = [this.count, this.count + 1, this.count + 2];
    }
    if (c == 2) {
      this.answers = [this.count - 2, this.count - 1, this.count];
    }
    this.cursor = 1;
  }
  items() {
    return this.decoys.size();
  }
  tick() {
    this.t += 1;
    if (this.state == this.S_DROP && this.t > this.items() * this.gap + 6) {
      this.state = this.S_ANSWER;
      this.t = 0;
    } else if (this.state == this.S_REVEAL && this.t > 18) {
      this.round += 1;
      if (this.round >= this.ROUNDS) {
        this.finish();
      } else {
        this.newRound();
      }
    }
    WatchUi.requestUpdate();
  }
  move(d) {
    if (this.state != this.S_ANSWER) {
      return;
    }
    this.cursor = (this.cursor + d + 3) % 3;
    WatchUi.requestUpdate();
  }
  press() {
    if (this.state == this.S_END) {
      WatchUi.popView(WatchUi.SLIDE_DOWN);
      return;
    }
    this.choose(this.cursor);
  }
  tapAt(x, y) {
    if (this.state != this.S_ANSWER) {
      this.press();
      return;
    }
    this.choose(x < this.w * 0.4 ? 0 : x > this.w * 0.6 ? 2 : 1);
  }
  choose(i) {
    if (this.state != this.S_ANSWER) {
      return;
    }
    var now = System.getTimer();
    if (now - this.lastInput < 250) {
      return;
    }
    this.lastInput = now;
    this.cursor = i;
    this.picked = i;
    if (this.answers[i] == this.count) {
      this.wins += 1;
      if (__has(Attention, "vibrate")) {
        Attention.vibrate([new Attention.VibeProfile(40, 80)]);
      }
    }
    this.state = this.S_REVEAL;
    this.t = 0;
  }
  finish() {
    this.state = this.S_END;
    var msg = Games.finish(G.dog, this.wins + (this.wins == this.ROUNDS ? 1 : 0), this.wins >= 2);
    this.result = L.t("Counted right ", "Talte riktig ") + this.wins + L.t(" of 3!", " av 3!") + "\n" + msg;
  }
  isDecoy(k) {
    return k < this.decoys.size() && this.decoys[k];
  }
  onUpdate(dc) {
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    dc.setColor(Ui.DISC, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(__div(this.w, 2), __div(this.h, 2), (this.w * 0.44).toNumber());
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var ty = (this.h * 0.1).toNumber();
    Ui.drawTitle(dc, L.t("Count the treats", "Tell godbitene"), ty, null, true);
    if (this.state == this.S_END) {
      Ui.drawWrapped(dc, this.result, Graphics.FONT_TINY, __div(this.w, 2), (this.h * 0.36).toNumber(), this.w * 0.7, this.h * 0.4, Ui.TEXT);
      dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, (this.h * 0.8).toNumber(), Graphics.FONT_XTINY, L.t("OK: done", "OK: ferdig"), null);
      return;
    }
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    var info = this.round == 0 ? L.t("Round 1/3", "Runde 1/3") : L.t("Round ", "Runde ") + (this.round + 1) + L.t("/3  Don't count balls!", "/3  Ikke tell baller!");
    Ui.drawLine(dc, ty + dc.getFontHeight(Graphics.FONT_SMALL), Graphics.FONT_XTINY, info, null);
    var bowlY = this.h * 0.56;
    var s = this.w * 0.05;
    if (this.state == this.S_DROP && this.t >= 0) {
      var k = __div(this.t, this.gap);
      var p = __div((this.t % this.gap).toFloat(), this.gap);
      if (k < this.items()) {
        var x = __div(this.w, 2) + (k * 37 % 5 - 2) * s * 0.5;
        var y = this.h * 0.28 + p * (bowlY - this.h * 0.28 - s);
        if (this.isDecoy(k)) {
          DogArt.drawBall(dc, x, y, s * 0.55);
        } else {
          DogArt.drawBone(dc, x, y, s, 0xE8C9A0);
        }
      }
    }
    DogArt.drawBowl(dc, __div(this.w, 2), bowlY + s, this.w * 0.11, 0);
    if (this.state == this.S_ANSWER || this.state == this.S_REVEAL) {
      var by = (this.h * 0.68).toNumber();
      var bw = (this.w * 0.17).toNumber();
      var bh = (this.h * 0.12).toNumber();
      for (var i = 0; i < 3; i++) {
        var cx = (this.w * (0.3 + i * 0.2)).toNumber();
        var col = Ui.CARD;
        if (this.state == this.S_REVEAL) {
          if (this.answers[i] == this.count) {
            col = 0x2E9E5B;
          } else if (i == this.picked) {
            col = 0xB33A3A;
          }
        }
        dc.setColor(col, Graphics.COLOR_TRANSPARENT);
        dc.fillRoundedRectangle(cx - __div(bw, 2), by, bw, bh, 10);
        if (this.state == this.S_ANSWER && i == this.cursor) {
          dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
          dc.setPenWidth(3);
          dc.drawRoundedRectangle(cx - __div(bw, 2), by, bw, bh, 10);
          dc.setPenWidth(1);
        }
        dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
        dc.drawText(cx, by + __div(bh, 2), Graphics.FONT_SMALL, this.answers[i].toString(), Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
      }
    } else {
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, (this.h * 0.72).toNumber(), Graphics.FONT_XTINY, L.t("Count carefully!", "Tell nøye!"), null);
    }
  }
}
CountView.S_DROP = 0;
CountView.S_ANSWER = 1;
CountView.S_REVEAL = 2;
CountView.S_END = 3;
CountView.ROUNDS = 3;
globalThis.CountView = CountView;
class CountDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    return false;
  }
  onKey(evt) {
    if (evt.getKey() == WatchUi.KEY_ENTER) {
      this.view.press();
      return true;
    }
    return false;
  }
  onTap(evt) {
    this.view.tapAt(evt.getCoordinates()[0], evt.getCoordinates()[1]);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.CountDelegate = CountDelegate;
class CupsView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.S_SHOW = 0;
    this.S_HIDE = 1;
    this.S_SHUFFLE = 2;
    this.S_PICK = 3;
    this.S_REVEAL = 4;
    this.S_END = 5;
    this.w = 0;
    this.h = 0;
    this.timer = null;
    this.state = 0;
    this.t = 0;
    this.round = 0;
    this.wins = 0;
    this.slots = [0, 1, 2];
    this.treat = 0;
    this.lastSlot = -1;
    this.extra = false;
    this.swaps = 0;
    this.swapA = 0;
    this.swapB = 1;
    this.swapLen = 8;
    this.cursor = 1;
    this.picked = -1;
    this.result = "";
  }
  initialize() {
    super.initialize();
    Math.srand(System.getTimer());
    this.startRound();
  }
  onLayout(dc) {
    this.w = dc.getWidth();
    this.h = dc.getHeight();
  }
  onShow() {
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 70, true);
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
  }
  startRound() {
    this.treat = this.rnd(3);
    this.extra = false;
    this.state = this.S_SHOW;
    this.t = 0;
    this.swaps = 3 + this.round * 2;
    this.swapLen = 9 - this.round * 2;
    this.picked = -1;
  }
  tick() {
    this.t += 1;
    if (this.state == this.S_SHOW && this.t > 22) {
      this.state = this.S_HIDE;
      this.t = 0;
    } else if (this.state == this.S_HIDE && this.t > 8) {
      this.state = this.S_SHUFFLE;
      this.t = 0;
      this.nextSwap();
    } else if (this.state == this.S_SHUFFLE && this.t >= this.swapLen) {
      var c = this.slots[this.swapA];
      this.slots[this.swapA] = this.slots[this.swapB];
      this.slots[this.swapB] = c;
      this.swaps -= 1;
      this.t = 0;
      if (this.swaps <= 0) {
        var p = this.treatSlot();
        if (p == this.lastSlot && !this.extra) {
          this.extra = true;
          this.swapA = p;
          this.swapB = (p + 1 + this.rnd(2)) % 3;
          this.swaps = 1;
        } else {
          this.state = this.S_PICK;
        }
      } else {
        this.nextSwap();
      }
    } else if (this.state == this.S_REVEAL && this.t > 20) {
      this.round += 1;
      if (this.round >= 3) {
        this.finish();
      } else {
        this.startRound();
      }
    }
    WatchUi.requestUpdate();
  }
  rnd(n) {
    return __div(Math.rand(), 256) % n;
  }
  treatSlot() {
    for (var i = 0; i < 3; i++) {
      if (this.slots[i] == this.treat) {
        return i;
      }
    }
    return 0;
  }
  nextSwap() {
    this.swapA = this.rnd(3);
    this.swapB = (this.swapA + 1 + this.rnd(2)) % 3;
  }
  move(d) {
    if (this.state != this.S_PICK) {
      return;
    }
    this.cursor = (this.cursor + d + 3) % 3;
    WatchUi.requestUpdate();
  }
  pick() {
    if (this.state == this.S_END) {
      WatchUi.popView(WatchUi.SLIDE_DOWN);
      return;
    }
    if (this.state != this.S_PICK) {
      return;
    }
    this.picked = this.cursor;
    if (this.slots[this.cursor] == this.treat) {
      this.wins += 1;
    }
    this.lastSlot = this.treatSlot();
    this.state = this.S_REVEAL;
    this.t = 0;
  }
  pickAt(x) {
    if (this.state != this.S_PICK) {
      this.pick();
      return;
    }
    this.cursor = x < this.w * 0.4 ? 0 : x > this.w * 0.6 ? 2 : 1;
    this.pick();
  }
  finish() {
    this.state = this.S_END;
    var win = this.wins >= 2;
    var msg = Games.finish(G.dog, this.wins, win);
    this.result = (win ? L.t("Found it ", "Fant den ") : L.t("Found it ", "Fant den ")) + this.wins + L.t(" of 3!", " av 3!") + "\n" + msg;
  }
  slotX(i) {
    return this.w * (0.27 + i * 0.23);
  }
  onUpdate(dc) {
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    dc.setColor(Ui.DISC, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(__div(this.w, 2), __div(this.h, 2), (this.w * 0.42).toNumber());
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    Ui.drawTitle(dc, L.t("Find the treat", "Finn godbiten"), (this.h * 0.12).toNumber(), null, true);
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    var info = this.state == this.S_END ? "" : L.t("Round ", "Runde ") + (this.round + 1) + "/3";
    Ui.drawLine(dc, (this.h * 0.12).toNumber() + dc.getFontHeight(Graphics.FONT_SMALL), Graphics.FONT_XTINY, info, null);
    if (this.state == this.S_END) {
      Ui.drawWrapped(dc, this.result, Graphics.FONT_TINY, __div(this.w, 2), (this.h * 0.38).toNumber(), this.w * 0.7, this.h * 0.4, Ui.TEXT);
      dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, (this.h * 0.8).toNumber(), Graphics.FONT_XTINY, L.t("OK: done", "OK: ferdig"), null);
      return;
    }
    var cy = this.h * 0.6;
    var cw = this.w * 0.085;
    var showTreat = this.state == this.S_SHOW || this.state == this.S_REVEAL;
    for (var i = 0; i < 3; i++) {
      var cup = this.slots[i];
      var x = this.slotX(i);
      var y = cy;
      if (this.state == this.S_SHUFFLE && (i == this.swapA || i == this.swapB)) {
        var p = __div(this.t.toFloat(), this.swapLen);
        var other = i == this.swapA ? this.swapB : this.swapA;
        x = this.slotX(i) + (this.slotX(other) - this.slotX(i)) * p;
        y = cy + (i == this.swapA ? -1 : 1) * Math.sin(p * Math.PI) * this.h * 0.06;
      }
      var lift = 0.0;
      if (this.state == this.S_SHOW || this.state == this.S_REVEAL && (i == this.picked || cup == this.treat)) {
        lift = this.h * 0.09;
      }
      if (showTreat && cup == this.treat) {
        DogArt.drawBone(dc, x, cy + cw * 0.6, cw * 0.55, 0xE8C9A0);
      }
      var col = this.state == this.S_PICK && i == this.cursor ? Ui.GOLD : 0xC0392B;
      if (this.state == this.S_REVEAL && i == this.picked) {
        col = cup == this.treat ? 0x3DDC84 : 0xFF5252;
      }
      dc.setColor(col, Graphics.COLOR_TRANSPARENT);
      var top = y - lift - cw * 1.1;
      dc.fillPolygon([[x - cw * 0.65, top], [x + cw * 0.65, top], [x + cw, top + cw * 1.6], [x - cw, top + cw * 1.6]]);
      dc.setColor(Ui.shade(col), Graphics.COLOR_TRANSPARENT);
      dc.fillRoundedRectangle((x - cw * 1.05).toNumber(), (top + cw * 1.5).toNumber(), (cw * 2.1).toNumber(), (cw * 0.3).toNumber(), 3);
    }
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    var hint = "";
    if (this.state == this.S_SHOW) {
      hint = L.t("Watch the treat!", "Følg med på godbiten!");
    } else if (this.state == this.S_SHUFFLE || this.state == this.S_HIDE) {
      hint = L.t("Shuffling!", "Stokker!");
    } else if (this.state == this.S_PICK) {
      hint = L.t("Tap the right cup", "Trykk på riktig kopp");
    } else if (this.state == this.S_REVEAL) {
      hint = this.slots[this.picked] == this.treat ? L.t("Yes! Good nose!", "Ja! God nese!") : L.t("Oops, not there", "Oi, ikke der");
    }
    Ui.drawLine(dc, (this.h * 0.78).toNumber(), Graphics.FONT_XTINY, hint, null);
  }
}
CupsView.S_SHOW = 0;
CupsView.S_HIDE = 1;
CupsView.S_SHUFFLE = 2;
CupsView.S_PICK = 3;
CupsView.S_REVEAL = 4;
CupsView.S_END = 5;
globalThis.CupsView = CupsView;
class CupsDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    return false;
  }
  onKey(evt) {
    if (evt.getKey() == WatchUi.KEY_ENTER) {
      this.view.pick();
      return true;
    }
    return false;
  }
  onTap(evt) {
    this.view.pickAt(evt.getCoordinates()[0]);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.CupsDelegate = CupsDelegate;
class Dog extends MCObject {
  __fields() {
    super.__fields();
    this.breed = 0;
    this.name = "Luna";
    this.adopted = 0;
    this.adoptDay = 0;
    this.food = 80.0;
    this.happy = 75.0;
    this.ex = 60.0;
    this.mind = 60.0;
    this.last = 0;
    this.restUntil = 0;
    this.bond = 50.0;
    this.dirt = 0.0;
    this.weight = 0.0;
    this.sickUntil = 0;
    this.neglect = 0;
    this.sitter = false;
    this.incidents = 0;
    this.vetVisits = 0;
    this.costKr = 0;
    this.lastEvent = 0;
    this.rainDay = 0;
    this.xp = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.tokens = 1;
    this.restUsed = 0;
    this.bones = 10;
    this.ach = 0;
    this.owned = 0;
    this.eqCollar = 0;
    this.eqToy = 0;
    this.eqBed = 0;
    this.eqScene = 0;
    this.tWalks = 0;
    this.tKm = 0.0;
    this.tMin = 0;
    this.tMeals = 0;
    this.tPets = 0;
    this.tGames = 0;
    this.tChal = 0;
    this.bestSeq = 0;
    this.perfectDays = 0;
    this.actSync = 0;
    this.own = [];
    this.cells = [];
    this.notify = true;
    this.chDay = 0;
    this.ch = [0, 1, 2];
    this.chDone = 0;
    this.chChest = false;
    this.day = 0;
    this.dMeals = 0;
    this.dPets = 0;
    this.dPlays = 0;
    this.dActMin = 0;
    this.dActXp = 0;
    this.dCareXp = 0;
    this.dStepsCred = 0;
    this.dManual = 0;
    this.dXp = 0;
    this.dGames = 0;
    this.dMind = 0;
    this.dChal = 0;
    this.hist = [];
  }
  initialize() {
    var now = Time.now().value();
    this.adopted = now;
    this.last = now;
    this.actSync = now;
    this.owned = Shop.STARTER;
  }
  toDict() {
    return {
      "v": 2,
      "b": this.breed,
      "n": this.name,
      "ad": this.adopted,
      "add": this.adoptDay,
      "f": this.food,
      "h": this.happy,
      "e": this.ex,
      "m": this.mind,
      "l": this.last,
      "ru": this.restUntil,
      "bo": this.bond,
      "di": this.dirt,
      "wt": this.weight,
      "sk": this.sickUntil,
      "ng": this.neglect,
      "si": this.sitter,
      "inc": this.incidents,
      "vet": this.vetVisits,
      "kr": this.costKr,
      "le": this.lastEvent,
      "rd": this.rainDay,
      "xp": this.xp,
      "st": this.streak,
      "bs": this.bestStreak,
      "tk": this.tokens,
      "rx": this.restUsed,
      "bn": this.bones,
      "ach": this.ach,
      "ow": this.owned,
      "eC": this.eqCollar,
      "eT": this.eqToy,
      "eB": this.eqBed,
      "eS": this.eqScene,
      "tW": this.tWalks,
      "tK": this.tKm,
      "tM": this.tMin,
      "tMe": this.tMeals,
      "tP": this.tPets,
      "tG": this.tGames,
      "tC": this.tChal,
      "bSq": this.bestSeq,
      "pd": this.perfectDays,
      "as": this.actSync,
      "own": this.own,
      "cells": this.cells,
      "nt": this.notify,
      "cD": this.chDay,
      "ch": this.ch,
      "cd": this.chDone,
      "cc": this.chChest,
      "d": this.day,
      "dm": this.dMeals,
      "dp": this.dPets,
      "dl": this.dPlays,
      "da": this.dActMin,
      "dax": this.dActXp,
      "dcx": this.dCareXp,
      "dsc": this.dStepsCred,
      "dmn": this.dManual,
      "dx": this.dXp,
      "dg": this.dGames,
      "dmi": this.dMind,
      "dch": this.dChal,
      "hist": this.hist
    };
  }
  fromDict(d) {
    this.breed = this.get(d, "b", 0);
    this.name = this.get(d, "n", "Luna");
    this.adopted = this.get(d, "ad", this.adopted);
    this.adoptDay = this.get(d, "add", __div(this.adopted, 86400));
    this.food = this.get(d, "f", 80.0).toFloat();
    this.happy = this.get(d, "h", 75.0).toFloat();
    this.ex = this.get(d, "e", 60.0).toFloat();
    this.mind = this.get(d, "m", 60.0).toFloat();
    this.last = this.get(d, "l", this.last);
    this.restUntil = this.get(d, "ru", 0);
    this.bond = this.get(d, "bo", 50.0).toFloat();
    this.weight = this.get(d, "wt", 0.0).toFloat();
    this.dirt = this.get(d, "di", 0.0).toFloat();
    this.sickUntil = this.get(d, "sk", 0);
    this.neglect = this.get(d, "ng", 0);
    this.sitter = this.get(d, "si", false);
    this.incidents = this.get(d, "inc", 0);
    this.vetVisits = this.get(d, "vet", 0);
    this.costKr = this.get(d, "kr", 0);
    this.lastEvent = this.get(d, "le", 0);
    this.rainDay = this.get(d, "rd", 0);
    this.xp = this.get(d, "xp", 0);
    this.streak = this.get(d, "st", 0);
    this.bestStreak = this.get(d, "bs", 0);
    this.tokens = this.get(d, "tk", 1);
    this.restUsed = this.get(d, "rx", 0);
    this.bones = this.get(d, "bn", 10);
    this.ach = this.get(d, "ach", 0);
    this.owned = this.get(d, "ow", Shop.STARTER);
    this.eqCollar = this.get(d, "eC", 0);
    this.eqToy = this.get(d, "eT", 0);
    this.eqBed = this.get(d, "eB", 0);
    this.eqScene = this.get(d, "eS", 0);
    this.tWalks = this.get(d, "tW", 0);
    this.tKm = this.get(d, "tK", 0.0).toFloat();
    this.tMin = this.get(d, "tM", 0);
    this.tMeals = this.get(d, "tMe", 0);
    this.tPets = this.get(d, "tP", 0);
    this.tGames = this.get(d, "tG", 0);
    this.tChal = this.get(d, "tC", 0);
    this.bestSeq = this.get(d, "bSq", 0);
    this.perfectDays = this.get(d, "pd", 0);
    this.actSync = this.get(d, "as", this.actSync);
    this.own = this.get(d, "own", []);
    this.cells = this.get(d, "cells", []);
    this.notify = this.get(d, "nt", true);
    this.chDay = this.get(d, "cD", 0);
    this.ch = this.get(d, "ch", [0, 1, 2]);
    this.chDone = this.get(d, "cd", 0);
    this.chChest = this.get(d, "cc", false);
    this.day = this.get(d, "d", 0);
    this.dMeals = this.get(d, "dm", 0);
    this.dPets = this.get(d, "dp", 0);
    this.dPlays = this.get(d, "dl", 0);
    this.dActMin = this.get(d, "da", 0);
    this.dActXp = this.get(d, "dax", 0);
    this.dCareXp = this.get(d, "dcx", 0);
    this.dStepsCred = this.get(d, "dsc", 0);
    this.dManual = this.get(d, "dmn", 0);
    this.dXp = this.get(d, "dx", 0);
    this.dGames = this.get(d, "dg", 0);
    this.dMind = this.get(d, "dmi", 0);
    this.dChal = this.get(d, "dch", 0);
    this.hist = this.get(d, "hist", []);
  }
  get(d, k, def) {
    var v = d[k];
    return v == null ? def : v;
  }
  isSick() {
    return this.sickUntil > Time.now().value();
  }
  maxHappy() {
    var m = this.bond + 35;
    return m > 100 ? 100.0 : m;
  }
  addHappy(v) {
    this.happy = this.happy + v;
    var m = this.maxHappy();
    if (this.happy > m) {
      this.happy = m;
    }
    if (this.happy < 0) {
      this.happy = 0.0;
    }
  }
  clampAll() {
    this.food = this.clamp(this.food);
    this.happy = this.clamp(this.happy);
    this.ex = this.clamp(this.ex);
    this.mind = this.clamp(this.mind);
  }
  clamp(v) {
    if (v < 0) {
      return 0.0;
    }
    if (v > 100) {
      return 100.0;
    }
    return v;
  }
}
globalThis.Dog = Dog;
class DogApp extends __base("Application.AppBase") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  getInitialView() {
    var dog = Store.load();
    if (dog == null) {
      var bv = new BreedSelectView();
      return [bv, new BreedSelectDelegate(bv)];
    }
    G.dog = dog;
    Needs.update(dog);
    G.toast(Progress.rollDays(dog));
    if (Progress.shouldRehome(dog)) {
      Events.rehome(dog);
      Store.clear();
      G.dog = null;
      var cv = new CardsView(G.cards, true);
      return [cv, new CardsDelegate(cv)];
    }
    Events.newDay(dog);
    Moments.pick(dog);
    if (dog.dirt >= 70 && !dog.sitter) {
      G.toast(L.t("Flies are buzzing around " + dog.name + ". Time for a wash?", "Fluene svermer rundt " + dog.name + ". På tide med en vask?"));
    }
    Challenges.ensureToday(dog);
    Exercise.sync(dog);
    Achievements.check(dog);
    Store.save(dog);
    G.registerBackground();
    var v = new MainView();
    return [v, new MainDelegate(v)];
  }
  getGlanceView() {
    return [new DogGlance()];
  }
  getServiceDelegate() {
    return [new DogService()];
  }
}
globalThis.DogApp = DogApp;
class DogGlance extends __base("WatchUi.GlanceView") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    if (__has(dc, "setAntiAlias")) {
      dc.setAntiAlias(true);
    }
    dc.setColor(Graphics.COLOR_WHITE, Graphics.COLOR_TRANSPARENT);
    var g = Snapshot.read();
    if (g == null) {
      var fh0 = dc.getFontHeight(Graphics.FONT_TINY);
      var y0 = __div(h, 2) - __div(fh0 + dc.getFontHeight(Graphics.FONT_XTINY), 2);
      dc.drawText(8, y0, Graphics.FONT_TINY, "Zoomies", Graphics.TEXT_JUSTIFY_LEFT);
      dc.setColor(0xB0B8C8, Graphics.COLOR_TRANSPARENT);
      dc.drawText(8, y0 + fh0, Graphics.FONT_XTINY, L.t("Choose your dog", "Velg hunden din"), Graphics.TEXT_JUSTIFY_LEFT);
      return;
    }
    var v = Snapshot.estimate(g);
    var r = (h * 0.3).toNumber();
    var fx = r + 6;
    this.drawFace(dc, fx, __div(h, 2), r, g);
    var tx = fx + r + 12;
    var tw = (w * 0.8).toNumber() - tx;
    var fh = dc.getFontHeight(Graphics.FONT_TINY);
    var fx2 = dc.getFontHeight(Graphics.FONT_XTINY);
    var ty = __div(h, 2) - __div(fh + fx2 + 10, 2);
    dc.setColor(Graphics.COLOR_WHITE, Graphics.COLOR_TRANSPARENT);
    var nf = dc.getTextWidthInPixels(g["n"], Graphics.FONT_TINY) <= tw ? Graphics.FONT_TINY : Graphics.FONT_XTINY;
    dc.drawText(tx, ty, nf, this.fit(dc, g["n"], nf, tw), Graphics.TEXT_JUSTIFY_LEFT);
    dc.setColor(0xB0B8C8, Graphics.COLOR_TRANSPARENT);
    var mood = g["si"] == true ? L.t("At the sitter", "Hos passer") : Snapshot.moodText(v);
    dc.drawText(tx, ty + fh, Graphics.FONT_XTINY, this.fit(dc, mood, Graphics.FONT_XTINY, tw), Graphics.TEXT_JUSTIFY_LEFT);
    var colors = [0xFF9F1C, 0xFF4D6D, 0x2EC4B6, 0xA77BFF];
    var bw = __div(tw, 4) - 6;
    var by = ty + fh + fx2 + 4;
    var bh = 6;
    for (var i = 0; i < 4; i++) {
      var x = tx + i * (bw + 6);
      dc.setColor(0x2A3140, Graphics.COLOR_TRANSPARENT);
      dc.fillRoundedRectangle(x, by, bw, bh, 3);
      var f = (bw * v[i] / 100.0).toNumber();
      if (f >= bh) {
        dc.setColor(colors[i], Graphics.COLOR_TRANSPARENT);
        dc.fillRoundedRectangle(x, by, f, bh, 3);
      }
    }
  }
  fit(dc, t, font, maxW) {
    var s = t;
    while (__len(s) > 1 && dc.getTextWidthInPixels(s, font) > maxW) {
      s = s.substring(0, __len(s) - 1);
    }
    return s;
  }
  drawFace(dc, x, y, r, g) {
    var ear = g["ear"];
    dc.setColor(g["ec"], Graphics.COLOR_TRANSPARENT);
    if (ear == 0 || ear == 4) {
      dc.fillEllipse(x - r * 0.9, y + r * 0.15, r * 0.32, r * 0.62);
      dc.fillEllipse(x + r * 0.9, y + r * 0.15, r * 0.32, r * 0.62);
    } else {
      dc.fillPolygon([[x - r * 0.2, y - r * 0.8], [x - r * 0.8, y - r * 1.35], [x - r * 0.9, y - r * 0.3]]);
      dc.fillPolygon([[x + r * 0.2, y - r * 0.8], [x + r * 0.8, y - r * 1.35], [x + r * 0.9, y - r * 0.3]]);
    }
    dc.setColor(g["c"], Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(x, y, r);
    dc.setColor(g["c2"], Graphics.COLOR_TRANSPARENT);
    dc.fillEllipse(x, y + r * 0.38, r * 0.5, r * 0.34);
    dc.setColor(0x141414, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(x - r * 0.38, y - r * 0.12, r * 0.14 + 1);
    dc.fillCircle(x + r * 0.38, y - r * 0.12, r * 0.14 + 1);
    dc.fillEllipse(x, y + r * 0.2, r * 0.17, r * 0.11);
  }
}
globalThis.DogGlance = DogGlance;
class DogMenuView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.title = null;
    this.items = [];
    this.focus = 0;
  }
  initialize(t) {
    super.initialize();
    this.title = t;
  }
  setText(t) {
    this.title = t;
  }
  addItem(it) {
    this.items.add(it);
  }
  size() {
    return this.items.size();
  }
  getItem(i) {
    return i >= 0 && i < this.items.size() ? this.items[i] : null;
  }
  focused() {
    return this.getItem(this.focus);
  }
  findItemById(id) {
    for (var i = 0; i < this.items.size(); i++) {
      if (this.items[i].getId() == id) {
        return i;
      }
    }
    return -1;
  }
  move(d) {
    var n = this.focus + d;
    if (n < 0 || n >= this.items.size()) {
      return false;
    }
    this.focus = n;
    WatchUi.requestUpdate();
    return true;
  }
  rowAt(y, h) {
    for (var k = 0; k < 3; k++) {
      if (y >= h * DogMenu.ROW_TOP[k] && y <= h * (DogMenu.ROW_TOP[k] + DogMenu.ROW_H[k])) {
        return k;
      }
    }
    return -1;
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    dc.setColor(DogMenu.BG, DogMenu.BG);
    dc.clear();
    Ui.antiAlias(dc);
    dc.setColor(0x5E6E91, Graphics.COLOR_TRANSPARENT);
    var st = [[0.3, 0.06], [0.7, 0.05], [0.18, 0.2], [0.83, 0.22], [0.24, 0.9], [0.76, 0.9]];
    for (var i = 0; i < st.size(); i++) {
      dc.fillCircle((w * st[i][0]).toNumber(), (h * st[i][1]).toNumber(), 2);
    }
    var ty = (h * 0.065).toNumber();
    var maxT = Ui.chordW(dc, ty, dc.getFontHeight(Graphics.FONT_TINY)) - 70;
    var tf = Ui.fitFont(dc, this.title, maxT, [Graphics.FONT_TINY, Graphics.FONT_XTINY]);
    var tw = dc.getTextWidthInPixels(this.title, tf);
    var tfh = dc.getFontHeight(tf);
    Ui.drawPaw(dc, __div(w, 2) - __div(tw, 2) - 18, ty + __div(tfh, 2), tfh * 0.32, Ui.GOLD);
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    dc.drawText(__div(w, 2) + 8, ty, tf, this.title, Graphics.TEXT_JUSTIFY_CENTER);
    for (var k = 0; k < 3; k++) {
      var it = this.getItem(this.focus - 1 + k);
      if (it == null) {
        continue;
      }
      var top = h * DogMenu.ROW_TOP[k];
      var rh = h * DogMenu.ROW_H[k];
      var half = __div(Ui.chordW(dc, top + 4, rh - 8), 2) - 8;
      if (half > w * 0.42) {
        half = w * 0.42;
      }
      it.draw(dc, (__div(w, 2) - half).toNumber(), top.toNumber(), (2 * half).toNumber(), rh.toNumber(), k == 1);
    }
    var n = this.items.size();
    if (n > 3) {
      var a0 = 25.0;
      var a1 = -25.0;
      dc.setPenWidth(4);
      dc.setColor(0x24365C, Graphics.COLOR_TRANSPARENT);
      dc.drawArc(__div(w, 2), __div(h, 2), __div(w, 2) - 7, Graphics.ARC_CLOCKWISE, a0, a1);
      var span = __div(a0 - a1, n);
      var s0 = a0 - this.focus * span;
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      dc.drawArc(__div(w, 2), __div(h, 2), __div(w, 2) - 7, Graphics.ARC_CLOCKWISE, s0, s0 - span);
      dc.setPenWidth(1);
    }
  }
}
globalThis.DogMenuView = DogMenuView;
class DogMenuDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.menu = null;
    this.handler = null;
    this.lastT = 0;
  }
  initialize(m, hd) {
    super.initialize();
    this.menu = m;
    this.handler = hd;
  }
  fresh() {
    var t = System.getTimer();
    if (t - this.lastT < 250) {
      return false;
    }
    this.lastT = t;
    return true;
  }
  onNextPage() {
    this.menu.move(1);
    return true;
  }
  onPreviousPage() {
    this.menu.move(-1);
    return true;
  }
  onSelect() {
    return false;
  }
  onKey(evt) {
    if (evt.getKey() == WatchUi.KEY_ENTER) {
      if (this.fresh()) {
        this.choose();
      }
      return true;
    }
    return false;
  }
  onTap(evt) {
    if (!this.fresh()) {
      return true;
    }
    var c = evt.getCoordinates();
    var h = System.getDeviceSettings().screenHeight;
    var k = this.menu.rowAt(c[1], h);
    if (k == 0) {
      this.menu.move(-1);
      this.choose();
    } else if (k == 1) {
      this.choose();
    } else if (k == 2) {
      this.menu.move(1);
      this.choose();
    }
    return true;
  }
  choose() {
    var it = this.menu.focused();
    if (it != null) {
      this.handler.onSelect(it);
    }
    WatchUi.requestUpdate();
  }
  onBack() {
    this.handler.onBack();
    return true;
  }
}
globalThis.DogMenuDelegate = DogMenuDelegate;
class DogMenuItem extends MCObject {
  __fields() {
    super.__fields();
    this.id = null;
    this.label = null;
    this.sub = null;
    this.icon = null;
    this.color = null;
  }
  initialize(i, l, s, ic, c) {
    this.id = i;
    this.label = l;
    this.sub = s;
    this.icon = ic;
    this.color = c;
  }
  getId() {
    return this.id;
  }
  setSub(s) {
    this.sub = s;
  }
  setColor(c) {
    this.color = c;
  }
  draw(dc, x, y, rw, rh, focused) {
    if (focused) {
      dc.setColor(0x1B2B4D, Graphics.COLOR_TRANSPARENT);
      dc.fillRoundedRectangle(x, y, rw, rh, 24);
    }
    var r = (focused ? rh * 0.2 : rh * 0.27).toNumber();
    if (r > 24) {
      r = 24;
    }
    var ix = x + r + 10;
    var iy = y + __div(rh, 2);
    dc.setColor(focused ? 0x2A3C66 : 0x1B2540, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(ix, iy, r);
    if (focused) {
      dc.setColor(this.color, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth(2);
      dc.drawCircle(ix, iy, r);
      dc.setPenWidth(1);
    }
    this.drawIcon(dc, ix, iy, r * 0.6, this.color);
    var tx = ix + r + 10;
    var maxW = x + rw - tx - 12;
    var xt = Graphics.FONT_XTINY;
    var fx = dc.getFontHeight(xt);
    var lf = Ui.fitFont(dc, this.label, maxW, focused ? [Graphics.FONT_TINY, xt] : [Graphics.FONT_TINY, xt]);
    var labLines = [this.label];
    if (dc.getTextWidthInPixels(this.label, lf) > maxW) {
      labLines = Ui.wrap(dc, this.label, xt, maxW);
      lf = xt;
    }
    var lfh = dc.getFontHeight(lf);
    var subLines = [];
    if (focused && this.sub != null) {
      subLines = Ui.wrap(dc, this.sub, xt, maxW);
      var room = __div(rh - 8 - labLines.size() * lfh, fx).toNumber();
      if (subLines.size() > room && lf != xt) {
        lf = xt;
        lfh = fx;
        room = __div(rh - 8 - labLines.size() * lfh, fx).toNumber();
      }
      if (room < 1) {
        room = 1;
      }
      if (subLines.size() > room) {
        var keep = [];
        for (var j = 0; j < room; j++) {
          keep.add(subLines[j]);
        }
        keep[room - 1] = this.fit(dc, keep[room - 1] + "...", xt, maxW);
        subLines = keep;
      }
    }
    var total = labLines.size() * lfh + subLines.size() * fx;
    var ty = iy - __div(total, 2);
    dc.setColor(focused ? Ui.TEXT : 0xC9D2E3, Graphics.COLOR_TRANSPARENT);
    for (var j = 0; j < labLines.size(); j++) {
      dc.drawText(tx, ty, lf, labLines[j], Graphics.TEXT_JUSTIFY_LEFT);
      ty += lfh;
    }
    dc.setColor(0xC9D2E3, Graphics.COLOR_TRANSPARENT);
    for (var j = 0; j < subLines.size(); j++) {
      dc.drawText(tx, ty, xt, subLines[j], Graphics.TEXT_JUSTIFY_LEFT);
      ty += fx;
    }
  }
  fit(dc, t, font, maxW) {
    var s = t;
    while (__len(s) > 4 && dc.getTextWidthInPixels(s, font) > maxW) {
      s = s.substring(0, __len(s) - 4) + "...";
    }
    return s;
  }
  drawShopIcon(dc, x, y, s, i) {
    var t = Shop.TYPE[i];
    var v = Shop.VAL[i];
    if (t == Shop.T_COLLAR) {
      var c = DogArt.COLLAR_COLS[v];
      if (v == 4) {
        dc.setColor(c, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([[x - s, y - s * 0.4], [x + s, y - s * 0.4], [x, y + s * 0.9]]);
        dc.setColor(0xFFFFFF, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle((x - s * 0.3).toNumber(), (y - s * 0.1).toNumber(), (s * 0.12 + 1).toNumber());
        dc.fillCircle((x + s * 0.25).toNumber(), (y + s * 0.15).toNumber(), (s * 0.12 + 1).toNumber());
      } else if (v == 5) {
        dc.setColor(c, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([[x, y], [x - s, y - s * 0.6], [x - s, y + s * 0.6]]);
        dc.fillPolygon([[x, y], [x + s, y - s * 0.6], [x + s, y + s * 0.6]]);
        dc.fillCircle(x.toNumber(), y.toNumber(), (s * 0.25 + 1).toNumber());
      } else {
        dc.setColor(c, Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth((s * 0.35 + 1).toNumber());
        dc.drawCircle(x.toNumber(), (y - s * 0.1).toNumber(), (s * 0.75).toNumber());
        dc.setPenWidth(1);
        dc.setColor(0xFFD166, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(x.toNumber(), (y + s * 0.75).toNumber(), (s * 0.28 + 1).toNumber());
      }
    } else if (t == Shop.T_TOY) {
      DogArt.drawToy(dc, x - (v == 3 ? s * 0.25 : 0), y, s * (v == 1 ? 0.65 : 0.7), v, 0);
    } else if (t == Shop.T_BED) {
      if (v == 0) {
        dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth(3);
        dc.drawCircle(x.toNumber(), y.toNumber(), (s * 0.8).toNumber());
        dc.drawLine((x - s * 0.55).toNumber(), (y + s * 0.55).toNumber(), (x + s * 0.55).toNumber(), (y - s * 0.55).toNumber());
        dc.setPenWidth(1);
      } else {
        dc.setColor(v == 1 ? 0x5DA9E9 : 0xC1121F, Graphics.COLOR_TRANSPARENT);
        dc.fillRoundedRectangle((x - s).toNumber(), (y - s * 0.35).toNumber(), (2 * s).toNumber(), (s * 0.9).toNumber(), (s * 0.4).toNumber());
        dc.setColor(v == 1 ? 0xBDE0FE : 0xFFD166, Graphics.COLOR_TRANSPARENT);
        dc.fillRoundedRectangle((x - s * 0.7).toNumber(), (y - s * 0.6).toNumber(), (1.4 * s).toNumber(), (s * 0.45).toNumber(), (s * 0.2).toNumber());
      }
    } else {
      if (v == 0) {
        dc.setColor(0xFFE8A3, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(x.toNumber(), y.toNumber(), (s * 0.7).toNumber());
        dc.setColor(0x2A3C66, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle((x + s * 0.35).toNumber(), (y - s * 0.25).toNumber(), (s * 0.6).toNumber());
      } else if (v == 1) {
        dc.setColor(0x7A4A2A, Graphics.COLOR_TRANSPARENT);
        dc.fillRectangle((x - s * 0.12).toNumber(), y.toNumber(), (s * 0.24 + 1).toNumber(), (s * 0.85).toNumber());
        dc.setColor(0x3DBA6A, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(x.toNumber(), (y - s * 0.2).toNumber(), (s * 0.65).toNumber());
      } else if (v == 2) {
        dc.setColor(0xFFC94A, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(x.toNumber(), (y - s * 0.15).toNumber(), (s * 0.45).toNumber());
        dc.setColor(0x3A86FF, Graphics.COLOR_TRANSPARENT);
        dc.fillRectangle((x - s).toNumber(), (y + s * 0.3).toNumber(), (2 * s).toNumber(), (s * 0.45).toNumber());
      } else if (v == 3) {
        dc.setColor(0xDDE6F0, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([[x - s, y + s * 0.7], [x - s * 0.1, y - s * 0.8], [x + s * 0.4, y + s * 0.1], [x + s * 0.6, y - s * 0.2], [x + s, y + s * 0.7]]);
      } else {
        dc.setPenWidth((s * 0.22 + 1).toNumber());
        dc.setColor(0x3DDC84, Graphics.COLOR_TRANSPARENT);
        dc.drawArc(x.toNumber(), (y + s * 0.9).toNumber(), (s * 1.1).toNumber(), Graphics.ARC_CLOCKWISE, 150, 30);
        dc.setColor(0x9B5DE5, Graphics.COLOR_TRANSPARENT);
        dc.drawArc(x.toNumber(), (y + s * 1.3).toNumber(), (s * 1.2).toNumber(), Graphics.ARC_CLOCKWISE, 140, 40);
        dc.setPenWidth(1);
      }
    }
  }
  drawIcon(dc, x, y, s, c) {
    var i = this.icon;
    if (i >= 100) {
      this.drawShopIcon(dc, x, y, s, i - 100);
      return;
    }
    if (i == DogMenu.I_FEED) {
      DogArt.drawBowl(dc, x, y + s * 0.45, s * 1.6, 1);
    } else if (i == DogMenu.I_PET) {
      DogArt.drawHeart(dc, x, y - s * 0.1, s * 1.3, c);
    } else if (i == DogMenu.I_PLAY) {
      DogArt.drawBall(dc, x, y, s * 0.75);
    } else if (i == DogMenu.I_WALK) {
      Ui.drawPaw(dc, x, y, s * 0.9, c);
    } else if (i == DogMenu.I_BRAIN) {
      Ui.drawBulb(dc, x, y, s * 0.9, c);
    } else if (i == DogMenu.I_BONE) {
      DogArt.drawBone(dc, x, y, s * 0.9, c);
    } else if (i == DogMenu.I_STAR) {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      var pts = [];
      for (var k = 0; k < 10; k++) {
        var a = __div(-Math.PI, 2) + __div(k * Math.PI, 5);
        var rr = k % 2 == 0 ? s : s * 0.45;
        pts.add([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
      }
      dc.fillPolygon(pts);
    } else if (i == DogMenu.I_CUP) {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      dc.fillPolygon([[x - s * 0.7, y - s * 0.7], [x + s * 0.7, y - s * 0.7], [x + s * 0.45, y + s * 0.1], [x - s * 0.45, y + s * 0.1]]);
      dc.fillRectangle((x - s * 0.12).toNumber(), (y + s * 0.1).toNumber(), (s * 0.24 + 1).toNumber(), (s * 0.35).toNumber());
      dc.fillRectangle((x - s * 0.45).toNumber(), (y + s * 0.45).toNumber(), (s * 0.9).toNumber(), (s * 0.22 + 1).toNumber());
    } else if (i == DogMenu.I_REPORT) {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth((s * 0.28 + 1).toNumber());
      dc.drawArc(x.toNumber(), y.toNumber(), (s * 0.75).toNumber(), Graphics.ARC_CLOCKWISE, 90, 300);
      dc.setPenWidth(1);
    } else if (i == DogMenu.I_STATUS) {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      var hs = [0.6, 1.1, 0.85];
      for (var k = 0; k < 3; k++) {
        var bh = s * hs[k];
        dc.fillRectangle((x - s * 0.8 + k * s * 0.6).toNumber(), (y + s * 0.6 - bh).toNumber(), (s * 0.4).toNumber(), bh.toNumber());
      }
    } else if (i == DogMenu.I_LOG) {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      dc.fillRectangle((x - s * 0.15).toNumber(), (y - s * 0.7).toNumber(), (s * 0.3).toNumber(), (s * 1.4).toNumber());
      dc.fillRectangle((x - s * 0.7).toNumber(), (y - s * 0.15).toNumber(), (s * 1.4).toNumber(), (s * 0.3).toNumber());
    } else if (i == DogMenu.I_WASH) {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      dc.fillCircle(x.toNumber(), (y + s * 0.25).toNumber(), (s * 0.55).toNumber());
      dc.fillPolygon([[x - s * 0.5, y + s * 0.1], [x, y - s * 0.85], [x + s * 0.5, y + s * 0.1]]);
    } else if (i == DogMenu.I_NOSE) {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      dc.fillEllipse(x.toNumber(), y.toNumber(), (s * 0.75).toNumber(), (s * 0.5).toNumber());
    } else {
      dc.setColor(c, Graphics.COLOR_TRANSPARENT);
      for (var k = 0; k < 8; k++) {
        var a2 = __div(k * Math.PI, 4);
        dc.fillCircle((x + Math.cos(a2) * s * 0.62).toNumber(), (y + Math.sin(a2) * s * 0.62).toNumber(), (s * 0.2 + 1).toNumber());
      }
      dc.fillCircle(x.toNumber(), y.toNumber(), (s * 0.6).toNumber());
      dc.setColor(0x1B2540, Graphics.COLOR_TRANSPARENT);
      dc.fillCircle(x.toNumber(), y.toNumber(), (s * 0.25).toNumber());
    }
  }
}
globalThis.DogMenuItem = DogMenuItem;
class DogService extends __base("System.ServiceDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onTemporalEvent() {
    try {
      this.check();
    } catch (e) {}
    Background.exit(null);
  }
  check() {
    if (!__has(Toybox, "Notifications")) {
      return;
    }
    var g = Snapshot.read();
    if (g == null || g["nt"] == false || g["si"] == true) {
      return;
    }
    var hour = Gregorian.info(Time.now(), Time.FORMAT_SHORT).hour;
    if (hour != 9 && hour != 13 && hour != 18) {
      return;
    }
    var v = Snapshot.estimate(g);
    var name = g["n"];
    var title = null;
    var body = null;
    if (v[0] < 30) {
      title = L.t(name + " is hungry", name + " er sulten");
      body = L.t("The bowl is empty. Time for a meal.", "Matskåla er tom. På tide med et måltid.");
    } else if (v[2] < 30) {
      title = L.t(name + " wants a walk", name + " vil ut på tur");
      body = L.t("Even a short walk makes a big difference.", "Selv en kort tur gjør mye.");
    } else if (v[3] < 30) {
      title = L.t(name + " is bored", name + " kjeder seg");
      body = L.t("Try a game, or walk somewhere new.", "Prøv en lek, eller gå et nytt sted.");
    } else if (v[1] < 35) {
      title = L.t(name + " misses you", name + " savner deg");
      body = L.t("A little attention goes a long way.", "Litt kos betyr mye.");
    } else if (hour == 18 && g["am"] == 0) {
      title = L.t("Evening walk?", "Kveldstur?");
      body = L.t(name + " hasn't been out today.", name + " har ikke vært ute på tur i dag.");
    }
    if (title == null) {
      return;
    }
    Notifications.showNotification(title, body, {
      "body": body
    });
  }
}
globalThis.DogService = DogService;
class InfoView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.title = null;
    this.pages = null;
    this.footer = null;
    this.page = 0;
  }
  initialize(t, p) {
    super.initialize();
    this.title = t;
    this.pages = p;
  }
  setFooter(f) {
    this.footer = f;
  }
  move(d) {
    this.page += d;
    if (this.page < 0) {
      this.page = 0;
    }
    if (this.page >= this.pages.size()) {
      this.page = this.pages.size() - 1;
    }
    WatchUi.requestUpdate();
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var top = (h * 0.12).toNumber();
    top += Ui.drawTitle(dc, this.title, top, null, true) + 6;
    Ui.drawWrapped(dc, this.pages[this.page], Graphics.FONT_XTINY, __div(w, 2), top, w * 0.78, h * 0.62, Ui.TEXT);
    Ui.drawDots(dc, __div(w, 2), h * 0.9, this.page + 1, this.pages.size(), w * 0.009 + 1, Ui.MUTED);
    if (this.footer != null && this.page == this.pages.size() - 1) {
      dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, (h * 0.80).toNumber(), Graphics.FONT_XTINY, this.footer, null);
    }
  }
}
globalThis.InfoView = InfoView;
class InfoDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
    this.breed = null;
  }
  initialize(v, b) {
    super.initialize();
    this.view = v;
    this.breed = b;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    if (this.breed != null) {
      Menus.openNames(this.breed);
    } else {
      this.view.move(1);
    }
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
    return true;
  }
}
globalThis.InfoDelegate = InfoDelegate;
class IntroView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.page = 0;
    this.frame = 0;
    this.timer = null;
  }
  initialize() {
    super.initialize();
  }
  onShow() {
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 125, true);
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
  }
  tick() {
    this.frame += 1;
    WatchUi.requestUpdate();
  }
  next() {
    this.page += 1;
    if (this.page >= 3) {
      var v = new MainView();
      WatchUi.switchToView(v, new MainDelegate(v), WatchUi.SLIDE_LEFT);
      return;
    }
    WatchUi.requestUpdate();
  }
  back() {
    if (this.page > 0) {
      this.page -= 1;
      WatchUi.requestUpdate();
    }
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var dog = G.dog;
    Ui.antiAlias(dc);
    var gy = (h * 0.46).toNumber();
    Ui.drawBackdrop(dc, w, h, gy, this.page == 1 ? 1 : this.page == 2 ? 4 : 0);
    var s = w * 0.1;
    var n = dog.name;
    var title;
    var body;
    if (this.page == 0) {
      DogArt.draw(dc, __div(w, 2), gy, s, dog.breed, 0, DogArt.SIT, DogArt.FACE_HAPPY, this.frame, 4);
      title = L.t("Meet ", "Hils på ") + n + "!";
      body = L.t("Feed, pet and play with " + n + " every day.", "Gi mat, kos og lek med " + n + " hver dag.");
    } else if (this.page == 1) {
      DogArt.draw(dc, __div(w, 2), gy, s, dog.breed, 0, DogArt.TROT, DogArt.FACE_HAPPY, this.frame, 3);
      title = L.t("Real walks count", "Ekte turer teller");
      body = L.t("Walks you start in the app give " + n + " exercise.", "Turer du starter i appen gir " + n + " mosjon.");
    } else {
      DogArt.draw(dc, __div(w, 2), gy, s, dog.breed, 0, DogArt.BOW, DogArt.FACE_HAPPY, this.frame, 4);
      title = L.t("Every day counts", "Hver dag teller");
      body = L.t("Challenges, games, treats. Day 30: your report.", "Utfordringer, spill, godbiter. Dag 30: rapporten.");
    }
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    Ui.drawTitle(dc, title, (h * 0.12).toNumber(), null, true);
    var by = gy + (h * 0.05).toNumber();
    by += Ui.drawWrapped(dc, body, Graphics.FONT_XTINY, __div(w, 2), by, w * 0.8, h * 0.3, Ui.TEXT);
    dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
    var hy = by + 2 > h * 0.8 ? by + 2 : (h * 0.8).toNumber();
    Ui.drawLine(dc, hy, Graphics.FONT_XTINY, this.page == 2 ? L.t("OK: let's go!", "OK: kjør på!") : L.t("OK: next", "OK: neste"), null);
    Ui.drawDots(dc, __div(w, 2), h * 0.91, this.page + 1, 3, w * 0.009 + 1, Ui.MUTED);
  }
}
globalThis.IntroView = IntroView;
class IntroDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onSelect() {
    return false;
  }
  onKey(evt) {
    if (evt.getKey() == WatchUi.KEY_ENTER) {
      this.view.next();
      return true;
    }
    return false;
  }
  onTap(evt) {
    this.view.next();
    return true;
  }
  onNextPage() {
    this.view.next();
    return true;
  }
  onPreviousPage() {
    this.view.back();
    return true;
  }
  onBack() {
    this.view.back();
    return true;
  }
}
globalThis.IntroDelegate = IntroDelegate;
class MainView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.ANIM_NONE = 0;
    this.ANIM_FEED = 1;
    this.ANIM_PET = 2;
    this.ANIM_PLAY = 3;
    this.ANIM_LEVEL = 4;
    this.ANIM_WASH = 5;
    this.w = 0;
    this.h = 0;
    this.timer = null;
    this.frame = 0;
    this.anim = 0;
    this.animFrame = 0;
    this.toast = null;
    this.toastUntil = 0;
    this.cardsShown = false;
    this.momentUntil = 0;
  }
  initialize() {
    super.initialize();
  }
  onLayout(dc) {
    this.w = dc.getWidth();
    this.h = dc.getHeight();
  }
  onShow() {
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 125, true);
    if (G.dog != null) {
      Needs.update(G.dog);
    }
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
    G.save();
  }
  tick() {
    this.frame += 1;
    if (!this.cardsShown && G.cards.size() > 0) {
      this.cardsShown = true;
      var cv = new CardsView(G.cards, false);
      WatchUi.pushView(cv, new CardsDelegate(cv), WatchUi.SLIDE_UP);
      return;
    }
    if (Moments.current >= 0 && this.momentUntil == 0) {
      this.momentUntil = this.frame + 96;
    }
    if (Moments.current >= 0 && this.momentUntil > 0 && this.frame > this.momentUntil) {
      Moments.clear();
    }
    if (this.anim != this.ANIM_NONE && this.frame - this.animFrame > this.animLength(this.anim)) {
      this.anim = this.ANIM_NONE;
    }
    if (this.anim == this.ANIM_NONE && G.levelUp) {
      G.levelUp = false;
      this.startAnim(this.ANIM_LEVEL);
      var stg = Progress.stageName(Progress.stage(G.dog.xp)).toLower();
      var lv = Progress.level(G.dog.xp);
      this.showToast(L.t("Level " + lv + "! " + G.dog.name + " is now " + (stg.equals("adult") ? "an " : "a ") + stg + ".", "Nivå " + lv + "! " + G.dog.name + " er nå " + stg + "."));
    }
    if (this.toast == null || this.frame > this.toastUntil) {
      this.toast = null;
      if (G.toasts.size() > 0) {
        this.showToast(G.toasts[0]);
        G.toasts = G.toasts.slice(1, null);
      }
    }
    WatchUi.requestUpdate();
  }
  animLength(a) {
    if (a == this.ANIM_FEED) {
      return 26;
    }
    if (a == this.ANIM_PLAY) {
      return 24;
    }
    if (a == this.ANIM_LEVEL) {
      return 30;
    }
    if (a == this.ANIM_WASH) {
      return 34;
    }
    return 18;
  }
  showToast(msg) {
    this.toast = msg;
    this.toastUntil = this.frame + 30 + (msg == null ? 0 : __div(__len(msg), 2));
  }
  startAnim(a) {
    this.anim = a;
    this.animFrame = this.frame;
    if (__has(Attention, "vibrate")) {
      Attention.vibrate([new Attention.VibeProfile(40, 80)]);
    }
  }
  doAction(a) {
    var dog = G.dog;
    Needs.update(dog);
    var msg = null;
    if (dog.sitter) {
      this.showToast(L.t(dog.name + " is at the dog sitter. Turn it off in Settings.", dog.name + " er hos hundepasseren. Slå det av i Innstillinger."));
      return;
    }
    if (a == this.ANIM_FEED) {
      msg = Care.feed(dog);
    } else if (a == this.ANIM_PET) {
      msg = Care.pet(dog);
    } else if (a == this.ANIM_PLAY) {
      msg = Care.play(dog);
    } else if (a == this.ANIM_WASH) {
      var dirty = dog.dirt >= 15;
      msg = Care.wash(dog);
      if (!dirty) {
        a = this.ANIM_NONE;
      }
    }
    if (a != this.ANIM_NONE) {
      this.startAnim(a);
    }
    G.toasts = [];
    this.showToast(msg);
    G.save();
  }
  hitsDog(x, y) {
    var dx = x - __div(this.w, 2);
    var dy = y - this.h * 0.5;
    return dx * dx + dy * dy < this.w * 0.25 * (this.w * 0.25);
  }
  onUpdate(dc) {
    var dog = G.dog;
    if (dog == null) {
      return;
    }
    Ui.antiAlias(dc);
    var gy = (this.h * 0.70).toNumber();
    Ui.drawBackdrop(dc, this.w, this.h, gy, dog.eqScene);
    var vals = Ui.needs(dog);
    Ui.drawNeedArcs(dc, this.w, this.h, vals, this.frame);
    var stage = Progress.stage(dog.xp);
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    var ny = (this.h * 0.105).toNumber();
    var lh = dc.getFontHeight(Graphics.FONT_SMALL);
    var mo = this.momentUntil > 0 ? Moments.current : -1;
    if (mo < 0) {
      Ui.drawTitle(dc, dog.name, ny, null, true);
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      dc.drawText(__div(this.w, 2), ny + lh - 2, Graphics.FONT_XTINY, Progress.stageName(stage) + L.t(", level ", ", nivå ") + Progress.level(dog.xp), Graphics.TEXT_JUSTIFY_CENTER);
    }
    DogArt.collar = dog.eqCollar;
    DogArt.bed = dog.eqBed;
    DogArt.fat = dog.weight;
    DogArt.dirt = dog.dirt;
    var mood = Needs.mood(dog);
    var s = this.w * 0.125;
    var t = this.frame - this.animFrame;
    if (mood == Needs.MOOD_AWAY) {
      DogArt.drawBowl(dc, __div(this.w, 2) + s * 1.2, gy, s * 0.7, 0);
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      dc.drawText(__div(this.w, 2), (gy - s * 1.6).toNumber(), Graphics.FONT_TINY, L.t("Back soon!", "Snart hjemme!"), Graphics.TEXT_JUSTIFY_CENTER);
      this.drawBottom(dc, dog, mood);
      return;
    }
    var pose = DogArt.SIT;
    var face = DogArt.FACE_OK;
    var wag = 1;
    if (mood == Needs.MOOD_HAPPY) {
      wag = 3;
      if (dog.restUntil > Time.now().value()) {
        face = DogArt.FACE_HAPPY;
      }
    } else if (mood == Needs.MOOD_HUNGRY) {
      pose = DogArt.SNIFF;
      wag = 0;
    } else if (mood == Needs.MOOD_BORED) {
      pose = DogArt.LIE;
      face = DogArt.FACE_SAD;
      wag = 0;
    } else if (mood == Needs.MOOD_SICK) {
      pose = DogArt.LIE;
      face = DogArt.FACE_SAD;
      wag = 0;
    } else if (mood == Needs.MOOD_SLEEP || mood == Needs.MOOD_TIRED) {
      pose = DogArt.LIE;
      face = DogArt.FACE_SLEEP;
      wag = 0;
    }
    if (this.anim == this.ANIM_NONE && (mood == Needs.MOOD_HAPPY || mood == Needs.MOOD_OK)) {
      var cyc = this.frame % 96;
      var kind = __div(this.frame, 96) % 4;
      if (cyc < 14 && kind == 1) {
        pose = DogArt.SNIFF;
      } else if (cyc < 12 && kind == 3 && dog.bond >= 40) {
        pose = DogArt.BOW;
        wag = 4;
      }
    }
    var mx = 0;
    if (mo >= 0 && this.anim == this.ANIM_NONE) {
      if (mo == Moments.DREAM) {
        pose = DogArt.LIE;
        face = DogArt.FACE_SLEEP;
        wag = 0;
      } else if (mo == Moments.BELLY) {
        pose = DogArt.LIE;
        face = DogArt.FACE_JOY;
        wag = 3;
      } else if (mo == Moments.ZOOMIES) {
        pose = DogArt.TROT;
        face = DogArt.FACE_HAPPY;
        wag = 4;
        mx = (Math.sin(this.frame * 0.18) * this.w * 0.12).toNumber();
      } else if (mo == Moments.RAIN || mo == Moments.SNOW || mo == Moments.BREED && dog.breed == Breeds.BEAGLE) {
        pose = DogArt.SNIFF;
        face = DogArt.FACE_OK;
        wag = 3;
      } else if (mo == Moments.BREED && dog.breed == Breeds.FRENCHIE) {
        pose = DogArt.LIE;
        face = DogArt.FACE_SLEEP;
        wag = 0;
      } else if (mo == Moments.STICK || mo == Moments.SOFA) {
        pose = DogArt.BOW;
        face = DogArt.FACE_HAPPY;
        wag = 4;
      } else if (mo == Moments.MAIL) {
        pose = DogArt.SIT;
        face = DogArt.FACE_HAPPY;
        wag = 2;
      } else {
        pose = DogArt.SIT;
        face = DogArt.FACE_OK;
        wag = 3;
      }
    }
    var lift = 0;
    if (this.anim == this.ANIM_FEED) {
      pose = DogArt.EAT;
      face = DogArt.FACE_CHEW;
      wag = 3;
    } else if (this.anim == this.ANIM_PET) {
      pose = DogArt.SIT;
      face = DogArt.FACE_JOY;
      wag = 4;
    } else if (this.anim == this.ANIM_PLAY) {
      face = DogArt.FACE_HAPPY;
      wag = 4;
      if (t < 7) {
        pose = DogArt.BOW;
      } else {
        pose = DogArt.SIT;
        var sv = Math.sin((t - 7) * 0.45);
        if (sv < 0) {
          sv = -sv;
        }
        var jump = dog.breed == Breeds.DACHSHUND ? 0.0 : stage == 0 ? 0.02 : 0.05;
        lift = (sv * this.w * jump).toNumber();
      }
    } else if (this.anim == this.ANIM_WASH) {
      pose = DogArt.SIT;
      face = t < 20 ? DogArt.FACE_OK : DogArt.FACE_JOY;
      wag = 2;
      if (t >= 20) {
        mx += (t % 2 == 0 ? 1 : -1) * (this.w * 0.012).toNumber();
      }
    } else if (this.anim == this.ANIM_LEVEL) {
      pose = DogArt.SIT;
      face = DogArt.FACE_HAPPY;
      wag = 4;
      var sv2 = Math.sin(t * 0.5);
      if (sv2 < 0) {
        sv2 = -sv2;
      }
      if (dog.breed != Breeds.DACHSHUND) {
        lift = (sv2 * this.w * 0.04).toNumber();
      }
    }
    var dx = __div(this.w, 2) + mx;
    if (pose == DogArt.SNIFF && this.anim == this.ANIM_NONE && mood == Needs.MOOD_HUNGRY) {
      DogArt.drawBowl(dc, __div(this.w, 2) + s * 1.55, gy, s * 0.7, 0);
    }
    DogArt.draw(dc, dx, gy - lift, s, dog.breed, stage, pose, face, this.frame, wag);
    DogArt.dirt = 0.0;
    if (this.anim == this.ANIM_FEED) {
      DogArt.drawBowl(dc, __div(this.w, 2) + s * 1.3, gy + s * 0.05, s * 0.9, t < 18 ? 1 : 0);
    }
    this.drawEffects(dc, s, gy, mood, t);
    this.drawDirtAndWash(dc, dog, s, gy, t);
    if (mo >= 0) {
      this.drawMoment(dc, dog, mo, s, gy);
    }
    this.drawBottom(dc, dog, mood);
  }
  drawDirtAndWash(dc, dog, s, gy, t) {
    var hx = DogArt.hcx;
    var hy = DogArt.hcy;
    if (this.anim == this.ANIM_WASH) {
      if (t < 20) {
        for (var i = 0; i < 9; i++) {
          var a = i * 0.7 + t * 0.15;
          var bx = __div(this.w, 2) + Math.cos(a) * s * (0.9 + i % 3 * 0.35);
          var by = gy - s * 0.9 + Math.sin(a * 1.3) * s * 0.55;
          dc.setColor(0xFFFFFF, Graphics.COLOR_TRANSPARENT);
          dc.fillCircle(bx.toNumber(), by.toNumber(), (s * (0.12 + i % 2 * 0.06)).toNumber());
          dc.setColor(0xBDE0FE, Graphics.COLOR_TRANSPARENT);
          dc.fillCircle((bx - s * 0.03).toNumber(), (by - s * 0.03).toNumber(), (s * 0.04 + 1).toNumber());
        }
      } else {
        dc.setColor(0x5DA9E9, Graphics.COLOR_TRANSPARENT);
        var k = t - 20;
        for (var i = 0; i < 10; i++) {
          var a2 = i * 0.63;
          var r = s * (0.8 + k * 0.12);
          dc.fillCircle((__div(this.w, 2) + Math.cos(a2) * r).toNumber(), (gy - s * 0.8 + Math.sin(a2) * r * 0.6).toNumber(), (s * 0.06 + 1).toNumber());
        }
      }
      return;
    }
    if (dog.dirt >= 70) {
      for (var i = 0; i < 3; i++) {
        var a3 = this.frame * (0.21 + i * 0.05) + i * 2.1;
        var fx = hx + Math.cos(a3) * s * (0.8 + i * 0.25);
        var fy = hy - s * 0.2 + Math.sin(a3 * 1.7) * s * 0.45;
        var flap = (this.frame + i) % 2 == 0;
        dc.setColor(0xDDE6F0, Graphics.COLOR_TRANSPARENT);
        dc.fillEllipse((fx - 3).toNumber(), (fy - (flap ? 4 : 2)).toNumber(), 3, flap ? 2 : 3);
        dc.fillEllipse((fx + 3).toNumber(), (fy - (flap ? 4 : 2)).toNumber(), 3, flap ? 2 : 3);
        dc.setColor(0x111111, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(fx.toNumber(), fy.toNumber(), 3);
      }
    }
  }
  drawMoment(dc, dog, mo, s, gy) {
    var mx = DogArt.hcx;
    var my = DogArt.hcy + s * 0.45;
    if (mo == Moments.STICK) {
      dc.setColor(0x8B5A2B, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth((s * 0.12 + 1).toNumber());
      dc.drawLine((mx - s * 0.6).toNumber(), (my + s * 0.05).toNumber(), (mx + s * 0.6).toNumber(), (my - s * 0.05).toNumber());
      dc.drawLine((mx + s * 0.25).toNumber(), (my - s * 0.02).toNumber(), (mx + s * 0.45).toNumber(), (my - s * 0.22).toNumber());
      dc.setPenWidth(1);
    } else if (mo == Moments.SHOE) {
      dc.setColor(0x3B6FB6, Graphics.COLOR_TRANSPARENT);
      dc.fillRoundedRectangle((mx - s * 0.45).toNumber(), (my - s * 0.05).toNumber(), (s * 0.9).toNumber(), (s * 0.3).toNumber(), (s * 0.12).toNumber());
      dc.fillRoundedRectangle((mx - s * 0.45).toNumber(), (my - s * 0.3).toNumber(), (s * 0.35).toNumber(), (s * 0.4).toNumber(), (s * 0.1).toNumber());
      dc.setColor(0xFFFFFF, Graphics.COLOR_TRANSPARENT);
      dc.fillRectangle((mx - s * 0.45).toNumber(), (my + s * 0.18).toNumber(), (s * 0.9).toNumber(), (s * 0.07 + 1).toNumber());
    } else if (mo == Moments.LEASH) {
      dc.setColor(Ui.C_HAPPY, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth((s * 0.08 + 1).toNumber());
      dc.drawArc((mx + s * 0.1).toNumber(), (gy - s * 0.3).toNumber(), (s * 0.55).toNumber(), Graphics.ARC_CLOCKWISE, 120, 300);
      dc.setPenWidth(1);
    } else if (mo == Moments.CABLE) {
      dc.setColor(0xDDDDDD, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth(3);
      dc.drawLine((mx - s * 0.2).toNumber(), my.toNumber(), (mx + s * 1.4).toNumber(), (gy - 2).toNumber());
      dc.setPenWidth(1);
      dc.fillRectangle((mx + s * 1.3).toNumber(), (gy - s * 0.2).toNumber(), (s * 0.25).toNumber(), (s * 0.2).toNumber());
    } else if (mo == Moments.BIRD) {
      var bx = this.w * 0.3 + Math.sin(this.frame * 0.07) * this.w * 0.08;
      var by = this.h * 0.4 + Math.sin(this.frame * 0.2) * this.h * 0.015;
      var flap = __div(this.frame, 3) % 2 == 0 ? s * 0.15 : -s * 0.05;
      dc.setColor(0xE8E8E8, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth(3);
      dc.drawLine((bx - s * 0.25).toNumber(), (by - flap).toNumber(), bx.toNumber(), by.toNumber());
      dc.drawLine(bx.toNumber(), by.toNumber(), (bx + s * 0.25).toNumber(), (by - flap).toNumber());
      dc.setPenWidth(1);
    } else if (mo == Moments.SOFA) {
      var sx = __div(this.w, 2) - s * 2.6;
      dc.setColor(0x6B3FA0, Graphics.COLOR_TRANSPARENT);
      dc.fillRoundedRectangle(sx.toNumber(), (gy - s * 1.1).toNumber(), (s * 1.4).toNumber(), (s * 0.8).toNumber(), 6);
      dc.fillRectangle((sx + s * 0.1).toNumber(), (gy - s * 0.3).toNumber(), (s * 0.12).toNumber(), (s * 0.3).toNumber());
      dc.fillRectangle((sx + s * 1.18).toNumber(), (gy - s * 0.3).toNumber(), (s * 0.12).toNumber(), (s * 0.3).toNumber());
      DogArt.drawBall(dc, sx + s * 0.75, gy - s * 0.12, s * 0.13);
    } else if (mo == Moments.BOWL) {
      DogArt.drawBowl(dc, __div(this.w, 2) + s * 1.6, gy, s * 0.7, 0);
    } else if (mo == Moments.MAIL) {
      var ex = __div(this.w, 2) - s * 2.2 + this.frame % 40 * s * 0.02;
      dc.setColor(0xF4F1E6, Graphics.COLOR_TRANSPARENT);
      dc.fillRectangle(ex.toNumber(), (gy - s * 1.6).toNumber(), (s * 0.6).toNumber(), (s * 0.4).toNumber());
      dc.setColor(0xB0A890, Graphics.COLOR_TRANSPARENT);
      dc.drawLine(ex.toNumber(), (gy - s * 1.6).toNumber(), (ex + s * 0.3).toNumber(), (gy - s * 1.4).toNumber());
      dc.drawLine((ex + s * 0.3).toNumber(), (gy - s * 1.4).toNumber(), (ex + s * 0.6).toNumber(), (gy - s * 1.6).toNumber());
    } else if (mo == Moments.RAIN || mo == Moments.SNOW) {
      dc.setColor(mo == Moments.RAIN ? 0x6FA8DC : 0xFFFFFF, Graphics.COLOR_TRANSPARENT);
      for (var i = 0; i < 14; i++) {
        var rx = this.w * 0.18 + i * 53 % 100 / 100.0 * this.w * 0.64;
        var ry = this.h * 0.25 + (i * 37 + this.frame * (mo == Moments.RAIN ? 6 : 2)) % 100 / 100.0 * (gy - this.h * 0.25);
        if (mo == Moments.RAIN) {
          dc.drawLine(rx.toNumber(), ry.toNumber(), (rx - 2).toNumber(), (ry + s * 0.2).toNumber());
        } else {
          dc.fillCircle(rx.toNumber(), ry.toNumber(), 2);
        }
      }
    } else if (mo == Moments.TREAT) {
      var up = this.frame % 30 * s * 0.03;
      DogArt.drawBone(dc, __div(this.w, 2) + s * 1.4, gy - s * 0.8 - up, s * 0.35, 0xE8C9A0);
    } else if (mo == Moments.DREAM) {
      var tx = DogArt.hcx + s * 0.9;
      var ty = DogArt.hcy - s * 1.0;
      dc.setColor(0x2A3A60, Graphics.COLOR_TRANSPARENT);
      dc.fillCircle((tx - s * 0.35).toNumber(), (ty + s * 0.45).toNumber(), (s * 0.08 + 1).toNumber());
      dc.fillCircle((tx - s * 0.15).toNumber(), (ty + s * 0.25).toNumber(), (s * 0.13 + 1).toNumber());
      dc.fillCircle(tx.toNumber(), (ty - s * 0.15).toNumber(), (s * 0.38).toNumber());
      DogArt.drawBall(dc, tx, ty - s * 0.15, s * 0.14);
    }
    var dog2 = dog;
    var txt = Moments.text(dog2, mo);
    var font = Graphics.FONT_XTINY;
    var fh = dc.getFontHeight(font);
    var maxTw = this.w * 0.6;
    var lines = Ui.wrap(dc, txt, font, maxTw);
    var n = lines.size();
    if (n < 1) {
      n = 1;
    }
    var lw = 0;
    for (var k = 0; k < n; k++) {
      var tw = dc.getTextWidthInPixels(lines[k], font);
      if (tw > lw) {
        lw = tw;
      }
    }
    var bw = (lw + 28).toNumber();
    var bh = fh * n + 12;
    var bx0 = __div(this.w, 2) - __div(bw, 2);
    var by0 = (this.h * 0.12).toNumber();
    dc.setColor(0xF4F1E6, Graphics.COLOR_TRANSPARENT);
    dc.fillRoundedRectangle(bx0, by0, bw, bh, 14);
    var tipX = DogArt.hcx < this.w * 0.35 ? this.w * 0.4 : DogArt.hcx > this.w * 0.65 ? this.w * 0.6 : DogArt.hcx;
    if (tipX < bx0 + 16) {
      tipX = bx0 + 16;
    }
    if (tipX > bx0 + bw - 16) {
      tipX = bx0 + bw - 16;
    }
    dc.fillPolygon([[tipX - 8, by0 + bh - 1], [tipX + 8, by0 + bh - 1], [tipX + 2, by0 + bh + 12]]);
    Ui.drawWrapped(dc, txt, font, __div(this.w, 2), by0 + 6, maxTw, fh * n, 0x1B2540);
  }
  momentAct() {
    if (this.momentUntil == 0 || Moments.current < 0) {
      return false;
    }
    var dog = G.dog;
    var mo = Moments.current;
    var msg = Moments.act(dog);
    if (msg == null) {
      return false;
    }
    Moments.clear();
    if (__len(msg) == 0) {
      Menus.openWalk();
      return true;
    }
    this.startAnim(mo == Moments.STICK ? this.ANIM_PLAY : this.ANIM_PET);
    G.toasts = [];
    this.showToast(msg);
    G.save();
    return true;
  }
  drawBottom(dc, dog, mood) {
    var by = (this.h * 0.765).toNumber();
    if (this.toast != null) {
      var tfh = dc.getFontHeight(Graphics.FONT_XTINY);
      var tl = Ui.wrap(dc, this.toast, Graphics.FONT_XTINY, this.w * 0.64);
      var ty0 = (this.h * 0.9 - tl.size() * tfh - tfh * 0.2).toNumber();
      if (ty0 > this.h * 0.735) {
        ty0 = (this.h * 0.735).toNumber();
      }
      var tw = 0;
      for (var k = 0; k < tl.size(); k++) {
        var lw2 = dc.getTextWidthInPixels(tl[k], Graphics.FONT_XTINY);
        if (lw2 > tw) {
          tw = lw2;
        }
      }
      dc.setColor(0x0B1426, Graphics.COLOR_TRANSPARENT);
      dc.fillRoundedRectangle((__div(this.w, 2) - __div(tw, 2) - 14).toNumber(), ty0 - 6, (tw + 28).toNumber(), (tl.size() * tfh + 12).toNumber(), 16);
      Ui.drawWrapped(dc, this.toast, Graphics.FONT_XTINY, __div(this.w, 2), ty0, this.w * 0.64, this.h * 0.4, Ui.GOLD);
      return;
    }
    var act = this.momentUntil > 0 && Moments.current >= 0 && !Moments.acted ? Moments.action(Moments.current) : null;
    if (act != null) {
      dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
      dc.drawText(__div(this.w, 2), by, Graphics.FONT_XTINY, act, Graphics.TEXT_JUSTIFY_CENTER);
    } else {
      dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
      dc.drawText(__div(this.w, 2), by, Graphics.FONT_XTINY, Needs.moodText(dog, mood), Graphics.TEXT_JUSTIFY_CENTER);
    }
    var fh = dc.getFontHeight(Graphics.FONT_XTINY);
    var xh = (this.w * 0.016).toNumber();
    var xy = by + fh + 3;
    Ui.drawBar(dc, this.w * 0.36, xy, this.w * 0.28, xh, Progress.levelProgress(dog.xp), Ui.GOLD);
    var ry = xy + xh + (this.h * 0.03).toNumber();
    var ic = this.w * 0.022;
    DogArt.drawBone(dc, this.w * 0.36, ry, ic, 0xE8C9A0);
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    dc.drawText((this.w * 0.36 + ic * 1.3).toNumber(), ry, Graphics.FONT_XTINY, dog.bones.toString(), Graphics.TEXT_JUSTIFY_LEFT | Graphics.TEXT_JUSTIFY_VCENTER);
    Ui.drawDots(dc, __div(this.w, 2) + this.w * 0.005, ry, Challenges.doneCount(dog), 3, this.w * 0.008 + 1, 0x3DDC84);
    Ui.drawPaw(dc, this.w * 0.6, ry, ic * 1.1, dog.streak > 0 ? Ui.C_FOOD : Ui.MUTED);
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    dc.drawText((this.w * 0.6 + ic * 1.3).toNumber(), ry, Graphics.FONT_XTINY, dog.streak.toString(), Graphics.TEXT_JUSTIFY_LEFT | Graphics.TEXT_JUSTIFY_VCENTER);
  }
  drawEffects(dc, s, gy, mood, t) {
    var cx = __div(this.w, 2);
    if (this.anim == this.ANIM_PET) {
      for (var i = 0; i < 3; i++) {
        var k = t - i * 4;
        if (k > 0) {
          var hx = cx + (i - 1) * s * 0.9 + Math.sin(k * 0.6) * s * 0.15;
          var hy = gy - s * 2.6 - k * s * 0.12;
          DogArt.drawHeart(dc, hx, hy, s * 0.45, Ui.C_HAPPY);
        }
      }
    } else if (this.anim == this.ANIM_PLAY) {
      var p = t / 24.0;
      var bx = cx - s * 2.2 + p * s * 4.4;
      var by = gy - s * 1.4 - Math.sin(p * Math.PI) * s * 1.0;
      DogArt.drawToy(dc, bx, by, s * 0.22, G.dog.eqToy, this.frame);
    } else if (this.anim == this.ANIM_LEVEL) {
      for (var j = 0; j < 8; j++) {
        var a = __div(j * Math.PI, 4) + t * 0.08;
        var rr = s * (1.4 + t * 0.06);
        dc.setColor(j % 2 == 0 ? Ui.GOLD : Ui.C_HAPPY, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle((cx + Math.cos(a) * rr).toNumber(), (gy - s * 1.6 + Math.sin(a) * rr).toNumber(), (s * 0.08 + 1).toNumber());
      }
    } else if (mood == Needs.MOOD_SLEEP || mood == Needs.MOOD_TIRED) {
      var z = this.frame % 24 / 24.0;
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      dc.drawText((cx + s * 0.9 + z * s * 0.4).toNumber(), (gy - s * 2.0 - z * s * 0.8).toNumber(), Graphics.FONT_XTINY, "z", Graphics.TEXT_JUSTIFY_CENTER);
      dc.drawText((cx + s * 1.3 + z * s * 0.3).toNumber(), (gy - s * 2.6 - z * s * 0.6).toNumber(), Graphics.FONT_TINY, "Z", Graphics.TEXT_JUSTIFY_CENTER);
    }
  }
}
MainView.ANIM_NONE = 0;
MainView.ANIM_FEED = 1;
MainView.ANIM_PET = 2;
MainView.ANIM_PLAY = 3;
MainView.ANIM_LEVEL = 4;
MainView.ANIM_WASH = 5;
globalThis.MainView = MainView;
class MainDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onSelect() {
    if (this.view.momentAct()) {
      return true;
    }
    Menus.openActions(this.view);
    return true;
  }
  onMenu() {
    Menus.openActions(this.view);
    return true;
  }
  onNextPage() {
    var sv = new StatusView();
    WatchUi.pushView(sv, new StatusDelegate(sv), WatchUi.SLIDE_UP);
    return true;
  }
  onPreviousPage() {
    return this.onNextPage();
  }
  onTap(evt) {
    var c = evt.getCoordinates();
    if (this.view.momentAct()) {} else if (this.view.hitsDog(c[0], c[1])) {
      this.view.doAction(2);
    } else {
      Menus.openActions(this.view);
    }
    return true;
  }
}
globalThis.MainDelegate = MainDelegate;
class MemoryView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.S_SHOW = 0;
    this.S_INPUT = 1;
    this.S_OK = 2;
    this.S_FAIL = 3;
    this.S_END = 4;
    this.START_LEN = 3;
    this.WIN_LEN = 5;
    this.w = 0;
    this.h = 0;
    this.timer = null;
    this.seq = [];
    this.state = 0;
    this.t = 0;
    this.pos = 0;
    this.lit = -1;
    this.cursor = 0;
    this.best = 0;
    this.result = "";
    this.lastInput = 0;
    this.TILE_COL = [0xFF9F1C, 0x2EC4B6, 0xA77BFF, 0xFF4D6D];
  }
  initialize() {
    super.initialize();
    Math.srand(System.getTimer());
    for (var i = 0; i < this.START_LEN; i++) {
      this.seq.add(__div(Math.rand(), 256) % 4);
    }
    this.startShow();
  }
  onLayout(dc) {
    this.w = dc.getWidth();
    this.h = dc.getHeight();
  }
  onShow() {
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 100, true);
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
  }
  startShow() {
    this.state = this.S_SHOW;
    this.t = -6;
    this.pos = 0;
    this.lit = -1;
  }
  step() {
    return this.seq.size() >= 6 ? 5 : 7;
  }
  tick() {
    this.t += 1;
    if (this.state == this.S_SHOW) {
      var st = this.step();
      if (this.t >= 0) {
        var idx = __div(this.t, st);
        var phase = this.t % st;
        if (idx >= this.seq.size()) {
          this.state = this.S_INPUT;
          this.pos = 0;
          this.lit = -1;
          this.t = 0;
        } else {
          this.lit = phase < st - 2 ? this.seq[idx] : -1;
        }
      }
    } else if (this.state == this.S_INPUT) {
      if (this.t > 3) {
        this.lit = -1;
      }
    } else if (this.state == this.S_OK && this.t > 10) {
      this.seq.add(__div(Math.rand(), 256) % 4);
      this.startShow();
    } else if (this.state == this.S_FAIL && this.t > 14) {
      this.finish();
    }
    WatchUi.requestUpdate();
  }
  move(d) {
    if (this.state != this.S_INPUT) {
      return;
    }
    this.cursor = (this.cursor + d + 4) % 4;
    WatchUi.requestUpdate();
  }
  press() {
    if (this.state == this.S_END) {
      WatchUi.popView(WatchUi.SLIDE_DOWN);
      return;
    }
    if (this.state != this.S_INPUT) {
      return;
    }
    this.choose(this.cursor);
  }
  tapAt(x, y) {
    if (this.state != this.S_INPUT) {
      this.press();
      return;
    }
    var near = 0;
    var bd = 999999;
    for (var i = 0; i < 4; i++) {
      var p = this.tilePos(i);
      var dx = x - p[0];
      var dy = y - p[1];
      var d = dx * dx + dy * dy;
      if (d < bd) {
        bd = d;
        near = i;
      }
    }
    this.cursor = near;
    this.choose(near);
  }
  choose(i) {
    var now = System.getTimer();
    if (now - this.lastInput < 250) {
      return;
    }
    this.lastInput = now;
    this.lit = i;
    this.t = 0;
    if (this.seq[this.pos] == i) {
      this.pos += 1;
      if (this.pos >= this.seq.size()) {
        this.best = this.seq.size();
        this.state = this.S_OK;
        if (__has(Attention, "vibrate")) {
          Attention.vibrate([new Attention.VibeProfile(30, 60)]);
        }
      }
    } else {
      this.state = this.S_FAIL;
      if (__has(Attention, "vibrate")) {
        Attention.vibrate([new Attention.VibeProfile(60, 250)]);
      }
    }
    WatchUi.requestUpdate();
  }
  finish() {
    this.state = this.S_END;
    var dog = G.dog;
    if (this.best > dog.bestSeq) {
      dog.bestSeq = this.best;
    }
    var win = this.best >= this.WIN_LEN;
    var msg = Games.finish(dog, this.best, win);
    this.result = (this.best > 0 ? L.t("You remembered ", "Du husket ") + this.best + L.t(" in a row!", " på rad!") : L.t("Tricky one!", "Den var vrien!")) + "\n" + L.t("Best: ", "Rekord: ") + dog.bestSeq + "\n" + msg;
  }
  tilePos(i) {
    var cx = __div(this.w, 2);
    var cy = this.h * 0.59;
    var r = this.w * 0.17;
    if (i == 0) {
      return [cx, cy - r];
    }
    if (i == 1) {
      return [cx + r, cy];
    }
    if (i == 2) {
      return [cx, cy + r];
    }
    return [cx - r, cy];
  }
  onUpdate(dc) {
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    dc.setColor(Ui.DISC, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(__div(this.w, 2), __div(this.h, 2), (this.w * 0.44).toNumber());
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var ty = (this.h * 0.1).toNumber();
    Ui.drawTitle(dc, L.t("Remember it", "Husk rekka"), ty, null, true);
    if (this.state == this.S_END) {
      Ui.drawWrapped(dc, this.result, Graphics.FONT_TINY, __div(this.w, 2), (this.h * 0.32).toNumber(), this.w * 0.72, this.h * 0.45, Ui.TEXT);
      dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, (this.h * 0.82).toNumber(), Graphics.FONT_XTINY, L.t("OK: done", "OK: ferdig"), null);
      return;
    }
    var fh = dc.getFontHeight(Graphics.FONT_SMALL);
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    var info = this.state == this.S_SHOW ? L.t("Watch closely!", "Følg med!") : this.state == this.S_INPUT ? L.t("Your turn ", "Din tur ") + this.pos + "/" + this.seq.size() : this.state == this.S_OK ? L.t("Yes! One more!", "Ja! En til!") : L.t("Oops!", "Oi!");
    Ui.drawLine(dc, ty + fh, Graphics.FONT_XTINY, info, null);
    var s = this.w * 0.075;
    for (var i = 0; i < 4; i++) {
      var p = this.tilePos(i);
      var on = this.lit == i;
      var col = this.TILE_COL[i];
      if (this.state == this.S_FAIL && on) {
        col = 0xFF5252;
      }
      dc.setColor(on ? col : Ui.CARD, Graphics.COLOR_TRANSPARENT);
      dc.fillCircle(p[0].toNumber(), p[1].toNumber(), (s * 1.15).toNumber());
      if (this.state == this.S_INPUT && i == this.cursor) {
        dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth(3);
        dc.drawCircle(p[0].toNumber(), p[1].toNumber(), (s * 1.3).toNumber());
        dc.setPenWidth(1);
      }
      var ic = on ? 0xFFFFFF : col;
      if (i == 0) {
        DogArt.drawBone(dc, p[0], p[1], s * 0.7, ic);
      } else if (i == 1) {
        DogArt.drawBall(dc, p[0], p[1], s * 0.5);
      } else if (i == 2) {
        Ui.drawPaw(dc, p[0], p[1], s * 0.75, ic);
      } else {
        DogArt.drawHeart(dc, p[0], p[1] - s * 0.1, s * 0.75, ic);
      }
    }
    Ui.drawDots(dc, __div(this.w, 2), this.h * 0.925, this.pos, this.seq.size(), this.w * 0.011 + 1, Ui.GOLD);
  }
}
MemoryView.S_SHOW = 0;
MemoryView.S_INPUT = 1;
MemoryView.S_OK = 2;
MemoryView.S_FAIL = 3;
MemoryView.S_END = 4;
MemoryView.START_LEN = 3;
MemoryView.WIN_LEN = 5;
MemoryView.TILE_COL = [0xFF9F1C, 0x2EC4B6, 0xA77BFF, 0xFF4D6D];
globalThis.MemoryView = MemoryView;
class MemoryDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    return false;
  }
  onKey(evt) {
    if (evt.getKey() == WatchUi.KEY_ENTER) {
      this.view.press();
      return true;
    }
    return false;
  }
  onTap(evt) {
    var c = evt.getCoordinates();
    this.view.tapAt(c[0], c[1]);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.MemoryDelegate = MemoryDelegate;
class ActionMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onSelect(item) {
    var id = item.getId();
    if (id == "feed" || id == "pet" || id == "play" || id == "wash") {
      WatchUi.popView(WatchUi.SLIDE_DOWN);
      this.view.doAction(id == "feed" ? 1 : id == "pet" ? 2 : id == "play" ? 3 : 5);
    } else if (id == "walk") {
      Menus.openWalk();
    } else if (id == "games") {
      Menus.openGames();
    } else if (id == "chal") {
      var cv = new ChallengesView();
      Menus.pushView(cv, new ChallengesDelegate(cv));
    } else if (id == "shop") {
      Menus.openShop();
    } else if (id == "ach") {
      Menus.openTrophies();
    } else if (id == "report") {
      var rv = new ReportView();
      Menus.pushView(rv, new ReportDelegate(rv));
    } else if (id == "stats") {
      var st = new StatsView();
      Menus.pushView(st, new StatsDelegate(st));
    } else if (id == "log") {
      Menus.openLog();
    } else if (id == "status") {
      WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
      var sv = new StatusView();
      WatchUi.pushView(sv, new StatusDelegate(sv), WatchUi.SLIDE_UP);
    } else if (id == "settings") {
      Menus.openSettings();
    }
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
  }
}
globalThis.ActionMenuDelegate = ActionMenuDelegate;
class LogMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onSelect(item) {
    var id = item.getId();
    var dog = G.dog;
    Needs.update(dog);
    var msg = null;
    if (id == "w15") {
      msg = Exercise.logManual(dog, Exercise.WALK, 15, 1.2);
    } else if (id == "w30") {
      msg = Exercise.logManual(dog, Exercise.WALK, 30, 2.5);
    } else if (id == "w60") {
      msg = Exercise.logManual(dog, Exercise.WALK, 60, 5.0);
    } else if (id == "r3") {
      msg = Exercise.logManual(dog, Exercise.RUN, 20, 3.0);
    } else if (id == "r5") {
      msg = Exercise.logManual(dog, Exercise.RUN, 30, 5.0);
    }
    G.toasts = [msg];
    G.save();
    WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
    WatchUi.popView(WatchUi.SLIDE_DOWN);
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.LogMenuDelegate = LogMenuDelegate;
class SettingsMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onSelect(item) {
    var id = item.getId();
    if (id == "notify") {
      G.dog.notify = !G.dog.notify;
      item.setSub(Menus.notifyLabel(G.dog.notify));
      item.setColor(G.dog.notify ? 0x3DDC84 : Ui.MUTED);
      G.save();
      WatchUi.requestUpdate();
    } else if (id == "sitter") {
      Needs.update(G.dog);
      G.dog.sitter = !G.dog.sitter;
      item.setSub(Menus.sitterLabel(G.dog.sitter));
      item.setColor(G.dog.sitter ? 0x3DDC84 : Ui.MUTED);
      WatchUi.requestUpdate();
      G.dog.last = Time.now().value();
      G.toasts = [G.dog.sitter ? L.t(G.dog.name + " is staying with a dog sitter. Real sitters cost around " + Ui.money(Progress.SITTER_KR) + " a day.", G.dog.name + " bor hos en hundepasser. Ekte hundepassere koster rundt " + Ui.money(Progress.SITTER_KR) + " dagen.") : L.t(G.dog.name + " is home again!", G.dog.name + " er hjemme igjen!")];
      G.save();
    } else if (id == "about") {
      var v = new InfoView(L.t("About", "Om appen"), Menus.aboutPages());
      WatchUi.pushView(v, new InfoDelegate(v, null), WatchUi.SLIDE_LEFT);
    } else if (id == "lang") {
      Menus.openLanguage();
    } else if (id == "reset") {
      WatchUi.pushView(new WatchUi.Confirmation(L.t("Start over with a new dog?", "Starte på nytt med en ny hund?")), new ResetConfirmDelegate(), WatchUi.SLIDE_IMMEDIATE);
    }
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.SettingsMenuDelegate = SettingsMenuDelegate;
class ResetConfirmDelegate extends __base("WatchUi.ConfirmationDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onResponse(response) {
    if (response == WatchUi.CONFIRM_YES) {
      Menus.startOver();
    }
    return true;
  }
}
globalThis.ResetConfirmDelegate = ResetConfirmDelegate;
class LanguageMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onSelect(item) {
    L.setMode(item.getId());
    G.save();
    WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
    WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
    WatchUi.popView(WatchUi.SLIDE_DOWN);
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.LanguageMenuDelegate = LanguageMenuDelegate;
class WalkChoiceDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onSelect(item) {
    if (G.dog.sitter) {
      WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
      WatchUi.popView(WatchUi.SLIDE_DOWN);
      G.toasts = [L.t(G.dog.name + " is at the dog sitter.", G.dog.name + " er hos hundepasseren.")];
      return;
    }
    WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
    WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
    var wv = new WalkView(item.getId() == "sniff");
    WatchUi.pushView(wv, new WalkDelegate(wv), WatchUi.SLIDE_UP);
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.WalkChoiceDelegate = WalkChoiceDelegate;
class GamesMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onSelect(item) {
    WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
    WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
    if (item.getId() == "cups") {
      var cv = new CupsView();
      WatchUi.pushView(cv, new CupsDelegate(cv), WatchUi.SLIDE_UP);
    } else if (item.getId() == "memory") {
      var mv = new MemoryView();
      WatchUi.pushView(mv, new MemoryDelegate(mv), WatchUi.SLIDE_UP);
    } else if (item.getId() == "sniff") {
      var sv = new SniffView();
      WatchUi.pushView(sv, new SniffDelegate(sv), WatchUi.SLIDE_UP);
    } else {
      var nv = new CountView();
      WatchUi.pushView(nv, new CountDelegate(nv), WatchUi.SLIDE_UP);
    }
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.GamesMenuDelegate = GamesMenuDelegate;
class ShopMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onSelect(item) {
    Menus.openShopType(item.getId());
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.ShopMenuDelegate = ShopMenuDelegate;
class ShopItemsDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
    this.menu = null;
    this.title = null;
  }
  initialize(m, t) {
    super.initialize();
    this.menu = m;
    this.title = t;
  }
  onSelect(item) {
    var dog = G.dog;
    var id = item.getId();
    var msg = Shop.choose(dog, id);
    G.save();
    for (var i = 0; i < Shop.COUNT; i++) {
      var idx = this.menu.findItemById(i);
      if (idx != null && idx >= 0 && i != id) {
        var it = this.menu.getItem(idx);
        if (it != null) {
          it.setSub(Shop.status(dog, i));
        }
      }
    }
    item.setSub(msg);
    if (Shop.owns(dog, id)) {
      item.setColor(Menus.SHOP_COL[Shop.TYPE[id]]);
    }
    if (this.title != null) {
      this.title.setText(dog.bones + L.t(" treats", " godbiter"));
    }
    WatchUi.requestUpdate();
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.ShopItemsDelegate = ShopItemsDelegate;
class PlainMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
  }
  initialize() {
    super.initialize();
  }
  onSelect(item) {}
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
  }
}
globalThis.PlainMenuDelegate = PlainMenuDelegate;
class NameView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.DEL = "<";
    this.OK = "OK";
    this.DICE = "?";
    this.MAX_LEN = 12;
    this.ROWS = [["A", "B", "C", "D", "E", "F", "G"], ["H", "I", "J", "K", "L", "M", "N"], ["O", "P", "Q", "R", "S", "T", "U"], ["V", "W", "X", "Y", "Z", "Æ", "Ø"], ["Å", "?", "-", "<", "OK"]];
    this.IDEAS = ["Luna", "Milo", "Bella", "Max", "Nala", "Rufus", "Molly", "Charlie", "Kira", "Loki", "Saga", "Bamse", "Odin", "Frøya", "Teddy", "Daisy", "Pepper", "Biscuit", "Tassen", "Nemo", "Rocky", "Ruby", "Pippi", "Bjørn"];
    this.breed = null;
    this.text = "";
    this.keys = [];
    this.boxes = [];
    this.cursor = 0;
    this.showCursor = false;
    this.lastIdea = -1;
  }
  initialize(b) {
    super.initialize();
    this.breed = b;
    Math.srand(System.getTimer());
    for (var i = 0; i < this.ROWS.size(); i++) {
      for (var j = 0; j < this.ROWS[i].size(); j++) {
        this.keys.add(this.ROWS[i][j]);
      }
    }
  }
  press(key) {
    if (key.equals(this.OK)) {
      if (__len(this.text) > 0) {
        Menus.adopt(this.breed, this.text);
      }
      return;
    }
    if (key.equals(this.DEL)) {
      if (__len(this.text) > 0) {
        this.text = this.text.substring(0, __len(this.text) - 1);
      }
    } else if (key.equals(this.DICE)) {
      var i = __div(Math.rand(), 256) % this.IDEAS.size();
      if (i == this.lastIdea) {
        i = (i + 1) % this.IDEAS.size();
      }
      this.lastIdea = i;
      this.text = this.IDEAS[i];
    } else if (__len(this.text) < this.MAX_LEN) {
      if (key.equals("-") && (__len(this.text) == 0 || this.text.substring(__len(this.text) - 1, __len(this.text)).equals("-"))) {} else {
        this.text += __len(this.text) == 0 ? key : key.toLower();
      }
    }
    WatchUi.requestUpdate();
  }
  tap(x, y) {
    for (var i = 0; i < this.boxes.size(); i++) {
      var b = this.boxes[i];
      if (x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3]) {
        this.press(b[4]);
        return true;
      }
    }
    return false;
  }
  move(d) {
    if (!this.showCursor) {
      this.showCursor = true;
      WatchUi.requestUpdate();
      return;
    }
    this.cursor = (this.cursor + d + this.keys.size()) % this.keys.size();
    WatchUi.requestUpdate();
  }
  pressCursor() {
    this.showCursor = true;
    this.press(this.keys[this.cursor]);
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var cx = __div(w, 2);
    var r = __div(w, 2);
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    var center = Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER;
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, (h * 0.1).toNumber(), Graphics.FONT_XTINY, L.t("Name your dog", "Gi et navn"), null);
    var ty = (h * 0.235).toNumber();
    if (__len(this.text) == 0) {
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      dc.drawText(cx, ty, Graphics.FONT_SMALL, L.t("Type a name", "Skriv et navn"), center);
    } else {
      dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
      dc.drawText(cx, ty, Graphics.FONT_MEDIUM, this.text + "_", center);
    }
    this.boxes = [];
    var rowTop = (h * 0.33).toNumber();
    var rowH = (h * 0.105).toNumber();
    var k = 0;
    for (var ri = 0; ri < this.ROWS.size(); ri++) {
      var row = this.ROWS[ri];
      var y = rowTop + ri * rowH;
      var d0 = Ui.abs(y - r);
      var d1 = Ui.abs(y + rowH - r);
      var dmax = d0 > d1 ? d0 : d1;
      var maxW = (Math.sqrt(r * r - dmax * dmax) * 2 - 16).toNumber();
      var cellW = (w * 0.112).toNumber();
      if (ri == this.ROWS.size() - 1) {
        cellW = (w * 0.13).toNumber();
      }
      if (cellW * row.size() > maxW) {
        cellW = __div(maxW, row.size());
      }
      var x0 = cx - __div(cellW * row.size(), 2);
      for (var ci = 0; ci < row.size(); ci++) {
        var key = row[ci];
        var x = x0 + ci * cellW;
        var bx = x + 3;
        var by = y + 3;
        var bw = cellW - 6;
        var bh = rowH - 6;
        var isOk = key.equals(this.OK);
        dc.setColor(isOk ? __len(this.text) > 0 ? 0x3DDC84 : Ui.TRACK : key.equals(this.DICE) ? 0x3A2F5C : Ui.CARD, Graphics.COLOR_TRANSPARENT);
        dc.fillRoundedRectangle(bx, by, bw, bh, 8);
        if (this.showCursor && this.cursor == k) {
          dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
          dc.setPenWidth(3);
          dc.drawRoundedRectangle(bx, by, bw, bh, 8);
          dc.setPenWidth(1);
        }
        var kx = x + __div(cellW, 2);
        var ky = y + __div(rowH, 2);
        if (isOk) {
          dc.setColor(Ui.BG, Graphics.COLOR_TRANSPARENT);
          var a = __div(bh, 4);
          dc.setPenWidth(4);
          dc.drawLine(kx - a, ky, kx - __div(a, 3), ky + __div(a * 2, 3));
          dc.drawLine(kx - __div(a, 3), ky + __div(a * 2, 3), kx + a, ky - __div(a * 2, 3));
          dc.setPenWidth(1);
        } else if (key.equals(this.DEL)) {
          dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
          var a2 = __div(bh, 4);
          dc.fillPolygon([[kx - a2 - __div(a2, 2), ky], [kx - __div(a2, 2), ky - a2], [kx + a2 + __div(a2, 2), ky - a2], [kx + a2 + __div(a2, 2), ky + a2], [kx - __div(a2, 2), ky + a2]]);
        } else {
          dc.setColor(key.equals(this.DICE) ? Ui.C_MIND : Ui.TEXT, Graphics.COLOR_TRANSPARENT);
          dc.drawText(kx, ky, Graphics.FONT_TINY, key, center);
        }
        this.boxes.add([x, y, cellW, rowH, key]);
        k++;
      }
    }
  }
}
NameView.DEL = "<";
NameView.OK = "OK";
NameView.DICE = "?";
NameView.MAX_LEN = 12;
NameView.ROWS = [["A", "B", "C", "D", "E", "F", "G"], ["H", "I", "J", "K", "L", "M", "N"], ["O", "P", "Q", "R", "S", "T", "U"], ["V", "W", "X", "Y", "Z", "Æ", "Ø"], ["Å", "?", "-", "<", "OK"]];
NameView.IDEAS = ["Luna", "Milo", "Bella", "Max", "Nala", "Rufus", "Molly", "Charlie", "Kira", "Loki", "Saga", "Bamse", "Odin", "Frøya", "Teddy", "Daisy", "Pepper", "Biscuit", "Tassen", "Nemo", "Rocky", "Ruby", "Pippi", "Bjørn"];
globalThis.NameView = NameView;
class NameDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onTap(evt) {
    var c = evt.getCoordinates();
    return this.view.tap(c[0], c[1]);
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    return false;
  }
  onKey(evt) {
    if (evt.getKey() == WatchUi.KEY_ENTER) {
      this.view.pressCursor();
      return true;
    }
    return false;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_RIGHT);
    return true;
  }
}
globalThis.NameDelegate = NameDelegate;
class ReportView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.page = 0;
    this.r = null;
    this.pages = 5;
    this.past = null;
  }
  initialize() {
    super.initialize();
    this.r = Report.compute(G.dog);
    this.past = Report.pastDogs();
    if (this.past.size() > 0) {
      this.pages = 6;
    }
  }
  move(d) {
    this.page = (this.page + d + this.pages) % this.pages;
    WatchUi.requestUpdate();
  }
  verdict(v) {
    if (v >= 85) {
      return L.t("Ready!", "Klar!");
    }
    if (v >= 70) {
      return L.t("Nearly ready", "Nesten klar");
    }
    if (v >= 50) {
      return L.t("Getting there", "På god vei");
    }
    return L.t("Not yet", "Ikke ennå");
  }
  scoreCol(v) {
    if (v >= 85) {
      return 0x3DDC84;
    }
    if (v >= 70) {
      return Ui.C_EX;
    }
    if (v >= 50) {
      return Ui.GOLD;
    }
    return Ui.C_FOOD;
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var dog = G.dog;
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    var owned = Progress.daysOwned(dog);
    var title = owned >= 30 ? L.t("Report: day ", "Rapport: dag ") + this.r[6] : L.t("Report so far", "Rapport så langt");
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var y = (h * 0.11).toNumber();
    y += Ui.drawTitle(dc, title, y, null, true) + 4;
    var fh = dc.getFontHeight(Graphics.FONT_XTINY);
    if (this.page == 0) {
      var cx = __div(w, 2);
      var cy = (h * 0.45).toNumber();
      var rr = (w * 0.17).toNumber();
      var pw = (w * 0.04).toNumber();
      dc.setPenWidth(pw);
      dc.setColor(Ui.TRACK, Graphics.COLOR_TRANSPARENT);
      dc.drawCircle(cx, cy, rr);
      var v = this.r[5];
      if (v > 0) {
        dc.setColor(this.scoreCol(v), Graphics.COLOR_TRANSPARENT);
        dc.drawArc(cx, cy, rr, Graphics.ARC_CLOCKWISE, 90, 90 - (v * 3.6).toNumber() + (v >= 100 ? 1 : 0));
      }
      dc.setPenWidth(1);
      dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
      dc.drawText(cx, cy, Graphics.FONT_NUMBER_MILD, v + "%", Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
      dc.setColor(this.scoreCol(v), Graphics.COLOR_TRANSPARENT);
      dc.drawText(cx, cy + rr + pw, Graphics.FONT_TINY, this.verdict(v), Graphics.TEXT_JUSTIFY_CENTER);
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      var sub = owned >= 30 ? Breeds.name(dog.breed) : L.t("Full report: day 30", "Full rapport: dag 30");
      var sy = cy + rr + pw + dc.getFontHeight(Graphics.FONT_TINY);
      if (dc.getTextWidthInPixels(sub, Graphics.FONT_XTINY) <= Ui.chordW(dc, sy, dc.getFontHeight(Graphics.FONT_XTINY)) - 28) {
        Ui.drawLine(dc, sy, Graphics.FONT_XTINY, sub, null);
      }
    } else if (this.page == 1) {
      var x0 = w * 0.18;
      var bw = w * 0.64;
      var bh = (w * 0.022).toNumber();
      var cols = [Ui.C_EX, Ui.C_FOOD, Ui.C_MIND, Ui.C_HAPPY, Ui.GOLD];
      for (var i = 0; i < 5; i++) {
        dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
        dc.drawText(x0.toNumber(), y, Graphics.FONT_XTINY, Report.partName(i), Graphics.TEXT_JUSTIFY_LEFT);
        dc.setColor(cols[i], Graphics.COLOR_TRANSPARENT);
        dc.drawText((x0 + bw).toNumber(), y, Graphics.FONT_XTINY, this.r[i] + "%", Graphics.TEXT_JUSTIFY_RIGHT);
        Ui.drawBar(dc, x0, y + fh, bw, bh, this.r[i] / 100.0, cols[i]);
        y += fh + bh + (h * 0.012).toNumber();
      }
    } else if (this.page == 2) {
      Ui.drawWrapped(dc, Report.feedback(dog, this.r), Graphics.FONT_XTINY, __div(w, 2), y, w * 0.76, h * 0.62, Ui.TEXT);
    } else if (this.page == 3) {
      var days = owned > 0 ? owned : 1;
      var perMonth = __div(dog.costKr * 30, days);
      var lines = [[L.t("Cost so far", "Kostnad hittil"), Ui.money(dog.costKr), Ui.GOLD], [L.t("Per month", "Per måned"), Ui.money(perMonth), Ui.GOLD], [L.t("Vet visits", "Veterinærbesøk"), dog.vetVisits.toString(), Ui.C_FOOD], [L.t("Incidents", "Uhell"), dog.incidents.toString(), Ui.C_FOOD], [L.t("Sitter days", "Passerdager"), this.r[7].toString(), Ui.C_EX], [L.t("Best streak", "Lengste rekke"), dog.bestStreak.toString(), 0x3DDC84]];
      y = Ui.drawRows(dc, y, lines);
      if (y + 4 + fh * 2 < h * 0.88) {
        Ui.drawWrapped(dc, L.t("Rough estimate. Real costs vary a lot.", "Grovt anslag. Ekte kostnader varierer mye."), Graphics.FONT_XTINY, __div(w, 2), y + 4, w * 0.6, fh * 2, Ui.MUTED);
      }
    } else if (this.page == 4 && this.pages == 6) {
      dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, y, Graphics.FONT_XTINY, L.t("Earlier dogs", "Tidligere hunder"), null);
      y += fh + 4;
      var n = this.past.size() > 4 ? 4 : this.past.size();
      for (var i = this.past.size() - n; i < this.past.size(); i++) {
        var p = this.past[i];
        dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
        y += Ui.drawLine(dc, y, Graphics.FONT_XTINY, p[0] + ", " + Breeds.name(p[1]) + ": " + p[2] + L.t(" days", " dager"), null) + 2;
      }
      Ui.drawWrapped(dc, L.t("They moved to a friend with more time.", "De flyttet til en venn med bedre tid."), Graphics.FONT_XTINY, __div(w, 2), y + 4, w * 0.62, fh * 2, Ui.C_HAPPY);
    } else {
      Ui.drawWrapped(dc, L.t("Just a simulation, not a test. A real dog also needs money, training, vet care, space and 10-15 years. Talk to dog owners first.", "Bare en simulering, ikke en test. En ekte hund trenger også penger, trening, veterinær, plass og 10-15 år. Snakk med hundeeiere først."), Graphics.FONT_XTINY, __div(w, 2), y, w * 0.76, h * 0.62, Ui.MUTED);
    }
    Ui.drawDots(dc, __div(w, 2), h * 0.93, this.page + 1, this.pages, w * 0.009 + 1, Ui.MUTED);
  }
}
globalThis.ReportView = ReportView;
class ReportDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    this.view.move(1);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.ReportDelegate = ReportDelegate;
class SniffView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.TRIES = 3;
    this.ROUNDS = 3;
    this.w = 0;
    this.h = 0;
    this.timer = null;
    this.frame = 0;
    this.round = 0;
    this.found = 0;
    this.treat = 0;
    this.dug = 0;
    this.tries = 0;
    this.cursor = 4;
    this.showCursor = false;
    this.msg = "";
    this.msgCol = 0xFFFFFF;
    this.revealUntil = -1;
    this.done = false;
    this.result = "";
    this.lastInput = 0;
  }
  initialize() {
    super.initialize();
    Math.srand(System.getTimer());
    this.newRound();
  }
  onLayout(dc) {
    this.w = dc.getWidth();
    this.h = dc.getHeight();
  }
  onShow() {
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 100, true);
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
  }
  newRound() {
    this.treat = __div(Math.rand(), 256) % 9;
    this.dug = 0;
    this.tries = 0;
    this.revealUntil = -1;
    this.msg = L.t("Where is it? Sniff around!", "Hvor er den? Snus rundt!");
    this.msgCol = Ui.TEXT;
  }
  tick() {
    this.frame += 1;
    if (this.revealUntil >= 0 && this.frame > this.revealUntil) {
      this.round += 1;
      if (this.round >= this.ROUNDS) {
        this.finish();
      } else {
        this.newRound();
      }
    }
    WatchUi.requestUpdate();
  }
  move(d) {
    if (this.done || this.revealUntil >= 0) {
      return;
    }
    if (!this.showCursor) {
      this.showCursor = true;
      WatchUi.requestUpdate();
      return;
    }
    this.cursor = (this.cursor + d + 9) % 9;
    WatchUi.requestUpdate();
  }
  press() {
    if (this.done) {
      WatchUi.popView(WatchUi.SLIDE_DOWN);
      return;
    }
    this.showCursor = true;
    this.dig(this.cursor);
  }
  tapAt(x, y) {
    if (this.done) {
      this.press();
      return;
    }
    for (var i = 0; i < 9; i++) {
      var p = this.cellPos(i);
      var r = this.w * 0.085;
      if (Ui.abs(x - p[0]) < r && Ui.abs(y - p[1]) < r) {
        this.cursor = i;
        this.dig(i);
        return;
      }
    }
  }
  dig(i) {
    if (this.revealUntil >= 0) {
      return;
    }
    var now = System.getTimer();
    if (now - this.lastInput < 250) {
      return;
    }
    this.lastInput = now;
    if ((this.dug & 1 << i) != 0) {
      return;
    }
    this.dug = this.dug | 1 << i;
    this.tries += 1;
    if (i == this.treat) {
      this.found += 1;
      this.msg = L.t("Found it! Good nose!", "Fant den! God nese!");
      this.msgCol = 0x3DDC84;
      this.revealUntil = this.frame + 14;
      if (__has(Attention, "vibrate")) {
        Attention.vibrate([new Attention.VibeProfile(50, 120)]);
      }
      return;
    }
    var dx = Ui.abs(i % 3 - this.treat % 3);
    var dy = Ui.abs(__div(i, 3) - __div(this.treat, 3));
    var near = dx <= 1 && dy <= 1;
    if (this.tries >= this.TRIES) {
      this.msg = L.t("Out of tries. It was here!", "Tomt for forsøk. Den lå her!");
      this.msgCol = Ui.C_FOOD;
      this.revealUntil = this.frame + 18;
    } else if (near) {
      this.msg = L.t("Warm! Sniff, sniff!", "Varmt! Snus, snus!");
      this.msgCol = Ui.GOLD;
    } else {
      this.msg = L.t("Cold. Try further away.", "Kaldt. Prøv lenger unna.");
      this.msgCol = Ui.C_EX;
    }
    WatchUi.requestUpdate();
  }
  finish() {
    this.done = true;
    var win = this.found >= 2;
    var m = Games.finish(G.dog, this.found + (this.found == this.ROUNDS ? 1 : 0), win);
    this.result = L.t("Found ", "Fant ") + this.found + L.t(" of ", " av ") + this.ROUNDS + "!\n" + m;
  }
  cellPos(i) {
    var s = this.w * 0.165;
    return [__div(this.w, 2) + (i % 3 - 1) * s, this.h * 0.49 + (__div(i, 3) - 1) * s];
  }
  onUpdate(dc) {
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    dc.setColor(0x0E2A22, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(__div(this.w, 2), __div(this.h, 2), (this.w * 0.44).toNumber());
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var ty = (this.h * 0.1).toNumber();
    Ui.drawTitle(dc, L.t("Sniff it out", "Snus den opp"), ty, null, true);
    if (this.done) {
      Ui.drawWrapped(dc, this.result, Graphics.FONT_TINY, __div(this.w, 2), (this.h * 0.34).toNumber(), this.w * 0.7, this.h * 0.4, Ui.TEXT);
      dc.setColor(Ui.C_EX, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, (this.h * 0.8).toNumber(), Graphics.FONT_XTINY, L.t("OK: done", "OK: ferdig"), null);
      return;
    }
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, ty + dc.getFontHeight(Graphics.FONT_SMALL), Graphics.FONT_XTINY, L.t("Round ", "Runde ") + (this.round + 1) + "/" + this.ROUNDS + L.t("  Tries ", "  Forsøk ") + (this.TRIES - this.tries), null);
    var r = this.w * 0.065;
    for (var i = 0; i < 9; i++) {
      var p = this.cellPos(i);
      var x = p[0];
      var y = p[1];
      var isDug = (this.dug & 1 << i) != 0;
      var show = isDug || this.revealUntil >= 0 && i == this.treat;
      if (show) {
        dc.setColor(0x5A3E26, Graphics.COLOR_TRANSPARENT);
        dc.fillEllipse(x.toNumber(), (y + r * 0.3).toNumber(), (r * 0.95).toNumber(), (r * 0.5).toNumber());
        if (i == this.treat) {
          DogArt.drawBone(dc, x, y, r * 0.7, 0xE8C9A0);
        }
      } else {
        var sway = Math.sin((this.frame + i * 7) * 0.25) * r * 0.12;
        dc.setColor(0x2F8F4E, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([[x - r, y + r * 0.5], [x - r * 0.45 + sway, y - r * 0.8], [x - r * 0.1, y + r * 0.5]]);
        dc.fillPolygon([[x - r * 0.35, y + r * 0.5], [x + sway, y - r * 1.1], [x + r * 0.35, y + r * 0.5]]);
        dc.fillPolygon([[x + r * 0.1, y + r * 0.5], [x + r * 0.45 + sway, y - r * 0.8], [x + r, y + r * 0.5]]);
        dc.setColor(0x3DBA6A, Graphics.COLOR_TRANSPARENT);
        dc.fillPolygon([[x - r * 0.2, y + r * 0.5], [x + sway * 1.3, y - r * 0.7], [x + r * 0.2, y + r * 0.5]]);
      }
      if (this.showCursor && i == this.cursor && this.revealUntil < 0) {
        dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth(3);
        dc.drawCircle(x.toNumber(), y.toNumber(), (r * 1.2).toNumber());
        dc.setPenWidth(1);
      }
    }
    Ui.drawWrapped(dc, this.msg, Graphics.FONT_XTINY, __div(this.w, 2), (this.h * 0.78).toNumber(), this.w * 0.6, this.h * 0.1, this.msgCol);
  }
}
SniffView.TRIES = 3;
SniffView.ROUNDS = 3;
globalThis.SniffView = SniffView;
class SniffDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    return false;
  }
  onKey(evt) {
    if (evt.getKey() == WatchUi.KEY_ENTER) {
      this.view.press();
      return true;
    }
    return false;
  }
  onTap(evt) {
    var c = evt.getCoordinates();
    this.view.tapAt(c[0], c[1]);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.SniffDelegate = SniffDelegate;
class StatsView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.page = 0;
    this.PAGES = 4;
  }
  initialize() {
    super.initialize();
  }
  move(d) {
    this.page = (this.page + d + this.PAGES) % this.PAGES;
    WatchUi.requestUpdate();
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var dog = G.dog;
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    var titles = L.isEn() ? ["This week", "Walks", "Care", "Health & costs"] : ["Denne uka", "Turer", "Stell", "Helse og kostnad"];
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    var y = (h * 0.09).toNumber();
    y += Ui.drawTitle(dc, titles[this.page], y, null, true) + 6;
    if (this.page == 0) {
      this.drawWeek(dc, w, h, y, dog);
    } else if (this.page == 1) {
      Ui.drawRows(dc, y, [[L.t("Walks", "Turer"), dog.tWalks.toString(), Ui.C_EX], [L.t("Distance", "Distanse"), dog.tKm.toFloat().format("%.1f") + " km", Ui.C_EX], [L.t("Active time", "Aktiv tid"), __div(dog.tMin, 60) + " h " + dog.tMin % 60 + " min", Ui.C_EX], [L.t("New areas", "Nye steder"), dog.cells.size().toString(), Ui.C_MIND]]);
    } else if (this.page == 2) {
      Ui.drawRows(dc, y, [[L.t("Meals", "Måltider"), dog.tMeals.toString(), Ui.C_FOOD], [L.t("Cuddles", "Kos"), dog.tPets.toString(), Ui.C_HAPPY], [L.t("Brain games", "Hjernespill"), dog.tGames.toString(), Ui.C_MIND], [L.t("Challenges", "Utfordringer"), dog.tChal.toString(), Ui.GOLD]]);
    } else {
      var wt = dog.weight > 0.6 ? L.t("Overweight", "Overvekt") : dog.weight > 0.3 ? L.t("A bit chubby", "Litt rund") : L.t("Healthy", "Sunn");
      var yEnd = Ui.drawRows(dc, y, [[L.t("Trust", "Tillit"), dog.bond.toNumber() + "/100", Ui.C_HAPPY], [L.t("Weight", "Vekt"), wt, dog.weight > 0.6 ? 0xFF5252 : 0x3DDC84], [L.t("Vet visits", "Veterinærbesøk"), dog.vetVisits.toString(), Ui.C_FOOD], [L.t("Incidents", "Uhell"), dog.incidents.toString(), Ui.C_FOOD], [L.t("Days owned", "Dager med hund"), Progress.daysOwned(dog).toString(), Ui.TEXT], [L.t("Real-life cost", "Ekte kostnad"), Ui.money(dog.costKr), Ui.GOLD]]);
      dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
      Ui.drawLine(dc, yEnd + 4, Graphics.FONT_XTINY, L.t("Food, insurance, vet, extras", "Fôr, forsikring, vet, ekstra"), null);
    }
    Ui.drawDots(dc, __div(w, 2), h * 0.93, this.page + 1, this.PAGES, w * 0.009 + 1, Ui.MUTED);
  }
  rows(dc, w, y, lines) {
    var fh = dc.getFontHeight(Graphics.FONT_XTINY);
    for (var i = 0; i < lines.size(); i++) {
      dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
      dc.drawText((w * 0.17).toNumber(), y, Graphics.FONT_XTINY, lines[i][0], Graphics.TEXT_JUSTIFY_LEFT);
      dc.setColor(lines[i][2], Graphics.COLOR_TRANSPARENT);
      dc.drawText((w * 0.83).toNumber(), y, Graphics.FONT_XTINY, lines[i][1], Graphics.TEXT_JUSTIFY_RIGHT);
      y += fh + 1;
    }
  }
  drawWeek(dc, w, h, y, dog) {
    var goal = Breeds.EX_MIN[dog.breed];
    var vals = __newArr(7);
    var today = Progress.today();
    for (var i = 0; i < 7; i++) {
      vals[i] = 0;
    }
    vals[6] = dog.dActMin;
    for (var i = 0; i < dog.hist.size(); i++) {
      var e = dog.hist[i];
      var k = 6 - (today - e[0]);
      if (k >= 0 && k < 6) {
        vals[k] = e[2];
      }
    }
    var max = goal * 1.4;
    for (var i = 0; i < 7; i++) {
      if (vals[i] > max) {
        max = vals[i];
      }
    }
    var x0 = w * 0.2;
    var cw = __div(w * 0.6, 7);
    var base = h * 0.66;
    var top = y + 8;
    var bh = base - top;
    var hit = 0;
    for (var i = 0; i < 7; i++) {
      var v = vals[i];
      var f = __div(v, max.toFloat());
      var ok = v >= goal * 0.8;
      if (ok) {
        hit += 1;
      }
      dc.setColor(ok ? Ui.C_EX : i == 6 ? Ui.GOLD : Ui.TRACK, Graphics.COLOR_TRANSPARENT);
      var bx = (x0 + i * cw + cw * 0.15).toNumber();
      var hh = (bh * f).toNumber();
      if (hh < 3) {
        hh = 3;
      }
      dc.fillRoundedRectangle(bx, (base - hh).toNumber(), (cw * 0.7).toNumber(), hh, 3);
    }
    var gyl = (base - __div(bh * goal, max)).toNumber();
    dc.setColor(Ui.C_HAPPY, Graphics.COLOR_TRANSPARENT);
    for (var x = x0.toNumber(); x < (x0 + w * 0.6).toNumber(); x += 8) {
      dc.drawLine(x, gyl, x + 4, gyl);
    }
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    var fh = dc.getFontHeight(Graphics.FONT_XTINY);
    Ui.drawLine(dc, (base + 4).toNumber(), Graphics.FONT_XTINY, L.t("Goal met ", "Mål nådd ") + hit + "/7" + L.t(" days", " dager"), null);
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, (base + 4 + fh).toNumber(), Graphics.FONT_XTINY, L.t("Line = ", "Strek = ") + goal + L.t(" min/day", " min/dag"), null);
  }
}
StatsView.PAGES = 4;
globalThis.StatsView = StatsView;
class StatsDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    this.view.move(1);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.StatsDelegate = StatsDelegate;
class StatusView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.page = 0;
    this.PAGES = 3;
  }
  initialize() {
    super.initialize();
  }
  move(d) {
    this.page = (this.page + d + this.PAGES) % this.PAGES;
    WatchUi.requestUpdate();
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var dog = G.dog;
    Ui.antiAlias(dc);
    dc.setColor(Ui.BG, Ui.BG);
    dc.clear();
    var titles = L.isEn() ? ["Needs", "Progress", "Today"] : ["Behov", "Framgang", "I dag"];
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    Ui.drawTitle(dc, titles[this.page], (h * 0.09).toNumber(), null, true);
    var y = (h * 0.09).toNumber() + dc.getFontHeight(Graphics.FONT_SMALL) + 8;
    if (this.page == 0) {
      this.drawNeeds(dc, w, h, y, dog);
    } else if (this.page == 1) {
      this.drawProgress(dc, w, h, y, dog);
    } else {
      this.drawToday(dc, w, h, y, dog);
    }
    Ui.drawDots(dc, __div(w, 2), h * 0.93, this.page + 1, this.PAGES, w * 0.009 + 1, Ui.MUTED);
  }
  drawNeeds(dc, w, h, y, dog) {
    var vals = Ui.needs(dog);
    var fh = dc.getFontHeight(Graphics.FONT_XTINY);
    var x0 = w * 0.2;
    var bw = w * 0.6;
    var bh = (w * 0.025).toNumber();
    for (var i = 0; i < 4; i++) {
      dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
      dc.drawText(x0.toNumber(), y, Graphics.FONT_XTINY, Ui.needName(i), Graphics.TEXT_JUSTIFY_LEFT);
      dc.setColor(Ui.NEED_COLORS[i], Graphics.COLOR_TRANSPARENT);
      dc.drawText((x0 + bw).toNumber(), y, Graphics.FONT_XTINY, vals[i].toNumber().toString(), Graphics.TEXT_JUSTIFY_RIGHT);
      Ui.drawBar(dc, x0, y + fh + 1, bw, bh, vals[i] / 100.0, Ui.NEED_COLORS[i]);
      y += fh + bh + (h * 0.03).toNumber();
    }
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    dc.drawText(x0.toNumber(), y, Graphics.FONT_XTINY, L.t("Trust", "Tillit"), Graphics.TEXT_JUSTIFY_LEFT);
    dc.setColor(Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    dc.drawText((x0 + bw).toNumber(), y, Graphics.FONT_XTINY, dog.bond.toNumber().toString(), Graphics.TEXT_JUSTIFY_RIGHT);
    Ui.drawBar(dc, x0, y + fh + 1, bw, bh, dog.bond / 100.0, Ui.GOLD);
  }
  drawProgress(dc, w, h, y, dog) {
    var fh = dc.getFontHeight(Graphics.FONT_XTINY);
    var lvl = Progress.level(dog.xp);
    var stage = Progress.stageName(Progress.stage(dog.xp));
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    Ui.drawTitle(dc, dog.name + ": " + stage + L.t(", level ", ", nivå ") + lvl, y, null, false);
    y += dc.getFontHeight(Graphics.FONT_TINY) + 4;
    Ui.drawBar(dc, w * 0.2, y, w * 0.6, (w * 0.025).toNumber(), Progress.levelProgress(dog.xp), Ui.GOLD);
    y += (w * 0.025).toNumber() + 4;
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, y, Graphics.FONT_XTINY, dog.xp + " / " + Progress.xpFor(lvl + 1) + " XP", null);
    y += fh + 6;
    var next = lvl < 5 ? L.t("Young dog at level 5", "Unghund på nivå 5") : lvl < 10 ? L.t("Adult at level 10", "Voksen på nivå 10") : L.t("Fully grown!", "Fullvoksen!");
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, y, Graphics.FONT_XTINY, next, null);
    y += fh;
    Ui.drawLine(dc, y, Graphics.FONT_XTINY, L.t("Good days in a row: ", "Gode dager på rad: ") + dog.streak, null);
    y += fh;
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    y += Ui.drawLine(dc, y, Graphics.FONT_XTINY, L.t("Best streak: ", "Beste rekke: ") + dog.bestStreak, null);
    Ui.drawLine(dc, y, Graphics.FONT_XTINY, L.t("Rest days left: ", "Hviledager igjen: ") + dog.tokens + "/2", null);
  }
  drawToday(dc, w, h, y, dog) {
    var fh = dc.getFontHeight(Graphics.FONT_XTINY);
    var meals = Breeds.meals(dog.breed, Progress.stage(dog.xp));
    var steps = 0;
    var info = ActivityMonitor.getInfo();
    if (info != null && info.steps != null) {
      steps = info.steps;
    }
    var goal = Breeds.EX_MIN[dog.breed];
    var lines = [[L.t("Meals", "Måltider"), dog.dMeals + " / " + meals, Ui.C_FOOD], [L.t("Walks", "Turer"), dog.dActMin + " / " + goal + " min", Ui.C_EX], [L.t("Steps", "Skritt"), steps.toString(), Ui.C_EX], [L.t("Pets & play", "Kos og lek"), (dog.dPets + dog.dPlays).toString(), Ui.C_HAPPY], [L.t("XP today", "XP i dag"), dog.dXp.toString(), Ui.GOLD]];
    for (var i = 0; i < lines.size(); i++) {
      dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
      dc.drawText((w * 0.17).toNumber(), y, Graphics.FONT_XTINY, lines[i][0], Graphics.TEXT_JUSTIFY_LEFT);
      dc.setColor(lines[i][2], Graphics.COLOR_TRANSPARENT);
      dc.drawText((w * 0.83).toNumber(), y, Graphics.FONT_XTINY, lines[i][1], Graphics.TEXT_JUSTIFY_RIGHT);
      y += fh + 2;
    }
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, y + 2, Graphics.FONT_XTINY, L.t("Breed needs ", "Rasen trenger ") + Breeds.exText(dog.breed), null);
  }
}
StatusView.PAGES = 3;
globalThis.StatusView = StatusView;
class StatusDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onNextPage() {
    this.view.move(1);
    return true;
  }
  onPreviousPage() {
    this.view.move(-1);
    return true;
  }
  onSelect() {
    this.view.move(1);
    return true;
  }
  onBack() {
    WatchUi.popView(WatchUi.SLIDE_DOWN);
    return true;
  }
}
globalThis.StatusDelegate = StatusDelegate;
class WalkView extends __base("WatchUi.View") {
  __fields() {
    super.__fields();
    this.session = null;
    this.timer = null;
    this.frame = 0;
    this.started = 0;
    this.newCells = 0;
    this.gpsOk = false;
    this.flash = 0;
    this.sniff = false;
    this.tipAt = 0;
  }
  initialize(sn) {
    super.initialize();
    this.sniff = sn;
  }
  onShow() {
    if (this.session == null) {
      this.begin();
    }
    if (this.timer == null) {
      this.timer = new Timer.Timer();
    }
    this.timer.start(this.method("tick"), 200, true);
  }
  onHide() {
    if (this.timer != null) {
      this.timer.stop();
    }
  }
  begin() {
    this.started = Time.now().value();
    Position.enableLocationEvents(Position.LOCATION_CONTINUOUS, this.method("onPosition"));
    if (__has(Toybox, "ActivityRecording")) {
      this.session = ActivityRecording.createSession({
        "name": L.t("Dog walk", "Hundetur"),
        "sport": Activity.SPORT_WALKING
      });
      this.session.start();
    }
  }
  onPosition(info) {
    if (info == null || info.position == null) {
      return;
    }
    this.gpsOk = info.accuracy != null && info.accuracy >= Position.QUALITY_USABLE;
    if (!this.gpsOk || G.dog == null) {
      return;
    }
    var deg = info.position.toDegrees();
    if (Exercise.visitCell(G.dog, deg[0], deg[1])) {
      this.newCells += 1;
      this.flash = this.frame + 15;
      if (__has(Attention, "vibrate")) {
        Attention.vibrate([new Attention.VibeProfile(60, 150)]);
      }
    }
  }
  tick() {
    this.frame += 1;
    WatchUi.requestUpdate();
  }
  isRecording() {
    return this.session != null && this.session.isRecording();
  }
  pause() {
    if (this.isRecording()) {
      this.session.stop();
    }
  }
  resume() {
    if (this.session != null && !this.session.isRecording()) {
      this.session.start();
    }
  }
  elapsedMs() {
    var a = Activity.getActivityInfo();
    if (a != null && a.timerTime != null) {
      return a.timerTime;
    }
    return (Time.now().value() - this.started) * 1000;
  }
  distanceKm() {
    var a = Activity.getActivityInfo();
    if (a != null && a.elapsedDistance != null) {
      return a.elapsedDistance / 1000.0;
    }
    return 0.0;
  }
  finish() {
    var minutes = __div(this.elapsedMs(), 60000);
    var km = this.distanceKm();
    if (this.session != null) {
      if (this.session.isRecording()) {
        this.session.stop();
      }
      this.session.save();
      this.session = null;
    }
    Position.enableLocationEvents(Position.LOCATION_DISABLE, this.method("onPosition"));
    var dog = G.dog;
    Needs.update(dog);
    Exercise.rememberOwn(dog, this.started);
    var hour = Gregorian.info(new Time.Moment(this.started), Time.FORMAT_SHORT).hour;
    G.toasts = [Exercise.reward(dog, Exercise.WALK, minutes, km, this.newCells, hour, this.sniff)];
    G.save();
  }
  discard() {
    if (this.session != null) {
      if (this.session.isRecording()) {
        this.session.stop();
      }
      this.session.discard();
      this.session = null;
    }
    Position.enableLocationEvents(Position.LOCATION_DISABLE, this.method("onPosition"));
  }
  onUpdate(dc) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var dog = G.dog;
    Ui.antiAlias(dc);
    var gy = (h * 0.47).toNumber();
    Ui.drawBackdrop(dc, w, h, gy, dog.eqScene);
    var rec = this.isRecording();
    dc.setColor(rec ? Ui.C_EX : Ui.GOLD, Graphics.COLOR_TRANSPARENT);
    Ui.drawLine(dc, (h * 0.08).toNumber(), Graphics.FONT_XTINY, rec ? this.sniff ? L.t("Calm walk", "Rolig tur") : L.t("Walk with ", "Tur med ") + dog.name : L.t("Paused", "Pause"), null);
    dc.setColor(this.gpsOk ? 0x3DDC84 : 0xFF5252, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle(__div(w, 2), (h * 0.08).toNumber() + dc.getFontHeight(Graphics.FONT_XTINY) + 6, (w * 0.012 + 2).toNumber());
    var stage = Progress.stage(dog.xp);
    var pose = rec ? this.sniff && __div(this.frame, 25) % 3 == 0 ? DogArt.SNIFF : DogArt.TROT : DogArt.SIT;
    DogArt.draw(dc, __div(w, 2), gy, w * 0.085, dog.breed, stage, pose, pose == DogArt.SNIFF ? DogArt.FACE_OK : DogArt.FACE_HAPPY, this.frame, rec ? 3 : 1);
    var ms = this.elapsedMs();
    var sec = __div(ms, 1000);
    var t = __div(sec, 60).format("%02d") + ":" + (sec % 60).format("%02d");
    if (sec >= 3600) {
      t = __div(sec, 3600) + ":" + (__div(sec, 60) % 60).format("%02d") + ":" + (sec % 60).format("%02d");
    }
    var y = gy + (w * 0.03).toNumber();
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    dc.drawText(__div(w, 2), y, Graphics.FONT_NUMBER_MILD, t, Graphics.TEXT_JUSTIFY_CENTER);
    y += (dc.getFontHeight(Graphics.FONT_NUMBER_MILD) * 0.85).toNumber();
    dc.setColor(Ui.MUTED, Graphics.COLOR_TRANSPARENT);
    dc.drawText(__div(w, 2), y, Graphics.FONT_TINY, this.distanceKm().format("%.2f") + " km", Graphics.TEXT_JUSTIFY_CENTER);
    y += dc.getFontHeight(Graphics.FONT_TINY);
    dc.setColor(this.frame < this.flash ? Ui.GOLD : Ui.C_MIND, Graphics.COLOR_TRANSPARENT);
    var cellText = this.frame < this.flash ? L.t("New area!", "Nytt område!") : L.t("New areas: ", "Nye områder: ") + this.newCells;
    if (this.sniff && this.frame >= this.flash && __div(this.frame, 40) % 2 == 1) {
      cellText = L.t("Let the dog sniff", "La hunden snuse");
    }
    if (y > h * 0.8) {
      y = (h * 0.8).toNumber();
    }
    Ui.drawLine(dc, y, Graphics.FONT_XTINY, cellText, null);
  }
}
globalThis.WalkView = WalkView;
class WalkDelegate extends __base("WatchUi.BehaviorDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onSelect() {
    this.openPause();
    return true;
  }
  onBack() {
    this.openPause();
    return true;
  }
  openPause() {
    this.view.pause();
    var m = DogMenu.create(L.t("Walk paused", "Tur på pause"));
    m.addItem(DogMenu.item(L.t("Resume", "Fortsett"), null, "resume", DogMenu.I_WALK, Ui.C_EX));
    m.addItem(DogMenu.item(L.t("Save walk", "Lagre tur"), L.t("Get the rewards", "Få belønningen"), "save", DogMenu.I_STAR, 0x3DDC84));
    m.addItem(DogMenu.item(L.t("Discard walk", "Forkast tur"), null, "discard", DogMenu.I_GEAR, 0xFF5252));
    DogMenu.push(m, new WalkMenuDelegate(this.view), WatchUi.SLIDE_UP);
  }
}
globalThis.WalkDelegate = WalkDelegate;
class WalkMenuDelegate extends __base("WatchUi.Menu2InputDelegate") {
  __fields() {
    super.__fields();
    this.view = null;
  }
  initialize(v) {
    super.initialize();
    this.view = v;
  }
  onSelect(item) {
    var id = item.getId();
    if (id == "resume") {
      this.view.resume();
      WatchUi.popView(WatchUi.SLIDE_DOWN);
    } else if (id == "save") {
      this.view.finish();
      WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
      WatchUi.popView(WatchUi.SLIDE_DOWN);
    } else if (id == "discard") {
      this.view.discard();
      WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
      WatchUi.popView(WatchUi.SLIDE_DOWN);
    }
  }
  onBack() {
    this.view.resume();
    WatchUi.popView(WatchUi.SLIDE_DOWN);
  }
}
globalThis.WalkMenuDelegate = WalkMenuDelegate;
Achievements.name = function (i) {
  return L.t(Achievements.NAME_EN[i], Achievements.NAME_NO[i]);
};
Achievements.desc = function (i) {
  return L.t(Achievements.DESC_EN[i], Achievements.DESC_NO[i]);
};
Achievements.earned = function (dog, i) {
  return (dog.ach & 1 << i) != 0;
};
Achievements.count = function (dog) {
  var n = 0;
  for (var i = 0; i < Achievements.COUNT; i++) {
    if (Achievements.earned(dog, i)) {
      n += 1;
    }
  }
  return n;
};
Achievements.cond = function (dog, i) {
  if (i == 0) {
    return dog.tWalks >= 1;
  }
  if (i == 1) {
    return dog.cells.size() >= 10;
  }
  if (i == 2) {
    return dog.bestStreak >= 7;
  }
  if (i == 3) {
    return dog.bestStreak >= 30;
  }
  if (i == 4) {
    return Progress.level(dog.xp) >= 5;
  }
  if (i == 5) {
    return Progress.level(dog.xp) >= 10;
  }
  if (i == 6) {
    return dog.tKm >= 42;
  }
  if (i == 7) {
    return dog.tKm >= 100;
  }
  if (i == 8) {
    return dog.tGames >= 10;
  }
  if (i == 9) {
    return dog.bestSeq >= 6;
  }
  if (i == 10) {
    return dog.perfectDays >= 1;
  }
  if (i == 11) {
    return dog.tChal >= 30;
  }
  if (i == 12) {
    return dog.tPets >= 100;
  }
  if (i == 13) {
    return dog.tMeals >= 100;
  }
  if (i == 14) {
    return Progress.daysOwned(dog) >= 30;
  }
  if (i == 15) {
    return Progress.daysOwned(dog) >= 90;
  }
  if (i == 16) {
    return G.rainWalk;
  }
  if (i == 17) {
    return G.earlyWalk;
  }
  if (i == 18) {
    return dog.bond >= 90;
  }
  if (i == 19) {
    return Shop.ownedCount(dog) >= 10;
  }
  return false;
};
Achievements.check = function (dog) {
  for (var i = 0; i < Achievements.COUNT; i++) {
    if (!Achievements.earned(dog, i) && Achievements.cond(dog, i)) {
      dog.ach = dog.ach | 1 << i;
      dog.bones += Achievements.BONES[i];
      G.toast(L.t("Achievement: ", "Prestasjon: ") + Achievements.name(i) + "! +" + Achievements.BONES[i] + L.t(" treats", " godbiter"));
    }
  }
};
Breeds.name = function (b) {
  return L.t(Breeds.NAMES_EN[b], Breeds.NAMES_NO[b]);
};
Breeds.exText = function (b) {
  return L.t(Breeds.EX_EN[b], Breeds.EX_NO[b]);
};
Breeds.mindText = function (b) {
  return L.t(Breeds.MIND_EN[b], Breeds.MIND_NO[b]);
};
Breeds.socialText = function (b) {
  return L.t(Breeds.SOCIAL_EN[b], Breeds.SOCIAL_NO[b]);
};
Breeds.feedText = function (b) {
  return L.t(Breeds.FEED_EN[b], Breeds.FEED_NO[b]);
};
Breeds.personality = function (b) {
  return L.t(Breeds.PERS_EN[b], Breeds.PERS_NO[b]);
};
Breeds.diffText = function (b) {
  var d = Breeds.DIFFICULTY[b];
  return L.t(Breeds.DIFF_EN[d], Breeds.DIFF_NO[d]);
};
Breeds.petLine = function (b) {
  return L.t(Breeds.PET_EN[b], Breeds.PET_NO[b]);
};
Breeds.meals = function (b, stage) {
  return stage == 0 ? 3 : 2;
};
Breeds.exPerMinute = function (b) {
  return 90.0 / Breeds.EX_MIN[b];
};
Breeds.exRate = function (b) {
  return 2.0 + Breeds.ENERGY[b] * 0.4;
};
Care.xpText = function (x) {
  return x > 0 ? "  +" + x + " XP" : "";
};
Care.feed = function (dog) {
  var meals = Breeds.meals(dog.breed, Progress.stage(dog.xp));
  if (dog.food >= 85) {
    return L.t(dog.name + " is full. Try again later.", dog.name + " er mett. Prøv igjen senere.");
  }
  if (dog.dMeals >= meals + 1) {
    dog.weight += 0.12;
    if (dog.weight > 1) {
      dog.weight = 1.0;
    }
    dog.food = dog.clamp(dog.food + 20);
    return L.t("Too many extras. Watch the weight!", "For mye ekstra. Pass på vekta!");
  }
  var gain = 100.0 / meals * 0.9;
  dog.food = dog.clamp(dog.food + gain);
  dog.addHappy(5);
  dog.dMeals += 1;
  dog.tMeals += 1;
  Challenges.onEvent(dog, Challenges.EV_FEED, null);
  Achievements.check(dog);
  if (dog.dMeals <= meals) {
    var x = Progress.addXp(dog, 5, Progress.SRC_CARE);
    return L.t("Yum! Meal ", "Nam! Måltid ") + dog.dMeals + L.t(" of ", " av ") + meals + Care.xpText(x);
  }
  dog.weight += 0.05;
  return L.t("Bonus snack. No XP for that one.", "Ekstra snacks, men ingen XP.");
};
Care.pet = function (dog) {
  dog.dPets += 1;
  dog.tPets += 1;
  var gain = dog.dPets <= 6 ? 8 : 2;
  dog.addHappy(gain);
  if (dog.dPets <= 3) {
    dog.bond += 0.5;
    if (dog.bond > 100) {
      dog.bond = 100.0;
    }
  }
  var x = dog.dPets <= 5 ? Progress.addXp(dog, 2, Progress.SRC_CARE) : 0;
  Challenges.onEvent(dog, Challenges.EV_PET, null);
  Achievements.check(dog);
  if (dog.bond < 30) {
    return L.t("Still a bit wary of you.", "Fortsatt litt skeptisk til deg.");
  }
  if (dog.happy < 35) {
    return L.t("A bit shy, but likes it.", "Litt sky, men liker det.");
  }
  return Breeds.petLine(dog.breed) + Care.xpText(x);
};
Care.wash = function (dog) {
  if (dog.dirt < 15) {
    return L.t(dog.name + " is already clean. Too many baths dry out the skin.", dog.name + " er allerede ren. For mye bading tørker ut huden.");
  }
  var was = dog.dirt;
  dog.dirt = 0.0;
  dog.addHappy(was >= 70 ? 8 : 4);
  dog.bond += 0.5;
  if (dog.bond > 100) {
    dog.bond = 100.0;
  }
  var x = Progress.addXp(dog, 3, Progress.SRC_CARE);
  if (was >= 70) {
    return L.t("Clean again! The flies are gone.", "Ren igjen! Fluene er borte.") + Care.xpText(x);
  }
  return L.t("Rinsed off the mud. Shake, shake!", "Gjørma er skylt av. Riste, riste!") + Care.xpText(x);
};
Care.play = function (dog) {
  if (dog.isSick()) {
    return L.t(dog.name + " is sick and needs rest today.", dog.name + " er syk og trenger hvile i dag.");
  }
  if (dog.food < 15) {
    return L.t(dog.name + " is too hungry to play.", dog.name + " er for sulten til å leke.");
  }
  if (dog.bond < 25) {
    dog.dPlays += 1;
    return L.t(dog.name + " isn't ready to play yet.", dog.name + " er ikke klar for lek ennå.");
  }
  dog.dPlays += 1;
  var full = dog.dPlays <= 3;
  dog.addHappy(full ? 10 : 3);
  dog.mind = dog.clamp(dog.mind + (full ? 4 : 1));
  dog.ex = dog.clamp(dog.ex + (full ? 3 : 1));
  if (full) {
    dog.dMind += 4;
  }
  var x = full ? Progress.addXp(dog, 4, Progress.SRC_CARE) : 0;
  Challenges.onEvent(dog, Challenges.EV_PLAY, null);
  if (dog.breed == Breeds.BORDER_COLLIE || dog.breed == Breeds.GOLDEN || dog.breed == Breeds.LABRADOR) {
    return L.t("Fetch! Again! Again!", "Apport! Igjen! Igjen!") + Care.xpText(x);
  }
  if (dog.breed == Breeds.BEAGLE) {
    return L.t("Found the toy by smell!", "Fant leken med nesa!") + Care.xpText(x);
  }
  return L.t("Caught it!", "Fanget den!") + Care.xpText(x);
};
Challenges.name = function (t) {
  return L.t(Challenges.NAME_EN[t], Challenges.NAME_NO[t]);
};
Challenges.desc = function (dog, t) {
  if (t == Challenges.STEPS) {
    return L.t("Reach ", "Nå ") + Exercise.stepGoal(dog) + L.t(" steps", " skritt");
  }
  return L.t(Challenges.DESC_EN[t], Challenges.DESC_NO[t]);
};
Challenges.isDone = function (dog, i) {
  return (dog.chDone & 1 << i) != 0;
};
Challenges.doneCount = function (dog) {
  var n = 0;
  for (var i = 0; i < 3; i++) {
    if (Challenges.isDone(dog, i)) {
      n += 1;
    }
  }
  return n;
};
Challenges.rnd = function (seed) {
  var x = seed * 1103515245 + 12345 & 0x7FFFFFFF;
  return x;
};
Challenges.weight = function (dog, t) {
  var b = dog.breed;
  var e = Breeds.ENERGY[b];
  if (t == Challenges.ADVENTURE) {
    return e >= 4 ? 3 : e == 3 ? 1 : 0;
  }
  if (t == Challenges.BRAIN) {
    return b == Breeds.BORDER_COLLIE || b == Breeds.GSD ? 4 : 2;
  }
  if (t == Challenges.SNIFF) {
    return b == Breeds.BEAGLE || b == Breeds.ELKHOUND || b == Breeds.DACHSHUND ? 4 : 2;
  }
  if (t == Challenges.PETS) {
    return b == Breeds.CAVALIER || b == Breeds.GOLDEN || b == Breeds.FRENCHIE ? 3 : 1;
  }
  return 2;
};
Challenges.pick = function (dog, seed, pool, taken) {
  var total = 0;
  for (var i = 0; i < pool.size(); i++) {
    if (taken.indexOf(pool[i]) < 0) {
      total += Challenges.weight(dog, pool[i]);
    }
  }
  if (total <= 0) {
    return pool[0];
  }
  var r = Challenges.rnd(seed) % total;
  for (var i = 0; i < pool.size(); i++) {
    var t = pool[i];
    if (taken.indexOf(t) >= 0) {
      continue;
    }
    r -= Challenges.weight(dog, t);
    if (r < 0) {
      return t;
    }
  }
  return pool[0];
};
Challenges.ensureToday = function (dog) {
  var t = Progress.today();
  if (dog.chDay == t) {
    return;
  }
  dog.chDay = t;
  dog.chDone = 0;
  dog.chChest = false;
  var seed = t * 7919 + dog.breed * 31 + dog.adoptDay;
  var taken = [];
  taken.add(Challenges.pick(dog, seed, [Challenges.TREASURE, Challenges.EXPLORE, Challenges.SNIFF], taken));
  var pool = [Challenges.BRAIN, Challenges.MORNING, Challenges.MEALS, Challenges.PLAY, Challenges.STEPS, Challenges.ADVENTURE, Challenges.PETS, Challenges.TREASURE];
  taken.add(Challenges.pick(dog, Challenges.rnd(seed + 1), pool, taken));
  taken.add(Challenges.pick(dog, Challenges.rnd(seed + 2), pool, taken));
  dog.ch = taken;
};
Challenges.onEvent = function (dog, ev, data) {
  Challenges.ensureToday(dog);
  for (var i = 0; i < 3; i++) {
    if (Challenges.isDone(dog, i)) {
      continue;
    }
    if (Challenges.meets(dog, dog.ch[i], ev, data)) {
      Challenges.complete(dog, i);
    }
  }
};
Challenges.meets = function (dog, t, ev, data) {
  if (ev == Challenges.EV_WALK) {
    var min = data["min"];
    if (t == Challenges.TREASURE) {
      return min >= 10;
    }
    if (t == Challenges.EXPLORE) {
      return data["cells"] > 0;
    }
    if (t == Challenges.SNIFF) {
      if (min < 15) {
        return false;
      }
      if (data["sniff"]) {
        return true;
      }
      return data["kind"] == Exercise.WALK && data["km"] > 0 && __div(data["km"], min / 60.0) < 3.5;
    }
    if (t == Challenges.MORNING) {
      return min >= 10 && data["hour"] < 10;
    }
    if (t == Challenges.ADVENTURE) {
      return min >= 45 && data["kind"] != Exercise.RUN;
    }
    return false;
  }
  if (ev == Challenges.EV_GAME) {
    return t == Challenges.BRAIN;
  }
  if (ev == Challenges.EV_FEED) {
    return t == Challenges.MEALS && dog.dMeals >= Breeds.meals(dog.breed, Progress.stage(dog.xp));
  }
  if (ev == Challenges.EV_PLAY) {
    return t == Challenges.PLAY && dog.dPlays >= 2;
  }
  if (ev == Challenges.EV_PET) {
    return t == Challenges.PETS && dog.dPets >= 3;
  }
  if (ev == Challenges.EV_STEPS) {
    return t == Challenges.STEPS && data >= Exercise.stepGoal(dog);
  }
  return false;
};
Challenges.complete = function (dog, i) {
  var t = dog.ch[i];
  dog.chDone = dog.chDone | 1 << i;
  var r = Challenges.REWARD[t];
  dog.mind = dog.clamp(dog.mind + r[0]);
  dog.dMind += r[0];
  dog.addHappy(r[1]);
  Progress.addXp(dog, r[2], Progress.SRC_BONUS);
  dog.bones += r[3];
  dog.dChal += 1;
  dog.tChal += 1;
  G.toast(L.t("Challenge done: ", "Utfordring klart: ") + Challenges.name(t) + "! +" + r[3] + L.t(" treats", " godbiter"));
  if (Challenges.doneCount(dog) == 3 && !dog.chChest) {
    dog.chChest = true;
    dog.perfectDays += 1;
    dog.bones += 10;
    Progress.addXp(dog, 25, Progress.SRC_BONUS);
    G.toast(L.t("Perfect day! Daily chest: +10 treats, +25 XP", "Perfekt dag! Dagens kiste: +10 godbiter, +25 XP"));
  }
  Achievements.check(dog);
};
DogArt.shade = function (c, f) {
  var r = (c >> 16 & 0xFF) * f;
  var g = (c >> 8 & 0xFF) * f;
  var b = (c & 0xFF) * f;
  if (r > 255) {
    r = 255;
  }
  if (g > 255) {
    g = 255;
  }
  if (b > 255) {
    b = 255;
  }
  return r.toNumber() << 16 | g.toNumber() << 8 | b.toNumber();
};
DogArt.ell = function (dc, x, y, rx, ry, ang) {
  if (ang > -0.02 && ang < 0.02) {
    dc.fillEllipse(x.toNumber(), y.toNumber(), rx.toNumber() + 1, ry.toNumber() + 1);
    return;
  }
  var ca = Math.cos(ang);
  var sa = Math.sin(ang);
  var pts = [];
  for (var i = 0; i < 14; i++) {
    var t = __div(i * Math.PI, 7);
    var ex = Math.cos(t) * rx;
    var ey = Math.sin(t) * ry;
    pts.add([x + ex * ca - ey * sa, y + ex * sa + ey * ca]);
  }
  dc.fillPolygon(pts);
};
DogArt.hp = function (dx, dy) {
  return [DogArt.hcx + dx * DogArt.hca - dy * DogArt.hsa, DogArt.hcy + dx * DogArt.hsa + dy * DogArt.hca];
};
DogArt.hcirc = function (dc, dx, dy, r) {
  var p = DogArt.hp(dx, dy);
  dc.fillCircle(p[0].toNumber(), p[1].toNumber(), r.toNumber() + 1);
};
DogArt.hell = function (dc, dx, dy, rx, ry) {
  var p = DogArt.hp(dx, dy);
  DogArt.ell(dc, p[0], p[1], rx, ry, DogArt.tilt);
};
DogArt.hpoly = function (dc, pts) {
  var out = [];
  for (var i = 0; i < pts.size(); i++) {
    out.add(DogArt.hp(pts[i][0], pts[i][1]));
  }
  dc.fillPolygon(out);
};
DogArt.draw = function (dc, cx, gy, s, b, stage, pose, face, frame, wag) {
  var bodyScale = stage == 0 ? 0.72 : stage == 1 ? 0.87 : 1.0;
  var headScale = stage == 0 ? 0.95 : stage == 1 ? 0.95 : 1.0;
  var bs = s * bodyScale;
  var L = bs * DogArt.LEN[b];
  var bh = bs * DogArt.BH[b] * (1.0 + DogArt.fat * 0.3);
  var legL = bs * DogArt.LEGL[b] * (stage == 0 ? 0.85 : 1.0);
  var legW = bs * DogArt.LEGW[b];
  var r = s * DogArt.HR[b] * headScale;
  var coat = Breeds.COAT[b];
  var coat2 = Breeds.COAT2[b];
  var far = DogArt.shade(coat, 0.72);
  var breath = Math.sin(frame * 0.35) * bh * 0.03;
  cx = cx - L * 0.45;
  DogArt.tilt = 0.0;
  if (face == DogArt.FACE_HAPPY || face == DogArt.FACE_JOY) {
    if (__div(frame, 30) % 2 == 0) {
      DogArt.tilt = Math.sin(frame * 0.2) * 0.16;
    }
  } else if (face == DogArt.FACE_OK && __div(frame, 45) % 3 == 1) {
    DogArt.tilt = 0.22;
  }
  DogArt.hca = Math.cos(DogArt.tilt);
  DogArt.hsa = Math.sin(DogArt.tilt);
  dc.setColor(0x0A1222, Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse((cx + L * 0.2).toNumber(), gy, (L * 1.35).toNumber(), (bs * 0.16 + 2).toNumber());
  if (pose == DogArt.LIE) {
    DogArt.drawLying(dc, cx, gy, bs, L, bh, legW, r, b, coat, coat2, far, face, frame, wag, breath);
    return;
  }
  var bodyCy = gy - legL - bh * 0.85;
  var ang = 0.0;
  if (pose == DogArt.BOW) {
    ang = 0.28;
    bodyCy += legL * 0.25;
  }
  var ph = pose == DogArt.TROT ? Math.sin(frame * 0.9) : 0.0;
  var frontX = cx + L * 0.6;
  var backX = cx - L * 0.62;
  var frontTop = bodyCy + Math.sin(ang) * L * 0.6;
  var backTop = bodyCy - Math.sin(ang) * L * 0.62;
  DogArt.drawLeg(dc, backX + bs * 0.12 - ph * bs * 0.12, backTop, gy, legW, far, b, coat2, true);
  DogArt.drawLeg(dc, frontX + bs * 0.12 + ph * bs * 0.12, frontTop, gy, legW, far, b, coat2, true);
  DogArt.drawTail(dc, cx - Math.cos(ang) * L * 0.9, bodyCy - bh * 0.35 - Math.sin(ang) * L * 0.9, bs, b, coat, coat2, frame, wag, pose == DogArt.BOW);
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  DogArt.ell(dc, cx, bodyCy + breath, L, bh, ang);
  if (b == Breeds.BORZOI) {
    DogArt.ell(dc, cx + L * 0.42, bodyCy + bh * 0.3 + breath, L * 0.5, bh * 1.15, ang);
    DogArt.ell(dc, cx - L * 0.3, bodyCy - bh * 0.3 + breath, L * 0.55, bh * 0.75, ang - 0.12);
  }
  DogArt.drawPattern(dc, cx, bodyCy + breath, L, bh, ang, b, coat, coat2);
  DogArt.drawLeg(dc, backX + ph * bs * 0.12, backTop, gy, legW, coat, b, coat2, false);
  DogArt.drawLeg(dc, frontX - ph * bs * 0.12, frontTop, gy, legW, coat, b, coat2, false);
  if (DogArt.dirt >= 40) {
    DogArt.drawMud(dc, cx, bodyCy, L, bh, gy, legW, backX + ph * bs * 0.12, frontX - ph * bs * 0.12);
  }
  var nx = cx + Math.cos(ang) * L * 0.78;
  var ny = bodyCy - bh * 0.45 + Math.sin(ang) * L * 0.78;
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  DogArt.ell(dc, nx, ny, bh * 0.62, bh * 0.85, -0.5);
  if (DogArt.PAT[b] == 2 || b == Breeds.BEAGLE || b == Breeds.CAVALIER || b == Breeds.GOLDEN) {
    dc.setColor(coat2, Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, nx + bh * 0.15, ny + bh * 0.35, bh * 0.38, bh * 0.55, -0.3);
  }
  var hx = nx + r * 0.25;
  var hy = ny - bh * 0.55 - r * 0.55;
  if (b == Breeds.BORZOI) {
    dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, nx + r * 0.1, ny - bh * 0.9, bh * 0.5, bh * 1.3, -0.35);
    hy -= r * 0.3;
  }
  if (pose == DogArt.SNIFF) {
    hx = cx + L * 1.05 + r * 0.25 + Math.sin(frame * 0.6) * r * 0.12;
    hy = gy - r * 1.05;
  } else if (pose == DogArt.EAT) {
    hx = cx + L * 1.05 + r * 0.2;
    hy = gy - r * 0.95 + (Math.sin(frame * 1.6) > 0 ? r * 0.1 : 0);
  } else if (pose == DogArt.BOW) {
    hx = cx + L * 1.0 + r * 0.2;
    hy = gy - r * 1.25;
  } else if (pose == DogArt.TROT) {
    hy += Math.sin(frame * 1.8) * r * 0.05;
  }
  hy += breath;
  DogArt.drawHead(dc, hx, hy, r, b, coat, coat2, face, frame);
};
DogArt.drawLeg = function (dc, x, top, bottom, w, col, b, coat2, isFar) {
  var h = bottom - top - w * 0.3;
  if (h < w) {
    h = w;
  }
  dc.setColor(col, Graphics.COLOR_TRANSPARENT);
  dc.fillRoundedRectangle((x - __div(w, 2)).toNumber(), top.toNumber(), w.toNumber(), h.toNumber(), __div(w, 2).toNumber());
  var sock = isFar ? DogArt.shade(coat2, 0.8) : coat2;
  if (DogArt.SOCKS[b]) {
    dc.setColor(sock, Graphics.COLOR_TRANSPARENT);
    var sh = h * 0.45;
    dc.fillRoundedRectangle((x - __div(w, 2)).toNumber(), (top + h - sh).toNumber(), w.toNumber(), sh.toNumber(), __div(w, 2).toNumber());
  }
  dc.setColor(DogArt.SOCKS[b] ? sock : col, Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse((x + w * 0.18).toNumber(), (bottom - w * 0.28).toNumber(), (w * 0.68).toNumber(), (w * 0.32 + 1).toNumber());
};
DogArt.drawPattern = function (dc, cx, cy, L, bh, ang, b, coat, coat2) {
  var p = DogArt.PAT[b];
  if (p == 1) {
    dc.setColor(coat2, Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, cx + L * 0.05, cy + bh * 0.45, L * 0.78, bh * 0.5, ang);
    dc.setColor(DogArt.SADDLE[b], Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, cx - L * 0.08, cy - bh * 0.28, L * 0.72, bh * 0.66, ang);
  } else if (p == 2) {
    dc.setColor(coat2, Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, cx + L * 0.08, cy + bh * 0.5, L * 0.82, bh * 0.48, ang);
  } else if (p == 3) {
    dc.setColor(Breeds.EAR_COL[b], Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, cx - L * 0.35, cy - bh * 0.3, L * 0.38, bh * 0.5, ang);
    DogArt.ell(dc, cx + L * 0.3, cy - bh * 0.45, L * 0.22, bh * 0.32, ang);
  }
  if (DogArt.FEATHER[b]) {
    dc.setColor(b == Breeds.BORDER_COLLIE ? coat2 : DogArt.shade(coat, 1.12), Graphics.COLOR_TRANSPARENT);
    for (var i = 0; i < 3; i++) {
      var x = cx - L * 0.3 + i * L * 0.3;
      var y = cy + bh * 0.85;
      dc.fillPolygon([[x - L * 0.16, y - bh * 0.2], [x + L * 0.16, y - bh * 0.2], [x - L * 0.06, y + bh * 0.25]]);
    }
  }
};
DogArt.drawMud = function (dc, cx, cy, L, bh, gy, legW, bx, fx) {
  var mud = 0x6B4A2B;
  var mud2 = 0x4E3520;
  dc.setColor(mud, Graphics.COLOR_TRANSPARENT);
  var ph = legW * 1.6;
  dc.fillRoundedRectangle((bx - legW * 0.6).toNumber(), (gy - ph).toNumber(), (legW * 1.2 + 1).toNumber(), ph.toNumber(), (legW * 0.4).toNumber());
  dc.fillRoundedRectangle((fx - legW * 0.6).toNumber(), (gy - ph).toNumber(), (legW * 1.2 + 1).toNumber(), ph.toNumber(), (legW * 0.4).toNumber());
  dc.fillEllipse((cx - L * 0.1).toNumber(), (cy + bh * 0.75).toNumber(), (L * 0.45).toNumber(), (bh * 0.22).toNumber());
  if (DogArt.dirt >= 70) {
    dc.setColor(mud2, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((cx - L * 0.45).toNumber(), (cy - bh * 0.1).toNumber(), (bh * 0.2).toNumber());
    dc.fillCircle((cx + L * 0.2).toNumber(), (cy + bh * 0.25).toNumber(), (bh * 0.16).toNumber());
    dc.fillCircle((cx + L * 0.55).toNumber(), (cy - bh * 0.35).toNumber(), (bh * 0.12).toNumber());
  }
};
DogArt.drawTail = function (dc, x, y, bs, b, coat, coat2, frame, wag, high) {
  var t = DogArt.TAIL[b];
  var sw = Math.sin(frame * (0.35 + wag * 0.45)) * (wag > 0 ? 0.35 : 0.06);
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  if (t == 1) {
    var cxx = x + bs * 0.12;
    var cyy = y - bs * 0.42 + sw * bs * 0.15;
    dc.setPenWidth((bs * 0.24).toNumber());
    dc.drawArc(cxx.toNumber(), cyy.toNumber(), (bs * 0.32).toNumber(), Graphics.ARC_CLOCKWISE, 300, 30);
    dc.setPenWidth(1);
    dc.setColor(b == Breeds.HUSKY ? coat2 : DogArt.shade(coat, 1.15), Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((cxx + bs * 0.28).toNumber(), (cyy - bs * 0.12).toNumber(), (bs * 0.14).toNumber());
    return;
  }
  if (t == 7) {
    var a1 = 1.15 - sw * 0.6 - (high ? 0.45 : 0.0);
    var l1 = bs * 0.7;
    var x1 = x - Math.cos(a1) * l1 * 0.55;
    var y1 = y + Math.sin(a1) * l1;
    var a2 = -0.55 + sw;
    var l2 = bs * 0.5;
    var x2 = x1 - Math.cos(a2) * l2;
    var y2 = y1 + Math.sin(a2) * l2;
    dc.setColor(DogArt.shade(coat, 0.93), Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, __div(x + x1, 2) + bs * 0.05, __div(y + y1, 2) + bs * 0.06, l1 * 0.5, bs * 0.13, Math.atan2(y1 - y, x1 - x));
    DogArt.ell(dc, __div(x1 + x2, 2), __div(y1 + y2, 2) + bs * 0.08, l2 * 0.55, bs * 0.14, Math.atan2(y2 - y1, x2 - x1));
    dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, __div(x + x1, 2), __div(y + y1, 2), l1 * 0.5, bs * 0.07, Math.atan2(y1 - y, x1 - x));
    DogArt.ell(dc, __div(x1 + x2, 2), __div(y1 + y2, 2), l2 * 0.5, bs * 0.07, Math.atan2(y2 - y1, x2 - x1));
    dc.fillCircle(x1.toNumber(), y1.toNumber(), (bs * 0.07).toNumber());
    return;
  }
  if (t == 4) {
    dc.fillCircle((x - bs * 0.06).toNumber(), (y - bs * 0.02).toNumber(), (bs * 0.13).toNumber());
    return;
  }
  var e = 0.35;
  var len = bs * 0.85;
  var th = bs * 0.12;
  if (t == 2) {
    e = -0.15;
    len = bs * 0.8;
    th = bs * 0.15;
  } else if (t == 3) {
    e = 0.25;
    len = bs * 0.95;
    th = bs * 0.2;
  } else if (t == 5) {
    e = -0.75;
    len = bs * 0.95;
    th = bs * 0.17;
  } else if (t == 6) {
    e = 0.95;
    len = bs * 0.8;
    th = bs * 0.07;
  }
  if (high) {
    e += 0.5;
  }
  e += sw;
  var dx = -Math.cos(e) * len;
  var dy = -Math.sin(e) * len;
  var a = Math.atan2(dy, dx);
  if (t == 3) {
    dc.setColor(DogArt.shade(coat, 1.12), Graphics.COLOR_TRANSPARENT);
    DogArt.ell(dc, x + dx * 0.55, y + dy * 0.55 + th * 0.35, len * 0.45, th * 0.8, a);
    dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  }
  if (t == 2) {
    var nxp = -Math.sin(a);
    var nyp = Math.cos(a);
    dc.fillPolygon([[x + nxp * th, y + nyp * th], [x + dx, y + dy], [x - nxp * th, y - nyp * th]]);
  } else {
    DogArt.ell(dc, x + dx * 0.5, y + dy * 0.5, len * 0.5, th, a);
  }
  if (DogArt.WHITE_TIP[b]) {
    dc.setColor(coat2, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((x + dx * 0.92).toNumber(), (y + dy * 0.92).toNumber(), (th * 1.1 + 1).toNumber());
  }
};
DogArt.drawHead = function (dc, hx, hy, r, b, coat, coat2, face, frame) {
  DogArt.hcx = hx;
  DogArt.hcy = hy;
  var ear = Breeds.EAR[b];
  var ec = Breeds.EAR_COL[b];
  var hw = DogArt.HW[b];
  var flick = frame % 53 < 3;
  if (b == Breeds.BORZOI) {
    DogArt.drawBorzoiHead(dc, r, coat, ec, face, frame, flick);
    return;
  }
  if (ear == 1 || ear == 2 || ear == 3 || ear == 5) {
    DogArt.drawUprightEars(dc, r, ear, ec, b, flick);
  }
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  DogArt.hell(dc, 0, 0, r * hw, r * (b == Breeds.FRENCHIE ? 0.92 : 1.0));
  if (b == Breeds.LABRADOR) {
    DogArt.hell(dc, 0, -r * 0.35, r * hw * 0.95, r * 0.6);
  }
  var fm = Breeds.FACE[b];
  if (fm == 4) {
    dc.setColor(ec, Graphics.COLOR_TRANSPARENT);
    DogArt.hcirc(dc, -r * 0.4, -r * 0.18, r * 0.42);
    DogArt.hcirc(dc, r * 0.4, -r * 0.18, r * 0.42);
  }
  if (fm == 1 || fm == 4) {
    dc.setColor(fm == 4 ? coat : coat2, Graphics.COLOR_TRANSPARENT);
    DogArt.hpoly(dc, [[-r * 0.1, -r * 0.98], [r * 0.1, -r * 0.98], [r * 0.32, r * 0.25], [-r * 0.32, r * 0.25]]);
  } else if (fm == 2) {
    dc.setColor(coat2, Graphics.COLOR_TRANSPARENT);
    DogArt.hell(dc, 0, r * 0.32, r * 0.8, r * 0.62);
    DogArt.hell(dc, -r * 0.38, -r * 0.45, r * 0.17, r * 0.1);
    DogArt.hell(dc, r * 0.38, -r * 0.45, r * 0.17, r * 0.1);
    DogArt.hpoly(dc, [[-r * 0.08, -r * 0.6], [r * 0.08, -r * 0.6], [r * 0.2, r * 0.1], [-r * 0.2, r * 0.1]]);
  }
  var sn = Breeds.SNOUT[b];
  var my = r * (0.32 + 0.08 * sn);
  var muzzle = coat2;
  if (fm == 3) {
    muzzle = b == Breeds.FRENCHIE ? 0x4A3A30 : b == Breeds.ELKHOUND ? 0x3E4248 : 0x2A2420;
  }
  dc.setColor(muzzle, Graphics.COLOR_TRANSPARENT);
  DogArt.hell(dc, 0, my, r * (b == Breeds.LABRADOR || b == Breeds.FRENCHIE ? 0.6 : 0.5), r * 0.34 * sn);
  if (b == Breeds.GSD) {
    DogArt.hpoly(dc, [[-r * 0.45, my - r * 0.1], [r * 0.45, my - r * 0.1], [r * 0.2, -r * 0.35], [-r * 0.2, -r * 0.35]]);
  }
  if (ear == 0 || ear == 4) {
    DogArt.drawFloppyEars(dc, r, ear, ec, face, b, flick);
  }
  DogArt.drawEyes(dc, r, b, face, frame);
  var ny = my - r * 0.2 * sn;
  dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
  DogArt.hell(dc, 0, ny, r * 0.19, r * 0.12);
  dc.setColor(0x8A8A8A, Graphics.COLOR_TRANSPARENT);
  DogArt.hcirc(dc, -r * 0.07, ny - r * 0.04, r * 0.035);
  DogArt.drawMouth(dc, ny + r * 0.16, r, face, frame);
  var cp = DogArt.hp(0, r * 0.9);
  DogArt.drawCollar(dc, cp[0], cp[1], r);
  if (face == DogArt.FACE_HAPPY || face == DogArt.FACE_JOY) {
    dc.setColor(DogArt.BLUSH, Graphics.COLOR_TRANSPARENT);
    DogArt.hell(dc, -r * 0.62, r * 0.22, r * 0.13, r * 0.08);
    DogArt.hell(dc, r * 0.62, r * 0.22, r * 0.13, r * 0.08);
  }
};
DogArt.drawBorzoiHead = function (dc, r, coat, ec, face, frame, flick) {
  dc.setColor(ec, Graphics.COLOR_TRANSPARENT);
  DogArt.hell(dc, -r * 0.5, -r * 0.62 - (flick ? r * 0.08 : 0), r * 0.26, r * 0.13);
  DogArt.hell(dc, r * 0.5, -r * 0.62, r * 0.26, r * 0.13);
  var cp = DogArt.hp(0, r * 0.75);
  DogArt.drawCollar(dc, cp[0], cp[1], r * 0.85);
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  DogArt.hell(dc, 0, -r * 0.22, r * 0.58, r * 0.6);
  DogArt.hpoly(dc, [[-r * 0.44, -r * 0.1], [r * 0.44, -r * 0.1], [r * 0.17, r * 1.05], [-r * 0.17, r * 1.05]]);
  DogArt.hell(dc, 0, r * 1.02, r * 0.18, r * 0.14);
  dc.setColor(ec, Graphics.COLOR_TRANSPARENT);
  DogArt.hell(dc, -r * 0.3, -r * 0.2, r * 0.24, r * 0.3);
  DogArt.hell(dc, r * 0.1, -r * 0.68, r * 0.22, r * 0.1);
  dc.setColor(DogArt.shade(coat, 0.9), Graphics.COLOR_TRANSPARENT);
  DogArt.hpoly(dc, [[-r * 0.05, r * 0.15], [r * 0.05, r * 0.15], [r * 0.03, r * 0.85], [-r * 0.03, r * 0.85]]);
  DogArt.drawEyes(dc, r * 0.8, Breeds.BORZOI, face, frame);
  var ny = r * 1.04;
  dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
  DogArt.hell(dc, 0, ny, r * 0.15, r * 0.1);
  dc.setColor(0x8A8A8A, Graphics.COLOR_TRANSPARENT);
  DogArt.hcirc(dc, -r * 0.05, ny - r * 0.03, r * 0.03);
  DogArt.drawMouth(dc, ny + r * 0.12, r * 0.8, face, frame);
  if (face == DogArt.FACE_HAPPY || face == DogArt.FACE_JOY) {
    dc.setColor(DogArt.BLUSH, Graphics.COLOR_TRANSPARENT);
    DogArt.hell(dc, -r * 0.42, r * 0.2, r * 0.1, r * 0.06);
    DogArt.hell(dc, r * 0.42, r * 0.2, r * 0.1, r * 0.06);
  }
};
DogArt.drawCollar = function (dc, x, y, r) {
  if (DogArt.collar < 0) {
    return;
  }
  var c = DogArt.COLLAR_COLS[DogArt.collar];
  dc.setColor(c, Graphics.COLOR_TRANSPARENT);
  if (DogArt.collar == 4) {
    dc.fillPolygon([[x - r * 0.62, y - r * 0.08], [x + r * 0.62, y - r * 0.08], [x, y + r * 0.55]]);
    dc.setColor(0xFFFFFF, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((x - r * 0.15).toNumber(), (y + r * 0.1).toNumber(), (r * 0.05 + 1).toNumber());
    dc.fillCircle((x + r * 0.18).toNumber(), (y + r * 0.02).toNumber(), (r * 0.05 + 1).toNumber());
    dc.fillCircle(x.toNumber(), (y + r * 0.28).toNumber(), (r * 0.05 + 1).toNumber());
    return;
  }
  if (DogArt.collar == 5) {
    dc.fillPolygon([[x, y + r * 0.08], [x - r * 0.42, y - r * 0.14], [x - r * 0.42, y + r * 0.3]]);
    dc.fillPolygon([[x, y + r * 0.08], [x + r * 0.42, y - r * 0.14], [x + r * 0.42, y + r * 0.3]]);
    dc.fillCircle(x.toNumber(), (y + r * 0.08).toNumber(), (r * 0.1 + 1).toNumber());
    return;
  }
  dc.fillRoundedRectangle((x - r * 0.55).toNumber(), (y - r * 0.06).toNumber(), (r * 1.1).toNumber(), (r * 0.17 + 2).toNumber(), (r * 0.08 + 1).toNumber());
  dc.setColor(0xFFD166, Graphics.COLOR_TRANSPARENT);
  dc.fillCircle(x.toNumber(), (y + r * 0.2).toNumber(), (r * 0.1 + 1).toNumber());
};
DogArt.drawUprightEars = function (dc, r, ear, ec, b, flick) {
  for (var side = -1; side <= 1; side += 2) {
    var outer;
    var inner;
    var f = flick && side == -1 ? r * 0.15 : 0;
    if (ear == 2) {
      outer = [[side * r * 0.25, -r * 0.75], [side * r * 1.1 - side * f, -r * 1.35 + f], [side * r * 0.95, -r * 0.15]];
      inner = [[side * r * 0.42, -r * 0.68], [side * r * 1.0 - side * f, -r * 1.12 + f], [side * r * 0.88, -r * 0.32]];
    } else if (ear == 1) {
      outer = [[side * r * 0.2, -r * 0.85], [side * r * 0.72 - side * f, -r * 1.5 + f], [side * r * 0.92, -r * 0.4]];
      inner = [[side * r * 0.36, -r * 0.8], [side * r * 0.7 - side * f, -r * 1.28 + f], [side * r * 0.8, -r * 0.55]];
    } else if (ear == 5) {
      outer = [[side * r * 0.12, -r * 0.8], [side * r * 0.78 - side * f, -r * 1.75 + f], [side * r * 0.98, -r * 0.35]];
      inner = [[side * r * 0.3, -r * 0.78], [side * r * 0.75 - side * f, -r * 1.48 + f], [side * r * 0.85, -r * 0.5]];
    } else {
      outer = [[side * r * 0.25, -r * 0.82], [side * r * 0.85, -r * 1.3 + f], [side * r * 0.95, -r * 0.38]];
      inner = [[side * r * 0.62, -r * 1.12 + f], [side * r * 1.12, -r * 0.98 + f], [side * r * 0.85, -r * 0.78]];
    }
    dc.setColor(ec, Graphics.COLOR_TRANSPARENT);
    DogArt.hpoly(dc, outer);
    if (ear == 3) {
      DogArt.hpoly(dc, inner);
    } else {
      dc.setColor(b == Breeds.HUSKY || b == Breeds.ELKHOUND ? 0xD9C6C6 : 0xE8A0A0, Graphics.COLOR_TRANSPARENT);
      DogArt.hpoly(dc, inner);
    }
  }
};
DogArt.drawFloppyEars = function (dc, r, ear, ec, face, b, flick) {
  var droop = face == DogArt.FACE_SAD ? r * 0.12 : 0;
  var rx = r * (ear == 4 ? 0.3 : 0.33);
  var ry = r * (ear == 4 ? 0.8 : 0.6);
  var ey = r * (ear == 4 ? 0.35 : 0.12) + droop;
  var feather = b == Breeds.GOLDEN || b == Breeds.CAVALIER;
  for (var side = -1; side <= 1; side += 2) {
    var lift = flick && side == 1 ? r * 0.2 : 0;
    if (feather) {
      dc.setColor(DogArt.shade(ec, 1.18), Graphics.COLOR_TRANSPARENT);
      DogArt.hell(dc, side * r * 0.95, ey + r * 0.12 - lift, rx * 1.25, ry * 1.05);
    }
    dc.setColor(ec, Graphics.COLOR_TRANSPARENT);
    DogArt.hell(dc, side * r * 0.9, ey - lift, rx, ry);
  }
};
DogArt.drawEyes = function (dc, r, b, face, frame) {
  var ey = -r * 0.1;
  var dx = r * 0.36;
  var er = r * 0.18;
  var blink = frame % 37 < 2;
  for (var side = -1; side <= 1; side += 2) {
    var p = DogArt.hp(side * dx, ey);
    var x = p[0];
    var y = p[1];
    if (face == DogArt.FACE_SLEEP || blink && face != DogArt.FACE_JOY) {
      dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth((r * 0.07 + 1).toNumber());
      dc.drawArc(x.toNumber(), (y - er * 0.3).toNumber(), er.toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 200, 340);
      dc.setPenWidth(1);
    } else if (face == DogArt.FACE_JOY) {
      dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
      dc.setPenWidth((r * 0.08 + 1).toNumber());
      dc.drawArc(x.toNumber(), (y + er * 0.4).toNumber(), er.toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 20, 160);
      dc.setPenWidth(1);
    } else {
      if (b == Breeds.BORDER_COLLIE || b == Breeds.LABRADOR || b == Breeds.GSD) {
        dc.setColor(0x7A7A84, Graphics.COLOR_TRANSPARENT);
        dc.fillCircle(x.toNumber(), y.toNumber(), (er * 1.25).toNumber());
      }
      dc.setColor(Breeds.EYE[b], Graphics.COLOR_TRANSPARENT);
      dc.fillCircle(x.toNumber(), y.toNumber(), er.toNumber());
      dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
      dc.fillCircle(x.toNumber(), (y + er * 0.08).toNumber(), (er * 0.62).toNumber());
      dc.setColor(Graphics.COLOR_WHITE, Graphics.COLOR_TRANSPARENT);
      dc.fillCircle((x - er * 0.32).toNumber(), (y - er * 0.35).toNumber(), (er * 0.36 + 1).toNumber());
      dc.fillCircle((x + er * 0.35).toNumber(), (y + er * 0.3).toNumber(), (er * 0.15 + 1).toNumber());
      if (face == DogArt.FACE_SAD) {
        dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth((r * 0.06 + 1).toNumber());
        var a = DogArt.hp(side * dx - side * er * 1.1, ey - er * 1.9);
        var c = DogArt.hp(side * dx + side * er * 0.9, ey - er * 1.35);
        dc.drawLine(a[0].toNumber(), a[1].toNumber(), c[0].toNumber(), c[1].toNumber());
        dc.setPenWidth(1);
      } else if (DogArt.tilt > 0.1 && side == 1) {
        dc.setColor(DogArt.shade(Breeds.COAT[b], 0.6), Graphics.COLOR_TRANSPARENT);
        dc.setPenWidth((r * 0.06 + 1).toNumber());
        var a2 = DogArt.hp(side * dx - er * 0.8, ey - er * 1.9);
        var c2 = DogArt.hp(side * dx + er * 0.8, ey - er * 2.2);
        dc.drawLine(a2[0].toNumber(), a2[1].toNumber(), c2[0].toNumber(), c2[1].toNumber());
        dc.setPenWidth(1);
      }
    }
  }
};
DogArt.drawMouth = function (dc, y, r, face, frame) {
  var w = r * 0.16;
  dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
  dc.setPenWidth((r * 0.05 + 1).toNumber());
  var c = DogArt.hp(0, y);
  if (face == DogArt.FACE_HAPPY || face == DogArt.FACE_JOY) {
    var pant = Math.sin(frame * 1.3) * r * 0.03;
    DogArt.hell(dc, 0, y + r * 0.06, r * 0.22, r * 0.14 + pant);
    dc.setColor(DogArt.TONGUE, Graphics.COLOR_TRANSPARENT);
    var tl = r * (0.18 + 0.04 * Math.sin(frame * 1.3));
    DogArt.hell(dc, 0, y + r * 0.12 + tl * 0.5, r * 0.12, tl);
  } else if (face == DogArt.FACE_CHEW) {
    var o = frame % 4 < 2 ? r * 0.1 : r * 0.04;
    DogArt.hell(dc, 0, y + r * 0.05, r * 0.15, o);
  } else if (face == DogArt.FACE_SAD) {
    dc.drawArc(c[0].toNumber(), (c[1] + r * 0.16).toNumber(), w.toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 30, 150);
  } else if (face == DogArt.FACE_SLEEP) {
    dc.drawLine((c[0] - w * 0.6).toNumber(), (c[1] + r * 0.04).toNumber(), (c[0] + w * 0.6).toNumber(), (c[1] + r * 0.04).toNumber());
  } else {
    dc.drawArc((c[0] - w * 0.7).toNumber(), c[1].toNumber(), (w * 0.7).toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 200, 340);
    dc.drawArc((c[0] + w * 0.7).toNumber(), c[1].toNumber(), (w * 0.7).toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 200, 340);
  }
  dc.setPenWidth(1);
};
DogArt.drawLying = function (dc, cx, gy, bs, L, bh, legW, r, b, coat, coat2, far, face, frame, wag, breath) {
  if (DogArt.bed > 0) {
    dc.setColor(DogArt.BED_COLS[DogArt.bed], Graphics.COLOR_TRANSPARENT);
    dc.fillEllipse((cx + L * 0.2).toNumber(), (gy - bs * 0.1).toNumber(), (L * 1.6).toNumber(), (bs * 0.4).toNumber());
    dc.setColor(DogArt.bed == 2 ? 0xE8C547 : 0x55627F, Graphics.COLOR_TRANSPARENT);
    dc.fillEllipse((cx + L * 0.2).toNumber(), (gy - bs * 0.2).toNumber(), (L * 1.4).toNumber(), (bs * 0.28).toNumber());
  }
  var bodyCy = gy - bh * 0.9;
  var tw = Math.sin(frame * 0.3) * bs * (wag > 0 ? 0.1 : 0.02);
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  if (DogArt.TAIL[b] == 1) {
    dc.fillCircle((cx - L * 0.85).toNumber(), (bodyCy - bh * 0.7).toNumber(), (bs * 0.2).toNumber());
  } else if (DogArt.TAIL[b] != 4) {
    DogArt.ell(dc, cx - L * 1.15, gy - bs * 0.12 + tw, L * 0.4, bs * 0.1, 0.1);
  }
  dc.setColor(far, Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse((cx - L * 0.45).toNumber(), (gy - bh * 0.55).toNumber(), (L * 0.4).toNumber(), (bh * 0.6).toNumber());
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  DogArt.ell(dc, cx, bodyCy + breath, L, bh * (1.0 + Math.sin(frame * 0.25) * 0.03), 0.0);
  DogArt.drawPattern(dc, cx, bodyCy + breath, L, bh, 0.0, b, coat, coat2);
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse((cx - L * 0.5).toNumber(), (gy - bh * 0.6).toNumber(), (L * 0.36).toNumber(), (bh * 0.55).toNumber());
  var pc = DogArt.SOCKS[b] ? coat2 : coat;
  dc.setColor(coat, Graphics.COLOR_TRANSPARENT);
  dc.fillRoundedRectangle((cx + L * 0.4).toNumber(), (gy - legW).toNumber(), (L * 0.8).toNumber(), legW.toNumber(), __div(legW, 2).toNumber());
  dc.setColor(pc, Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse((cx + L * 1.2).toNumber(), (gy - legW * 0.5).toNumber(), (legW * 0.7).toNumber(), (legW * 0.5).toNumber());
  DogArt.tilt = 0.0;
  DogArt.hca = 1.0;
  DogArt.hsa = 0.0;
  var hy = face == DogArt.FACE_SLEEP ? gy - r * 0.85 : gy - r * 1.05;
  DogArt.drawHead(dc, cx + L * 0.95, hy + breath, r * 0.95, b, coat, coat2, face, frame);
};
DogArt.drawBowl = function (dc, x, y, s, full) {
  var w = s * 0.75;
  if (full > 0) {
    dc.setColor(0x8B5A2B, Graphics.COLOR_TRANSPARENT);
    for (var i = 0; i < 5; i++) {
      dc.fillCircle((x - w * 0.5 + i * w * 0.25).toNumber(), (y - s * 0.22 - i % 2 * s * 0.05).toNumber(), (s * 0.1).toNumber());
    }
  }
  dc.setColor(0xE63946, Graphics.COLOR_TRANSPARENT);
  dc.fillPolygon([[x - w, y - s * 0.2], [x + w, y - s * 0.2], [x + w * 0.75, y], [x - w * 0.75, y]]);
  dc.setColor(0x9D1C26, Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse(x.toNumber(), (y - s * 0.2).toNumber(), w.toNumber(), (s * 0.07 + 1).toNumber());
  if (full > 0) {
    dc.setColor(0xA9713A, Graphics.COLOR_TRANSPARENT);
    dc.fillEllipse(x.toNumber(), (y - s * 0.22).toNumber(), (w * 0.85).toNumber(), (s * 0.06 + 1).toNumber());
  }
};
DogArt.drawHeart = function (dc, x, y, s, color) {
  dc.setColor(color, Graphics.COLOR_TRANSPARENT);
  var h = __div(s, 2);
  dc.fillCircle((x - h * 0.5).toNumber(), y.toNumber(), (h * 0.55).toNumber());
  dc.fillCircle((x + h * 0.5).toNumber(), y.toNumber(), (h * 0.55).toNumber());
  dc.fillPolygon([[x - h * 1.02, y + h * 0.15], [x + h * 1.02, y + h * 0.15], [x, y + h * 1.25]]);
};
DogArt.drawToy = function (dc, x, y, s, toy, frame) {
  if (toy == DogArt.TOY_FRISBEE) {
    dc.setColor(0xFF5D8F, Graphics.COLOR_TRANSPARENT);
    dc.fillEllipse(x.toNumber(), y.toNumber(), (s * 1.5).toNumber(), (s * 0.55).toNumber());
    dc.setColor(0xFFB3C9, Graphics.COLOR_TRANSPARENT);
    dc.fillEllipse(x.toNumber(), (y - s * 0.1).toNumber(), (s * 0.8).toNumber(), (s * 0.25).toNumber());
  } else if (toy == DogArt.TOY_ROPE) {
    var a = frame * 0.6;
    var dx = Math.cos(a) * s * 1.2;
    var dy = Math.sin(a) * s * 0.5;
    dc.setColor(0xE9D8A6, Graphics.COLOR_TRANSPARENT);
    dc.setPenWidth((s * 0.45).toNumber() + 1);
    dc.drawLine((x - dx).toNumber(), (y - dy).toNumber(), (x + dx).toNumber(), (y + dy).toNumber());
    dc.setPenWidth(1);
    dc.setColor(0x3A86FF, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((x - dx).toNumber(), (y - dy).toNumber(), (s * 0.4).toNumber());
    dc.setColor(0xE63946, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((x + dx).toNumber(), (y + dy).toNumber(), (s * 0.4).toNumber());
  } else if (toy == DogArt.TOY_DUCK) {
    dc.setColor(0xFFD60A, Graphics.COLOR_TRANSPARENT);
    dc.fillEllipse(x.toNumber(), (y + s * 0.2).toNumber(), (s * 1.0).toNumber(), (s * 0.6).toNumber());
    dc.fillCircle((x + s * 0.5).toNumber(), (y - s * 0.4).toNumber(), (s * 0.48).toNumber());
    dc.setColor(0xFF8C00, Graphics.COLOR_TRANSPARENT);
    dc.fillPolygon([[x + s * 0.9, y - s * 0.45], [x + s * 1.35, y - s * 0.3], [x + s * 0.9, y - s * 0.2]]);
    dc.setColor(DogArt.INK, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((x + s * 0.62).toNumber(), (y - s * 0.5).toNumber(), (s * 0.09 + 1).toNumber());
  } else {
    DogArt.drawBall(dc, x, y, s);
  }
};
DogArt.drawBone = function (dc, x, y, s, color) {
  dc.setColor(color, Graphics.COLOR_TRANSPARENT);
  dc.fillRectangle((x - s * 0.6).toNumber(), (y - s * 0.17).toNumber(), (s * 1.2).toNumber(), (s * 0.34 + 1).toNumber());
  var rr = (s * 0.24 + 1).toNumber();
  dc.fillCircle((x - s * 0.65).toNumber(), (y - s * 0.18).toNumber(), rr);
  dc.fillCircle((x - s * 0.65).toNumber(), (y + s * 0.18).toNumber(), rr);
  dc.fillCircle((x + s * 0.65).toNumber(), (y - s * 0.18).toNumber(), rr);
  dc.fillCircle((x + s * 0.65).toNumber(), (y + s * 0.18).toNumber(), rr);
};
DogArt.drawBall = function (dc, x, y, s) {
  dc.setColor(0xC8F04A, Graphics.COLOR_TRANSPARENT);
  dc.fillCircle(x.toNumber(), y.toNumber(), s.toNumber());
  dc.setColor(Graphics.COLOR_WHITE, Graphics.COLOR_TRANSPARENT);
  dc.setPenWidth(2);
  dc.drawArc((x - s * 0.9).toNumber(), y.toNumber(), s.toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 300, 60);
  dc.setPenWidth(1);
};
DogMenu.create = function (title) {
  var m = new DogMenuView(title);
  DogMenu.lastTitle = m;
  return m;
};
DogMenu.item = function (label, sub, id, icon, color) {
  return new DogMenuItem(id, label, sub, icon, color);
};
DogMenu.push = function (m, handler, anim) {
  WatchUi.pushView(m, new DogMenuDelegate(m, handler), anim);
};
Events.card = function (t, b) {
  G.cards.add([t, b]);
};
Events.money = function (kr) {
  return Ui.money(kr);
};
Events.newDay = function (dog) {
  var t = Progress.today();
  if (dog.lastEvent == t || dog.sitter) {
    return;
  }
  dog.lastEvent = t;
  Math.srand(t + dog.breed * 13 + System.getTimer());
  var b = dog.breed;
  var n = dog.name;
  var owned = Progress.daysOwned(dog);
  if (owned > 0 && owned % 30 == 0) {
    G.toast(L.t("Day " + owned + "! The readiness report is ready.", "Dag " + owned + "! Klar-for-hund-rapporten er klar."));
  }
  if (dog.dirt >= 90 && __div(Math.rand(), 256) % 3 == 0) {
    dog.costKr += 600;
    Events.card(L.t("Itchy skin", "Kløe"), L.t(n + " has been dirty for days, and flies love it. The vet found itchy skin: " + Events.money(600) + ". A wash after muddy walks helps.", n + " har vært skitten i flere dager, og fluene elsker det. Dyrlegen fant kløe i huden: " + Events.money(600) + ". En vask etter sølete turer hjelper."));
    return;
  }
  if (dog.neglect >= 2) {
    dog.vetVisits += 1;
    dog.costKr += 1500;
    dog.sickUntil = Time.now().value() + 20 * 3600;
    Events.card(L.t("Vet visit", "Veterinærbesøk"), L.t(n + " went " + dog.neglect + " days without proper care and got sick. The vet bill was about " + Events.money(1500) + ". " + n + " needs rest today.", n + " var " + dog.neglect + " dager uten skikkelig stell og ble syk. Veterinærregningen ble ca. " + Events.money(1500) + ". " + n + " må hvile i dag."));
    return;
  }
  if ((dog.mind < 30 || dog.ex < 25) && __div(Math.rand(), 256) % 100 < 65) {
    dog.incidents += 1;
    var k = __div(Math.rand(), 256) % 3;
    if (k == 0) {
      dog.costKr += 800;
      Events.card(L.t("Chewed shoes", "Tygde sko"), L.t("Bored dogs find their own jobs. " + n + " chewed up your shoes. New pair: " + Events.money(800) + ".", "Hunder som kjeder seg finner seg en jobb. " + n + " tygde i stykker skoene dine. Nye sko: " + Events.money(800) + "."));
    } else if (k == 1) {
      dog.xp -= 10;
      if (dog.xp < 0) {
        dog.xp = 0;
      }
      Events.card(L.t("Trash party", "Søppelfest"), L.t(n + " emptied the bin across the kitchen floor. -10 XP. More walks and brain games help.", n + " tømte søppelbøtta utover kjøkkengulvet. -10 XP. Flere turer og hjernespill hjelper."));
    } else {
      dog.bond -= 5;
      if (dog.bond < 0) {
        dog.bond = 0.0;
      }
      Events.card(L.t("Barking complaint", "Klage på bjeffing"), L.t("The neighbours complained: " + n + " barked for hours while alone. Under-stimulated dogs often do.", "Naboene klaget: " + n + " bjeffet i timevis alene. Understimulerte hunder gjør ofte det."));
    }
    return;
  }
  if (dog.weight > 0.6) {
    dog.vetVisits += 1;
    dog.costKr += 600;
    Events.card(L.t("Vet: overweight", "Veterinær: overvekt"), L.t("The vet says " + n + " is overweight. Fewer extras and more walks. Check-up: " + Events.money(600) + ".", "Veterinæren sier at " + n + " er overvektig. Mindre ekstra mat og flere turer. Kontroll: " + Events.money(600) + "."));
    dog.weight -= 0.15;
    return;
  }
  if (Exercise.isRaining()) {
    dog.rainDay = t;
    Events.card(L.t("Rainy day", "Regnværsdag"), L.t("It's raining, but " + n + " still needs a walk. Real dogs need walks in all weather. Walks today give +50% brain work.", "Det regner, men " + n + " trenger tur likevel. Ekte hunder må ut i all slags vær. Turer i dag gir +50 % hjernetrim."));
    return;
  }
  if (owned < 2 || __div(Math.rand(), 256) % 100 >= 33) {
    return;
  }
  var pool = [0, 1, 2];
  if (Breeds.EAR[b] == 0 || Breeds.EAR[b] == 4) {
    pool.add(3);
  }
  if (b == Breeds.LABRADOR || b == Breeds.GOLDEN || b == Breeds.BEAGLE) {
    pool.add(4);
  }
  if (b == Breeds.HUSKY || b == Breeds.BEAGLE) {
    pool.add(5);
  }
  if (b == Breeds.DACHSHUND) {
    pool.add(6);
  }
  if (b == Breeds.FRENCHIE) {
    pool.add(7);
  }
  if (b == Breeds.CAVALIER) {
    pool.add(8);
  }
  if (b == Breeds.GSD) {
    pool.add(9);
  }
  if (b == Breeds.ELKHOUND) {
    pool.add(10);
  }
  if (b == Breeds.BORDER_COLLIE) {
    pool.add(11);
  }
  if (Progress.stage(dog.xp) == 0) {
    pool.add(12);
  }
  var e = pool[__div(Math.rand(), 256) % pool.size()];
  Events.surprise(dog, e);
};
Events.surprise = function (dog, e) {
  var n = dog.name;
  if (e == 0) {
    dog.costKr += 900;
    Events.card(L.t("Vaccination", "Vaksinering"), L.t("Time for the yearly vaccine and health check: " + Events.money(900) + ".", "På tide med årlig vaksine og helsesjekk: " + Events.money(900) + "."));
  } else if (e == 1) {
    dog.costKr += 600;
    Events.card(L.t("Food bag empty", "Tom fôrsekk"), L.t("The food bag is empty. A new one costs about " + Events.money(600) + ".", "Fôrsekken er tom. En ny koster ca. " + Events.money(600) + "."));
  } else if (e == 2) {
    dog.costKr += 300;
    dog.addHappy(-10);
    Events.card(L.t("Long workday", "Lang arbeidsdag"), L.t("You were away for 9 hours. That's too long for most dogs. A dog walker costs about " + Events.money(300) + " a day.", "Du var borte i 9 timer. Det er for lenge for de fleste hunder. En hundelufter koster ca. " + Events.money(300) + " per dag."));
  } else if (e == 3) {
    dog.costKr += 1200;
    Events.card(L.t("Ear infection", "Ørebetennelse"), L.t("Floppy ears can trap moisture. " + n + " has an ear infection. Vet: " + Events.money(1200) + ".", "Hengeører kan holde på fukt. " + n + " har fått ørebetennelse. Veterinær: " + Events.money(1200) + "."));
  } else if (e == 4) {
    dog.costKr += 3000;
    Events.card(L.t("Ate a sock!", "Spiste en sokk!"), L.t(n + " swallowed a sock. Emergency vet: " + Events.money(3000) + ". Food-driven dogs eat almost anything.", n + " svelget en sokk. Akuttveterinær: " + Events.money(3000) + ". Matglade hunder spiser nesten hva som helst."));
  } else if (e == 5) {
    dog.costKr += 2000;
    Events.card(L.t("Great escape", "Rømningsforsøk"), L.t(n + " followed a scent and got out through the fence. Fence repair: " + Events.money(2000) + ".", n + " fulgte en lukt og kom seg ut gjennom gjerdet. Reparasjon: " + Events.money(2000) + "."));
  } else if (e == 6) {
    dog.costKr += 1200;
    Events.card(L.t("Sore back", "Vond rygg"), L.t(n + " jumped off the sofa and hurt the back. Dachshunds need ramps, not jumps. Vet: " + Events.money(1200) + ".", n + " hoppet ned fra sofaen og fikk vondt i ryggen. Dachshunder trenger rampe, ikke hopp. Veterinær: " + Events.money(1200) + "."));
  } else if (e == 7) {
    Events.card(L.t("Warm day", "Varm dag"), L.t("Short-nosed dogs overheat easily. Keep walks short and cool today, and bring water.", "Hunder med kort snute blir lett overopphetet. Hold turene korte og kjølige i dag, og ta med vann."));
  } else if (e == 8) {
    dog.costKr += 1500;
    Events.card(L.t("Heart check", "Hjertesjekk"), L.t("Cavaliers are prone to heart murmurs. Yearly heart scan: " + Events.money(1500) + ".", "Cavalierer er utsatt for bilyd på hjertet. Årlig hjerteundersøkelse: " + Events.money(1500) + "."));
  } else if (e == 9) {
    dog.costKr += 1500;
    Events.card(L.t("Hip check", "Hofteundersøkelse"), L.t("German Shepherds can get hip problems. X-ray check: " + Events.money(1500) + ".", "Schäfere kan få hofteproblemer. Røntgenkontroll: " + Events.money(1500) + "."));
  } else if (e == 10) {
    Events.card(L.t("Moose alert!", "Elgalarm!"), L.t(n + " smelled a moose and barked the whole forest awake. It's in the genes.", n + " kjente lukt av elg og bjeffet hele skogen våken. Det ligger i genene."));
  } else if (e == 11) {
    Events.card(L.t("Herding the kids", "Gjeter barna"), L.t(n + " tried to herd the neighbour's kids. Border Collies need a job, or they make one up.", n + " prøvde å gjete nabobarna. Border collier trenger en jobb, ellers lager de seg en."));
  } else if (e == 12) {
    Events.card(L.t("Puppy accident", "Valpeuhell"), L.t("A puddle on the carpet! Puppies need a toilet trip every 2 hours, and after every meal and nap.", "En dam på teppet! Valper må ut hver 2. time, og etter hvert måltid og hver lur."));
  }
};
Events.rehome = function (dog) {
  var past = Application.Storage.getValue("past");
  if (past == null) {
    past = [];
  }
  past.add([dog.name, dog.breed, Progress.daysOwned(dog), dog.costKr]);
  Application.Storage.setValue("past", past);
  G.cards = [[L.t("A new home", "Et nytt hjem"), L.t(dog.name + " was alone for " + dog.neglect + " days in a row. A friend with more time has taken " + dog.name + " in, and " + dog.name + " is doing well there.", dog.name + " var alene " + dog.neglect + " dager på rad. En venn med bedre tid har tatt over, og " + dog.name + " har det fint der.")], [L.t("What this means", "Hva betyr dette"), L.t("A real dog depends on you every single day. You can start again with a new dog. Your report will remember this.", "En ekte hund er avhengig av deg hver eneste dag. Du kan starte på nytt med en ny hund. Rapporten din husker dette.")]];
};
Exercise.sync = function (dog) {
  if (dog.sitter) {
    return;
  }
  Exercise.importHistory(dog);
  Exercise.creditSteps(dog);
};
Exercise.importHistory = function (dog) {
  if (!__has(Toybox, "UserProfile") || !__has(UserProfile, "getUserActivityHistory")) {
    return;
  }
  var it = null;
  try {
    it = UserProfile.getUserActivityHistory();
  } catch (e) {
    return;
  }
  if (it == null) {
    return;
  }
  var newest = dog.actSync;
  var found = [];
  var n = 0;
  var a = it.next();
  while (a != null && n < 40) {
    n += 1;
    if (a.startTime != null && a.duration != null && a.type != null) {
      var st = a.startTime.value();
      if (st > dog.actSync && !Exercise.isOwn(dog, st)) {
        var kind = Exercise.kindOf(a.type);
        if (kind >= 0) {
          var km = a.distance == null ? 0.0 : a.distance / 1000.0;
          found.add([st, kind, __div(a.duration.value(), 60), km]);
        }
      }
      if (st > newest) {
        newest = st;
      }
    }
    a = it.next();
  }
  Exercise.sortByStart(found);
  for (var i = 0; i < found.size(); i++) {
    var f = found[i];
    var hour = Gregorian.info(new Time.Moment(f[0]), Time.FORMAT_SHORT).hour;
    G.toast(Exercise.reward(dog, f[1], f[2], f[3], 0, hour, false));
  }
  dog.actSync = newest;
};
Exercise.sortByStart = function (arr) {
  for (var i = 1; i < arr.size(); i++) {
    var x = arr[i];
    var j = i - 1;
    while (j >= 0 && arr[j][0] > x[0]) {
      arr[j + 1] = arr[j];
      j -= 1;
    }
    arr[j + 1] = x;
  }
};
Exercise.isOwn = function (dog, st) {
  for (var i = 0; i < dog.own.size(); i++) {
    var d = st - dog.own[i];
    if (d < 0) {
      d = -d;
    }
    if (d < 180) {
      return true;
    }
  }
  return false;
};
Exercise.kindOf = function (sport) {
  if (sport == Activity.SPORT_WALKING) {
    return Exercise.WALK;
  }
  if (sport == Activity.SPORT_RUNNING) {
    return Exercise.RUN;
  }
  if (sport == Activity.SPORT_HIKING) {
    return Exercise.HIKE;
  }
  return -1;
};
Exercise.stepGoal = function (dog) {
  return 3000 + Breeds.ENERGY[dog.breed] * 1000;
};
Exercise.stepsToday = function () {
  var info = ActivityMonitor.getInfo();
  if (info == null || info.steps == null) {
    return 0;
  }
  return info.steps;
};
Exercise.creditSteps = function (dog) {
  var steps = Exercise.stepsToday();
  Challenges.onEvent(dog, Challenges.EV_STEPS, steps);
  var blocks = __div(steps - dog.dStepsCred, 1000);
  if (blocks <= 0) {
    return;
  }
  dog.dStepsCred += blocks * 1000;
  var already = (__div(dog.dStepsCred, 1000) - blocks) * 1.5;
  var gain = blocks * 1.5;
  if (already + gain > Exercise.STEP_EX_CAP) {
    gain = Exercise.STEP_EX_CAP - already;
  }
  if (gain > 0) {
    dog.ex = dog.clamp(dog.ex + gain);
    dog.addHappy(blocks * 0.5);
    Progress.addXp(dog, blocks, Progress.SRC_ACT);
    if (blocks >= 2) {
      G.toast(dog.dStepsCred + L.t(" steps today: +", " skritt i dag: +") + gain.toNumber() + L.t(" exercise", " mosjon"));
    }
  }
};
Exercise.isRaining = function () {
  if (!__has(Toybox, "Weather")) {
    return false;
  }
  try {
    var c = Weather.getCurrentConditions();
    if (c == null || c.condition == null) {
      return false;
    }
    var k = c.condition;
    return k == Weather.CONDITION_RAIN || k == Weather.CONDITION_LIGHT_RAIN || k == Weather.CONDITION_HEAVY_RAIN || k == Weather.CONDITION_SHOWERS || k == Weather.CONDITION_SCATTERED_SHOWERS || k == Weather.CONDITION_DRIZZLE || k == Weather.CONDITION_THUNDERSTORMS;
  } catch (e) {
    return false;
  }
};
Exercise.reward = function (dog, kind, minutes, km, newCells, hour, sniff) {
  var b = dog.breed;
  var label = (sniff ? L.t("Calm walk", "Rolig tur") : L.t(Exercise.KIND_EN[kind], Exercise.KIND_NO[kind])) + " " + minutes.toNumber() + " min";
  if (minutes < 5) {
    return label + L.t(": too short to count.", ": for kort til å telle.");
  }
  dog.tWalks += 1;
  dog.tKm += km;
  dog.tMin += minutes;
  Challenges.onEvent(dog, Challenges.EV_WALK, {
    "min": minutes,
    "hour": hour,
    "sniff": sniff,
    "cells": newCells,
    "kind": kind,
    "km": km
  });
  var maxMin = (Breeds.EX_MIN[b] * 1.6).toNumber();
  var credit = minutes;
  if (credit > maxMin - dog.dActMin) {
    credit = maxMin - dog.dActMin;
  }
  if (credit <= 0) {
    dog.addHappy(3);
    Achievements.check(dog);
    return label + L.t(": enough exercise today. Rest is good too!", ": nok trening i dag. Hvile er også bra!");
  }
  dog.dActMin += credit;
  var perMin = Breeds.exPerMinute(b);
  var exGain = credit * perMin;
  var happyGain = credit >= 20 ? 10 : 5;
  var mindGain = 5;
  var xpWant = __div(credit, 2);
  if (xpWant > 25) {
    xpWant = 25;
  }
  var extra = "";
  if (kind == Exercise.RUN) {
    var m = Breeds.RUN_MULT[b];
    exGain = credit * perMin * 1.5 * m;
    happyGain = m >= 1.0 ? 15 : 6;
    mindGain = 2;
    var kmXp = (km * 5).toNumber();
    xpWant = kmXp > xpWant ? kmXp : xpWant;
    if (xpWant > 30) {
      xpWant = 30;
    }
    if (m < 0.7) {
      extra = L.t(" Calm walks suit this breed better.", " Rolige turer passer rasen bedre.");
    }
    if (Progress.stage(dog.xp) == 0) {
      exGain = exGain * 0.5;
      extra = L.t(" Puppies shouldn't do long runs yet.", " Valper bør ikke ta lange løpeturer ennå.");
    }
  } else if (kind == Exercise.HIKE) {
    exGain = credit * perMin * 1.2;
    mindGain = 10;
    if (Breeds.ENERGY[b] <= 2 || b == Breeds.DACHSHUND) {
      exGain = credit * perMin * 0.8;
    }
  }
  if (sniff) {
    mindGain += 15;
    happyGain += 5;
  }
  if (kind == Exercise.WALK && minutes <= 40 && Breeds.ENERGY[b] <= 3) {
    happyGain += 5;
    if (!sniff) {
      extra = L.t(" Perfect for the breed!", " Perfekt for rasen!");
    }
  }
  if (newCells > 0) {
    var c = newCells > 3 ? 3 : newCells;
    mindGain += 8 * c;
    xpWant += 5 * c;
    extra = " " + newCells + L.t(" new areas!", " nye områder!") + extra;
  }
  if (dog.rainDay == Progress.today()) {
    mindGain = (mindGain * 1.5).toNumber();
    extra = L.t(" Rain walk bonus!", " Regnturbonus!") + extra;
  }
  if (dog.rainDay == Progress.today() || Exercise.isRaining()) {
    G.rainWalk = true;
  }
  if (hour < 7) {
    G.earlyWalk = true;
  }
  if (dog.weight > 0.5) {
    exGain = exGain * 0.8;
  }
  dog.ex = dog.clamp(dog.ex + exGain);
  dog.addHappy(happyGain);
  dog.dirt += (6 + credit * 0.25) * Breeds.DIRT[b] * (Exercise.isRaining() ? 2.0 : 1.0);
  if (dog.dirt > 100) {
    dog.dirt = 100.0;
  }
  dog.mind = dog.clamp(dog.mind + mindGain);
  dog.dMind += mindGain;
  var x = Progress.addXp(dog, xpWant, Progress.SRC_ACT);
  if (credit >= 25) {
    dog.restUntil = Time.now().value() + 20 * 60;
  }
  Achievements.check(dog);
  return label + ": +" + exGain.toNumber() + L.t(" exercise", " mosjon") + (x > 0 ? ", +" + x + " XP." : ".") + extra;
};
Exercise.logManual = function (dog, kind, minutes, km) {
  if (dog.dManual >= Exercise.MANUAL_PER_DAY) {
    return L.t("Max " + Exercise.MANUAL_PER_DAY + " manual walks per day.", "Maks " + Exercise.MANUAL_PER_DAY + " manuelle turer per dag.");
  }
  dog.dManual += 1;
  var hour = Gregorian.info(Time.now(), Time.FORMAT_SHORT).hour;
  return Exercise.reward(dog, kind, minutes, km, 0, hour, false);
};
Exercise.visitCell = function (dog, lat, lon) {
  var key = Math.floor(lat * 200).toNumber() * 100000 + Math.floor(lon * 100).toNumber() + 50000;
  for (var i = 0; i < dog.cells.size(); i++) {
    if (dog.cells[i] == key) {
      return false;
    }
  }
  dog.cells.add(key);
  if (dog.cells.size() > 400) {
    dog.cells = dog.cells.slice(dog.cells.size() - 400, null);
  }
  return true;
};
Exercise.rememberOwn = function (dog, start) {
  dog.own.add(start);
  if (dog.own.size() > 8) {
    dog.own = dog.own.slice(dog.own.size() - 8, null);
  }
};
G.toast = function (msg) {
  if (msg != null) {
    G.toasts.add(msg);
  }
};
G.save = function () {
  if (G.dog != null) {
    Store.save(G.dog);
  }
};
G.registerBackground = function () {
  if (!__has(Toybox, "Background")) {
    return;
  }
  try {
    Background.registerForTemporalEvent(new Time.Duration(60 * 60));
  } catch (e) {}
};
Games.finish = function (dog, score, win) {
  Needs.update(dog);
  dog.tGames += 1;
  if (dog.dGames >= Games.REWARDED_PER_DAY) {
    Achievements.check(dog);
    return L.t("Practice round. Rewards come back tomorrow.", "Treningsrunde. Belønning igjen i morgen.");
  }
  dog.dGames += 1;
  var mind = 15 + score * 3;
  if (mind > 35) {
    mind = 35;
  }
  dog.mind = dog.clamp(dog.mind + mind);
  dog.dMind += mind;
  dog.addHappy(5);
  var x = Progress.addXp(dog, 10, Progress.SRC_CARE);
  var msg = "+" + mind + L.t(" brain", " hjernetrim") + (x > 0 ? ", +" + x + " XP" : "");
  if (win) {
    dog.bones += 3;
    msg = msg + L.t(", +3 treats", ", +3 godbiter");
    Challenges.onEvent(dog, Challenges.EV_GAME, null);
  }
  Achievements.check(dog);
  G.save();
  return msg;
};
L.mode = function () {
  var m = Application.Storage.getValue(L.KEY);
  return m == null ? L.AUTO : m;
};
L.isEn = function () {
  if (L.en == null) {
    var m = L.mode();
    if (m == L.EN) {
      L.en = true;
    } else if (m == L.NO) {
      L.en = false;
    } else {
      L.en = System.getDeviceSettings().systemLanguage != System.LANGUAGE_NOB;
    }
  }
  return L.en;
};
L.t = function (e, n) {
  return L.isEn() ? e : n;
};
L.setMode = function (m) {
  Application.Storage.setValue(L.KEY, m);
  L.en = null;
};
Menus.openActions = function (view) {
  var dog = G.dog;
  Needs.update(dog);
  Challenges.ensureToday(dog);
  var meals = Breeds.meals(dog.breed, Progress.stage(dog.xp));
  var m = DogMenu.create(dog.name);
  m.addItem(DogMenu.item(L.t("Feed", "Gi mat"), L.t("Meal ", "Måltid ") + dog.dMeals + "/" + meals, "feed", DogMenu.I_FEED, Ui.C_FOOD));
  m.addItem(DogMenu.item(L.t("Pet", "Kos"), L.t("A little love", "Litt kos"), "pet", DogMenu.I_PET, Ui.C_HAPPY));
  m.addItem(DogMenu.item(L.t("Play", "Lek"), Shop.name(6 + dog.eqToy), "play", DogMenu.I_PLAY, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Wash", "Vask"), Menus.dirtLabel(dog.dirt), "wash", DogMenu.I_WASH, dog.dirt >= 70 ? 0xC9853F : 0x5DA9E9));
  m.addItem(DogMenu.item(L.t("Walk", "Gå tur"), L.t("GPS or calm walk", "GPS eller rolig tur"), "walk", DogMenu.I_WALK, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Brain games", "Hjernespill"), dog.dGames >= Games.REWARDED_PER_DAY ? L.t("Practice only", "Bare trening") : Games.REWARDED_PER_DAY - dog.dGames + L.t(" with reward", " med premie"), "games", DogMenu.I_BRAIN, Ui.C_MIND));
  m.addItem(DogMenu.item(L.t("Challenges", "Utfordringer"), Challenges.doneCount(dog) + L.t("/3 done", "/3 klart"), "chal", DogMenu.I_STAR, Ui.GOLD));
  m.addItem(DogMenu.item(L.t("Shop", "Butikk"), dog.bones + L.t(" treats", " godbiter"), "shop", DogMenu.I_BONE, 0xE8C9A0));
  m.addItem(DogMenu.item(L.t("Trophies", "Trofeer"), Achievements.count(dog) + "/" + Achievements.COUNT, "ach", DogMenu.I_CUP, Ui.GOLD));
  m.addItem(DogMenu.item(L.t("Report", "Rapport"), L.t("Ready? Day ", "Klar? Dag ") + Progress.daysOwned(dog), "report", DogMenu.I_REPORT, 0x3DDC84));
  m.addItem(DogMenu.item("Status", L.t("Needs and level", "Behov og nivå"), "status", DogMenu.I_STATUS, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Stats", "Statistikk"), L.t("Week and costs", "Uke og kostnader"), "stats", DogMenu.I_STATUS, Ui.C_MIND));
  m.addItem(DogMenu.item(L.t("Log a walk", "Logg tur"), L.t("Walk without the app", "Tur uten appen"), "log", DogMenu.I_LOG, Ui.MUTED));
  m.addItem(DogMenu.item(L.t("Settings", "Innstillinger"), null, "settings", DogMenu.I_GEAR, Ui.MUTED));
  DogMenu.push(m, new ActionMenuDelegate(view), WatchUi.SLIDE_UP);
};
Menus.openWalk = function () {
  var m = DogMenu.create(L.t("Walk", "Tur"));
  m.addItem(DogMenu.item(L.t("Walk", "Gåtur"), L.t("Exercise + explore", "Mosjon + nye steder"), "normal", DogMenu.I_WALK, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Calm walk", "Rolig tur"), L.t("The dog sets the pace", "Hunden bestemmer"), "sniff", DogMenu.I_NOSE, Ui.C_MIND));
  DogMenu.push(m, new WalkChoiceDelegate(), WatchUi.SLIDE_LEFT);
};
Menus.openGames = function () {
  var m = DogMenu.create(L.t("Brain games", "Hjernespill"));
  m.addItem(DogMenu.item(L.t("Find the treat", "Finn godbiten"), L.t("Follow the cup", "Følg koppen"), "cups", DogMenu.I_CUP, 0xC0392B));
  m.addItem(DogMenu.item(L.t("Remember it", "Husk rekka"), L.t("Best: ", "Rekord: ") + G.dog.bestSeq, "memory", DogMenu.I_BRAIN, Ui.C_MIND));
  m.addItem(DogMenu.item(L.t("Sniff it out", "Snus den opp"), L.t("Warm or cold?", "Varmt eller kaldt?"), "sniff", DogMenu.I_NOSE, 0x3DBA6A));
  m.addItem(DogMenu.item(L.t("Count the treats", "Tell godbitene"), L.t("Don't count the balls!", "Ikke tell ballene!"), "count", DogMenu.I_BONE, 0xE8C9A0));
  DogMenu.push(m, new GamesMenuDelegate(), WatchUi.SLIDE_LEFT);
};
Menus.openShop = function () {
  var dog = G.dog;
  var m = DogMenu.create(dog.bones + L.t(" treats", " godbiter"));
  for (var t = 0; t < 4; t++) {
    var n = 0;
    var tot = 0;
    for (var i = 0; i < Shop.COUNT; i++) {
      if (Shop.TYPE[i] == t) {
        tot += 1;
        if (Shop.owns(dog, i)) {
          n += 1;
        }
      }
    }
    m.addItem(DogMenu.item(L.t(Menus.SHOP_EN[t], Menus.SHOP_NO[t]), n + "/" + tot + L.t(" owned", " eid"), t, Menus.SHOP_ICON[t], Menus.SHOP_COL[t]));
  }
  DogMenu.push(m, new ShopMenuDelegate(), WatchUi.SLIDE_LEFT);
};
Menus.openShopType = function (t) {
  var dog = G.dog;
  var m = DogMenu.create(dog.bones + L.t(" treats", " godbiter"));
  var title = DogMenu.lastTitle;
  for (var i = 0; i < Shop.COUNT; i++) {
    if (Shop.TYPE[i] == t) {
      m.addItem(DogMenu.item(Shop.name(i), Shop.status(dog, i), i, DogMenu.I_SHOP + i, Shop.owns(dog, i) ? Menus.SHOP_COL[t] : Ui.MUTED));
    }
  }
  DogMenu.push(m, new ShopItemsDelegate(m, title), WatchUi.SLIDE_LEFT);
};
Menus.openTrophies = function () {
  var dog = G.dog;
  var m = DogMenu.create(L.t("Trophies ", "Trofeer ") + Achievements.count(dog) + "/" + Achievements.COUNT);
  for (var pass = 0; pass < 2; pass++) {
    for (var i = 0; i < Achievements.COUNT; i++) {
      var got = Achievements.earned(dog, i);
      if (pass == 0 != got) {
        continue;
      }
      var sub = Achievements.desc(i);
      m.addItem(DogMenu.item(Achievements.name(i), sub, i, DogMenu.I_CUP, got ? Ui.GOLD : 0x4A5570));
    }
  }
  DogMenu.push(m, new PlainMenuDelegate(), WatchUi.SLIDE_LEFT);
};
Menus.pushView = function (v, d) {
  WatchUi.pushView(v, d, WatchUi.SLIDE_LEFT);
};
Menus.openLog = function () {
  var m = DogMenu.create(L.t("Log a walk", "Logg tur"));
  m.addItem(DogMenu.item(L.t("Walk 15 min", "Gåtur 15 min"), null, "w15", DogMenu.I_WALK, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Walk 30 min", "Gåtur 30 min"), null, "w30", DogMenu.I_WALK, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Walk 60 min", "Gåtur 60 min"), null, "w60", DogMenu.I_WALK, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Run 3 km", "Løpetur 3 km"), L.t("About 20 min", "Ca. 20 min"), "r3", DogMenu.I_WALK, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("Run 5 km", "Løpetur 5 km"), L.t("About 30 min", "Ca. 30 min"), "r5", DogMenu.I_WALK, Ui.C_EX));
  DogMenu.push(m, new LogMenuDelegate(), WatchUi.SLIDE_LEFT);
};
Menus.openSettings = function () {
  var dog = G.dog;
  var m = DogMenu.create(L.t("Settings", "Innstillinger"));
  m.addItem(DogMenu.item(L.t("Reminders", "Påminnelser"), Menus.notifyLabel(dog.notify), "notify", DogMenu.I_BRAIN, dog.notify ? 0x3DDC84 : Ui.MUTED));
  m.addItem(DogMenu.item(L.t("Dog sitter", "Hundepasser"), Menus.sitterLabel(dog.sitter), "sitter", DogMenu.I_PET, dog.sitter ? 0x3DDC84 : Ui.MUTED));
  m.addItem(DogMenu.item(L.t("Language", "Språk"), Menus.langLabel(L.mode()), "lang", DogMenu.I_STAR, Ui.C_EX));
  m.addItem(DogMenu.item(L.t("About", "Om appen"), null, "about", DogMenu.I_REPORT, Ui.C_MIND));
  m.addItem(DogMenu.item(L.t("New dog", "Ny hund"), L.t("Deletes everything", "Sletter alt"), "reset", DogMenu.I_GEAR, 0xFF5252));
  DogMenu.push(m, new SettingsMenuDelegate(), WatchUi.SLIDE_LEFT);
};
Menus.dirtLabel = function (d) {
  if (d < 15) {
    return L.t("Clean coat", "Ren pels");
  }
  if (d < 40) {
    return L.t("A little dusty", "Litt støvete");
  }
  if (d < 70) {
    return L.t("Muddy after walks", "Skitten etter tur");
  }
  return L.t("Dirty, flies buzzing!", "Skitten, fluer!");
};
Menus.notifyLabel = function (on) {
  return on ? L.t("On: 9, 13, 18", "På: 9, 13, 18") : L.t("Off", "Av");
};
Menus.sitterLabel = function (on) {
  return on ? L.t("On: needs paused", "På: behov på pause") : L.t("Off. ", "Av. ") + Ui.money(Progress.SITTER_KR) + L.t("/day", "/dag");
};
Menus.langLabel = function (m) {
  if (m == L.EN) {
    return "English";
  }
  if (m == L.NO) {
    return "Norsk";
  }
  return L.t("Auto (phone)", "Auto (telefonen)");
};
Menus.openLanguage = function () {
  var m = DogMenu.create(L.t("Language", "Språk"));
  m.addItem(DogMenu.item(Menus.langLabel(L.AUTO), null, L.AUTO, DogMenu.I_STAR, Ui.C_EX));
  m.addItem(DogMenu.item("English", null, L.EN, DogMenu.I_STAR, Ui.C_EX));
  m.addItem(DogMenu.item("Norsk", null, L.NO, DogMenu.I_STAR, Ui.C_EX));
  DogMenu.push(m, new LanguageMenuDelegate(), WatchUi.SLIDE_LEFT);
};
Menus.openNames = function (breed) {
  var v = new NameView(breed);
  WatchUi.pushView(v, new NameDelegate(v), WatchUi.SLIDE_LEFT);
};
Menus.adopt = function (breed, name) {
  var dog = new Dog();
  dog.breed = breed;
  dog.name = name;
  dog.day = Progress.today();
  dog.adoptDay = dog.day;
  dog.lastEvent = dog.day;
  Challenges.ensureToday(dog);
  G.dog = dog;
  G.save();
  G.registerBackground();
  G.toasts = [L.t("Welcome home, ", "Velkommen hjem, ") + dog.name + "!", L.t("Tap the dog to pet. Swipe up: status.", "Trykk på hunden for kos. Sveip opp: status.")];
  WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
  WatchUi.popView(WatchUi.SLIDE_IMMEDIATE);
  var iv = new IntroView();
  WatchUi.switchToView(iv, new IntroDelegate(iv), WatchUi.SLIDE_LEFT);
};
Menus.aboutPages = function () {
  if (L.isEn()) {
    return ["Zoomies lets you try everyday life with a dog: food, cuddles, play, walks and brain work, every day.", "Walks you start in the app give your dog exercise. A walk you took without the app can be logged by hand.", "This is an educational simulation, not a scientific test of whether you are ready for a dog.", "A real dog also needs money, vet care, training, space, time and many years of commitment.", "Every dog is unique. The breed data are typical values, not rules."];
  }
  return ["Zoomies lar deg prøve hverdagen med hund: mat, kos, lek, turer og hjernetrim, hver dag.", "Turer du starter i appen gir hunden mosjon. En tur du gikk uten appen kan du logge selv.", "Dette er en pedagogisk simulering, ikke en vitenskapelig test av om du er klar for hund.", "En ekte hund krever også penger, veterinær, trening, plass, tid og mange års forpliktelse.", "Hver hund er unik. Rasedataene er typiske verdier, ikke en fasit."];
};
Menus.startOver = function () {
  Store.clear();
  G.dog = null;
  System.exit();
};
Moments.text = function (dog, m) {
  if (m == Moments.BREED) {
    return L.t(Moments.BREED_EN[dog.breed], Moments.BREED_NO[dog.breed]);
  }
  return L.t(Moments.TEXT_EN[m], Moments.TEXT_NO[m]);
};
Moments.action = function (m) {
  var a = L.t(Moments.ACT_EN[m], Moments.ACT_NO[m]);
  return __len(a) > 0 ? a : null;
};
Moments.pick = function (dog) {
  Moments.current = -1;
  Moments.acted = false;
  if (dog.sitter || dog.isSick()) {
    return;
  }
  var now = Time.now().value();
  var last = Application.Storage.getValue("mT");
  if (last != null && now - last < 90 * 60) {
    return;
  }
  Math.srand(now);
  if (__div(Math.rand(), 256) % 100 >= 70) {
    return;
  }
  var today = Progress.today();
  var seenDay = Application.Storage.getValue("mD");
  var seen = Application.Storage.getValue("mS");
  if (seenDay != today || seen == null) {
    seen = 0;
  }
  var hour = Gregorian.info(Time.now(), Time.FORMAT_SHORT).hour;
  var night = hour >= 22 || hour < 6;
  var stage = Progress.stage(dog.xp);
  var cands = [];
  if (night) {
    cands = [Moments.DREAM, Moments.DREAM, Moments.BREED];
  } else {
    cands = [Moments.STICK, Moments.SHOE, Moments.BIRD, Moments.SOFA, Moments.BELLY, Moments.MAIL, Moments.BREED, Moments.BREED];
    if (Exercise.isRaining()) {
      cands.add(Moments.RAIN);
      cands.add(Moments.RAIN);
    }
    if (stage == 0) {
      cands.add(Moments.CABLE);
      cands.add(Moments.CABLE);
    }
    if (dog.food < 45) {
      cands.add(Moments.BOWL);
      cands.add(Moments.BOWL);
    }
    if (hour >= 6 && hour < 11 && dog.ex < 75) {
      cands.add(Moments.LEASH);
      cands.add(Moments.LEASH);
    }
    if (Breeds.ENERGY[dog.breed] >= 4 && dog.ex > 50) {
      cands.add(Moments.ZOOMIES);
    }
    if (dog.bond >= 60) {
      cands.add(Moments.TREAT);
    }
    var month = Gregorian.info(Time.now(), Time.FORMAT_SHORT).month;
    if (month == 12 || month == 1 || month == 2) {
      cands.add(Moments.SNOW);
    }
  }
  for (var tries = 0; tries < 6; tries++) {
    var m = cands[__div(Math.rand(), 256) % cands.size()];
    if ((seen & 1 << m) == 0) {
      Moments.current = m;
      Application.Storage.setValue("mT", now);
      Application.Storage.setValue("mD", today);
      Application.Storage.setValue("mS", seen | 1 << m);
      if (m == Moments.TREAT) {
        dog.bones += 2;
      }
      return;
    }
  }
};
Moments.act = function (dog) {
  if (Moments.current < 0 || Moments.acted || Moments.action(Moments.current) == null) {
    return null;
  }
  Moments.acted = true;
  var m = Moments.current;
  if (m == Moments.LEASH) {
    return "";
  }
  if (m == Moments.STICK) {
    dog.addHappy(8);
    dog.mind = dog.clamp(dog.mind + 3);
    return L.t("Fetched! Tail going wild.", "Hentet! Halen går amok.");
  }
  if (m == Moments.SHOE) {
    dog.addHappy(5);
    return L.t("Fair trade. Shoe saved!", "God byttehandel. Skoen er reddet!");
  }
  if (m == Moments.SOFA) {
    dog.addHappy(5);
    dog.mind = dog.clamp(dog.mind + 5);
    return L.t("Got it! Hero.", "Fikk den! Helt.");
  }
  if (m == Moments.BELLY) {
    dog.addHappy(8);
    return L.t("Leg kicking in delight.", "Beinet sparker av glede.");
  }
  if (m == Moments.CABLE) {
    dog.mind = dog.clamp(dog.mind + 5);
    return L.t("Puppies chew. Toys save cables!", "Valper tygger. Leker redder ledninger!");
  }
  return null;
};
Moments.clear = function () {
  Moments.current = -1;
};
Needs.isNight = function (moment) {
  var h = Gregorian.info(moment, Time.FORMAT_SHORT).hour;
  return h >= 22 || h < 7;
};
Needs.update = function (dog) {
  var now = Time.now().value();
  if (dog.sitter) {
    dog.last = now;
    return;
  }
  var t = dog.last;
  if (now - t > Needs.MAX_HOURS * 3600) {
    t = now - Needs.MAX_HOURS * 3600;
  }
  var b = dog.breed;
  var stage = Progress.stage(dog.xp);
  var foodRate = Breeds.FOOD_RATE[b] * (stage == 0 ? 1.15 : 1.0);
  var exRate = Breeds.exRate(b);
  var mindRate = Breeds.MIND_RATE[b];
  var socRate = Breeds.SOCIAL_RATE[b];
  while (t < now) {
    var step = now - t;
    if (step > 3600) {
      step = 3600;
    }
    var hrs = step / 3600.0;
    var night = Needs.isNight(new Time.Moment(t));
    var f = night ? 0.35 : 1.0;
    dog.food -= Needs.soft(dog.food, foodRate * f * hrs);
    dog.ex -= Needs.soft(dog.ex, exRate * f * hrs);
    dog.mind -= Needs.soft(dog.mind, mindRate * f * hrs);
    var hr = socRate;
    if (dog.food < 30 || dog.ex < 30 || dog.mind < 30) {
      hr += 1.5;
    }
    if (dog.dirt >= 70) {
      hr += 1.0;
    }
    dog.happy -= Needs.soft(dog.happy, hr * (night ? 0.2 : 1.0) * hrs);
    dog.dirt += 0.12 * hrs;
    t += step;
  }
  if (dog.dirt > 100) {
    dog.dirt = 100.0;
  }
  if (dog.food < 5) {
    dog.food = 5.0;
  }
  if (dog.ex < 5) {
    dog.ex = 5.0;
  }
  if (dog.mind < 5) {
    dog.mind = 5.0;
  }
  if (dog.happy < 10) {
    dog.happy = 10.0;
  }
  dog.last = now;
};
Needs.soft = function (v, d) {
  return v < 25 ? d * 0.5 : d;
};
Needs.mood = function (dog) {
  var now = Time.now();
  if (dog.sitter) {
    return Needs.MOOD_AWAY;
  }
  if (dog.isSick()) {
    return Needs.MOOD_SICK;
  }
  if (dog.restUntil > now.value()) {
    return Needs.MOOD_TIRED;
  }
  if (Needs.isNight(now)) {
    return Needs.MOOD_SLEEP;
  }
  if (dog.food < 30) {
    return Needs.MOOD_HUNGRY;
  }
  if (dog.happy < 35 || dog.mind < 25 || dog.ex < 20) {
    return Needs.MOOD_BORED;
  }
  if (dog.happy >= 70) {
    return Needs.MOOD_HAPPY;
  }
  return Needs.MOOD_OK;
};
Needs.moodText = function (dog, m) {
  if (m == Needs.MOOD_AWAY) {
    return L.t("At the dog sitter", "Hos hundepasseren");
  }
  if (m == Needs.MOOD_SICK) {
    return L.t("Sick. Resting today", "Syk. Hviler i dag");
  }
  if (m == Needs.MOOD_TIRED) {
    return L.t("Happily tired", "Sliten og fornøyd");
  }
  if (m == Needs.MOOD_SLEEP) {
    return L.t("Sleeping", "Sover");
  }
  if (m == Needs.MOOD_HUNGRY) {
    return L.t("Hungry!", "Sulten!");
  }
  if (m == Needs.MOOD_BORED) {
    if (dog.ex < 20) {
      return L.t("Wants a walk", "Vil ut på tur");
    }
    if (dog.mind < 25) {
      return L.t("Bored", "Kjeder seg");
    }
    return L.t("Misses you", "Savner deg");
  }
  if (m == Needs.MOOD_HAPPY) {
    return L.t("Super happy!", "Kjempeglad!");
  }
  return L.t("Content", "Fornøyd");
};
Progress.stageName = function (st) {
  return L.t(Progress.STAGE_EN[st], Progress.STAGE_NO[st]);
};
Progress.xpFor = function (lv) {
  return 25 * lv * (lv + 1) - 50;
};
Progress.level = function (xp) {
  var l = 1;
  while (l < 99 && xp >= Progress.xpFor(l + 1)) {
    l += 1;
  }
  return l;
};
Progress.stage = function (xp) {
  var l = Progress.level(xp);
  if (l >= 10) {
    return 2;
  }
  if (l >= 5) {
    return 1;
  }
  return 0;
};
Progress.levelProgress = function (xp) {
  var l = Progress.level(xp);
  var a = Progress.xpFor(l);
  var b = Progress.xpFor(l + 1);
  return __div((xp - a).toFloat(), b - a);
};
Progress.addXp = function (dog, amount, src) {
  var room = amount;
  if (src == Progress.SRC_CARE) {
    room = Progress.CARE_CAP - dog.dCareXp;
  } else if (src == Progress.SRC_ACT) {
    room = Progress.ACT_CAP - dog.dActXp;
  }
  if (room > amount) {
    room = amount;
  }
  if (room <= 0) {
    return 0;
  }
  if (src == Progress.SRC_CARE) {
    dog.dCareXp += room;
  } else if (src == Progress.SRC_ACT) {
    dog.dActXp += room;
  }
  var before = Progress.level(dog.xp);
  dog.xp += room;
  dog.dXp += room;
  if (Progress.level(dog.xp) > before) {
    G.levelUp = true;
    dog.bones += 10;
  }
  return room;
};
Progress.today = function () {
  return __div(Time.today().value(), 86400);
};
Progress.daysOwned = function (dog) {
  return Progress.today() - dog.adoptDay;
};
Progress.isGoodDay = function (dog) {
  return dog.dMeals >= 1 && (dog.dActMin >= 10 || dog.dPets + dog.dPlays >= 2);
};
Progress.isNeglected = function (dog) {
  return dog.dMeals == 0 && dog.dActMin < 10 && dog.dPets + dog.dPlays == 0;
};
Progress.rollDays = function (dog) {
  var t = Progress.today();
  if (dog.day == 0) {
    dog.day = t;
    return null;
  }
  if (dog.day >= t) {
    return null;
  }
  var msg = Progress.closeDay(dog, null);
  var d = dog.day + 1;
  var missed = 0;
  while (d < t && missed < 30) {
    dog.day = d;
    msg = Progress.closeDay(dog, msg);
    d += 1;
    missed += 1;
  }
  dog.day = t;
  dog.dMeals = 0;
  dog.dPets = 0;
  dog.dPlays = 0;
  dog.dActMin = 0;
  dog.dActXp = 0;
  dog.dCareXp = 0;
  dog.dStepsCred = 0;
  dog.dManual = 0;
  dog.dXp = 0;
  dog.dGames = 0;
  dog.dMind = 0;
  dog.dChal = 0;
  if (!dog.sitter) {
    dog.bones += 2;
    G.toast(L.t("Daily visit: +2 treats", "Dagens besøk: +2 godbiter"));
  }
  return msg;
};
Progress.closeDay = function (dog, msg) {
  var meals = Breeds.meals(dog.breed, Progress.stage(dog.xp));
  var good = Progress.isGoodDay(dog);
  var neglected = Progress.isNeglected(dog);
  dog.hist.add([dog.day, dog.dMeals, dog.dActMin, dog.dPets + dog.dPlays, good ? 1 : 0, dog.dXp, dog.dMind, dog.sitter ? 1 : 0, meals]);
  if (dog.hist.size() > 120) {
    dog.hist = dog.hist.slice(dog.hist.size() - 120, null);
  }
  dog.costKr += Breeds.FOOD_KR[dog.breed] + __div(Breeds.INSURE_KR[dog.breed], 30);
  if (dog.sitter) {
    dog.costKr += Progress.SITTER_KR;
  }
  if (dog.dActMin >= Breeds.EX_MIN[dog.breed] * 0.6) {
    dog.weight -= 0.06;
    if (dog.weight < 0) {
      dog.weight = 0.0;
    }
  }
  var actMin = dog.dActMin;
  dog.dMeals = 0;
  dog.dPets = 0;
  dog.dPlays = 0;
  dog.dActMin = 0;
  dog.dXp = 0;
  dog.dMind = 0;
  if (dog.sitter) {
    return msg;
  }
  if (good) {
    dog.neglect = 0;
    dog.bond += actMin >= 30 ? 6 : 4;
    if (dog.bond > 100) {
      dog.bond = 100.0;
    }
    dog.streak += 1;
    if (dog.streak > dog.bestStreak) {
      dog.bestStreak = dog.streak;
    }
    if (dog.streak % 7 == 0 && dog.tokens < 2) {
      dog.tokens += 1;
    }
    return msg;
  }
  if (neglected) {
    dog.neglect += 1;
    dog.bond -= 12;
  } else {
    dog.neglect = 0;
    dog.bond -= 2;
  }
  if (dog.bond < 0) {
    dog.bond = 0.0;
  }
  if (dog.streak > 0 && dog.tokens > 0 && !neglected) {
    dog.tokens -= 1;
    dog.restUsed += 1;
    return L.t("Rest day used. Your " + dog.streak + "-day streak is safe.", "Hviledag brukt. Rekka på " + dog.streak + " dager er reddet.");
  }
  if (dog.streak > 0) {
    dog.streak = 0;
    if (neglected) {
      return L.t(dog.name + " was alone all day. The streak is reset.", dog.name + " var alene hele dagen. Rekka er nullstilt.");
    }
    return L.t("The streak starts over. New chance today!", "Rekka starter på nytt. Ny sjanse i dag!");
  }
  return msg;
};
Progress.shouldRehome = function (dog) {
  return dog.neglect >= Progress.REHOME_DAYS;
};
Report.compute = function (dog) {
  var owned = Progress.daysOwned(dog);
  var window = owned >= 90 ? 90 : owned >= 60 ? 60 : owned >= 30 ? 30 : owned;
  var h = dog.hist;
  var from = Progress.today() - window;
  var days = [];
  var sitterDays = 0;
  for (var i = 0; i < h.size(); i++) {
    var e = h[i];
    if (e[0] < from) {
      continue;
    }
    if (e.size() > 7 && e[7] == 1) {
      sitterDays += 1;
      continue;
    }
    days.add(e);
  }
  var n = days.size();
  if (n == 0) {
    return [0, 0, 0, 0, 0, 0, window, sitterDays];
  }
  var exNeed = Breeds.EX_MIN[dog.breed] * 0.8;
  var phys = 0.0;
  var routine = 0.0;
  var mind = 0.0;
  var care = 0.0;
  var daily = [];
  for (var i = 0; i < n; i++) {
    var e = days[i];
    var need = e.size() > 8 ? e[8] : 2;
    var p = Report.min1(__div(e[2], exNeed));
    var r = Report.min1(__div(e[1].toFloat(), need));
    var m = e.size() > 6 ? Report.min1(e[6] / 40.0) : 0.0;
    var c = Report.min1(e[3] / 3.0);
    phys += p;
    routine += r;
    mind += m;
    care += c;
    daily.add((p + r + m + c) / 4.0);
  }
  phys = __div(phys, n);
  routine = __div(routine, n);
  mind = __div(mind, n);
  care = __div(care, n);
  var half = __div(n, 2);
  var a = 0.0;
  var b = 0.0;
  for (var i = 0; i < n; i++) {
    if (i < half) {
      a += daily[i];
    } else {
      b += daily[i];
    }
  }
  var sustain = 1.0;
  if (half > 0) {
    a = __div(a, half);
    b = __div(b, n - half);
    sustain = a <= 0 ? b > 0 ? 1.0 : 0.0 : Report.min1(__div(b, a));
    sustain = sustain * 0.5 + (a + b) / 2.0 * 0.5;
  }
  var total = phys * 0.25 + routine * 0.25 + mind * 0.2 + care * 0.15 + sustain * 0.15;
  return [Report.pct(phys), Report.pct(routine), Report.pct(mind), Report.pct(care), Report.pct(sustain), Report.pct(total), window, sitterDays];
};
Report.min1 = function (v) {
  return v > 1 ? 1.0 : v < 0 ? 0.0 : v.toFloat();
};
Report.pct = function (v) {
  return (v * 100 + 0.5).toNumber();
};
Report.partName = function (i) {
  return L.t(Report.PART_EN[i], Report.PART_NO[i]);
};
Report.feedback = function (dog, r) {
  var weakest = 0;
  for (var i = 1; i < 5; i++) {
    if (r[i] < r[weakest]) {
      weakest = i;
    }
  }
  var head;
  if (r[5] >= 85) {
    head = L.t("Excellent! You kept up a steady, caring routine.", "Strålende! Du holdt en stødig og omsorgsfull rutine.");
  } else if (r[5] >= 70) {
    head = L.t("Good work. You're building solid habits.", "Bra jobbet. Du bygger gode vaner.");
  } else if (r[5] >= 50) {
    head = L.t("A decent start, but a real dog needs more consistency.", "En grei start, men en ekte hund trenger mer stabilitet.");
  } else {
    head = L.t("A real dog would struggle with this routine. That's useful to know!", "En ekte hund ville slitt med denne rutinen. Det er nyttig å vite!");
  }
  var tips = [L.t(" Try to reach the breed's daily exercise, even on busy days.", " Prøv å nå rasens daglige mosjon, også på travle dager."), L.t(" Dogs thrive on fixed meal times. Set a reminder.", " Hunder trives med faste måltider. Sett en påminnelse."), L.t(" Add calm walks, new routes and brain games. Mental work tires a dog as much as running.", " Legg inn rolige turer, nye ruter og hjernespill. Hodet slites like mye som beina."), L.t(" A few minutes of play and cuddles every day build trust.", " Noen minutter lek og kos hver dag bygger tillit."), L.t(" Your effort dropped over time. A real dog needs you on day 300 as much as day 3.", " Innsatsen dalte over tid. En ekte hund trenger deg like mye på dag 300 som på dag 3.")];
  return head + tips[weakest];
};
Report.pastDogs = function () {
  var p = Application.Storage.getValue("past");
  return p == null ? [] : p;
};
Shop.name = function (i) {
  return L.t(Shop.NAME_EN[i], Shop.NAME_NO[i]);
};
Shop.owns = function (dog, i) {
  return (dog.owned & 1 << i) != 0;
};
Shop.ownedCount = function (dog) {
  var n = 0;
  for (var i = 0; i < Shop.COUNT; i++) {
    if (Shop.owns(dog, i)) {
      n += 1;
    }
  }
  return n;
};
Shop.isEquipped = function (dog, i) {
  var t = Shop.TYPE[i];
  var v = Shop.VAL[i];
  if (t == Shop.T_COLLAR) {
    return dog.eqCollar == v;
  }
  if (t == Shop.T_TOY) {
    return dog.eqToy == v;
  }
  if (t == Shop.T_BED) {
    return dog.eqBed == v;
  }
  return dog.eqScene == v;
};
Shop.equip = function (dog, i) {
  var t = Shop.TYPE[i];
  var v = Shop.VAL[i];
  if (t == Shop.T_COLLAR) {
    dog.eqCollar = v;
  } else if (t == Shop.T_TOY) {
    dog.eqToy = v;
  } else if (t == Shop.T_BED) {
    dog.eqBed = v;
  } else {
    dog.eqScene = v;
  }
};
Shop.status = function (dog, i) {
  if (Shop.isEquipped(dog, i)) {
    return L.t("In use", "I bruk");
  }
  if (Shop.owns(dog, i)) {
    return L.t("Owned: use it", "Eid: ta i bruk");
  }
  if (Progress.level(dog.xp) < Shop.LEVEL[i]) {
    return L.t("Level ", "Nivå ") + Shop.LEVEL[i];
  }
  return Shop.PRICE[i] + L.t(" treats", " godbiter");
};
Shop.choose = function (dog, i) {
  if (Shop.owns(dog, i)) {
    Shop.equip(dog, i);
    return Shop.name(i) + L.t(" is now in use.", " er tatt i bruk.");
  }
  if (Progress.level(dog.xp) < Shop.LEVEL[i]) {
    return L.t("Reach level ", "Nå nivå ") + Shop.LEVEL[i] + L.t(" first.", " først.");
  }
  if (dog.bones < Shop.PRICE[i]) {
    return L.t("You need ", "Du trenger ") + (Shop.PRICE[i] - dog.bones) + L.t(" more treats.", " godbiter til.");
  }
  dog.bones -= Shop.PRICE[i];
  dog.owned = dog.owned | 1 << i;
  Shop.equip(dog, i);
  Achievements.check(dog);
  return L.t("Bought: ", "Kjøpt: ") + Shop.name(i) + "!";
};
Snapshot.read = function () {
  var g = Application.Storage.getValue(Snapshot.KEY);
  if (!(g instanceof __T.Dictionary)) {
    return null;
  }
  return g;
};
Snapshot.estimate = function (g) {
  var hours = (Time.now().value() - g["t"]) / 3600.0;
  if (hours < 0) {
    hours = 0.0;
  }
  if (hours > 30) {
    hours = 30.0;
  }
  hours = hours * 0.8;
  return [Snapshot.clamp(g["f"] - g["rf"] * hours, 5), Snapshot.clamp(g["h"] - g["rh"] * hours, 10), Snapshot.clamp(g["e"] - g["re"] * hours, 5), Snapshot.clamp(g["m"] - g["rm"] * hours, 5)];
};
Snapshot.clamp = function (v, lo) {
  if (v < lo) {
    return lo;
  }
  if (v > 100) {
    return 100;
  }
  return v;
};
Snapshot.moodText = function (v) {
  if (v[0] < 30) {
    return L.t("Hungry", "Sulten");
  }
  if (v[2] < 25) {
    return L.t("Wants a walk", "Vil ut på tur");
  }
  if (v[3] < 25) {
    return L.t("Bored", "Kjeder seg");
  }
  if (v[1] < 35) {
    return L.t("Misses you", "Savner deg");
  }
  if (v[1] >= 70) {
    return L.t("Super happy", "Kjempeglad");
  }
  return L.t("Content", "Fornøyd");
};
Store.load = function () {
  var d = Application.Storage.getValue(Store.KEY_DOG);
  if (!(d instanceof __T.Dictionary)) {
    return null;
  }
  var dog = new Dog();
  dog.fromDict(d);
  return dog;
};
Store.save = function (dog) {
  Application.Storage.setValue(Store.KEY_DOG, dog.toDict());
  Store.writeSnapshot(dog);
};
Store.clear = function () {
  var past = Application.Storage.getValue("past");
  var lang = Application.Storage.getValue("lang");
  Application.Storage.clearValues();
  if (past != null) {
    Application.Storage.setValue("past", past);
  }
  if (lang != null) {
    Application.Storage.setValue("lang", lang);
  }
};
Store.writeSnapshot = function (dog) {
  var b = dog.breed;
  Application.Storage.setValue(Snapshot.KEY, {
    "n": dog.name,
    "b": b,
    "c": Breeds.COAT[b],
    "c2": Breeds.COAT2[b],
    "ec": Breeds.EAR_COL[b],
    "ear": Breeds.EAR[b],
    "f": dog.food,
    "h": dog.happy,
    "e": dog.ex,
    "m": dog.mind,
    "t": dog.last,
    "rf": Breeds.FOOD_RATE[b],
    "rh": Breeds.SOCIAL_RATE[b],
    "re": Breeds.exRate(b),
    "rm": Breeds.MIND_RATE[b],
    "nt": dog.notify,
    "d": dog.day,
    "am": dog.dActMin,
    "lv": Progress.level(dog.xp),
    "si": dog.sitter
  });
};
Ui.needName = function (i) {
  return L.t(Ui.NEED_EN[i], Ui.NEED_NO[i]);
};
Ui.needs = function (dog) {
  return [dog.food, dog.happy, dog.ex, dog.mind];
};
Ui.antiAlias = function (dc) {
  if (__has(dc, "setAntiAlias")) {
    dc.setAntiAlias(true);
  }
};
Ui.drawBackdrop = function (dc, w, h, gy, scene) {
  dc.setColor(Ui.BG, Ui.BG);
  dc.clear();
  var cx = __div(w, 2);
  dc.setColor(Ui.SCENE_DISC[scene], Graphics.COLOR_TRANSPARENT);
  dc.fillCircle(cx, __div(h, 2), (w * 0.40).toNumber());
  dc.setColor(Ui.SCENE_DISC2[scene], Graphics.COLOR_TRANSPARENT);
  dc.fillCircle(cx, (h * 0.47).toNumber(), (w * 0.30).toNumber());
  var hz = gy - w * 0.03;
  if (scene == 0) {
    dc.setColor(0x8899BB, Graphics.COLOR_TRANSPARENT);
    var st = [[-0.22, -0.30], [0.18, -0.26], [0.27, -0.12], [-0.3, -0.08], [0.05, -0.33], [-0.12, -0.2]];
    for (var i = 0; i < st.size(); i++) {
      dc.fillCircle((cx + st[i][0] * w).toNumber(), (__div(h, 2) + st[i][1] * w).toNumber(), 2);
    }
  } else if (scene == 1) {
    dc.setColor(0x174A2A, Graphics.COLOR_TRANSPARENT);
    var tx = [-0.28, -0.2, 0.22, 0.3];
    for (var i = 0; i < tx.size(); i++) {
      var x = cx + tx[i] * w;
      dc.fillCircle(x.toNumber(), (hz - w * 0.09).toNumber(), (w * 0.055).toNumber());
      dc.fillRectangle((x - w * 0.008).toNumber(), (hz - w * 0.05).toNumber(), (w * 0.016).toNumber(), (w * 0.05).toNumber());
    }
  } else if (scene == 2) {
    dc.setColor(0x1D5C80, Graphics.COLOR_TRANSPARENT);
    dc.fillRectangle((cx - w * 0.37).toNumber(), (hz - w * 0.05).toNumber(), (w * 0.74).toNumber(), (w * 0.05).toNumber());
    dc.setColor(0xFFB347, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((cx + w * 0.2).toNumber(), (hz - w * 0.09).toNumber(), (w * 0.045).toNumber());
  } else if (scene == 3) {
    dc.setColor(0x2A3656, Graphics.COLOR_TRANSPARENT);
    dc.fillPolygon([[cx - w * 0.37, hz], [cx - w * 0.2, hz - w * 0.2], [cx - w * 0.02, hz]]);
    dc.fillPolygon([[cx + w * 0.02, hz], [cx + w * 0.22, hz - w * 0.24], [cx + w * 0.37, hz]]);
    dc.setColor(0xDDE6F5, Graphics.COLOR_TRANSPARENT);
    dc.fillPolygon([[cx - w * 0.23, hz - w * 0.17], [cx - w * 0.2, hz - w * 0.2], [cx - w * 0.17, hz - w * 0.17]]);
    dc.fillPolygon([[cx + w * 0.185, hz - w * 0.2], [cx + w * 0.22, hz - w * 0.24], [cx + w * 0.255, hz - w * 0.2]]);
  } else if (scene == 4) {
    dc.setPenWidth((w * 0.02).toNumber());
    dc.setColor(0x2EE59D, Graphics.COLOR_TRANSPARENT);
    dc.drawArc(cx - w * 0.1, __div(h, 2) + w * 0.25, (w * 0.5).toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 60, 100);
    dc.setColor(0x7B6CFF, Graphics.COLOR_TRANSPARENT);
    dc.drawArc(cx + w * 0.05, __div(h, 2) + w * 0.3, (w * 0.5).toNumber(), Graphics.ARC_COUNTER_CLOCKWISE, 75, 110);
    dc.setPenWidth(1);
  }
  dc.setColor(Ui.SCENE_GROUND[scene], Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse(cx, gy, (w * 0.30).toNumber(), (w * 0.045).toNumber());
};
Ui.abs = function (v) {
  return v < 0 ? -v : v;
};
Ui.shade = function (c) {
  return DogArt.shade(c, 0.6);
};
Ui.money = function (kr) {
  if (L.isEn()) {
    return "$" + __div(kr, 10).toNumber();
  }
  return kr.toNumber() + " kr";
};
Ui.drawNeedArcs = function (dc, w, h, vals, frame) {
  var cx = __div(w, 2);
  var cy = __div(h, 2);
  var pen = (w * 0.032).toNumber();
  var r = __div(w, 2) - __div(pen, 2) - 4;
  var starts = [168, 78, 348, 258];
  var span = 66;
  for (var i = 0; i < 4; i++) {
    var s = starts[i];
    dc.setPenWidth(pen);
    dc.setColor(Ui.TRACK, Graphics.COLOR_TRANSPARENT);
    dc.drawArc(cx, cy, r, Graphics.ARC_CLOCKWISE, s, s - span);
    var v = vals[i];
    var len = (span * v / 100.0).toNumber();
    var low = v < 30;
    if (len >= 1 && !(low && __div(frame, 4) % 2 == 1)) {
      dc.setColor(Ui.NEED_COLORS[i], Graphics.COLOR_TRANSPARENT);
      dc.drawArc(cx, cy, r, Graphics.ARC_CLOCKWISE, s, s - len);
    }
    dc.setPenWidth(1);
    var mid = Math.toRadians(s - __div(span, 2));
    var ir = r - pen - w * 0.045;
    var ix = cx + Math.cos(mid) * ir;
    var iy = cy - Math.sin(mid) * ir;
    Ui.drawNeedIcon(dc, i, ix, iy, w * 0.035);
  }
};
Ui.drawNeedIcon = function (dc, i, x, y, s) {
  if (i == 0) {
    DogArt.drawBowl(dc, x, y + s * 0.55, s * 1.9, 1);
  } else if (i == 1) {
    DogArt.drawHeart(dc, x, y - s * 0.2, s * 1.6, Ui.C_HAPPY);
  } else if (i == 2) {
    Ui.drawPaw(dc, x, y, s, Ui.C_EX);
  } else {
    Ui.drawBulb(dc, x, y, s, Ui.C_MIND);
  }
};
Ui.drawPaw = function (dc, x, y, s, c) {
  dc.setColor(c, Graphics.COLOR_TRANSPARENT);
  dc.fillEllipse(x.toNumber(), (y + s * 0.35).toNumber(), (s * 0.55).toNumber(), (s * 0.45).toNumber());
  dc.fillCircle((x - s * 0.62).toNumber(), (y - s * 0.2).toNumber(), (s * 0.24).toNumber());
  dc.fillCircle((x - s * 0.22).toNumber(), (y - s * 0.55).toNumber(), (s * 0.24).toNumber());
  dc.fillCircle((x + s * 0.22).toNumber(), (y - s * 0.55).toNumber(), (s * 0.24).toNumber());
  dc.fillCircle((x + s * 0.62).toNumber(), (y - s * 0.2).toNumber(), (s * 0.24).toNumber());
};
Ui.drawBulb = function (dc, x, y, s, c) {
  dc.setColor(c, Graphics.COLOR_TRANSPARENT);
  dc.fillCircle(x.toNumber(), (y - s * 0.2).toNumber(), (s * 0.62).toNumber());
  dc.fillRectangle((x - s * 0.3).toNumber(), (y + s * 0.3).toNumber(), (s * 0.6).toNumber(), (s * 0.45).toNumber());
  dc.setColor(0xFFFFFF, Graphics.COLOR_TRANSPARENT);
  dc.fillCircle((x - s * 0.2).toNumber(), (y - s * 0.4).toNumber(), (s * 0.15 + 1).toNumber());
};
Ui.drawBar = function (dc, x, y, w, h, frac, color) {
  if (frac < 0) {
    frac = 0;
  }
  if (frac > 1) {
    frac = 1;
  }
  dc.setColor(Ui.TRACK, Graphics.COLOR_TRANSPARENT);
  dc.fillRoundedRectangle(x.toNumber(), y.toNumber(), w.toNumber(), h.toNumber(), __div(h, 2).toNumber());
  var fw = (w * frac).toNumber();
  if (fw >= h) {
    dc.setColor(color, Graphics.COLOR_TRANSPARENT);
    dc.fillRoundedRectangle(x.toNumber(), y.toNumber(), fw, h.toNumber(), __div(h, 2).toNumber());
  } else if (fw > 0) {
    dc.setColor(color, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((x + __div(h, 2)).toNumber(), (y + __div(h, 2)).toNumber(), __div(h, 2).toNumber());
  }
};
Ui.wrapAt = function (dc, text, font, maxW, y0, lh) {
  var lines = [];
  var rest = text;
  var line = "";
  while (__len(rest) > 0) {
    var sp = rest.find(" ");
    var nl = rest.find("\n");
    var cut = sp;
    var isNl = false;
    if (nl != null && (cut == null || nl < cut)) {
      cut = nl;
      isNl = true;
    }
    var word = cut == null ? rest : rest.substring(0, cut);
    rest = cut == null ? "" : rest.substring(cut + 1, __len(rest));
    if (__len(word) > 0) {
      var lim = maxW;
      if (y0 >= 0) {
        var cw = Ui.chordW(dc, y0 + lines.size() * lh, lh) - 28;
        if (cw < lim) {
          lim = cw;
        }
      }
      var test = __len(line) == 0 ? word : line + " " + word;
      if (__len(line) > 0 && dc.getTextWidthInPixels(test, font) > lim) {
        lines.add(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (isNl && __len(line) > 0) {
      lines.add(line);
      line = "";
    }
  }
  if (__len(line) > 0) {
    lines.add(line);
  }
  return lines;
};
Ui.wrap = function (dc, text, font, maxW) {
  return Ui.wrapAt(dc, text, font, maxW, -1, 0);
};
Ui.drawWrapped = function (dc, text, font, cx, y, maxW, maxH, color) {
  var fh = dc.getFontHeight(font);
  var lines = Ui.wrapAt(dc, text, font, maxW, y, fh);
  if (lines.size() * fh > maxH && font != Graphics.FONT_XTINY) {
    font = Graphics.FONT_XTINY;
    fh = dc.getFontHeight(font);
    lines = Ui.wrapAt(dc, text, font, maxW, y, fh);
  }
  if (color != null) {
    dc.setColor(color, Graphics.COLOR_TRANSPARENT);
  }
  for (var i = 0; i < lines.size(); i++) {
    dc.drawText(cx, y + i * fh, font, lines[i], Graphics.TEXT_JUSTIFY_CENTER);
  }
  return lines.size() * fh;
};
Ui.drawLine = function (dc, y, font, text, color) {
  return Ui.drawWrapped(dc, text, font, __div(dc.getWidth(), 2), y, dc.getWidth(), dc.getFontHeight(font) * 3, color);
};
Ui.drawRows = function (dc, y, lines) {
  var w = dc.getWidth();
  var f = Graphics.FONT_XTINY;
  var fh = dc.getFontHeight(f);
  for (var i = 0; i < lines.size(); i++) {
    var half = __div(Ui.chordW(dc, y, fh), 2) - 16;
    if (half > w * 0.36) {
      half = w * 0.36;
    }
    dc.setColor(Ui.TEXT, Graphics.COLOR_TRANSPARENT);
    dc.drawText((__div(w, 2) - half).toNumber(), y, f, lines[i][0], Graphics.TEXT_JUSTIFY_LEFT);
    dc.setColor(lines[i][2], Graphics.COLOR_TRANSPARENT);
    dc.drawText((__div(w, 2) + half).toNumber(), y, f, lines[i][1], Graphics.TEXT_JUSTIFY_RIGHT);
    y += fh;
  }
  return y;
};
Ui.chordW = function (dc, y, th) {
  var w = dc.getWidth();
  var r = w / 2.0;
  var d1 = Ui.abs(y - r);
  var d2 = Ui.abs(y + th - r);
  var d = d1 > d2 ? d1 : d2;
  if (d >= r) {
    return 0;
  }
  return 2.0 * Math.sqrt(r * r - d * d);
};
Ui.fitFont = function (dc, text, maxW, fonts) {
  for (var i = 0; i < fonts.size() - 1; i++) {
    if (dc.getTextWidthInPixels(text, fonts[i]) <= maxW) {
      return fonts[i];
    }
  }
  return fonts[fonts.size() - 1];
};
Ui.drawTitle = function (dc, text, y, color, big) {
  var fonts = big ? [Graphics.FONT_SMALL, Graphics.FONT_TINY, Graphics.FONT_XTINY] : [Graphics.FONT_TINY, Graphics.FONT_XTINY];
  for (var i = 0; i < fonts.size(); i++) {
    var fh = dc.getFontHeight(fonts[i]);
    if (dc.getTextWidthInPixels(text, fonts[i]) <= Ui.chordW(dc, y, fh) - 24) {
      if (color != null) {
        dc.setColor(color, Graphics.COLOR_TRANSPARENT);
      }
      dc.drawText(__div(dc.getWidth(), 2), y, fonts[i], text, Graphics.TEXT_JUSTIFY_CENTER);
      return fh;
    }
  }
  return Ui.drawWrapped(dc, text, Graphics.FONT_TINY, __div(dc.getWidth(), 2), y, dc.getWidth(), dc.getHeight(), color);
};
Ui.drawDots = function (dc, cx, y, n, max, r, color) {
  var gap = r * 3;
  var x0 = cx - gap * (max - 1) / 2.0;
  for (var i = 0; i < max; i++) {
    dc.setColor(i < n ? color : Ui.TRACK, Graphics.COLOR_TRANSPARENT);
    dc.fillCircle((x0 + i * gap).toNumber(), y.toNumber(), r.toNumber());
  }
};
Achievements.COUNT = 20;
Achievements.NAME_EN = ["First walk", "Explorer", "One week", "One month", "Young dog", "All grown up", "Marathon", "100 km club", "Brainiac", "Memory master", "Perfect day", "Challenge champ", "Best friends", "Chef", "30-day report", "90-day report", "Singing in the rain", "Early bird", "Trusted", "Treasure trove"];
Achievements.NAME_NO = ["Første tur", "Oppdager", "En hel uke", "En hel måned", "Unghund", "Voksen", "Maraton", "100 km-klubben", "Hjernetrim-mester", "Minnemester", "Perfekt dag", "Utfordringsmester", "Bestevenner", "Kokk", "30-dagersrapport", "90-dagersrapport", "Regntur", "Morgenfugl", "Full tillit", "Skattkammer"];
Achievements.DESC_EN = ["First walk done", "Discover 10 new areas", "7 good days in a row", "30 good days in a row", "Reach level 5", "Reach level 10", "Walk 42 km in total", "Walk 100 km in total", "Play 10 brain games", "Remember 6 in a row", "All 3 challenges in a day", "Finish 30 challenges", "Pet your dog 100 times", "Serve 100 meals", "Reach day 30", "Reach day 90", "Walk on a rainy day", "Walk before 7:00", "Bond 90 or more", "Own 10 shop items"];
Achievements.DESC_NO = ["Fullfør første tur", "Oppdag 10 nye områder", "7 gode dager på rad", "30 gode dager på rad", "Nå nivå 5", "Nå nivå 10", "Gå 42 km totalt", "Gå 100 km totalt", "Spill 10 hjernespill", "Husk en rekke på 6", "Alle 3 utfordringer på en dag", "Klar 30 utfordringer", "Kos 100 ganger", "Gi 100 måltider", "Nå dag 30", "Nå dag 90", "Gå tur en regnværsdag", "Gå tur før kl. 7", "Tillit 90 eller mer", "Eie 10 butikkting"];
Achievements.BONES = [10, 20, 30, 60, 20, 40, 30, 60, 20, 25, 15, 40, 20, 20, 30, 100, 15, 15, 40, 30];
Breeds.COUNT = 11;
Breeds.BORDER_COLLIE = 0;
Breeds.GOLDEN = 1;
Breeds.FRENCHIE = 2;
Breeds.DACHSHUND = 3;
Breeds.HUSKY = 4;
Breeds.LABRADOR = 5;
Breeds.BEAGLE = 6;
Breeds.CAVALIER = 7;
Breeds.ELKHOUND = 8;
Breeds.GSD = 9;
Breeds.BORZOI = 10;
Breeds.NAMES_EN = ["Border Collie", "Golden Retriever", "French Bulldog", "Dachshund", "Siberian Husky", "Labrador Retriever", "Beagle", "Cavalier King Charles", "Norwegian Elkhound", "German Shepherd", "Borzoi"];
Breeds.NAMES_NO = ["Border collie", "Golden retriever", "Fransk bulldog", "Dachshund", "Siberian husky", "Labrador retriever", "Beagle", "Cavalier king charles", "Norsk elghund grå", "Schäferhund", "Borzoi"];
Breeds.EX_MIN = [120, 110, 45, 50, 120, 110, 110, 50, 120, 120, 60];
Breeds.EX_EN = ["2+ hours", "about 2 hours", "30-60 min, calm", "30-60 min", "2+ hours", "about 2 hours", "about 2 hours", "up to 1 hour", "2+ hours", "2+ hours", "about 1 hour + safe sprints"];
Breeds.EX_NO = ["2+ timer", "ca. 2 timer", "30-60 min, rolig", "30-60 min", "2+ timer", "ca. 2 timer", "ca. 2 timer", "opptil 1 time", "2+ timer", "2+ timer", "ca. 1 time + trygg sprint"];
Breeds.MIND_EN = ["Very high", "Medium to high", "Medium", "Medium", "High", "Medium to high", "High, lives for scents", "Medium", "High", "Very high", "Medium"];
Breeds.MIND_NO = ["Svært høyt", "Middels til høyt", "Middels", "Middels", "Høyt", "Middels til høyt", "Høyt, lever for lukter", "Middels", "Høyt", "Svært høyt", "Middels"];
Breeds.SOCIAL_EN = ["High", "Very high", "Very high", "Medium", "High, pack dog", "Very high", "Very high, pack hound", "Very high, hates being alone", "High", "High, loyal to its people", "High, bonds closely"];
Breeds.SOCIAL_NO = ["Høyt", "Svært høyt", "Svært høyt", "Middels", "Høyt, flokkhund", "Svært høyt", "Svært høyt, flokkhund", "Svært høyt, liker ikke å være alene", "Høyt", "Høyt, lojal mot sine", "Høyt, knytter seg tett"];
Breeds.FEED_EN = ["2 meals, active dog", "2 meals, watch the weight", "2 small meals", "2 small meals, avoid weight gain", "2 meals, eats little for its size", "2 meals, very food-driven", "2 meals, will steal food", "2 small meals, avoid weight gain", "2 meals, active dog", "2 meals, active dog", "2 meals, lean build"];
Breeds.FEED_NO = ["2 måltider, aktiv hund", "2 måltider, følg med på vekta", "2 små måltider", "2 små måltider, unngå overvekt", "2 måltider, spiser lite for størrelsen", "2 måltider, svært matglad", "2 måltider, stjeler mat", "2 små måltider, unngå overvekt", "2 måltider, aktiv hund", "2 måltider, aktiv hund", "2 måltider, slank bygning"];
Breeds.PERS_EN = ["Brilliant herding dog. Needs a job for its brain, or it will invent one.", "Friendly, patient family dog. Loves people, water and fetch.", "Cuddly clown. The short nose means it handles heat and hard exercise poorly.", "Brave little hunter with a big personality. Long back: avoid jumping and lots of stairs.", "Sled dog with huge stamina. Independent, social and an escape artist.", "Happy, eager to learn and extremely food-driven. Easy to train, easy to overfeed.", "Merry scent hound. Its nose decides the route, so recall takes patience.", "Gentle, affectionate lap dog. Wants to be with you all the time.", "Norway's own moose hunter. Brave, independent and quite vocal.", "Intelligent, loyal working dog. Needs training and a job every day.", "Elegant Russian sighthound. Calm and gentle indoors, but chases anything that runs: off-lead only in a fenced area."];
Breeds.PERS_NO = ["Lynsmart gjeterhund. Trenger noe å bryne hodet på, ellers finner den på noe selv.", "Vennlig og tålmodig familiehund. Elsker folk, vann og apport.", "Kosete klovn. Den korte snuten gjør at den tåler varme og hard trening dårlig.", "Modig liten jakthund med stor personlighet. Lang rygg, så unngå hopping og mye trapper.", "Sledehund med enorm utholdenhet. Selvstendig, sosial og en mester i å rømme.", "Glad, lærevillig og ekstremt matglad. Lett å trene, lett å overfôre.", "Blid sporhund. Nesa bestemmer ruta, så innkalling krever tålmodighet.", "Mild og kjærlig fanghund. Vil være sammen med deg hele tiden.", "Norges egen elgjeger. Modig, selvstendig og ganske pratsom.", "Intelligent og lojal brukshund. Trenger trening og en jobb hver dag.", "Elegant russisk mynde. Rolig og mild inne, men jager alt som løper: slipp den bare på inngjerdet område."];
Breeds.ENERGY = [5, 4, 2, 3, 5, 4, 4, 2, 4, 5, 3];
Breeds.DIFFICULTY = [5, 2, 3, 3, 5, 2, 3, 2, 4, 4, 4];
Breeds.DIFF_EN = ["", "Easy", "Fairly easy", "Moderate", "Demanding", "Very demanding"];
Breeds.DIFF_NO = ["", "Lett", "Ganske lett", "Middels", "Krevende", "Svært krevende"];
Breeds.FOOD_RATE = [3.8, 4.0, 3.4, 3.4, 3.6, 4.6, 4.4, 3.4, 3.8, 4.0, 3.6];
Breeds.MIND_RATE = [4.2, 3.0, 2.4, 2.8, 3.6, 3.0, 3.6, 2.4, 3.4, 4.0, 2.6];
Breeds.SOCIAL_RATE = [2.6, 3.2, 3.2, 2.6, 2.8, 3.0, 3.0, 3.6, 2.6, 3.0, 3.0];
Breeds.RUN_MULT = [1.2, 1.0, 0.4, 0.6, 1.3, 1.0, 1.0, 0.6, 1.2, 1.1, 0.8];
Breeds.COAT = [0x34343C, 0xD9962B, 0xD8BF96, 0xA0522D, 0x7F8A96, 0x6B4226, 0xC9853F, 0xF4EEE6, 0x8D9198, 0xC48A45, 0xF2EADC];
Breeds.COAT2 = [0xF2F2F2, 0xF0C470, 0xEEDCC0, 0xC8743F, 0xF2F2F2, 0x8A5A38, 0xF5F2EC, 0xFFFFFF, 0xCDD1D6, 0xDDB27A, 0xFFFFFF];
Breeds.EAR_COL = [0x2C2C33, 0xB8761C, 0xC9A97E, 0x7A3A1E, 0x5E6772, 0x55331C, 0x8B4A1E, 0xB5562A, 0x4A4D54, 0x3A3028, 0xC98B4A];
Breeds.EAR = [3, 0, 2, 4, 1, 0, 4, 4, 1, 5, 0];
Breeds.SNOUT = [1.0, 1.0, 0.65, 1.25, 1.0, 1.05, 1.05, 0.85, 1.0, 1.15, 1.6];
Breeds.BODY_W = [0.95, 1.05, 1.15, 1.05, 1.0, 1.08, 1.0, 0.9, 1.0, 1.05, 0.82];
Breeds.LEG = [1.0, 1.0, 0.8, 0.55, 1.05, 1.0, 0.85, 0.8, 1.0, 1.1, 1.25];
Breeds.EYE = [0x2B1A10, 0x2B1A10, 0x1A1A1A, 0x2B1A10, 0x5EC8FF, 0x2B1A10, 0x2B1A10, 0x1A1A1A, 0x2B1A10, 0x2B1A10, 0x2B1A10];
Breeds.FACE = [1, 0, 3, 0, 2, 0, 1, 4, 3, 3, 0];
Breeds.DIRT = [1.2, 1.3, 0.6, 1.0, 0.9, 0.9, 0.8, 1.2, 0.9, 1.0, 1.3];
Breeds.CURL_TAIL = [false, false, false, false, true, false, false, false, true, false, false];
Breeds.FOOD_KR = [20, 25, 15, 12, 22, 25, 18, 12, 22, 28, 25];
Breeds.INSURE_KR = [400, 450, 750, 450, 400, 450, 400, 650, 400, 550, 500];
Breeds.PET_EN = ["Nice! What's the job today?", "Full-body wiggle!", "Happy little snorts!", "More. Belly first.", "Awoo-woo-woo!", "Lovely! Got any treats?", "Sniff... you smell of sausage!", "Melts into your lap. Bliss.", "Woof! Has opinions.", "Leans on you. So loyal.", "Rests its long nose on you."];
Breeds.PET_NO = ["Deilig! Hva skal vi i dag?", "Logrer med hele kroppen!", "Fornøyde små grynt!", "Mer. Magen først.", "Aoo-woo-woo!", "Deilig! Har du godbit?", "Snus ... du lukter pølse!", "Smelter i fanget ditt. Lykke.", "Voff! Har meninger.", "Lener seg mot deg. Så lojal.", "Legger den lange snuten på deg."];
Challenges.TREASURE = 0;
Challenges.EXPLORE = 1;
Challenges.SNIFF = 2;
Challenges.BRAIN = 3;
Challenges.MORNING = 4;
Challenges.MEALS = 5;
Challenges.PLAY = 6;
Challenges.STEPS = 7;
Challenges.ADVENTURE = 8;
Challenges.PETS = 9;
Challenges.COUNT = 10;
Challenges.EV_WALK = 0;
Challenges.EV_GAME = 1;
Challenges.EV_FEED = 2;
Challenges.EV_PLAY = 3;
Challenges.EV_PET = 4;
Challenges.EV_STEPS = 5;
Challenges.NAME_EN = ["Treasure hunt", "Explore", "Calm walk", "Brain game", "Morning walk", "Meal routine", "Playtime", "Step goal", "Adventure", "Cuddle time"];
Challenges.NAME_NO = ["Skattejakt", "Utforsk", "Rolig tur", "Hjernespill", "Morgentur", "Fast matrutine", "Lekestund", "Skrittmål", "Eventyrtur", "Kosestund"];
Challenges.DESC_EN = ["Walk at least 10 min", "Walk somewhere new (Go for a walk)", "15+ min at the dog's pace, sniffing", "Win a brain game", "Walk 10+ min before 10:00", "Serve every meal today", "Play 2 times", "Reach today's step goal", "Walk or hike 45+ min", "Pet your dog 3 times"];
Challenges.DESC_NO = ["Gå tur i minst 10 min", "Gå et nytt sted (Gå tur)", "15+ min i hundens tempo, med snusing", "Vinn et hjernespill", "Gå 10+ min før kl. 10", "Gi alle dagens måltider", "Lek 2 ganger", "Nå dagens skrittmål", "Gå eller gå fjelltur i 45+ min", "Kos med hunden 3 ganger"];
Challenges.REWARD = [[20, 10, 15, 5], [30, 5, 20, 6], [25, 15, 15, 6], [15, 5, 10, 4], [10, 10, 15, 5], [5, 10, 10, 4], [10, 10, 10, 3], [5, 10, 15, 5], [20, 15, 25, 8], [5, 10, 8, 3]];
DogArt.SIT = 0;
DogArt.LIE = 1;
DogArt.SNIFF = 2;
DogArt.EAT = 3;
DogArt.TROT = 4;
DogArt.BOW = 5;
DogArt.FACE_OK = 0;
DogArt.FACE_HAPPY = 1;
DogArt.FACE_SAD = 2;
DogArt.FACE_SLEEP = 3;
DogArt.FACE_JOY = 4;
DogArt.FACE_CHEW = 5;
DogArt.INK = 0x141414;
DogArt.TONGUE = 0xFF6F91;
DogArt.BLUSH = 0xFF8FA8;
DogArt.collar = 0;
DogArt.bed = 0;
DogArt.dirt = 0.0;
DogArt.fat = 0.0;
DogArt.COLLAR_COLS = [0xE63946, 0x3A86FF, 0x2EC4B6, 0xFFC94A, 0xE63946, 0x9B5DE5];
DogArt.BED_COLS = [0x3D4A6B, 0x7A4FB5, 0xC9A227];
DogArt.TOY_BALL = 0;
DogArt.TOY_FRISBEE = 1;
DogArt.TOY_ROPE = 2;
DogArt.TOY_DUCK = 3;
DogArt.LEN = [1.15, 1.2, 0.85, 1.7, 1.15, 1.2, 1.05, 0.95, 1.0, 1.3, 1.2];
DogArt.BH = [0.55, 0.62, 0.62, 0.45, 0.58, 0.66, 0.55, 0.5, 0.6, 0.6, 0.4];
DogArt.LEGL = [0.8, 0.8, 0.5, 0.26, 0.85, 0.8, 0.62, 0.58, 0.78, 0.9, 1.08];
DogArt.LEGW = [0.25, 0.3, 0.32, 0.24, 0.27, 0.33, 0.26, 0.22, 0.28, 0.3, 0.2];
DogArt.HR = [0.7, 0.74, 0.8, 0.62, 0.7, 0.76, 0.7, 0.7, 0.68, 0.7, 0.72];
DogArt.HW = [1.0, 1.05, 1.2, 0.9, 1.0, 1.14, 1.0, 1.0, 1.0, 0.95, 0.78];
DogArt.TAIL = [3, 3, 4, 6, 1, 2, 6, 3, 1, 5, 7];
DogArt.PAT = [2, 0, 0, 0, 2, 0, 1, 3, 1, 1, 3];
DogArt.SADDLE = [0, 0, 0, 0, 0, 0, 0x231C18, 0, 0x5C6169, 0x231C18, 0];
DogArt.FEATHER = [true, true, false, false, false, false, false, true, false, false, true];
DogArt.SOCKS = [true, false, false, false, true, false, true, true, false, false, false];
DogArt.WHITE_TIP = [true, false, false, false, false, false, true, false, false, false, false];
DogArt.hcx = 0.0;
DogArt.hcy = 0.0;
DogArt.hca = 1.0;
DogArt.hsa = 0.0;
DogArt.tilt = 0.0;
DogMenu.BG = 0x0B1426;
DogMenu.I_FEED = 0;
DogMenu.I_PET = 1;
DogMenu.I_PLAY = 2;
DogMenu.I_WALK = 3;
DogMenu.I_BRAIN = 4;
DogMenu.I_STAR = 5;
DogMenu.I_BONE = 6;
DogMenu.I_CUP = 7;
DogMenu.I_REPORT = 8;
DogMenu.I_STATUS = 9;
DogMenu.I_LOG = 10;
DogMenu.I_GEAR = 11;
DogMenu.I_NOSE = 12;
DogMenu.I_WASH = 13;
DogMenu.I_SHOP = 100;
DogMenu.ROW_TOP = [0.175, 0.355, 0.67];
DogMenu.ROW_H = [0.165, 0.3, 0.165];
DogMenu.lastTitle = null;
Exercise.WALK = 0;
Exercise.RUN = 1;
Exercise.HIKE = 2;
Exercise.KIND_EN = ["Walk", "Run", "Hike"];
Exercise.KIND_NO = ["Gåtur", "Løpetur", "Fjelltur"];
Exercise.MANUAL_PER_DAY = 2;
Exercise.STEP_EX_CAP = 15;
G.dog = null;
G.levelUp = false;
G.toasts = [];
G.cards = [];
G.rainWalk = false;
G.earlyWalk = false;
Games.REWARDED_PER_DAY = 2;
L.AUTO = 0;
L.EN = 1;
L.NO = 2;
L.KEY = "lang";
L.en = null;
Menus.SHOP_ICON = [100, 106, 111, 117];
Menus.SHOP_COL = [0xE63946, 0x2EC4B6, 0xFF4D6D, 0xFFC94A];
Menus.SHOP_EN = ["Collars", "Toys", "Beds", "Places"];
Menus.SHOP_NO = ["Halsbånd", "Leker", "Senger", "Steder"];
Moments.STICK = 0;
Moments.DREAM = 1;
Moments.RAIN = 2;
Moments.SHOE = 3;
Moments.BIRD = 4;
Moments.SOFA = 5;
Moments.ZOOMIES = 6;
Moments.BELLY = 7;
Moments.MAIL = 8;
Moments.BREED = 9;
Moments.CABLE = 10;
Moments.BOWL = 11;
Moments.LEASH = 12;
Moments.TREAT = 13;
Moments.SNOW = 14;
Moments.COUNT = 15;
Moments.TEXT_EN = ["Found a stick! Throw it?", "Dreaming... paws twitching", "Rain! Everything smells amazing", "Brought you a shoe. Very proud.", "Watching a bird. Very seriously.", "Ball stuck under the sofa!", "Zoomies!", "Rolled over. Belly rub?", "WOOF! The mail is here!", "", "Chewing your charger cable!", "Sitting by the bowl. Extra polite.", "Brought you the leash!", "Found a treat under the sofa!", "First snow! Must sniff it all."];
Moments.TEXT_NO = ["Fant en pinne! Kaste den?", "Drømmer, og potene rykker", "Regn! Alt lukter fantastisk", "Kom med en sko. Veldig stolt.", "Ser på en fugl. Veldig seriøst.", "Ballen sitter under sofaen!", "Sprell!", "Ruller rundt. Magekos?", "VOFF! Posten er her!", "", "Tygger på laderen din!", "Sitter ved skåla. Ekstra høflig.", "Kom med båndet!", "Fant en godbit under sofaen!", "Første snø! Alt må snuses på."];
Moments.ACT_EN = ["Throw it", "", "", "Trade for a toy", "", "Get the ball", "", "Rub the belly", "", "", "Give a chew toy", "", "Go for a walk", "", ""];
Moments.ACT_NO = ["Kast den", "", "", "Bytt mot en leke", "", "Hent ballen", "", "Klø magen", "", "", "Gi tyggeleke", "", "Gå tur", "", ""];
Moments.BREED_EN = ["Tried to herd the cat.", "Carrying a sock. Gently.", "Snoring. Loudly.", "Digging in the blanket.", "Awoo! Talking back to you.", "Staring at the fridge.", "Nose glued to the floor.", "Wants a lap. Right now.", "Barking at a leaf.", "Guarding the door.", "Draped elegantly over the sofa."];
Moments.BREED_NO = ["Prøvde å gjete katten.", "Bærer på en sokk. Forsiktig.", "Snorker. Høyt.", "Graver i pleddet.", "Aoo! Svarer deg tilbake.", "Stirrer på kjøleskapet.", "Nesa limt til gulvet.", "Vil ha et fang. Nå.", "Bjeffer på et blad.", "Vokter døra.", "Ligger elegant drapert over sofaen."];
Moments.current = -1;
Moments.acted = false;
Needs.MOOD_HAPPY = 0;
Needs.MOOD_OK = 1;
Needs.MOOD_HUNGRY = 2;
Needs.MOOD_BORED = 3;
Needs.MOOD_SLEEP = 4;
Needs.MOOD_TIRED = 5;
Needs.MOOD_AWAY = 6;
Needs.MOOD_SICK = 7;
Needs.MAX_HOURS = 30;
Progress.SRC_CARE = 0;
Progress.SRC_ACT = 1;
Progress.SRC_BONUS = 2;
Progress.CARE_CAP = 40;
Progress.ACT_CAP = 70;
Progress.STAGE_EN = ["Puppy", "Young dog", "Adult"];
Progress.STAGE_NO = ["Valp", "Unghund", "Voksen"];
Progress.REHOME_DAYS = 14;
Progress.SITTER_KR = 350;
Report.PART_EN = ["Exercise", "Routine", "Brain work", "Care", "Staying power"];
Report.PART_NO = ["Mosjon", "Rutine", "Hjernetrim", "Omsorg", "Utholdenhet"];
Shop.T_COLLAR = 0;
Shop.T_TOY = 1;
Shop.T_BED = 2;
Shop.T_SCENE = 3;
Shop.TYPE = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3];
Shop.VAL = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 0, 1, 2, 0, 1, 2, 3, 4];
Shop.PRICE = [0, 20, 30, 80, 60, 120, 0, 40, 50, 70, 0, 60, 150, 0, 80, 120, 150, 200];
Shop.LEVEL = [1, 1, 1, 3, 2, 6, 1, 1, 2, 4, 1, 2, 8, 1, 2, 4, 6, 8];
Shop.NAME_EN = ["Red collar", "Blue collar", "Green collar", "Gold collar", "Bandana", "Bow tie", "Tennis ball", "Frisbee", "Rope toy", "Squeaky duck", "No bed", "Soft cushion", "Royal bed", "Starry night", "Park", "Beach", "Mountains", "Northern lights"];
Shop.NAME_NO = ["Rødt halsbånd", "Blått halsbånd", "Grønt halsbånd", "Gullhalsbånd", "Bandana", "Sløyfe", "Tennisball", "Frisbee", "Taulek", "Pipeand", "Ingen seng", "Myk pute", "Kongeseng", "Stjernenatt", "Park", "Strand", "Fjell", "Nordlys"];
Shop.STARTER = 1 << 0 | 1 << 6 | 1 << 10 | 1 << 13;
Shop.COUNT = 18;
Snapshot.KEY = "gl";
Store.KEY_DOG = "dog";
Ui.BG = 0x000000;
Ui.DISC = 0x0E1930;
Ui.DISC2 = 0x132241;
Ui.GROUND = 0x1A2B4C;
Ui.TRACK = 0x1E2533;
Ui.TEXT = 0xFFFFFF;
Ui.MUTED = 0x9AA4B5;
Ui.CARD = 0x1B2540;
Ui.GOLD = 0xFFC94A;
Ui.C_FOOD = 0xFF9F1C;
Ui.C_HAPPY = 0xFF4D6D;
Ui.C_EX = 0x2EC4B6;
Ui.C_MIND = 0xA77BFF;
Ui.NEED_COLORS = [Ui.C_FOOD, Ui.C_HAPPY, Ui.C_EX, Ui.C_MIND];
Ui.NEED_EN = ["Food", "Joy", "Exercise", "Mind"];
Ui.NEED_NO = ["Mat", "Glede", "Mosjon", "Hjernetrim"];
Ui.SCENE_DISC = [0x0E1930, 0x0E2A22, 0x0F2A3D, 0x141E36, 0x0B1A2E];
Ui.SCENE_DISC2 = [0x132241, 0x123528, 0x15364D, 0x1B2747, 0x10233D];
Ui.SCENE_GROUND = [0x1A2B4C, 0x1E4D2B, 0xC2A36B, 0x2E3B55, 0xDCE6F2];
