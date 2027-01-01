# The snake for the Unreal proof

*Step 4 of the proof: one snake, one evolution. For the thread on phish's PC. First guesses worked out on paper: metres, seconds, damage at equal rank.
phish played it on 2026-12-24 and did not like the second click for the squeeze: "make it all a long click and watch the hp bar drain". So coil and squeeze are one long click now, as built in `docs/SNAKE.md` of yuwoii/wuxia-unreal.
On screen the words are coil, squeeze, enemy and balance, as in [`WRITING`](../WRITING.md). "Loop", "wind" and "foe" below are for builders only.
The same numbers as tables: `docs/data/beast_moves.csv` and `beast_forms.csv`. The full beast design follows in `docs/BEASTS.md`; nothing here waits for it.*

**What phish should feel.** You are a small snake that wins by getting round things. A held button winds you round a bandit. He is squeezed for as long as you hold, and you watch his health run out while he struggles and his friends come for you. Squeeze three of them to death, and you
shed your skin and come out as a python. **Now his struggle makes you tighter.** What used to loosen you feeds you.

**Build it in this order,** and stop as soon as something is not fun: 1. body and crawling, 2. slip and bite, 3. wind, squeeze and struggle on one bandit, 4. three bandits, 5. shedding.

## 1. The body

| | Hatchling Snake | Python |
|---|---|---|
| Length, thickest point | 6, 0.28 across | 10, 0.5 across |
| Look | Slim, head a little too big, dull olive with a pale belly | Heavy, blunt head, dark bronze net pattern, wet shine |
| Health | 100 | 100 |
| Walk, run, sprint | 4.6, 8, 12 | the same |
| Slip (dodge) | 0.42 s at 14.5 m/s, safe for 0.3, wait 0.28 | 10 m/s, so 4.2 m far. That is its price |

- **The stick steers the head, at once.** The tightest circle is 0.7 m. The body follows the exact path that the head took. Nobody ever steers the tail.
- **One capsule at the head** (radius 0.35) in Unreal's own character movement. The body has no collision with the ground and never pushes the player about.
- **The spine:** one straight chain of 64 bones, enough for every later and longer snake, the same skeleton for both forms. Keep the head's path as points every 5 cm, long enough for the body, and lay the bones along it at equal distances. Trace down to the ground at every fourth bone and smooth between them.
  Add a sideways wave that runs from neck to tail: about 0.18 m wide at walking pace, narrower when sprinting. When the snake stops, the curves stay lying as they are, or the body would slide sideways. Not a physics chain.
- **Winding uses the same code.** The head runs along a helix round the foe, and the body follows it. No animation is needed for it.
- In a fight a loose tail draws in to about 3 m behind the head.
- **Where it can be hurt:** the head and the first 1.5 m take the full blow, the rest 40%. One blow counts once.

**Camera.** It hangs on a smoothed point 1.2 m above the ground at the neck, 6.4 m back. Never on the head bone, which sways. While winding **it does not circle**: it holds the line from the snake to the foe, and the head passes in front and behind.
Grass between camera and snake fades.

## 2. Attacks

| Input | Move | Numbers |
|---|---|---|
| Strike, tap | Bite, bite, tail sweep | 8, 8, 18 damage and 8, 8, 16 balance. Reach 3.2, 3.2, 4.2 (the sweep goes almost all the way round). 0.40, 0.40, 0.54 s; lands at 0.12, 0.12, 0.24 |
| Strike, held | The bite comes at once. If the button is still down after 0.24 s, the snake **winds** round the foe that the stick points at, at most 3.5 m away | First loop 0.45 s, a further one 0.6 s. Two loops at most. **It squeezes for as long as the button is down**, and his health runs out: 10 a second with one loop, 18 with two. A pulse every 0.7 s |
| Guard | **Pile up**: a tight low coil with the head in the middle. Blocks all round, cannot move | The same block and deflect as the swordsman |
| Dodge | Slip | Above |
| Jump | Jump, 8.4 m/s. The front third flies and the rest is pulled after | |

**While wound round a foe:**

| Input | What happens |
|---|---|
| Strike, let go | You release him and slip away. Nobody can be caught again for 1 s, unless the last one died |
| Guard | Swing round behind him, 0.4 s, so that he stands between you and the others |
| Jump | **Throw him** 5 m where the stick points: 12 damage and 30 balance to him and to whoever he hits |
| Dodge | Let go, 6 m away |

**His struggle, the heart of it.** A wound bandit does not use his normal attacks. Every 1.4 s he strains against you: his arms push out and the coils shiver for 0.5 s, and then he breaks **one loop**. The snake winds it again by itself.
If only one loop lies round him at that moment, he throws you off, and you lie stunned beside him for 0.6 s.

- **There is nothing to press in time.** What you decide is whom to hold, how long, and when to let go.
- One loop slows him to 0.7 of his pace, two hold him where he stands. After 5 s he gets free in any case.
- **His friends still hit you,** and at least half the time one of them will. Each blow opens one loop, and with a single loop left it throws you off. After Guard, a blow that has to pass through the held man hits him instead of you. That is why Guard and Jump matter.
- **A blow within its last 0.15 s** still lands, even if you catch the man who strikes it.

A bandit has 42 health and dies about 2.5 s after the first loop. The squeeze takes no balance: bites, sweeps and throws bring him to his knees. **On a kneeling foe, Strike is the Last Stroke:** two quick loops from the feet up, a pause, one jerk. As for the swordsman, 95 damage, and on common foes at most once in 8 s.

## 3. The evolution: Hatchling Snake to Python

**Condition:** *Squeeze 3 enemies to death.* One line of text and a count, shown from the start (`2 / 3`). Bites, throws and Last Strokes do not count. It teaches the move that the python is built on. It keeps counting over deaths.
(In the full game the same deed also needs level marks and the gate into tier 2. The proof has neither.)

**When it is full,** and no foe is near, a prompt appears: hold Interact. About 4 seconds, camera low and slowly closing in:

1. The snake rubs its nose along the nearest stone or bamboo, and its colour goes milky.
2. The skin splits at the lips. **The python crawls out of its own mouth, forwards, along its own path.** The old skin stays lying there exactly as the snake lay, pale and half see-through, and it remains in the scene.
3. The python lifts its head and tastes the air. One deep drum. The words: **Python**, and under it *"A grown python can hold a buffalo until it stops breathing."*

The Chinese name, 蟒, may stand once as a large brushed character at this moment and nowhere else.

**What changes in play:**

- **The struggle tightens.** When a wound foe strains, you *gain* a loop, three at most. His health runs out at 10, 17 and 36 a second with one, two and three loops, so a bandit dies after about 2.1 s. The third loop shakes foes within 3 m (20 balance).
- So the best play turns round: before, a struggle cost you time. Now it is what you wait for, while you keep his friends off with Guard.
- **The price:** the slip is a third shorter, and the thicker body is easier to hit from the side.

## 4. What the body needs

| Piece | How |
|---|---|
| Two meshes on one skeleton | Own work in Blender: a tube with scales, head with a jaw that opens, tongue, eyes. The python has its own mesh and skin |
| Shed skin | The hatchling's mesh, frozen in its last pose, with a thin see-through material. Reveal by a mask that runs along the body |
| Crawling, winding, swimming | From the path. **No clips** |
| Clips for the front third (about 12 bones), laid over the path | Rear up and sway · bite left · bite right · hurt · stunned · taste the air · open jaws for the shedding. **Seven** |
| Clips for the whole body | Tail sweep · pile up · squeeze · Last Stroke · death. **Five**, and the squeeze may be only a pulse of thickness and spacing |
| The bandit | Bound and swaying · straining · thrown · squeezed on his knees. **Four** |
| Sound | Scales on leaves and on stone, a dry creak of tightening, a hiss, the drum |

**Three things that usually go wrong.** Loops longer than the snake: round a bandit's capsule two loops would need 7.4 m of a 6 m body. So they lie on his body with the arms pinned, at 0.24 m plus half the snake: 2.4 m a loop for the hatchling and 3.1 m for the python, whose three loops fit into its 10 m.
A coil that cuts into the body: keep the helix half the thickness of the snake away from his body, and let loops climb by one thickness each.
And a body that slides sideways in curves: bones must keep to the head's old path, with the wave added on top, never the other way round.

## 5. When is it good?

1. Ten seconds in an empty scene, once round a bamboo and through its own curve, are pleasant without any foe.
2. In a slow film no part of the body floats, sinks in or slides sideways.
3. Somebody who has not read this understands after two bandits that holding on kills, and that the others will not let them.
4. After the change, the same three bandits are fought differently without being told.
5. A bot with plain habits beats one bandit nearly always and three bandits about as often as the swordsman's bot does.

**If it is too hard:** let a blow from others open a loop only every second time. **If it is too strong:** let him break free after 4 s instead of 5, or make his health run out more slowly. **If the winding makes people dizzy:** cut each loop to 0.35 s and keep the camera still.

**Leave out for now:** venom, climbing, jumping on roofs, swimming, other forms, ranks and marks.

## 6. Right after the proof: two pythons

phish wants pythons of different colours that really differ. It is also the cheapest test of the whole tree: the same mesh in another skin, one new rule each.

1. **White Jade Python** (rare). *Let enemies hit the one you hold 5 times.* When a blow lands while you hold, everybody within 3 m takes its damage too, and you heal 2%. No button. It needs a flash.
2. **Black Iron Python** (common). *Hold enemies in your coils for 30 seconds in total.* With three loops on him the foe stops straining, and you drag him at half your pace for up to 6 s. Whoever he is dragged into loses balance too. While dragged he takes half the damage of the squeeze, or a bandit would be dead before you have gone anywhere.

**Both are built** with keys 1, 2, 3 and T of their own, in `docs/PYTHONS.md` of yuwoii/wuxia-unreal. There the numbers changed: white catches one blow per hold and gives back half of it within 3.5 m, black drags from the first loop at 4 m/s. As data: `docs/data/beasts/form_skills.csv`.

**The question:** does somebody who plays both fight differently? White wants to be hit while holding, black wants to go for a walk. If they feel alike, the tree needs fewer and larger forms. The rest is in [`BEASTS`](../BEASTS.md#the-five-starters).
