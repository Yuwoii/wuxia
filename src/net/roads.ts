import type { Link } from '../sim/party';

/** The ways on which packets travel between friends. All of them reach everybody else on the road, and none promises delivery. */

/** Two tabs of one browser, for trying things out. */
export function tabRoad(name = 'unpainted-peak'): Link {
  const channel = new BroadcastChannel(name);
  const link: Link = { send: (p) => channel.postMessage(p), receive: () => {}, close: () => channel.close() };
  channel.onmessage = (e) => typeof e.data === 'string' && link.receive(e.data);
  return link;
}

interface Peer { peer: string; sameTab: boolean; presence: Record<string, unknown> }
interface Room {
  presence(patch: Record<string, unknown>): Promise<void>;
  onPeers(fn: (c: { joined: readonly Peer[]; updated: readonly Peer[] }) => void, failed?: (e: { code: string }) => void): () => void;
  connected(): boolean;
}

/** People who have the same claude.ai page open. Each one's packet is a part of their presence there, of which only the newest counts. */
export async function pageRoad(): Promise<Link | null> {
  const claude = (window as unknown as { claude?: { use(name: string): Promise<unknown> } }).claude;
  const room = (await claude?.use('room').catch(() => null)) as Room | null | undefined;
  if (!room) return null;
  const link: Link = { send: (p) => void room.presence({ p: JSON.parse(p) }).catch(() => {}), receive: () => {}, close: () => (stop(), void room.presence({ p: null }).catch(() => {})) };
  const stop = room.onPeers(({ joined, updated }) => {
    for (const x of [...joined, ...updated]) if (!x.sameTab && x.presence.p) link.receive(JSON.stringify(x.presence.p));
  });
  return link;
}

/** Listens until a host is heard, or the seconds are over. */
export function findHost(link: Link, seconds: number): Promise<string | null> {
  return new Promise((done) => {
    const late = setTimeout(() => done(null), seconds * 1000);
    link.receive = (raw) => {
      if (!/"place":\{/.test(raw)) return;
      clearTimeout(late);
      done(raw);
    };
  });
}
