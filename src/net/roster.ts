import type { World } from '../sim/world';

/** Friends at the edge of the picture: who is here, how they are, and how far off. */
export class Roster {
  private readonly el = document.createElement('div');
  private readonly rows = new Map<number, { row: HTMLElement; name: Element; bar: HTMLElement; far: Element }>();

  constructor(root: HTMLElement) {
    this.el.className = 'roster';
    root.querySelector('.hud')!.append(this.el);
  }

  update(w: World) {
    const { party } = w;
    this.el.hidden = !party;
    if (!party) return;
    for (const f of party.friends.values()) {
      let r = this.rows.get(f.id);
      if (!r) {
        const row = document.createElement('div');
        row.innerHTML = '<span></span><i><u></u></i><small></small>';
        this.el.append(row);
        this.rows.set(f.id, (r = { row, name: row.children[0], bar: row.querySelector('u')!, far: row.children[2] }));
      }
      const lost = f.silence > 3;
      const far = Math.hypot(f.hero.x - w.player.x, f.hero.z - w.player.z);
      const says = lost ? 'out of reach' : f.hero.state === 'dead' ? (party.raising?.id === f.id ? 'rising' : 'fallen') : far > 12 ? `${far.toFixed(0)} m` : '';
      r.name.textContent = f.name;
      if (r.far.textContent !== says) r.far.textContent = says;
      r.bar.style.transform = `scaleX(${Math.max(0, Math.min(1, f.hero.hp)).toFixed(3)})`;
      r.row.classList.toggle('lost', lost);
    }
  }
}
