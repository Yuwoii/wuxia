import { TRIALS } from './sim/trials';
import { twistOf } from './sim/twists';
import { WAYS } from './sim/ways';
import * as THREE from 'three';
import type { Controls } from './input';
import { dist2 } from './sim/math';
import { objective } from './sim/story';
import { ECHO, ENEMIES, GLOW, INTENT, LINE, PAINT, REALMS, REEL, RIDE, RISE, TECHNIQUES, WALL } from './sim/tuning';
import { offersDuel } from './sim/duels';
import { CHAPTERS } from './sim/regions';
import type { Enemy, Save } from './sim/types';
import type { World } from './sim/world';
import { MASTERS } from './lore/masters';
import { CRIES, FOES, PLACES, REALM_LORE, TECHNIQUE_HAN, TITLE } from './lore/names';
import { DINNER, FINISHED, GIFTS, LAST, OLD_SELVES, STROKES as WORD } from './lore/ending';
import { pieceOf, robesOpen, SWORDS, swordsOpen } from './sim/gear';
import { strokeLength, TREASURE_TEXT } from './sim/ending';
import { ALL_STONES, type Stone } from './lore/stones';
import { rankHan, rankName, showLadder } from './cultivation';
import { TIERS, WORDS } from './lore/ranks';
import { count, place, shown, TOP } from './sim/cultivation';
import { showFate, showOffer } from './fate';
import { ENVY, DEMON, SECT_LORE, WAY_LORE } from './lore/fate';
import { CHIME, STROKES, YIN } from './sim/fate';
import { showJournal, showStone, yong } from './scroll';
import './view/brush';
import { heightOf } from './view/actors';

const html = /* html */ `
<div class="hud off">
  <div class="self"><div class="seal"><span></span></div>
    <div class="bars"><div class="realm"><span><span class="name"></span> <span class="zh rh"></span></span><span class="herbs"></span></div>
      <div class="bar hp"><i class="lag"></i><i class="now"></i></div><div class="bar qi"><i class="now"></i></div><div class="bar intent" hidden><i class="now"></i></div>
      <div class="blood" hidden><div class="bar"><i class="now"></i></div><span class="zh"></span></div>
      <button class="rank" data-press="ladder" aria-label="Cultivation"><span></span><b hidden></b><div class="bar climb"><i class="now"></i></div><em></em></button></div></div>
  <div class="numbers" aria-hidden="true"></div><div class="climbed" role="status"></div>
  <div class="goal"></div><div class="pin"></div><div class="lamp" hidden></div>
  <div class="top" hidden><span></span> <i class="zh"></i><div class="bar"><i class="lag"></i><i class="now"></i></div></div>
  <div class="foes"></div>
  <div class="tip" role="status"></div><div class="leap" role="status" hidden><b class="zh">飛渡</b><span></span></div>
  <div class="keys"></div>
  <div class="stick"><i></i></div>
  <button class="act" data-press="interact"></button>
  <button class="lockon" data-press="lock" aria-label="Lock on to an enemy"></button>
  <div class="pad">
    <button class="atk" data-press="attack" data-hold="attack">Strike</button><button class="jmp" data-press="jump" data-hold="jump">Jump</button>
    <button class="ddg" data-press="dodge">Dodge</button><button class="grd" data-press="" data-hold="guard">Guard</button>
    <button class="hea" data-press="heal">Herb</button><button class="fly" data-press="fly">Fly</button>
    <button class="t1" data-press="tech1">Cres-<br>cent</button><button class="t2" data-press="tech2">Ripple</button><button class="t3" data-press="tech3">Sword<br>Rain</button>
    <button class="ech" data-press="echo" hidden>Echo<br>Step</button><button class="pnt" data-press="paint" hidden>Paint</button><button class="art" data-press="art" aria-label="Loose your sword intent" hidden>劍意</button>
  </div>
  <button class="menu" aria-label="Pause">❚❚</button>
</div>
<div class="stamp" aria-hidden="true"></div>
<div class="words" role="status"></div>
<div class="talk"></div>
<div class="cold" aria-hidden="true"></div>
<div class="stone"></div>
<div class="sheet title on"><div class="brush zh" lang="zh-Hant" aria-hidden="true"><b>${TITLE.han}</b><i>${TITLE.scroll}</i></div><div><h1>The Unpainted Peak</h1>
  <p>The mountain is a painting, and its painter stopped before the summit. Climb it anyway.</p>
  <div class="choices"><button class="begin"></button><button class="second fresh">New game</button></div>
  <div class="chapters"><span>Or start at</span><button data-chapter="1">Lantern Gorge <i class="zh">萬燈峽</i></button><button data-chapter="2">The Inkstone <i class="zh">硯池</i></button></div></div></div>
<div class="sheet pause"><div class="panel"><h2>Paused</h2>
  <label>Sound <input type="range" class="volume" min="0" max="1" step="0.05"></label>
  <label>Camera speed <input type="range" class="speed" min="0.3" max="2.2" step="0.1"></label>
  <label>Invert up and down <input type="checkbox" class="invert"></label>
  <label>More time to deflect <input type="checkbox" class="ease"></label>
  <label>Damage numbers <input type="checkbox" class="numbers-on"></label>
  <label>Picture <select class="quality"><option value="auto">Automatic</option><option value="low">Fast</option><option value="high">Fine</option></select></label>
  <div class="list"><kbd>W A S D</kbd><span>Move</span><kbd>Mouse</kbd><span>Look</span><kbd>Left click</kbd><span>Strike</span><kbd>Right click</kbd><span>Guard, or C</span>
    <kbd>Shift</kbd><span>Dodge, or fly fast</span><kbd>Space</kbd><span>Jump, or fly up</span><kbd>Q</kbd><span>Eat a herb</span><kbd>E</kbd><span>Talk, meditate</span>
    <kbd>1 2 3</kbd><span>Techniques</span><kbd>Tab</kbd><span>Lock on</span><kbd>F</kbd><span>Fly, or ride the snow</span><kbd>R</kbd><span>Step to a lamp</span><kbd>G</kbd><span>Paint a bridge, or ink a sketch</span><kbd>V</kbd><span>Cultivation</span><kbd>Esc</kbd><span>Pause</span></div>
  <div class="row"><button class="go resume">Continue</button><button class="second mount">Cultivation</button><button class="second kismet">Fate</button><button class="second open">Journal</button></div></div>
  <div class="panel ladder" hidden><h2>Cultivation <span class="zh">${WORDS.ladder}</span></h2><div class="rungs"></div><div class="row"><button class="go down">Back</button></div></div>
  <div class="panel journal" hidden><h2>Journal <span class="zh">行卷</span></h2><div class="pages"></div><div class="row"><button class="go close">Back</button></div></div>
  <div class="panel ladder fate" hidden><h2>Fate</h2><div class="lines"></div><div class="row"><button class="go back">Back</button></div></div></div>
<div class="sheet offer"><div class="panel ladder"></div></div>`;

export interface Settings {
  volume: number;
  speed: number;
  invert: boolean;
  /** More time to deflect. On from the start where fingers cover the screen. */
  ease: boolean;
  /** Damage numbers over enemies. */
  numbers: boolean;
  quality: 'auto' | 'low' | 'high';
}

interface Lesson {
  id: string;
  when: (w: World) => boolean;
  done: (w: World) => boolean;
  keys: string;
  touch: string;
}

/** By the time anyone reaches the gorge, the rest is long learned. */
const GORGE_LESSONS = ['heal', 'echo', 'paint', 'ride', 'line', 'shadow', 'finish', 'rise', 'art'];

const near = (w: World, r: number) => w.enemies.some((e) => e.alert && e.state !== 'dead' && dist2(e.x, e.z, w.player.x, w.player.z) < r);

export class Interface {
  /** With a save, the game starts from it. */
  onBegin = (_fresh: boolean, _from?: Save) => {};
  onResume = () => {};
  onPause = () => {};
  onSettings = () => {};
  /** The region was repainted from the cultivation screen. */
  onRepaint = () => {};
  /** An answer was given on the card. */
  onChoose = (_id: string) => {};
  /** The player asks to have the pulse read. */
  onRead = () => {};
  /** The dinner after the story is over, and it is day again. */
  onFed = () => {};
  private readonly root: HTMLElement;
  private readonly foes: { el: HTMLElement; bar: HTMLElement; poise: HTMLElement }[] = [];
  private lines: string[] = [];
  private speaker = '';
  private speakerHan = '';
  /** Who says each of the lines, where it is more than one, and what comes after the last. */
  private cast: { who: string; han: string }[] = [];
  private after: (() => void) | null = null;
  /** The inscription on the card, if one is open. */
  private stone: Stone | null = null;
  private wordsLeft = 0;
  private readonly learned = new Set<string>();
  private lesson: Lesson | null = null;
  private lessonAge = 0;
  private notice = '';
  private noticeLeft = 0;
  private readonly v = new THREE.Vector3();
  private readonly numbers: { el: HTMLElement; x: number; y: number; z: number; left: number }[] = [];
  private nextNumber = 0;
  private climbedLeft = 0;
  private readonly lessons: Lesson[] = [
    { id: 'move', when: (w) => w.time > 0.5 && w.player.realm === 0, done: (w) => w.time > 6 && Math.hypot(w.player.vx, w.player.vz) > 3, keys: '<kbd>W A S D</kbd> to run, and the mouse to look round', touch: 'Drag on the left to run, and on the right to look round' },
    { id: 'swift', when: (w) => this.learned.has('move') && !w.inCombat && w.player.sprinting, done: () => this.did.has('swift'), keys: 'Hold <kbd>Shift</kbd>, or tap <kbd>W</kbd> twice, to run like the wind 神行. Strike out of it for a long lunge', touch: 'Push the stick out past its ring to run like the wind 神行. <b>Strike</b> out of it for a long lunge' },
    { id: 'stem', when: (w) => this.learned.has('swift') && !w.inCombat && w.forest(w.player.x, w.player.z) > 0.6, done: () => this.did.has('fling'), keys: 'Leap beside a bamboo and press <kbd>Space</kbd> again to catch it. Hold it, let it bend, let go. Keep <kbd>Space</kbd> down in the air to catch the next one', touch: 'Leap beside a bamboo and tap <b>Jump</b> again to catch it. Hold it, let it bend, let go. Keep holding in the air to catch the next one' },
    { id: 'strike', when: (w) => near(w, 14), done: () => this.did.has('swing'), keys: '<kbd>Left click</kbd> to strike. Five in a row are the Five Linked Strokes', touch: 'Tap <b>Strike</b>. Five in a row are the Five Linked Strokes' },
    { id: 'dodge', when: (w) => w.strikes.length > 0 && near(w, 9), done: () => this.did.has('dodge'), keys: 'Red ink shows where a blow will land. <kbd>Shift</kbd> to dodge out of it', touch: 'Red ink shows where a blow will land. Tap <b>Dodge</b> to get out of it' },
    { id: 'guard', when: (w) => this.learned.has('dodge') && near(w, 8), done: () => this.did.has('deflect') || this.did.has('block'), keys: '<kbd>Right click</kbd> to guard. Raise it at the last moment, even in the middle of a cut, and the blow is thrown back', touch: 'Hold <b>Guard</b>. Raise it at the last moment, even in the middle of a cut, and the blow is thrown back' },
    { id: 'finish', when: (w) => w.enemies.some((e) => e.state === 'stagger' && e.t < 0.3 && (REEL[e.kind] || w.player.finishWait <= 0) && dist2(e.x, e.z, w.player.x, w.player.z) < 5), done: () => this.did.has('finish'), keys: 'It is on its knees. <kbd>Left click</kbd> now for the Last Stroke', touch: 'It is on its knees. <b>Strike</b> now for the Last Stroke' },
    { id: 'shadow', when: (w) => this.learned.has('dodge') && w.strikes.length > 0 && near(w, 8), done: () => this.did.has('flash'), keys: 'Dodge at the very last moment and time slows. Then <kbd>Left click</kbd> to flash behind the attacker', touch: 'Dodge at the very last moment and time slows. Then <b>Strike</b> to flash behind the attacker' },
    { id: 'art', when: (w) => w.player.intent >= INTENT.full && near(w, 20), done: () => this.did.has('art'), keys: 'Your sword intent is full. <kbd>T</kbd> lets it all loose', touch: 'Your sword intent is full. Tap <b>劍意</b> to let it all loose' },
    { id: 'heal', when: (w) => w.player.hp < w.realm.hp * 0.55 && w.player.herbs > 0, done: () => this.did.has('heal'), keys: '<kbd>Q</kbd> to eat a herb', touch: 'Tap <b>Herb</b> to heal' },
    { id: 'leap', when: (w) => w.player.realm >= 1 && !w.tribulation, done: () => this.did.has('second'), keys: '<kbd>Space</kbd> to leap, and again in the air. Hold it to go higher', touch: '<b>Jump</b>, and again in the air. Hold it to go higher' },
    { id: 'wall', when: (w) => w.player.realm >= WALL.realm && w.player.sprinting && this.did.has('second') && !w.inCombat && !w.tribulation, done: () => this.did.has('wall'), keys: 'Run and leap at a wall to run along it, or straight up. <kbd>Space</kbd> kicks away', touch: 'Run and leap at a wall to run along it, or straight up. <b>Jump</b> kicks away' },
    { id: 'crescent', when: (w) => w.player.realm >= 1 && near(w, 18), done: () => this.did.has('cast'), keys: '<kbd>1</kbd> for Crescent, a cut that flies. It costs qi, and every hit gives some back', touch: '<b>Crescent</b> is a cut that flies. It costs qi, and every hit gives some back' },
    { id: 'rise', when: (w) => w.player.realm >= RISE.realm && near(w, 7), done: () => this.did.has('lifted'), keys: 'Hold <kbd>Left click</kbd> to throw an enemy up and rise after it. Strike again in the air', touch: 'Hold <b>Strike</b> to throw an enemy up and rise after it. Strike again in the air' },
    { id: 'plunge', when: (w) => w.player.realm >= 1 && !w.player.grounded && near(w, 16), done: () => this.did.has('plunge'), keys: '<kbd>Left click</kbd> in the air to plunge', touch: '<b>Strike</b> in the air to plunge' },
    { id: 'water', when: (w) => w.player.realm >= 2 && !w.tribulation, done: (w) => w.player.onWater, keys: 'Keep running and the water holds you', touch: 'Keep running and the water holds you' },
    { id: 'fly', when: (w) => w.player.realm >= 3 && !w.tribulation && !w.boss, done: () => this.did.has('fly'), keys: '<kbd>F</kbd> to step onto your sword. Look where you want to go. <kbd>Space</kbd> rises and <kbd>C</kbd> sinks', touch: 'Tap <b>Fly</b>. Look where you want to go. Hold <b>Jump</b> to rise and <b>Guard</b> to sink' },
    { id: 'echo', when: (w) => w.player.realm >= ECHO.realm && !w.tribulation && this.lampInReach, done: () => this.did.has('echo'), keys: 'Look towards a lamp, and <kbd>R</kbd> to step through the air to it', touch: 'Look towards a lamp, and tap <b>Echo Step</b> to go to it through the air' },
    { id: 'paint', when: (w) => w.player.realm >= PAINT.realm && !w.tribulation && !w.boss && !w.windy, done: () => this.did.has('paint'), keys: '<kbd>G</kbd> to paint a bridge where you look. It lasts a few seconds', touch: 'Tap <b>Paint</b> for a bridge where you look. It lasts a few seconds' },
    { id: 'ride', when: (w) => w.player.realm >= RIDE.realm && !w.tribulation && !w.boss && w.windy, done: () => this.did.has('launch'), keys: '<kbd>F</kbd> to ride your sword over the snow. Downhill it gathers speed, and <kbd>Space</kbd> leaps', touch: 'Tap <b>Ride</b> to take your sword over the snow. Downhill it gathers speed, and <b>Jump</b> leaps' },
    { id: 'line', when: (w) => w.player.realm >= LINE.realm && !!w.sketchTarget(w.player.yaw), done: () => this.did.has('paint'), keys: 'A sketched line starts here. <kbd>G</kbd> to ink it, and it holds you for a while', touch: 'A sketched line starts here. Tap <b>Ink</b>, and it holds you for a while' },
  ];
  private lampInReach = false;
  /** The boss of this region had never been beaten when the fight began. */
  private first = true;
  private readonly did = new Set<string>();
  /** The meaning of the cloud has been told once. */
  private clouded = false;

  constructor(root: HTMLElement, private readonly controls: Controls, private readonly settings: Settings, private w: World, private canContinue: boolean) {
    this.root = root;
    root.innerHTML = html;
    for (let i = 0; i < 10; i++) {
      const el = document.createElement('div');
      el.className = 'foe';
      el.innerHTML = '<div class="bar"><i class="now"></i></div><div class="poise"></div>';
      this.$('.foes').append(el);
      this.foes.push({ el, bar: el.querySelector('.now')!, poise: el.querySelector('.poise')! });
    }
    for (let i = 0; i < 14; i++) {
      const el = document.createElement('div');
      el.innerHTML = '<b></b>';
      el.hidden = true;
      this.$('.numbers').append(el);
      this.numbers.push({ el, x: 0, y: 0, z: 0, left: 0 });
    }
    this.titleButtons();
    this.$('.begin').onclick = () => this.begin(false);
    this.$('.fresh').onclick = () => {
      const b = this.$('.fresh');
      if (b.dataset.sure) this.begin(true);
      else {
        b.dataset.sure = '1';
        b.textContent = 'Erase your save and start over?';
      }
    };
    for (const b of this.root.querySelectorAll<HTMLElement>('[data-chapter]')) b.onclick = () => {
      if (!this.canContinue || b.dataset.sure) this.begin(true, CHAPTERS[Number(b.dataset.chapter)]);
      else {
        b.dataset.sure = '1';
        b.textContent = 'Replace your save?';
      }
    };
    this.$('.talk').onclick = () => this.advance();
    this.$('.stone').onclick = () => this.advance();
    this.$('.open').onclick = () => this.journal(true);
    this.$('.close').onclick = () => this.journal(false);
    this.$('.mount').onclick = () => this.ladder(true);
    this.$('.kismet').onclick = () => this.fate(true);
    this.$('.back').onclick = () => this.fate(false);
    this.$('.down').onclick = () => this.ladder(false);
    this.$('.menu').onclick = () => this.onPause();
    this.$('.resume').onclick = () => this.onResume();
    const s = this.settings;
    const bind = <K extends keyof Settings>(sel: string, key: K, read: (e: HTMLInputElement) => Settings[K]) => {
      const el = this.$(sel) as HTMLInputElement;
      if (el.type === 'checkbox') el.checked = !!s[key];
      else el.value = String(s[key]);
      el.oninput = () => {
        s[key] = read(el);
        this.onSettings();
      };
    };
    bind('.volume', 'volume', (e) => Number(e.value));
    bind('.speed', 'speed', (e) => Number(e.value));
    bind('.invert', 'invert', (e) => e.checked);
    bind('.ease', 'ease', (e) => e.checked);
    bind('.numbers-on', 'numbers', (e) => e.checked);
    bind('.quality', 'quality', (e) => e.value as Settings['quality']);
    this.device();
  }

  private $(s: string) {
    return this.root.querySelector<HTMLElement>(s)!;
  }

  private begin(fresh: boolean, from?: Save) {
    this.$('.title').classList.remove('on');
    this.$('.hud').classList.remove('off');
    this.onBegin(fresh, from);
  }

  private titleButtons() {
    this.$('.begin').textContent = this.canContinue ? 'Continue' : 'Begin';
    this.$('.fresh').hidden = !this.canContinue;
    this.$('.fresh').style.display = this.canContinue ? '' : 'none';
  }

  setWorld(w: World) {
    this.w = w;
    this.lesson = null;
    this.asking();
    this.learned.clear();
    this.did.clear();
  }

  arrived() {
    const { id, name, motto } = this.w.region;
    this.words('', name, motto, 5.5, PLACES[id].han, PLACES[id].season);
  }

  device() {
    this.root.classList.toggle('touch', this.controls.touch);
  }

  paused(on: boolean) {
    this.$('.pause').classList.toggle('on', on);
    this.journal(false);
    this.ladder(false);
    this.fate(false);
    if (on) this.$('.resume').focus();
  }

  /** Turns the pause menu over to the journal, or back. */
  private journal(on: boolean) {
    this.$('.journal').hidden = !on;
    this.$('.panel').hidden = on;
    if (on) showJournal(this.$('.pages'), this.w, (s) => this.read(s));
    else this.read(null);
  }

  /** Turns the pause menu over to the fate page, or back. */
  private fate(on: boolean) {
    this.$('.panel.fate').hidden = !on;
    this.$('.panel').hidden = on;
    if (!on) return;
    showFate(this.$('.fate .lines'), this.w, () => this.onRead());
    this.$('.panel.fate').scrollTop = 0;
  }

  /** Puts the open question on its card, or takes the card away. */
  asking() {
    const { offer } = this.w.fate;
    this.$('.offer').classList.toggle('on', !!offer);
    if (!offer) return;
    showOffer(this.$('.offer .panel'), offer, (id) => this.onChoose(id));
    this.$('.offer button').focus({ preventScroll: true });
  }

  /** Turns the pause menu over to the cultivation screen, or back. */
  ladder(on: boolean) {
    this.$('.ladder').hidden = !on;
    this.$('.panel').hidden = on;
    if (!on) return;
    showLadder(this.$('.rungs'), this.w, () => {
      this.onRepaint();
      this.onResume();
    });
    this.$('.ladder').scrollTop = 0;
  }

  /** A line under the bars for a step up the ladder, larger for a level than for a grade. */
  private climb(rank: number, level: boolean) {
    // Large words say it better.
    if (this.wordsLeft > 0) return;
    const el = this.$('.climbed');
    el.className = `climbed${level ? ' level' : ''}`;
    void el.offsetWidth;
    el.innerHTML = '<i class="zh"></i><b></b><span></span>';
    el.children[0].textContent = rankHan(rank);
    el.children[1].textContent = rankName(rank);
    el.children[2].innerHTML = 'Might <u></u> to <strong></strong>';
    el.querySelector('u')!.textContent = count(shown(rank - (level ? 3 : 1)));
    el.querySelector('strong')!.textContent = count(shown(rank)) + (level ? ' · a vessel point' : '');
    el.classList.add('on');
    this.climbedLeft = level ? 2.8 : 1.7;
  }

  private number(x: number, y: number, z: number, amount: number, great: boolean) {
    if (!this.settings.numbers) return;
    const n = this.numbers[this.nextNumber++ % this.numbers.length];
    Object.assign(n, { x: x + Math.random() * 0.9 - 0.45, y: y + 0.5, z, left: 0.85 });
    const b = n.el.firstElementChild!;
    b.textContent = count(amount);
    b.className = '';
    void n.el.offsetWidth;
    b.className = great ? 'go great' : 'go';
  }

  private read(s: Stone | null) {
    this.stone = s;
    const card = this.$('.stone');
    card.classList.toggle('on', !!s);
    if (s) showStone(card, s, this.controls.touch || this.$('.pause').classList.contains('on') ? 'Tap to close' : 'E to close');
    card.scrollTop = 0;
  }

  /** Somebody is speaking, or something is being read. */
  get talking() {
    return this.lines.length > 0 || !!this.stone;
  }

  advance() {
    if (this.stone) {
      this.read(null);
      return;
    }
    this.lines.shift();
    this.cast.shift();
    this.showLine();
    if (this.lines.length) return;
    const { after } = this;
    this.after = null;
    after?.();
  }

  private showLine() {
    const t = this.$('.talk');
    t.classList.toggle('on', this.lines.length > 0);
    if (!this.lines.length) return;
    if (this.cast.length) [this.speaker, this.speakerHan] = [this.cast[0].who, this.cast[0].han];
    t.innerHTML = '<b></b><span></span><small></small>';
    t.children[0].textContent = `${this.speaker} `;
    const han = document.createElement('i');
    han.className = 'zh';
    han.textContent = this.speakerHan;
    t.children[0].append(han);
    t.children[1].textContent = this.lines[0];
    t.children[2].textContent = this.controls.touch ? 'Tap to go on' : 'E to go on';
  }

  /** Large words over the picture. `big` is a red seal, `han` the Chinese name of what `title` says, and `small` a line under it. */
  words(big: string, title: string, text: string, seconds: number, han = '', small = '') {
    const el = this.$('.words');
    el.innerHTML = '<big></big><i class="zh"></i><u class="zh"></u><b></b><em></em>';
    [big, han, small, title, text].forEach((t, i) => (el.children[i].textContent = t));
    el.classList.add('on');
    this.wordsLeft = seconds;
  }

  private speak(name: string, han: string, lines: string[], after: (() => void) | null = null) {
    this.speaker = name;
    this.speakerHan = han;
    this.lines = [...lines];
    this.cast = [];
    this.after = after;
    this.showLine();
  }

  say(text: string) {
    this.notice = text;
    this.noticeLeft = 3.5;
  }

  handleEvents() {
    if (this.w.boss) this.first = !this.w.fallen.has(this.w.region.id);
    const arena = this.w.region.arena!;
    for (const e of this.w.events) {
      this.did.add(e.type);
      switch (e.type) {
        case 'jump': if (e.second) this.did.add('second'); break;
        case 'talk': this.speak(e.name, e.han, e.lines); break;
        case 'earned': {
          const g = pieceOf(e.id);
          const open = (SWORDS.some((s) => s.id === e.id) ? swordsOpen : robesOpen)(this.w.player.rank);
          this.say(`${g.name} ${g.han} is yours. ${open ? `${g.trait}.` : 'It waits in the cultivation screen for a higher tier.'}`);
          break;
        }
        case 'treasure': {
          const g = GIFTS.find((o) => o.id === e.id)!;
          this.speak(g.from, g.fromHan, g.lines, () => this.words('', g.name, `${TREASURE_TEXT[g.id]}, for good`, 6, g.han));
          break;
        }
        case 'write': this.words('', e.stroke ? 'The brush again' : 'The whole word', 'Run each stroke from the red mark to its end, and stay out of the lightning', 5, '永'); break;
        case 'stroke': if (e.n < 7) this.words('', WORD[e.n], '', 3.4); break;
        case 'oldSelf': {
          const self = OLD_SELVES[e.n];
          if (e.down) this.words('', self.helper, '', 5);
          else this.words('', self.line, 'It is only outline. Cut when it strikes, or when it kneels', 4.5, FOES[self.boss]);
          break;
        }
        case 'whole':
          this.words(FINISHED.seal, FINISHED.title, FINISHED.text, 9, FINISHED.han);
          this.$('.words big').insertAdjacentHTML('afterend', yong(8));
          break;
        case 'dinner':
          this.speak('', '', DINNER.map((d) => d.line), () => {
            this.words('', LAST.title, LAST.text, 11, LAST.han);
            this.onFed();
          });
          this.cast = DINNER.map(({ who, han }) => ({ who, han }));
          this.showLine();
          break;
        case 'read': this.read(ALL_STONES.find((s) => s.id === e.id)!); break;
        case 'notice': this.say(e.text); break;
        case 'envy': {
          if (e.what === 'done' || e.what === 'clean') this.say(ENVY[e.what]);
          else if (e.what === 'cloud' && this.clouded) this.say(ENVY.again);
          else {
            const [big, title, text] = ENVY[e.what];
            this.words(big, title, text, e.what === 'cloud' ? 7 : 3);
            this.clouded = true;
          }
          break;
        }
        case 'path': this.words('', WAY_LORE[e.path].name, `${WAY_LORE[e.path].good}. ${WAY_LORE[e.path].bad}.`, 5, WAY_LORE[e.path].han); break;
        case 'sect': {
          const l = SECT_LORE[e.id];
          if (e.how === 'won' || e.how === 'bribed') this.words('', l.name, l[e.how], 8, l.han, e.id === 'beggars' ? '' : l.artHan);
          else this.say(l[e.how]);
          break;
        }
        case 'bout': if (e.kind === 'demon') this.words('', DEMON.name, `${DEMON[this.w.bout!.readings[0]]} ${DEMON.opening}`, 5, DEMON.han); break;
        case 'demon': {
          const [big, title, text] = DEMON[e.how];
          this.words(big, title, text, 5);
          break;
        }
        case 'yield': if (e.text) this.say(e.text); break;
        case 'spared': this.say(e.text); break;
        case 'lotus': this.say('A spirit lotus. While its essence burns in you, every fight teaches half as much again.'); break;
        case 'full': this.words('', this.w.region.beacons ? 'The lamps know you' : `You are ready for ${REALMS[this.w.player.realm + 1]?.name ?? 'more'}`, `Meditate at the ${this.w.region.shrines[this.w.goalShrine]?.name ?? 'shrine'} to break through`, 4); break;
        case 'rest': this.say('You rest. The mountain stirs again behind you.'); break;
        case 'tribulation':
          if (e.gate) this.words('破', TRIALS[this.w.tribulation!.trial].name, TRIALS[this.w.tribulation!.trial].hint, 4, '', TRIALS[this.w.tribulation!.trial].han);
          else this.words('劫', 'Tribulation', 'The sky objects. Keep moving.', 3);
          break;
        case 'hit': this.number(e.x, e.y, e.z, e.shown, e.heavy || e.killed); break;
        case 'rankUp':
          if (e.step === 'tier') {
            const { tier } = place(e.rank);
            this.$('.climbed').classList.remove('on');
            this.words('', TIERS[tier].name, `${TIERS[tier].says} Might ${count(shown(e.rank - 1))} to ${count(shown(e.rank))}.${WAYS.some((x) => x.tier === tier) ? ` A way opens for your ${WAYS.find((x) => x.tier === tier)!.move}.` : ''}`, 6, TIERS[tier].han, `第${'一二三四五六七八九十'[tier] ?? (tier === 19 ? '二十' : `十${'一二三四五六七八九'[tier - 10]}`)}階`);
          } else this.climb(e.rank, e.step === 'level');
          break;
        case 'gate': this.words('', `You stand before ${TIERS[place(this.w.player.rank + 1).tier].name}`, 'Sit at any shrine to break through. Nothing you gather is lost', 4, WORDS.storm); break;
        case 'repaint': this.words('', e.depth === null ? 'As it was' : `Repainted at ${TIERS[place(e.depth * 3).tier].name} ${place(e.depth * 3).level + 1}`, e.depth === null ? '' : twistOf(e.twist) ? `${twistOf(e.twist)!.name}. ${twistOf(e.twist)!.rule}.` : 'Its foes are stronger, and teach more', e.twist ? 6 : 4, twistOf(e.twist)?.han ?? WORDS.repaint); break;
        case 'deeper': this.say('The deepest you have won here. The mark is worth an eighth of a level.'); break;
        case 'tribulationFailed': this.say('The storm breaks you. Sit again when you are ready.'); break;
        case 'breakthrough': {
          const gifts = ['', 'Leap to the rooftops, and cut from afar with Crescent', 'Run on water, and break a circle of foes with Ripple', 'Ride your sword into the sky, and call down Sword Rain', 'Step through the air to any lamp you can see', 'Paint a bridge of ink, and cross before it runs', 'Ride your sword downhill, and leap from it at full speed', 'See what the painter only sketched. Ink it, and stand on it'];
          const lore = REALM_LORE[e.realm];
          this.words(REALMS[e.realm].seal, REALMS[e.realm].name, gifts[e.realm], 7, '', `${lore.han}　永字第${'一二三四五六七八'[e.realm]}筆・${lore.stroke}`);
          this.$('.words big').insertAdjacentHTML('afterend', yong(e.realm + 1));
          break;
        }
        case 'duel': {
          const m = MASTERS.find((o) => o.id === e.id)!;
          this.words('', m.name, m.duel[0], 2.4, m.han, `${m.schoolHan}・請教`);
          break;
        }
        case 'duelWon': {
          const m = MASTERS.find((o) => o.id === e.id)!;
          this.words(e.first ? '秘笈' : '', e.first ? m.manual : m.name, e.first ? `${m.twist}. It is yours, and in your journal.` : m.duel[1], e.first ? 8 : 4, e.first ? m.manualHan : m.han);
          break;
        }
        case 'duelLost': {
          const m = MASTERS.find((o) => o.id === e.id)!;
          this.words('', m.name, m.duel[2], 4, m.han, '承讓');
          break;
        }
        case 'bossStart': this.words('', arena.name, arena.opening, 5, FOES[arena.boss]); break;
        case 'bossPhase': this.words('', ...arena.phases[e.phase - 1], 3); break;
        case 'bossDown': this.w.deep === null || this.first ? this.words(...arena.won, 9) : this.words('', `${arena.name} yields again`, 'Rest, or have the region painted deeper', 5, FOES[arena.boss]); break;
        case 'beacon': {
          const all = this.w.region.beacons ?? [];
          const left = all.length - this.w.litBeacons.size;
          this.words('', left ? 'A piece of sky comes back' : 'The whole sky is back', left ? 'Your sword will fly beneath it' : '', 4);
          break;
        }
        case 'died': this.words('', 'The ink runs', '', 2.4, '墨散'); break;
        case 'finished': {
          const s = this.$('.stamp');
          s.textContent = CRIES[Math.floor(this.w.time * 7) % CRIES.length].han;
          s.style.setProperty('--n', String(s.textContent.length));
          s.classList.remove('on');
          void s.offsetWidth;
          s.classList.add('on');
          break;
        }
        case 'noQi': {
          const q = this.$('.qi');
          q.classList.add('short');
          setTimeout(() => q.classList.remove('short'), 260);
          break;
        }
      }
    }
  }

  private place(el: HTMLElement, x: number, y: number, z: number, camera: THREE.Camera) {
    const v = this.v.set(x, y, z).project(camera);
    if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) return false;
    el.style.transform = `translate(${((v.x + 1) / 2) * innerWidth}px, ${((1 - v.y) / 2) * innerHeight}px)`;
    return true;
  }

  /** What the blood holds, the ink over the wounds, and the strokes of the one word. */
  private blood() {
    const f = this.w.fate;
    const { blood } = f.birth ?? {};
    const cold = blood === 'yin' ? f.cold / 100 : 0;
    const el = this.$('.blood');
    const written = f.sect === 'yong' ? STROKES.map((s) => (f.strokes.has(s) ? '●' : '○')).join('') : '';
    const marks = [f.cloud || f.storm ? 'Envied' : '', blood === 'chime' ? '●'.repeat(f.notes).padEnd(CHIME.most, '○') : '', written, f.hand ? 'Borrowed hand' : '', f.free ? 'Free technique' : ''].filter(Boolean).join(' ');
    el.hidden = blood !== 'yin' && !marks;
    el.classList.toggle('great', cold * 100 >= YIN.great);
    (el.firstElementChild as HTMLElement).hidden = blood !== 'yin';
    (el.querySelector('.now') as HTMLElement).style.transform = `scaleX(${cold.toFixed(3)})`;
    const text = el.lastElementChild!;
    if (text.textContent !== marks) text.textContent = marks;
    this.$('.cold').style.opacity = String(Math.max(0, cold - 0.45) * 1.7);
    this.$('.hp').style.setProperty('--wet', String(Math.min(1, f.wet / this.w.realm.hp)));
  }

  update(dt: number, camera: THREE.Camera, lock: Enemy | null, look = { yaw: 0, pitch: 0 }) {
    const { w } = this;
    const p = w.player;
    const set = (sel: string, share: number) => (this.$(sel).style.transform = `scaleX(${Math.max(0, Math.min(1, share)).toFixed(3)})`);
    set('.hp .now', p.hp / w.realm.hp);
    set('.hp .lag', p.hp / w.realm.hp);
    set('.qi .now', p.qi / w.realm.qi);
    const full = p.intent >= INTENT.full;
    this.blood();
    this.$('.intent').hidden = p.realm < INTENT.realm;
    this.$('.intent').classList.toggle('full', full);
    set('.intent .now', p.intent / INTENT.full);
    const text = (sel: string, t: string) => {
      const el = this.$(sel);
      if (el.textContent !== t) el.textContent = t;
    };
    text('.seal span', w.realm.seal);
    text('.realm .name', w.realm.name);
    text('.realm .rh', REALM_LORE[p.realm].han);
    text('.realm .herbs', `Herbs ${p.herbs}`);
    const seal = this.$('.seal');
    seal.style.setProperty('--fill', String(w.fullness));
    seal.classList.toggle('full', w.canBreakThrough);

    text('.rank span', rankName(p.rank));
    // One bar for the way forward: to the next breakthrough, with a notch for every rank on the way.
    const { from, to, realm, share } = w.ahead;
    set('.climb .now', share);
    this.$('.climb').style.setProperty('--steps', String(Math.max(1, to - from)));
    this.$('.rank').classList.toggle('glow', p.glow > 0);
    const tier = TIERS[place(Math.min(TOP, to)).tier];
    const next = realm ? `${REALMS[p.realm + 1]?.name ?? ''} ${REALM_LORE[p.realm + 1]?.han ?? ''}` : `${tier.name} ${tier.han}`;
    text('.rank em', p.glow > 0 ? `Essence 精氣: fights teach ×${GLOW.share}` : w.sealed ? 'The last gate waits for the finished picture' : share < 1 ? `Next: ${next}` : `Ready for ${next}`);
    this.$('.rank').classList.toggle('gate', w.gateReady || w.canBreakThrough);
    this.$('.rank b').hidden = !(w.points || w.waysWaiting);
    text('.rank b', w.waysWaiting ? '道' : String(w.points));
    if (this.climbedLeft > 0 && (this.climbedLeft -= dt) <= 0) this.$('.climbed').classList.remove('on');
    for (const n of this.numbers) {
      n.left -= dt;
      const show = n.left > 0 && this.place(n.el, n.x, n.y, n.z, camera);
      if (n.el.hidden === show) n.el.hidden = !show;
    }

    // Boss and storm share the place at the top.
    const top = this.$('.top');
    const boss = w.boss?.enemy ?? w.duel?.enemy ?? w.writing?.self ?? (w.bout?.kind === 'demon' ? w.bout.foes[0] : undefined);
    const trial = w.bout && w.bout.kind !== 'demon' ? w.bout : null;
    top.hidden = !boss && !w.tribulation && !w.writing && !w.fate.storm && !trial;
    if (boss) {
      top.className = 'top';
      text('.top span', w.duel ? w.duel.master.name : w.writing ? 'What was given up' : w.bout ? DEMON.name : w.region.arena?.name ?? '');
      text('.top i.zh', FOES[boss.kind]);
      set('.top .now', boss.hp / boss.maxHp);
      set('.top .lag', boss.hp / boss.maxHp);
    } else if (w.writing) {
      top.className = 'top storm';
      text('.top span', `Stroke ${w.writing.stroke + 1} of 8`);
      text('.top i.zh', '永');
      set('.top .now', (w.writing.stroke + w.writing.along / strokeLength(w.writing.stroke)) / 8);
      set('.top .lag', 0);
    } else if (w.tribulation) {
      top.className = 'top storm';
      text('.top span', 'Endure the storm');
      text('.top i.zh', '渡劫');
      set('.top .now', 1 - w.tribulation.t / w.tribulation.dur);
      set('.top .lag', 0);
    } else if (w.fate.storm) {
      top.className = 'top storm';
      text('.top span', 'Heaven is jealous');
      text('.top i.zh', '');
      set('.top .now', w.fate.storm.left / w.fate.storm.of);
      set('.top .lag', 0);
    } else if (trial) {
      top.className = 'top storm';
      text('.top span', `${trial.count} of ${trial.rule.need}`);
      text('.top i.zh', '');
      set('.top .now', 1 - trial.t / trial.rule.seconds);
      set('.top .lag', 0);
    }

    const goal = w.boss || w.duel || w.bout || w.tribulation || w.writing ? null : objective(w);
    text('.goal', goal?.text ?? '');
    const pin = this.$('.pin');
    const d = goal ? Math.hypot(goal.x - p.x, goal.z - p.z) : 0;
    pin.hidden = !goal || d < 9;
    if (goal && !pin.hidden) {
      const v = this.v.set(goal.x, goal.y + 4, goal.z).project(camera);
      if (v.z > 1) {
        v.x = v.x > 0 ? -1 : 1;
        v.y = -0.2;
      }
      const x = Math.max(-0.9, Math.min(0.9, v.x));
      const y = Math.max(-0.55, Math.min(0.62, v.y));
      pin.style.transform = `translate(${((x + 1) / 2) * innerWidth}px, ${((1 - y) / 2) * innerHeight}px) translate(-50%, 0)`;
      const label = `${Math.round(d / 5) * 5} m`;
      if (pin.textContent !== label) pin.textContent = label;
    }

    // The moment to leap a gulf.
    const leaps = p.leapFor > 0 && p.vault <= 0;
    if (leaps && this.$('.leap').hidden) this.$('.leap span').innerHTML = this.controls.touch ? 'Tap <b>Jump</b> now' : `<kbd>Space</kbd> ${navigator.getGamepads?.().some((g) => g?.mapping === 'standard') ? 'or <kbd>A</kbd> ' : ''}Leap now`;
    this.$('.leap').hidden = !leaps;
    this.$('.jmp').classList.toggle('now', leaps);

    // The one that a Last Stroke would take.
    const kneels = w.enemies.filter((e) => e.state === 'stagger' && (REEL[e.kind] || p.finishWait <= 0) && dist2(e.x, e.z, p.x, p.z) < 7).sort((a, b) => dist2(a.x, a.z, p.x, p.z) - dist2(b.x, b.z, p.x, p.z))[0];
    this.$('.hud').classList.toggle('scene', p.state === 'finish' || p.state === 'art');
    let n = 0;
    for (const e of w.enemies) {
      if (n >= this.foes.length) break;
      if ((e === boss && e !== kneels) || e.state === 'dead' || !(e.alert || e.hp < e.maxHp || e === lock) || dist2(e.x, e.z, p.x, p.z) > 26) continue;
      const f = this.foes[n];
      if (!this.place(f.el, e.x, e.y + heightOf(e) + 0.45, e.z, camera)) continue;
      f.el.hidden = false;
      f.el.classList.toggle('lock', e === lock);
      f.el.classList.toggle('kneels', e === kneels);
      f.bar.style.transform = `scaleX(${Math.max(0, e.hp / e.maxHp)})`;
      f.poise.style.transform = `scaleX(${Math.min(1, e.poise / ENEMIES[e.kind].poise)})`;
      n++;
    }
    for (; n < this.foes.length; n++) this.foes[n].el.hidden = true;

    // What the action button would do.
    const at = p.grounded && !w.crossing && !w.tribulation && !this.talking && p.state !== 'meditate' ? w.nearby() : null;
    const act = this.$('.act');
    act.classList.toggle('on', !!at);
    this.$('.hud').classList.toggle('asking', !!at);
    if (at) {
      const what = at.kind === 'write' ? 'Write the whole word' : at.kind === 'shrine' && w.fate.cloud ? 'Call the storm down' : at.kind === 'npc' && offersDuel(w, at.npc.id) ? `Cross swords with ${at.npc.name}` : at.kind === 'npc' ? `Talk to ${at.npc.name}` : at.kind === 'mercy' ? (at.enemy.why === 'demon' ? 'That is me' : at.enemy.last ? (this.controls.touch ? 'Spare them. Guard takes the purse' : 'Spare them    C  Take the purse    Strike to kill') : 'Spare them') : at.kind === 'beacon' ? `Light the ${at.beacon.name}` : at.kind === 'ferry' ? 'Take the ferry' : at.kind === 'stone' ? `Read: ${at.stone.title}` : (w.canBreakThrough && at.id === w.goalShrine) || w.gateReady ? 'Meditate and break through' : 'Meditate and rest';
      const label = this.controls.touch ? what : `E  ${what}`;
      if (act.textContent !== label) act.textContent = label;
    }

    const lamp = this.talking || p.state === 'echo' || p.state === 'dead' ? null : w.echoTarget(look.yaw, look.pitch);
    const line = !!w.sketchTarget(look.yaw);
    const paints = line || (p.realm >= PAINT.realm && !w.boss && !w.tribulation && !w.windy);
    const brush = line ? 'Ink' : 'Paint';
    const rides = p.realm >= RIDE.realm && !w.boss && !w.tribulation;
    const flies = p.realm >= 3 && !w.boss && w.hasSky(p.x, p.z);
    const sword = p.state === 'ride' ? 'Step off' : flies ? 'Fly' : 'Ride';
    this.lampInReach = !!lamp;
    const ring = this.$('.lamp');
    ring.hidden = !lamp || !this.place(ring, lamp.x, lamp.y, lamp.z, camera);

    if (this.controls.touch) {
      this.$('.art').hidden = !full;
      this.$('.ech').hidden = !lamp;
      this.$('.pnt').hidden = !paints;
      text('.pnt', brush);
      text('.fly', sword);
      this.$('.pnt').classList.toggle('no', p.qi < PAINT.cost);
      for (let i = 0; i < 3; i++) {
        const b = this.$(`.t${i + 1}`);
        b.hidden = p.realm <= i;
        b.classList.toggle('no', p.qi < w.techniqueCost(i + 1));
      }
      this.$('.fly').hidden = !flies && !rides;
      this.$('.hea').classList.toggle('no', p.herbs === 0);
    } else {
      const parts = TECHNIQUES.slice(0, p.realm).map((t, i) => `<div class="${p.qi < w.techniqueCost(i + 1) ? 'no' : ''}"><kbd>${i + 1}</kbd><br><i class="zh">${TECHNIQUE_HAN[i]}</i>${t.name}</div>`);
      parts.unshift(`<div class="${p.herbs ? '' : 'no'}"><kbd>Q</kbd><br>Herb</div>`);
      if (flies || rides) parts.push(`<div><kbd>F</kbd><br>${sword}</div>`);
      if (full) parts.push('<div class="ready"><kbd>T</kbd><br>劍意</div>');
      if (lamp) parts.push('<div><kbd>R</kbd><br>Echo Step</div>');
      if (paints) parts.push(`<div class="${p.qi < PAINT.cost ? 'no' : ''}"><kbd>G</kbd><br>${brush}</div>`);
      const joined = parts.join('');
      const keys = this.$('.keys');
      if (keys.dataset.now !== joined) {
        keys.dataset.now = joined;
        keys.innerHTML = joined;
      }
    }

    if (this.wordsLeft > 0 && (this.wordsLeft -= dt) <= 0) this.$('.words').classList.remove('on');
    this.teach(dt);
  }

  private teach(dt: number) {
    const tip = this.$('.tip');
    if (this.noticeLeft > 0) {
      this.noticeLeft -= dt;
      tip.textContent = this.notice;
      tip.classList.add('on');
      return;
    }
    if (this.lesson) {
      this.lessonAge += dt;
      if (this.lesson.done(this.w) || this.lessonAge > 14) {
        this.learned.add(this.lesson.id);
        this.lesson = null;
      }
    }
    if (!this.lesson && !this.talking) {
      this.lesson = this.lessons.find((l) => !this.learned.has(l.id) && (GORGE_LESSONS.includes(l.id) || this.w.region.id === 'valley') && l.when(this.w)) ?? null;
      this.lessonAge = 0;
    }
    if (this.lesson) {
      const want = this.controls.touch ? this.lesson.touch : this.lesson.keys;
      if (tip.innerHTML !== want) tip.innerHTML = want;
    }
    tip.classList.toggle('on', !!this.lesson && !this.talking && this.wordsLeft <= 0);
  }
}
