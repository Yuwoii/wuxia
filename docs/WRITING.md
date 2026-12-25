# How to write text for the player

For everything the player reads: names, skills, items, forms, signs, what people say, the story. Every thread follows it.

phish (2026-12-23): the clan names and descriptions "look very ai", and of the sentence below: "it screams ai slop". They want names like Wudang Sect, Tang Clan, Gu Clan, and texts in "more wuxia style".

> **Bad:** A deflect, a dodge or any skill is only a comma: strike again within a breath and the next cut follows.
>
> **Good:** Deflecting, dodging or using a skill does not break your sword combo. Strike again within 1 second to continue it.

The bad one makes the player solve a riddle (what is a comma?) to learn a rule. It also ends on a pose. Say what happens.

## Names

A name is the first thing a reader of the genre checks. Use the forms that novels and murim comics use. A name is never a joke, a riddle or a sentence.

| Kind | Pattern | Like |
|---|---|---|
| Family | surname + Clan (家, 世家, 門) | Tang Clan, Murong Clan, Zhuge Clan |
| Orthodox school | mountain or strong image + Sect (派, 門, 宗) | Wudang Sect, Mount Hua Sect, Qingcheng Sect |
| Buddhists | something hard or holy + Temple (寺) | Vajra Temple. Never Shaolin, the name is protected |
| Demonic | blood, demon, ghost + Cult or Sect (教, 宗) | Blood Cult, Heavenly Demon Cult |
| Outlaws | who or what + Gang (幫) | Beggar Sect, Green Forest |
| Craft or family trade | image + Hall (堂) | the halls of gunpowder makers |
| Remote and rich | place + Palace, Valley, Pavilion (宮, 谷, 閣) | Ice Palace, Yellow Maple Valley |
| For hire | name + Escort Agency (鏢局) | Fuwei Escort Agency |

The names on the right show the pattern. Those that belong to one novel are not for us to use.

**People** have a real name, and those with a reputation have an epithet in front, given by others for what they do or look like. *Water Margin* does it with all 108 of its heroes: Panther Head Lin Chong, Timely Rain Song Jiang.
Titles do the rest: Elder, Sect Leader, Abbess, Daoist, Old Devil, Young Master.

| Bad | Good |
|---|---|
| Lei Three-Loads | Iron Shoulder Lei Shan |
| Shen Does-Not-Duck | Thunder Daoist Shen |
| House of Borrowed Ink | Ink Devouring Sect |
| Fire Clan | Crimson Flame Hall |

The list in use, agreed between the lore and martial arts threads:

- **Schools with a style:** House of Yong, Wudang Sect, Drunken Immortal Sect, Crimson Flame Hall, Tang Clan, Blood Demon Cult, Vajra Temple, Iron Spear Escort Agency, Broken String Valley, Five Thunder Sect, Cold Moon Palace, Thousand Threads Sect. Their Chinese names, teachers and places are in [ARTS.md](ARTS.md) and [LORE.md](LORE.md).
- **Others:** White Sleeve Gang 白袖幫, Carrying Pole Gang 扁擔幫, Beggar Sect 丐幫, Ink Devouring Sect 噬墨宗, White Void Temple 留白寺, Black Pool Academy 墨池書院, Ten Thousand Lantern Guild 萬燈行.

**Skills and arts** are weapon or image + kind: Sword Art, Palm, Fist, Step, Needle, Manual, Formation. Numbers are good. Two to four words.
Good: Plum Blossom Needles, Iron Broom Sweep, Seven Star Step, Thousand Pound Drop. Bad: Old Friend, The Shoe, Where Is My Arm, Nothing Hurts Yet.

**Beasts** are colour, material, number or element + animal: Nine-Tailed Fox, Flood Dragon, Ink Python. 蛟 is always Flood Dragon, since every reader knows it. Growth is told in the genre's words: spirit beast, demonic beast, bloodline, inner core, shedding, human form, and age (a hundred, five hundred, a thousand years). A beast carries a bloodline: "Flood Dragon blood".

Before using a name, search for it. If it belongs to one novel or game, take another.

## Skill descriptions

phish, 2026-12-23: "be concise in skill descriptions and wording, use measureable things like 2x damage, use same words for similar things like dash (bold) 2 meters".

Say what happens, with the number, and stop. The wuxia lives in the **name** of the skill and in the animation.

1. **At most 30 words,** in short sentences. Start with a verb.
2. **Damage, area and cost stand in labelled lines of their own, not in the text:** who it hits (Single target, Multi-target or AoE), the area ("7.5 m radius"), Damage or AoE damage, Balance damage, Qi. The text says the rest: what you do, what it does to the enemy, then exceptions ("Elites: ...").
3. **Everything that can be measured has a number,** in digits: `7 m`, `2 s`, `2.6x damage`, `50%`, `3 enemies`. No "far", "briefly", "a third".
4. **1x damage is one basic cut** (the first cut of the combo, 10 damage). 1x balance damage is what that cut takes from the enemy's balance (10). Use `%` to change a value ("50% damage", "2x radius"). The lines are filled from the data, so they always match the balance tables.
5. **A fixed term, always, whenever one fits.** Capitalised in the data, never a synonym. On screens `bold()` sets every term and every number with its unit in bold: "**Dash 5 m** back", "**50% damage**", "within **7 m**". A bonus or variant that changes who is hit says so: "Becomes **AoE**: **4 m radius**".
6. No reasons, no comparisons, no flavour in the rule.

| Bad | Good |
|---|---|
| A palm on his chest, and no swing at all. He flies six metres, and whatever he meets is struck as hard as he was. | **Single target + AoE**, 2.2 m range. **Damage 1.6x**, **AoE damage 1.6x**, **Balance damage 4.4x**, **16 qi**. Instant palm strike. **Knockback 6 m**. Enemies hit by the target take the same damage. |
| Leap back five metres right after a cut lands and slash across the place you left. | After a cut lands, **Dash 5 m** back and slash the spot you left. |
| You change places with your puppet in a blink. | **Blink** up to 10 m to trade places with your puppet. |

### Fixed terms

One word, one meaning, for people, beasts, bloodlines and items. The list is `tools/terms.ts` (for Unreal: `docs/data/arts/terms.csv`), and `bold()` there marks the terms. If you need a term that is missing, add it there with its meaning.

<!-- terms -->
| Term | Meaning |
|---|---|
| *Who it hits* | |
| **Single target** | Hits 1 enemy. |
| **Multi-target** | Hits several enemies, up to the number named. Each takes the full damage. |
| **AoE** | Area of effect. Hits every enemy in the area, and each takes the full damage unless the skill says otherwise. |
| *Numbers* | |
| **Damage** | Taken from health. 1x is one basic cut. |
| **Balance damage** | Taken from balance, the enemy's second bar. When it is empty, the enemy has to Kneel. 1x is one basic cut. |
| **Qi** | What skills on 1, 2 and 3 cost. |
| **Intent** | What finishers on T cost. A full bar is 100. |
| *You move* | |
| **Dash** | Move fast along the ground. Walls stop you. |
| **Blink** | Appear at another place at once. Nothing on the way matters. |
| **Leap** | Move through the air and land. |
| *Enemy moves* | |
| **Knockback** | Pushed away by this distance, or 3 m if the skill names none. |
| **Pull** | Dragged toward you or the named point by this distance, or all the way if the skill names none. |
| **Launch** | Thrown into the air. Cannot act until it lands. |
| *Enemy loses control* | |
| **Stun** | Cannot move or act. |
| **Root** | Cannot move, can still attack. |
| **Tether** | Tied to you or to another enemy. Cannot go farther away than the bond is long. |
| **Knockdown** | Falls and cannot act for 1.5 s. |
| **Interrupt** | Its current attack is cancelled. |
| **Delay** | Its attack lands later by this time. |
| **Redirect** | Its attack goes where you send it and can hit other enemies. |
| **Disarm** | Has no weapon and cannot use weapon attacks. |
| **Taunt** | Has to attack you. |
| **Fear** | Backs away and does not attack. Common enemies only. |
| **Kneel** | Balance is empty. The enemy is helpless and takes 1.35x damage. |
| *Lasting effect* | |
| **Venom** | Stacks up to 9. Each stack deals 0.5x damage and 0.4x balance damage every time the enemy attacks. |
| **Burn** | 0.4x damage per second for 6 s. Spreads to enemies who touch. |
| **Bleed** | Stacks up to 4. Each stack deals 0.3x damage per metre the enemy moves. Each metre uses 1 stack. |
| **Frost** | Stacks up to 9. A Counter Cut shatters all stacks for 1.4x damage and 0.8x balance damage each. |
| **Charged** | The next lightning nearby jumps to this enemy for 1.2x damage and 0.8x balance damage. |
| **Wrapped** | Beasts only. The body of a snake or the thread of a spider lies around the enemy. Always say how often, with the damage: wrapped around him 2 times (1.2x damage per second). A snake stays for as long as the key is pressed, 5 s at most, up to 3 times: 1 time slows by 30%, 2 times is Root. The enemy struggles every 1.4 s. That unwraps the snake 1 time, but a python wraps around him 1 more time. Spiders wrap up to 5 times, without Root. |
| **Squeeze** | Beasts only. The damage while an enemy is wrapped. A snake deals it every second: 0.75x wrapped 1 time, 1.2x wrapped 2 times, 2.2x wrapped 3 times. White Jade Python and Two-Headed Snake: 0.65x, 1.05x, 1.9x. A spider pulls all threads tight at once for about 1x damage and 1x balance damage each, and the form gives the exact number. |
| *Defence* | |
| **Decoy** | A copy of you. Enemies attack it instead of you. |
| **Unseen** | Enemies cannot see or target you until you strike. |
| **Invincible** | Nothing can hurt you. |
| **Unstoppable** | Hits still hurt, but cannot move or Interrupt you. |
| **Lifesteal** | You heal by this share of the health the enemy loses. Bosses give none. Always say the share: Lifesteal 30%. |
| *Input* | |
| **Hold** | Keep the key pressed. The skill works while you hold, or goes off by itself when it is ready. No right moment to let go. |
<!-- /terms -->

| Do not write | Write |
|---|---|
| spring, rush, lunge, slide or glide a distance | Dash 5 m |
| teleport, change places, vanish and appear | Blink |
| throw back, fling away, hurl, push away | Knockback 6 m |
| drag, draw in, reel in | Pull |
| numb, dazed, paralysed, helpless | Stun 2 s |
| tied, held, pinned, frozen to the spot | Root 2 s |
| tied to each other, bound together | Tether |
| trip, topple, sweep off the feet | Knockdown |
| break off, stop or cancel its attack | Interrupt |
| slow its attack down | Delay |
| steer or turn its attack | Redirect |
| provoke, lure, call | Taunt |
| afraid, flees, gives ground | Fear |
| Burning, set alight | Burn |
| Bleeding, a count of blood | Bleed, 2 stacks |
| layers, counts (of a lasting effect) | stacks |
| cannot be hurt, protected | Invincible |
| invisible, hidden, out of sight | Unseen |
| illusion, phantom, false copy | Decoy |
| Coil, stack of Coil, loop | wrapped around him 2 times (1.2x damage per second) |

**Other words that never change:** enemy (light enemy, common enemy, elite, boss), cut, attack (light, heavy), deflect, dodge, guard, block, combo, balance, balance damage, qi, Intent, radius, stack. "Elites" includes bosses, unless bosses are named too.

**A style may own one or two words** and explains them in its rule: Force (Wudang), Bell Layer (Vajra Temple), Wave (Broken String Valley), Wound (Blood Demon Cult), Counter Cut (Cold Moon Palace).

A condition is an instruction: "Defeat 3 archers without being hit".

## Descriptions of sects, items and beasts

Write what a storyteller in a teahouse would tell: where they are, what they are feared or respected for, one hard fact. Two or three sentences.

> **Bad:** Medicine and poison stand on one shelf. They sell no customer the second half of a recipe.
>
> **Good:** The Tang Clan of Sichuan makes medicine by day and poison by night. Nobody outside the family has seen their workshop and lived. Their needles are thinner than a hair.

A beast gets one line of legend, as in an old bestiary, instead of a quip.

> **Bad:** People hang a sword under the bridge for this. It ducks.
>
> **Good:** A snake that has cultivated for five hundred years. When it swims to the sea, it brings floods, so villages hang a sword under their bridges.

## What people say

People want something, and talk about that. They may joke, boast, threaten, complain. They use the forms of the genre: "this old man", "young hero", "senior", "junior brother", "I have eyes but failed to see Mount Tai", "courting death". One or two such phrases in a talk are enough.

- They do not explain what the story means, and do not speak in proverbs of our own making. Real Chinese sayings are fine.
- Not everybody is dry and wise. Give each person one way of talking.
- If the last sentence is only there to be clever, delete it.

> **Bad:** "A sword carries nothing. Try eating off a sword."
>
> **Good:** "So you traded your pole for a sword? Hah! Then let this old man see whether you can use it."

## The tells

Any of these means: write it again.

1. **Not X but Y.** "It is no mirror." "It does not ask what you can do. It asks who did it."
2. **The clever last line.** A short sentence after the point, to sound wise or droll. "It is mostly calves." "Try not to be struck."
3. **A thing is secretly another thing.** "A dodge is a comma." "Debt is a drum."
4. **Sayings that sound deep** and say nothing. "Who grinds whom?"
5. **Lists of three**, and pairs built like mirrors. "It has your face, and none of your excuses."
6. **Riddles for rules.** If a friend asks "so what does it do?", the text has failed.
7. **Objects with opinions.** "The goat did not mind."
8. **Everything in the same rhythm.** Short. Short. Then a turn.
9. **Dashes**, semicolons, and words such as *whisper, tapestry, testament, dance, echo of*.

One of them in a long talk can be an honest joke. Three in a row is what phish saw.

`npx tsx tools/prose.ts <files>` lists lines that look like these. It finds candidates only, so read each one.

## Before you hand it in

Read ten texts aloud in a row. If they could all have been said by the same clever narrator, change half of them. Then ask: would a reader of wuxia novels know at once who these people are, and would a player know what the button does?

## Sources

- Tells: [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) and the skill [blader/humanizer](https://github.com/blader/humanizer) (MIT), read on 2026-12-23. [stop-slop](https://github.com/hardikpandya/stop-slop) (MIT) is a second one, recommended by the martial arts thread. Its first three patterns are our first three faults. To edit a longer text, read that skill.
- Factions: [kinds of schools, gangs and valleys](https://wuxiawanderings.substack.com/p/schools-and-sects-gangs-and-guilds), [glossary of murim terms](https://wuxiamuhyeop.blogspot.com/2022/10/glossary-of-terms-in-korean.html), [tropes and terms](https://thebestplaceholder.blogspot.com/2025/05/wuxiaxianxiamurim-tropes-and-terminology.html), [how one translator renders 派, 教 and 幫](https://wuxiasociety.com/translating-factions-in-wuxia).
- Names in one long cultivation novel: [A Record of a Mortal's Journey to Immortality](https://en.wikipedia.org/wiki/A_Record_of_Mortal%27s_Journey_to_Immortality). Epithets: [Water Margin](https://en.wikipedia.org/wiki/List_of_Water_Margin_characters).
- Fandom wikis and game guides refused to open, so nothing here is quoted from a game. The good examples are ours. The martial arts thread's research on sect names goes to `docs/arts/papers/names.md`.
