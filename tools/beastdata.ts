/** The beast path as tables, for tools/export.ts. docs/data/beasts/README.md says what each table means. */
import { childrenOf, FORMS, STARTERS } from '../src/beasts/forms';
import { EXTRA, HUMAN, kitOf } from '../src/beasts/kits';
import { VERBS, workOf } from '../src/beasts/cost';
import { AIM, type Ask, COAT, coat, EVENTS, type Mark, MARK_TEXT, MARKS, noTally, openTo, paint, STAGES } from '../src/beasts/marks';
import { BEAST_TIERS, CROSSINGS, GROWTHS, KEPT, OBSTACLES } from '../src/beasts/path';
import { CROSSED, LIMITS, ORDER, OWN, STEPS, TRAILS } from '../src/beasts/trails';

type Row = { Name: string } & Record<string, string | number | boolean | undefined>;
const round = (n: number) => Number(n.toFixed(4));
const budget = (Name: string, k: typeof HUMAN): Row => ({ Name, ...Object.fromEntries(Object.entries(k).map(([key, v]) => [key[0].toUpperCase() + key.slice(1), typeof v === 'number' ? round(v) : v])) });

/** Marks written short, one letter each, so that a check can hold a long hide. */
const LETTER: Record<string, Mark> = { f: 'fang', h: 'hide', s: 'shadow', b: 'breath', r: 'roam' };
const hide = (short: string) => [...short.matchAll(/([fhsbr])(\d+)/g)].flatMap(([, m, n]) => Array.from({ length: Number(n) }, () => ({ mark: LETTER[m] })));

/** Numbers that a rebuild has to reach. */
function checks() {
  const levels = [
    { tally: { fang: 12, shadow: 3, hide: 1 }, pinned: null }, { tally: { fang: 12, shadow: 3, hide: 1 }, pinned: 'shadow' }, { tally: { fang: 12, shadow: 3, hide: 1 }, pinned: 'hide' },
    { tally: { fang: 5, roam: 5 }, pinned: 'even', held: { fang: 4, roam: 1 } }, { tally: {}, pinned: 'roam' },
  ] as { tally: object; pinned: Ask; held?: object }[];
  return {
    // The level before left Breath.
    mark: levels.map((l) => ({ ...l, is: paint({ ...noTally(), ...l.tally }, l.pinned, { ...noTally(), ...l.held }, 'breath') })),
    // Oldest first: f150h25 is 150 times Fang and then 25 times Hide.
    coat: ['f10', 'f50', 'h150f25s25', 'f20h20s10', 'r200'].map((marks) => ({ marks, is: coat(hide(marks)) })),
    open: [['hatchling', 'f10'], ['hatchling', 'r10'], ['viper', 'f10h12b8'], ['flood', 'f150'], ['cub', 'f2s8']].map(([form, marks]) => ({ form, marks, is: openTo(childrenOf(form), hide(marks), FORMS.find((f) => f.id === form)!.stage + 1).map((f) => f.id) })),
  };
}

export const beastTables = (csv: (rows: Row[]) => string, json: (v: unknown) => string): Record<string, string> => ({
  'beasts/forms.csv': csv(FORMS.map((f) => ({
    Name: f.id, Starter: f.starter, Stage: f.stage, Title: f.title, Han: f.han, From: f.from.join(' '), OpensAtTier: STAGES[f.stage - 1].tier, Marks: f.marks ?? 'none', Deed: f.deed, Look: f.look, Rule: f.rule,
    Trait: f.trait, TraitRule: f.traitRule, Price: f.price, Body: f.body, Work: workOf(f.id), Line: f.line,
  }))),
  'beasts/budgets.csv': csv([budget('human', HUMAN), ...FORMS.map((f) => budget(f.id, kitOf(f.starter, f.id)))]),
  'beasts/marks.csv': csv(MARKS.map((m) => ({ Name: m, Title: MARK_TEXT[m].title, Han: MARK_TEXT[m].han, EarnedBy: MARK_TEXT[m].earned, EachInCoat: MARK_TEXT[m].each, PatternClosed: MARK_TEXT[m].closed }))),
  'beasts/events.csv': csv(EVENTS.map((e) => ({ Name: e.id, Mark: e.mark, Counts: e.counts, What: e.what }))),
  'beasts/foe_verbs.csv': csv(VERBS.map((v) => ({ Name: v.id, InTheFirstBandit: v.first, What: v.what, NeededBy: v.who }))),
  'beasts/stages.csv': csv(STAGES.map((s) => ({ Name: `Stage${s.stage}`, Stage: s.stage, OpensAtTier: s.tier, LastMarks: s.window, OfOneKind: s.asks, OfEveryKind: s.even }))),
  'beasts/tiers.csv': csv(BEAST_TIERS.map((t, i) => ({ Name: `Tier${i + 1}`, Tier: i + 1, Title: t.title, Han: t.han, Brings: t.brings }))),
  'beasts/growths.csv': csv(GROWTHS.map((g) => ({ Name: g.id, Starter: g.starter, Tier: g.tier, Title: g.title, Look: g.look, Rule: g.rule }))),
  'beasts/kept.csv': csv(KEPT.map((k) => ({ Name: k.id, Tier: k.tier, Chapter: k.chapter, Person: k.person, HangsOn: k.hook, Beast: k.beast, Snake: k.snake, WhyABeast: k.why }))),
  'beasts/trails.csv': csv(TRAILS.map((t) => ({ Name: t.id, Tier: t.tier, Title: t.title, Han: t.han, Idea: t.idea, Where: t.where, Trial: t.trial }))),
  'beasts/trail_skills.csv': csv([
    ...TRAILS.flatMap((t) => t.pieces.map((p, i): Row => ({ Name: p.id, Trail: t.id, Step: ORDER.findIndex(([n, what]) => n === i + 1 && what === 'piece') + 1, TwistStep: ORDER.findIndex(([n, what]) => n === i + 1 && what === 'twists') + 1, Slot: p.slot, Body: p.body, Breath: p.cost, Title: p.title, Rule: p.rule, TwistA: p.twists[0], TwistB: p.twists[1], NewSystem: p.system }))),
    ...CROSSED.map((c): Row => ({ Name: c.id, Trail: c.from.join(' '), Step: 1, TwistStep: 2, Slot: 'skill', Body: c.body, Breath: c.cost, Title: c.title, Rule: c.rule, TwistA: c.twists[0], TwistB: c.twists[1], NewSystem: undefined, FromTier: c.tier })),
  ]),
  'beasts/own_skills.csv': csv(STARTERS.flatMap((s) => [...OWN[s].skills, OWN[s].finisher].map((title, i): Row => ({ Name: `${s}Own${i + 1}`, Starter: s, Slot: i < 3 ? 'skill' : 'finisher', Title: title, TwistA: OWN[s].twists?.[i][0], TwistB: OWN[s].twists?.[i][1] })))),
  'beasts/crossings.csv': csv(STARTERS.flatMap((s) => CROSSINGS[s].map((way, i) => ({ Name: `${s}${i + 1}`, Starter: s, Obstacle: i + 1, What: OBSTACLES[i], Way: way })))),
  'beasts/rules.json': json({ aim: AIM, aimForEven: AIM / 2, coat: COAT, sameForEverybody: EXTRA, steps: STEPS, limits: LIMITS }),
  'beasts/checks.json': json(checks()),
});
