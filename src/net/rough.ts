import { makeRng } from '../sim/math';
import type { Link } from '../sim/party';

/** A road between bots, as bad as wanted: seconds of delay, how much it wavers, and the share that gets lost. */
export class RoughRoad {
  private now = 0;
  private readonly links: Link[] = [];
  private under: { at: number; to: Link; packet: string }[] = [];
  private readonly rng;
  sent = 0;
  bytes = 0;
  largest = 0;
  /** Nothing gets through while this is set. */
  cut = false;

  constructor(public delay: number, public waver = 0, public loss = 0, seed = 1) {
    this.rng = makeRng(seed);
  }

  link(): Link {
    const link: Link = {
      receive: () => {},
      close: () => void this.links.splice(this.links.indexOf(link), 1),
      send: (packet) => {
        this.sent++;
        this.bytes += packet.length;
        this.largest = Math.max(this.largest, packet.length);
        for (const to of this.links) if (to !== link && !this.cut && this.rng() >= this.loss) this.under.push({ at: this.now + this.delay + this.rng() * this.waver, to, packet });
      },
    };
    this.links.push(link);
    return link;
  }

  step(dt: number) {
    this.now += dt;
    const due = this.under.filter((u) => u.at <= this.now).sort((a, b) => a.at - b.at);
    this.under = this.under.filter((u) => u.at > this.now);
    for (const u of due) u.to.receive(u.packet);
  }
}
