/** The beast path as tables, for tools/export.ts. docs/data/beasts/README.md says what each table means. */
import { FORMS, GATES, GRADES, STARTERS, tierOf } from '../src/beasts/forms';
import { BODY, FORM_RULES, WAYS, LENGTH } from '../src/beasts/snake';
import { EXTRA, HUMAN, kitOf } from '../src/beasts/kits';
import { VERBS, workOf } from '../src/beasts/cost';
import { formAttacks, LABELLED, labels, skillAttacks, type Attack } from '../src/beasts/attacks';
import { COAT, coat, EVENTS, type Mark, MARK_TEXT, MARKS, noTally, paint } from '../src/beasts/marks';
import { HAND, INNER, LESSONS, LIFESTEAL, NATURES, SETS, SKILLS } from '../src/beasts/hand';
import { BEAST_TIERS, CROSSINGS, GROWTHS, KEPT, OBSTACLES } from '../src/beasts/path';
import { CROSSED, FORM_SKILLS, LIMITS, ORDER, OWN, OWN_COST, STEPS, TRAILS } from '../src/beasts/trails';

type Row = { Name: string } & Record<string, string | number | boolean | undefined>;
const round = (n: number) => Number(n.toFixed(4));
const budget = (Name: string, k: typeof HUMAN): Row => ({ Name, ...Object.fromEntries(Object.entries(k).map(([key, v]) => [key[0].toUpperCase() + key.slice(1), typeof v === 'number' ? round(v) : v])) });

/** The labelled lines of a skill, with what it costs. Habits have none. */
const tag = (id: string, slot: string, cost?: number) => (slot === 'habit' ? undefined : `${labels(skillAttacks(id))}. ${slot === 'finisher' ? 'Full Intent' : `${cost} qi`}`);
const attack = (of: string) => (a: Attack, i: number): Row => ({ Name: `${of}_${i + 1}`, Of: of, Title: a.title, Target: a.target, Area: a.area, Damage: a.damage, Poise: a.balance, AoeDamage: a.aoe?.[0], AoePoise: a.aoe?.[1], Per: a.per, Instead: a.instead });

/** Marks written short, one letter each, so that a check can hold a long hide. */
const LETTER: Record<string, Mark> = { f: 'fang', h: 'hide', s: 'shadow', b: 'breath', r: 'roam' };
const hide = (short: string) => [...short.matchAll(/([fhsbr])(\d+)/g)].flatMap(([, m, n]) => Array.from({ length: Number(n) }, () => LETTER[m]));

/** Numbers that a rebuild has to reach. */
function checks() {
  const levels = [{ fang: 12, shadow: 3, hide: 1 }, { fang: 5, roam: 5 }, { hide: 4, breath: 9 }, {}] as object[];
  return {
    // The level before left Breath.
    mark: levels.map((tally) => ({ tally, is: paint({ ...noTally(), ...tally }, 'breath') })),
    // Oldest first: f150h25 is 150 times Fang and then 25 times Hide.
    coat: ['f10', 'f50', 'h150f25s25', 'f20h20s10', 'r200'].map((marks) => ({ marks, is: coat(hide(marks)) })),
  };
}

export const beastTables = (csv: (rows: Row[]) => string, json: (v: unknown) => string): Record<string, string> => ({
  'beasts/forms.csv': csv(FORMS.map((f) => ({
    Name: f.id, Starter: f.starter, Stage: f.stage, Title: f.title, Han: f.han, From: f.from.join(' '), OpensAtTier: tierOf(f), Grade: f.grade, Ways: f.ways?.join(' '), Condition: f.deed, Look: f.look, Labels: labels(formAttacks(f.id)), Rule: f.rule,
    Trait: f.trait, TraitRule: f.traitRule, Price: f.price, Body: f.body, Work: workOf(f.id), Line: f.line,
  }))),
  'beasts/attacks.csv': csv([...FORMS.flatMap((f) => formAttacks(f.id).map(attack(f.id))), ...LABELLED.skills.flatMap((id) => skillAttacks(id).map(attack(id)))]),
  'beasts/budgets.csv': csv([budget('human', HUMAN), ...FORMS.map((f) => budget(f.id, kitOf(f.starter, f.id)))]),
  'beasts/marks.csv': csv(MARKS.map((m) => ({ Name: m, Title: MARK_TEXT[m].title, Han: MARK_TEXT[m].han, EarnedBy: MARK_TEXT[m].earned, EachInCoat: MARK_TEXT[m].each, PatternClosed: MARK_TEXT[m].closed }))),
  'beasts/events.csv': csv(EVENTS.map((e) => ({ Name: e.id, Mark: e.mark, Counts: e.counts, What: e.what }))),
  'beasts/foe_verbs.csv': csv(VERBS.map((v) => ({ Name: v.id, InTheFirstBandit: v.first, What: v.what, NeededBy: v.who }))),
  'beasts/grades.csv': csv(Object.entries(GRADES).map(([id, g]) => ({ Name: id, Title: g.title, WholeFight: g.whole, OwnMove: g.move, Asks: g.asks }))),
  'beasts/ways.csv': csv(Object.entries(WAYS).map(([id, w]) => ({ Name: id, Title: w.title, Says: w.says, Grows: w.grows }))),
  'beasts/gates.csv': csv(STARTERS.flatMap((s) => GATES[s].map((tier, i) => ({ Name: `${s}${i + 1}`, Starter: s, Stage: i + 1, OpensAtTier: tier, ...(s === 'snake' ? { Metres: LENGTH[i] } : {}) })))),
  'beasts/tiers.csv': csv(BEAST_TIERS.map((t, i) => ({ Name: `Tier${i + 1}`, Tier: i + 1, Title: t.title, Han: t.han, Brings: t.brings }))),
  'beasts/growths.csv': csv(GROWTHS.map((g) => ({ Name: g.id, Starter: g.starter, Tier: g.tier, Title: g.title, Look: g.look, Rule: g.rule }))),
  'beasts/kept.csv': csv(KEPT.map((k) => ({ Name: k.id, Tier: k.tier, Chapter: k.chapter, Person: k.person, HangsOn: k.hook, Beast: k.beast, Snake: k.snake, WhyABeast: k.why }))),
  'beasts/trails.csv': csv(TRAILS.map((t) => ({ Name: t.id, Tier: t.tier, Title: t.title, Han: t.han, Idea: t.idea, Where: t.where, Trial: t.trial }))),
  'beasts/trail_skills.csv': csv([
    ...TRAILS.flatMap((t) => t.pieces.map((p, i): Row => ({ Name: p.id, Trail: t.id, Step: ORDER.findIndex(([n, what]) => n === i + 1 && what === 'piece') + 1, TwistStep: ORDER.findIndex(([n, what]) => n === i + 1 && what === 'twists') + 1, Slot: p.slot, Body: p.body, Qi: p.cost, Title: p.title, Labels: tag(p.id, p.slot, p.cost), Rule: p.rule, TwistA: p.twists[0], TwistB: p.twists[1], NewSystem: p.system }))),
    ...CROSSED.map((c): Row => ({ Name: c.id, Trail: c.from.join(' '), Step: 1, TwistStep: 2, Slot: 'skill', Body: c.body, Qi: c.cost, Title: c.title, Labels: tag(c.id, 'skill', c.cost), Rule: c.rule, TwistA: c.twists[0], TwistB: c.twists[1], NewSystem: undefined, FromTier: c.tier })),
  ]),
  'beasts/form_skills.csv': csv(Object.entries(FORM_SKILLS).flatMap(([form, list]) => list.map((k, i): Row => ({ Name: `${form}${i + 1}`, Form: form, Slot: i < 3 ? 'skill' : 'finisher', Title: k.title, Qi: k.cost || undefined, Labels: tag(`${form}${i + 1}`, i < 3 ? 'skill' : 'finisher', k.cost), Rule: k.rule })))),
  'beasts/own_skills.csv': csv(STARTERS.flatMap((s) => [...OWN[s].skills, OWN[s].finisher].map((title, i): Row => ({ Name: `${s}Own${i + 1}`, Starter: s, Slot: i < 3 ? 'skill' : 'finisher', Title: title, Labels: s === 'snake' ? tag(`${s}Own${i + 1}`, i < 3 ? 'skill' : 'finisher', OWN_COST[i]) : undefined, Rule: OWN[s].rules?.[i], TwistA: OWN[s].twists?.[i][0], TwistB: OWN[s].twists?.[i][1] })))),
  'beasts/snake_skills.csv': csv(SKILLS.map((k): Row => ({ Name: k.id, Group: k.group, Kind: k.kind, Of: k.of, Level: k.level, Title: k.title, Han: k.han, Qi: k.qi || undefined, Target: k.target, Area: k.area, Damage: k.damage, Poise: k.balance, Per: k.per, Lifesteal: k.lifesteal, Hint: k.hint, Rule: k.rule, TwistA: k.twists[0], TwistB: k.twists[1], Built: !!k.built }))),
  'beasts/snake_breaths.csv': csv(Object.entries(NATURES).map(([id, n]): Row => ({ Name: id, Title: n.title, Breath: n.breath, Flight: n.flight, Bodies: n.bodies.join(' ') }))),
  'beasts/snake_inner_arts.csv': csv(INNER.map((a): Row => ({ Name: a.id, Title: a.title, Han: a.han, Path: a.path, Rule: a.rule }))),
  'beasts/snake_sets.csv': csv(SETS.map((x): Row => ({ Name: `${x.body}_${x.art}`, Body: x.body, InnerArt: x.art, Skill1: x.skills[0], Skill2: x.skills[1], Skill3: x.skills[2], Finisher: x.finisher }))),
  'beasts/snake_lessons.csv': csv(LESSONS.map(([Level, Teaches]): Row => ({ Name: `Level${Level}`, Level, Teaches }))),
  'beasts/crossings.csv': csv(STARTERS.flatMap((s) => CROSSINGS[s].map((way, i) => ({ Name: `${s}${i + 1}`, Starter: s, Obstacle: i + 1, What: OBSTACLES[i], Way: way })))),
  'beasts/rules.json': json({ hiddenPages: 3, forms: FORM_RULES, snakeBody: BODY, coat: COAT, sameForEverybody: EXTRA, steps: STEPS, snakeHand: HAND, lifesteal: LIFESTEAL, limits: LIMITS }),
  'beasts/checks.json': json(checks()),
});
