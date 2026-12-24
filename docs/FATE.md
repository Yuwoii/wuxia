# Fate: who the hero is

*For the rebuild in Unreal every rule and number is in `docs/data/fate/`, with what bots measured. ■ is built in the browser version, which serves to test them.*

*Fourth draft, 2026-12-23. Six designers and three critics wrote the papers in `docs/design/`. Where they disagree, this page wins.
■ is built. Numbers live in `src/sim/fate.ts` and beside it, words in `src/lore/fate.ts`.*

**One sentence.** Everything you do is noticed, by heaven, by people, or by yourself, and each of them comes to collect.

**Three collectors.** Heaven answers skill (envy, storms). People answer deeds (karma, sects, rivals). You answer your own habits (the heart demon).
Birth sets how you fight.

## How it hangs together

- Fighting well fills **envy**. Envy brings a **storm**. A storm that you outlive makes the body **purer**, and a purer body is envied more.
- The last one standing begs. **Spare, take the purse, or strike**. Three alike of the last five deeds are your **way**.
- Taken purses pay **bribes**. Striking and bribing leave **karma**. Karma thickens storms, feeds the demon and closes doors. It never makes anyone stronger.
- The **demon** knows how you have fought lately. Stop fighting like that and it falls.

## Birth ■

*For Unreal the bloodlines are designed anew in `BLOODLINES.md`: five at the start, nine more to find, nine levels each. Body and root below stay.*

Offered at any shrine from the second tier on, about ten minutes in, and never before. "Not today" is an answer. Free to change until tier 6, or for two tiers by whoever was born later. A save from before is asked once, soon after it is loaded.

| | Gift | Price |
|---|---|---|
| Blood: Cold Yin 玄陰 | Cuts chill foes to half pace, then freeze them. A technique, a deflection or a Last Stroke lets your own cold out around you | Hold it until it is full and you freeze yourself |
| Blood: Chime 磬血 | Each deflection adds a note, five at most. A technique or Last Stroke plays them all | A block instead of a deflection silences them. A wound costs one |
| Blood: Plain 凡血 | Nothing | Nothing |
| Body: Mortal 凡胎 | Heaven looks away until tier 5 | Purity starts at 40 |
| Body: Jade 玉骨 | Health +15%, purity 70 | Qi −15% |
| Body: Flawless 無瑕 | Health, qi and sword +5%, purity 100 | Heaven hates you from the first day, half again as much. Each bolt that lands leaves a flaw |
| Root: Sharp 利根 | Insight +15% | Every tier adds 6 karma |
| Root: Middling 中根 | Nothing | Nothing |
| Root: Dull 鈍根 | Karma grows at half pace | Insight −10% |

## Heaven ■

- **Envy** fills by deflections, Ink Shadows, Last Strokes and fights won without a scratch. Never by time.
- When it is full a cloud hangs over you. Sit at a shrine to **call the storm** where you want it, or walk on, and it **breaks by itself** in some fight that is worth watching.
  Never at a boss, in a duel or while you sit.
- A storm is six bolts, and one more for every ten karma, up to fourteen. It cannot kill. **Bolts strike foes too**, so a storm is also a weapon.
- **Purity** 0 to 100 comes from tier gates and storms only. It gives rules, not strength: from 70 a bolt thrown back strikes the nearest foe,
  from 85 a deflection softens the next blow by a quarter, at 100 sword intent grows 15% faster. From 85 heaven envies you a fifth more, at 100 two fifths.

## People ■

- Only the last human standing kneels, below 35% health, and then not again for some minutes. Presses are ignored for 0.8 s, so nobody is killed by a combo. He throws away his weapon.
- **Interact** spares, **Guard** takes his purse, a **stroke** kills. All three teach the same. Leaving him is no deed.
- A way is three of the last five deeds. Joining a sect counts as one of its kind.

| Way | The hand | The price |
|---|---|---|
| Orthodox 正道 | A deflected foe loses 20 more balance | Killing one who kneels empties your sword intent |
| Unorthodox 旁門 | A blow you dodge lands on the other foes in its mark | Less time to deflect, by 0.03 s |
| Demonic 魔道 | A kill or a Last Stroke lays wet ink over your health, which takes the next wounds | Herbs heal a third less |

**Karma** is a list of debts with names: a man who knelt 12, a purse 4, a bribe 8, a betrayal 15. Sparing pays off 5, a storm 5, owning up to a demon half.

## Sects ■

Nobody sends you. The four doors stand in the valley, and the fate page keeps a rumour of each.

| Sect | Trial | Bribe | Art | Price |
|---|---|---|---|---|
| Yong 永字門 | Throw back three blows of a stone guardian | 30 silver | **One Word**: eight kinds of blow are the eight strokes of 永. Four different ones in a row make the next technique free. All eight, and everyone near kneels | Kill two who kneel, and you are out |
| White Sleeve Gang 白袖幫 | Beat three of theirs in a minute | 20 | **Shift the Load** 換擔: a blow turned aside falls on the next foe | A tenth less insight |
| Ink Devouring Sect 噬墨宗 | Spill four ink wolves in fifty seconds | 40 | **Borrowed Hand** 借手: after a Last Stroke the next technique hits harder and costs nothing | Each loan is a karma. Karma grows half again as fast |
| Beggars 丐幫 | Take three blows, never strike | All you have | None | Everything a tenth worse, no silver, three herbs. A test forbids gains |

**A bribe takes somebody's place.** Two who failed honestly come to a shrine and ask how you passed. Fight them, pay them, or own up and leave. Lose, and the house puts you out.
Failing a trial costs nothing. Leaving is free, betraying one house for another is not.

## The heart demon 心魔 ■

After tier 3 and three deeds, and then every third tier, someone with your face sits at the shrine. Facing it is your choice.

- It takes your strongest habit and says so: *"You always go left."* Its blows land on that side. If you deflect more than you dodge, its last cut comes late.
- Do the opposite three times and it loses its balance.
- Beaten, it kneels. **Strike it**: your sword intent is full, and the next one is stronger. **"That is me"**: half your karma is gone.
- Losing costs nothing.

## With friends

phish: "playing with friends is a must." None of it is built, but the rules are written for it.

| Belongs to a player (`Fate`) | Belongs to the world |
|---|---|
| Birth, purity, envy, karma, deeds, way, sect, silver, art, demon | The kneeling foe, bolts on the ground, sect people |

- One `Fate` for each player. It is given its player and never asks the world who the hero is.
- **A kneeling foe belongs to whoever brought him down.** The others see what is decided. The deed is that one player's, the lesson everybody's.
- **A storm hunts one player, but its bolts strike everyone**, friends included at a third. A friend's deflection counts, so standing in somebody's storm is a favour. Two clouds never break together.
- **Different ways fight together freely.** No friend is ever damaged for a creed. Rivals and doors look only at the one they came for.
- Chill on a foe is shared, so cold blood helps a Chime friend. Notes, strokes and wet ink are not.
- The demon and trials are fought alone. Friends stand outside the ring and watch, since the demon has one face.
- An offer on the screen never stops the world for others. Whoever reads cannot be hurt.

## Limits

- No new permanent button. Everything else is one page of the pause menu.
- The strongest build stays within 25% of the plainest, measured with bots (`npx tsx tools/fates.ts`).
- Whoever has not been born, joined or decided anything plays exactly as before.
- Losing costs nothing here beyond the attempt. No secret reward for beggars, and no rumour of one.

## Order

1. ■ This page.
2. **Furnace**: poison, the nine-turn heat game (`docs/design/5-pills.md`), first the barrier and the heart pill. Together with tier 5.
3. Bloodlines that grow and can be changed: `BLOODLINES.md`.
4. Collectors and favours: named people who come back.
5. Sect ranks, matters, and the grudge between Yong and the White Sleeves.
6. The body shown on the hero: gold veins, stained hands, frost on the sleeve.

## Against the calendar of `CLIMB.md`

That page has blood at tier 3, kneeling 4, body and root 5, a sect 6, envy 7, the demon 8. Here blood, body and root come together at tier 2, people kneel from there,
and the demon comes after tier 3. The story of the valley and the gorge is over before tier 6 for most, and a player would have met none of it.
What opens by itself stays within one new thing in ten minutes. Sects, and a Flawless body, are only for those who ask.
