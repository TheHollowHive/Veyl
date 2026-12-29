/* VEYL reading pages: About, Nethermourne, How to play, Core books, the Bestiary notice, Rules, Safety, FAQ, Privacy, Compendium.
   Lore and rules text is APPROVED Bible text, quoted. The place it comes from is in the comment beside each block.
   Keeper-only material (secrets, true names, stat blocks) must never be added here: everyone who opens the site can read this file. */
window.VEYL_PAGES = ({R, esc, sig, slug, crumbs, pathsOf, RIDERS}) => {
const img = (f, alt, w, h) => `<img src="img/art/${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
const banner = (f, h1, lede, pos) => `<header class="pban dk"><img src="img/art/${f}.webp" alt="" style="object-position:${pos || '50% 50%'}"><div><h1>${h1}</h1><p>${lede}</p></div></header>`;
const more = links => `<nav class="lmore" aria-label="Read next">${links.map(([h, t, s]) => `<a href="${h.includes('.html') ? h : '#' + h}"><b>${t}</b><span>${s}</span></a>`).join('')}</nav>`;

/* Bible 1.4 */
const PILLARS = [['The dark always gets paid.', 'Many rolls succeed only at a cost, and every cost is remembered.'], ['Scars are forever.', 'Wounds, Cracks and Marks stay on your sheet. Death is final unless you pay for it.'], ['Show the horror.', 'The game rewards vivid imagery. When you describe your own suffering well, you earn hope (<i>Tell It Dark</i>).'], ['Power comes from sin.', 'Every class circles one of the Thirteen Sins, and every class has a Temptation that pays in Corruption.'], ['Light rules, heavy fiction.', 'Few numbers. The Veyl Keeper describes, the players respond, the dice decide the cost.']];
/* Bible 2.1, the first two columns */
const SHADES = [['Gothic', 'Cursed bloodlines, candlelit chapels, the Pale Houses that drink the living, the dead who will not lie still'], ['Grimdark', 'Rot, famine, plague, deserters, bone orchards, a tallow trade nobody asks about'], ['Cosmic', 'The weeping seam of the Hallow Wound, knowledge that eats the knower, geometry that is wrong'], ['Folklore', 'The Hungerwood, the Kind Ones, names and thresholds, iron and salt, bargains kept to the letter']];
/* Bible 5.1 to 5.9, "What survivors know" only. Heresies and the Keeper's pages stay out. */
const LANDS = [
  ['Vesperholm and the Cinder Reach', 'The Kneeling Flame', 'ashen', 'The last great city: ten thousand candles behind three walls, ringed by ash plains. The Church calls the <b>Kneeling Flame</b> a servant spirit, forever kneeling before Solace. The danger is the Church: pyres line the roads, and heretics are their fuel.', 'The Basilica of the Everburning; Saint Tallow’s Rendery'],
  ['The Carmine Marches', 'The Crimson Tyrant', 'paleblooded', 'Black castles hold the mountain passes above the sleeping <b>Crimson Tyrant</b>, whose heartbeat throbs through the stone once a minute. Pale House walls keep the dead out, for a pint of blood a month. When the Wound wears a red ring, the Houses hunt.', 'Castle Vashti, seat of the Pale Countess; Hemsworth, the tithe-town'],
  ['The Ossuary Downs', 'Mother Marrow', 'marrowkin', 'Bone orchards and black wheat, fed with the dead. <b>Mother Marrow</b> calls everyone born here <i>my sweet</i>. Never sleep on bare ground; travelers who do wake with roots in their hair, or not at all.', 'The Calving Hill, which breathes; Grist, where the Bone Wardens decide who gets planted'],
  ['The Sump', 'Father Fathom', 'rotborn', 'Plague fens and nine drowned towns whose bell towers still ring above the water. <b>Father Fathom</b> speaks through every still pool, counting the drowned by name.', 'The Drowned Basilica of Saint Wenna; Sallowmere, where the Mudlark Syndicate keeps its scales'],
  ['The Hungerwood', 'The Green Maw', 'wildblood', 'A forest that walks toward any light. The <b>Green Maw</b> never speaks; his Council does. Never cut green wood, never hunt what hunts back, and leave the first of everything at the treeline.', 'The Antler Road, which moves; Tallowmere, the witch-market'],
  ['The Undermound', 'The Faceless Queen', 'changeling', 'Green barrows where the Kind Ones keep court. <b>The Faceless Queen</b> wears the face you love most, and every bargain she makes is fair. A night under the hill is a year outside. Carry iron, eat nothing, give no names.', 'The Gate of the Ninth Mound; the Market of Names'],
  ['The Scar', 'The Unblinking', 'hollowborn', 'Black glass where a shard of the sun fell. Distances lie, Hollow Men walk, and the shard sings. The Choir says <b>the Unblinking</b> looks out through the Wound; here, you can feel it.', 'The Singing Shard; Saint Agnes’s Hospital for the Unquiet']];
/* Bible 3.6 */
const LIFE = [['Time', 'is counted in candles: “two candles from here” is eight hours’ walk. Three bells mark the veyl: when it rises, when it is brightest, when it fails.'], ['Lantern-towns', 'are walled, lit, and bolted after the third bell. Only the veyl is safe for travel.'], ['Names.', 'Everyone has a <b>road-name</b> for strangers. The true name is spoken only at weddings, deathbeds and confession, and children learn to stand very still if anything outside calls it.'], ['Candles.', 'At the third bell, each household lights a candle for every soul inside and counts aloud. If the numbers disagree, nobody sleeps until they learn why.'], ['Thresholds.', 'Salt on every sill, iron nails in every doorframe, mirrors covered at night.'], ['The dead', 'are counted at death, at burial, and on the third night. Coffins are nailed with iron, and those who can pay have the Sisters of the Shroud sew the body shut.'], ['The Tallow Law.', 'The dead not buried within three days belong to the Church’s renderies.']];
/* Bible 3.7 */
const SAYINGS = ['Count the candles before you count the people.', 'A knock after the third bell is never who it sounds like.', 'Iron in the coffin, iron in the ground; the dead lie still when the nails go round.', 'Walk in twos or fours. Three is a procession.', 'Cover the mirror, or something else will use it.', 'If the dog won’t bark, it has already seen it.', 'Water that tastes of pennies has been listening.', 'Pay your tithe in tallow, or you’ll pay it as tallow.', 'The lamps keep the road. Don’t ask what keeps the lamps.', 'When every flame leans the same way, follow none of them.', 'Don’t thank the Kind Ones. Thanks is a gift, and gifts are owed.', 'If the dead are smiling, sew them again.', 'If your shadow points toward the Wound, go indoors and stay there.'];
/* Bible 3.4 (the Player's Guide table): the horror's name and what folk say. Only what players know. */
const SINS = {Pride: ['The Eclipsed King', 'A crown of gold gone black, like the sun. It waits for you to kneel, and hates you for kneeling to anything else.'], Greed: ['The Black Harvest', 'It sells bread by the crumb, on credit. When you die owing, it comes to collect.'], Sloth: ['The Sleeper in the Well', 'A whole town knocked, and it did not wake. Don’t lean over the rim to listen for it breathing.'], Envy: ['The Borrowed Life', 'She answers to her sister’s name. Some mornings she answers to yours.'], Wrath: ['The Red Saint', 'It bars the doors, then lights the fire. Ask Ketterby.'], Lust: ['The Honeyed Grave', 'She sings, and you give her your bread. You keep giving until there is nothing left to give but you.'], Gluttony: ['The Maw at the Feast', 'It lays a long table in the dark. Nobody asks what is served. It eats last, and alone.'], Lies: ['The Smiling Witness', 'It points at you in front of everyone, and smiles while they fetch the rope.'], Misery: ['The Endless Funeral', 'A service in an empty church that never ends. Grieve too long near it, and you are sitting in a pew, and the bell is for you.'], Violence: ['The Butcher-King', 'It held the only rope out of the pit. Now it holds a cleaver, and it does not need a reason.'], Obsession: ['The Collector', 'It pins what it wants to a board, and it always wants one more.'], Insanity: ['The Laughing Asylum', 'It opened every cell on the first night. Its patients are still listening for something, and laughing.'], Apathy: ['The Unmourned Pit', 'A thin man in grey at the edge of a pit nobody mourned. Wherever he stands, the pit is there too.']};
/* Bible 1.5, 22.2, 22.5 and the approved covers */
const BOOKS = [
  ['player', 'The Player’s Guide', 'Never answer a knock after the third bell.', 'For everyone at the table', 'Rules, races, thirteen classes, legendary levels, Rites, gear, crafting, relics, your Hearth.', ['Nethermourne', 'The Rules', 'Characters', 'The Thirteen Classes', 'The Legendary Road', 'Rites, Gear, Relics and the Hearth'], [['play', 'Learn the core rules'], ['classes', 'Read the thirteen classes'], ['races', 'Read the seven races']], 'Three cloaked travellers walk a lantern-lit road toward a city under a split black sun'],
  ['keeper', 'The Keeper’s Guide', 'The dark is patient. So are you.', 'For the Veyl Keeper', 'Running horror, the secret history, gods and Powers, travel, mysteries, treasure, a starter adventure.', ['Running VEYL', 'The Truth of Nethermourne', 'The Long Dark', 'Rewards and Ruin', 'Tools of the Keeper'], [['keeper.html', 'Open the Keeper’s Table']], 'A hooded Keeper at a lectern with an open book, candles burning, under the split sun in a gothic window'],
  ['bestiary', 'The Bestiary', 'Every monster is a question. What does it want?', 'For the Veyl Keeper', 'Sixty-five illustrated horrors, from ghouls to the Four Riders and the Seven.', ['The Common Dark', 'Houses, Courts and Councils', 'Sins, Riders and Gods'], [['bestiary', 'Who can read it']], 'An antlered shape hung with lanterns, a crowned figure in red and a pale rider among graves under the split sun']];
const bookCards = () => BOOKS.map(([f, n, tag, who, what, , , alt]) => `<li class="book"><a href="#books/${f}" aria-label="${esc(n)}">${img('cover-' + f, `Cover of ${n}: ${alt}`, 720, 1080)}</a><h3>${n}</h3><p class="btag">${tag}</p><p>${what}</p></li>`).join('');
/* Bible 9.6 */
const TOLLS = [['Hurt', 'lose Grit (the threat’s Harm, or 1d7).'], ['Shaken', 'gain 1 Dread.'], ['Tainted', 'gain 1 Corruption (only when the uncanny is involved).'], ['Spent', 'lose an item or ammunition, or roll a Supply die.'], ['Exposed', 'your next roll is Shadowed.'], ['Noticed', 'something in the dark heard you. The Keeper ticks a Doom Clock.'], ['Delayed', 'it takes far longer than it should. A candle burns down.']];
/* Bible 8.1 */
const STEPS8 = [['Choose a Race and a Subrace.', 'Seven races, one for each of the Seven, and each has four subraces.'], ['Choose a Class.', 'Thirteen, one circling each Sin.'], ['Assign Attributes.', 'Put +2, +1, +1, 0 and −1 into Viscera, Ligament, Cerebrum, Spine and Visage, then add your race’s +1. No attribute can start above +3.'], ['Roll a d13 for your Past,', 'or choose one. It gives you two Haunts and one item.'], ['Choose your Sin', '(or roll for it), then write your Hope and Bonds. A line, an image or a single word is enough to start.'], ['Record your numbers.', 'Grit is your class’s starting Grit + Viscera, and never less than 6. Dread 0, Corruption 0, Embers 1.'], ['Take your gear.', 'Your class kit, your past’s item, and 2d7 shillings.'], ['Name yourself,', 'and answer one question: <i>what do you carry that you should have thrown away?</i>']];
const outcomes = () => `<div class="scroll"><table class="ltab"><thead><tr><th>Outcome</th><th>You rolled</th><th>What happens</th></tr></thead><tbody>${R.outcomes.map(o => `<tr><td class="n">${esc(o.name)}</td><td>${esc(o.when)}</td><td>${esc(o.text)}</td></tr>`).join('')}</tbody></table></div>`;
const drs = () => `<div class="scroll"><table class="ltab"><thead><tr><th>DR</th><th>Called</th><th>For example</th></tr></thead><tbody>${R.difficulty.map(x => `<tr><td class="n">${x.dr}</td><td>${esc(x.label)}</td><td>${esc(x.example)}</td></tr>`).join('')}</tbody></table></div>`;
const tolls = () => `<ul class="ldefs">${TOLLS.map(([a, b]) => `<li><b>${a}:</b> ${b}</li>`).join('')}</ul>`;

function about() {
  return `${crumbs([['home', 'Home'], ['about', 'About VEYL']])}<h1 class="pl">About VEYL</h1>
  <p class="lede">VEYL is a light, narrative d13 roleplaying game for one <b>Veyl Keeper</b> (the game master, or <i>Keeper</i> for short) and 2–6 players.</p>
  <p>It is set in Nethermourne, a world where the sun split open forty years ago and never healed. You play survivors who walk into the dark on purpose, and every rule is built so the dark takes something back.</p>
  <p>It plays like the fantasy games you know: you pick a race and a class, roll a d13, gain levels from 1 to 15 as the story reaches its milestones (and, for the few who live that long, five legendary levels beyond), and fight monsters. What changes is the price. Most rolls succeed with a cost, wounds leave scars that never heal, fear builds until it breaks you, and every power in Nethermourne is borrowed from a sin.</p>
  <h2>The Five Pillars</h2><ol class="hpil">${PILLARS.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
  <h2>Four Shades of Horror</h2><p>Nethermourne blends four kinds of horror. Your table can lean into all four or turn some down.</p>
  <div class="lcards four">${SHADES.map(([a, b]) => `<div class="lcard flat"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
  <h2>Scars That Stay</h2><ul class="hrules"><li>Wounds for the body: bleeding, broken, maimed, mortal.</li><li>Dread for the mind: you <b>Crack</b>, then Break and gain a Scar of the Mind.</li><li>Corruption for the soul: Marks that are gifts and flaws, until you are Consumed.</li><li>Supply dice for the light you carry. When it runs out, the dark gets closer.</li></ul>
  <h2>The Road to Legend</h2><p>Levels 1 to 15 come at milestones the Keeper chooses, through four tiers named for a funeral: <b>the Wake, the Procession, the Burial and the Requiem</b>. At level 4, one of the Four Riders marks you and you take a Rider’s Path. Beyond lies <b>the Hereafter</b>. At level 16 every character must Feed their Sin and become Gorged, or Deny it and become Shriven. Five legendary levels change them until they become a new Sin, or a saint.</p>
  <h2>Who makes it</h2><p>VEYL is made by The Hollow Hive. The game is in development, and this site grows with it.</p>
  ${more([['play', 'How to play', 'What you need, one roll, and making a character'], ['nethermourne', 'Nethermourne', 'Seven lands under a dead sun'], ['safety', 'Content and safety', 'What the game deals with, and the tools that keep it fun']])}`;
}
function nethermourne() {
  return `${banner('scene-road', 'Nethermourne', 'Seven lands under a dead sun, each claimed by a god that woke when the light failed.', '50% 40%')}
  <p class="lede">The year is <b>40 A.W.</b>, the fortieth After the Wounding. Most people alive were born in the dark, and the old ones who remember the sun do not like to talk about it.</p>
  <p>The sun still hangs in the sky as a black disk with a weeping seam of pale fire: the <b>Hallow Wound</b>. For about four hours each day its light seeps out as a thin grey half-light called <b>the veyl</b>. The rest is the Long Dark.</p>
  <h2>Before the Wound</h2>
  <p>For nine hundred and twelve years the <b>Dawn Throne</b> ruled Nethermourne under the sun-god <b>Solace</b>, from <b>Solace’s Rest</b>, where Vesperholm stands now. The sun never failed it once, and harvests were so heavy that people called that age the <b>Long Noon</b>.</p>
  <p>The Church of Solace taught that the earth was a lid, and the sun’s warmth was the weight that held it shut. Beneath it slept seven old things that nobody believed in, except to frighten children.</p>
  <h2 id="lands">The seven lands</h2>
  <div class="lands">${LANDS.map(([n, god, race, t, pl]) => { const r = R.races.find(x => x.id === race); return `<section class="land"><h3>${n}</h3><p>${t}</p><p class="lfine"><b>Places:</b> ${pl}.<br><b>Its children:</b> <a href="#race/${race}">the ${esc(r ? r.name : race)}</a></p></section>`; }).join('')}</div>
  <h2>Life in the Veyl</h2><p>Survivors live by rules learned on the first night, and children learn them before their letters.</p>
  <blockquote class="lquote">Never answer a knock after the third bell; never say your full name outdoors; never eat food you did not see cooked.</blockquote>
  <ul class="ldefs">${LIFE.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
  <h2>Things every survivor knows</h2>
  <div class="say"><p id="sayLine" aria-live="polite">${SAYINGS[1]}</p><button class="btn" data-say>Roll a d13 for another</button></div>
  <h2>What came out of the dark</h2>
  <p>Three things followed the Wounding, and the world still lives with all of them.</p>
  <ul class="ldefs"><li><b>The Four Riders.</b> On the first night, four figures rode down the last of the light. Between 4 and 7 A.W., thirteen <b>Last Saints</b> hunted the Riders and cut them apart. The pieces lie in reliquaries across Nethermourne, moving slowly toward each other.</li>
  <li><b>The Seven woke.</b> As the warmth failed, wells began to whisper and the mountains took a pulse. Unable to climb out, they reached into the bloodlines of the living: every child born since carries one of them, as do most who saw the Wounding.</li>
  <li><b>The Thirteen Sins.</b> In the <b>Starving Years</b> (0–3 A.W.), half of Nethermourne died. Towns dug <b>famine pits</b> outside their walls for the mouths they could not feed. In those pits people did terrible things to survive, and the worst of those things took shape and walked.</li></ul>
  ${more([['sins', 'The Thirteen Sins', 'Their signs, and what folk say about them'], ['races', 'The seven races', 'Each the child of one of the Seven'], ['bestiary', 'The Bestiary', 'Reserved for Keepers']])}`;
}
function play() {
  return `${banner('scene-keeper', 'How to play', 'The Keeper describes, the players respond, the dice decide the cost.', '50% 38%')}
  <p class="lede">One player is the Veyl Keeper. The others each play a survivor.</p>
  <nav class="jump" aria-label="On this page"><button data-jump="p-need">What you need</button><button data-jump="p-keeper">The Keeper</button><button data-jump="p-roll">One roll</button><button data-jump="p-toll">Tolls</button><button data-jump="p-hope">Embers</button><button data-jump="p-make">Make a character</button><button data-jump="p-start">Start</button></nav>
  <h2 id="p-need">What you need</h2>
  <ul class="ldefs"><li>One d13, one d7 and two d4s per player. No d13? One suit of playing cards (Ace = 1 to King = 13), shuffled back after each draw, works the same, and so does a d20 rerolled on 14 to 20.</li><li>A character sheet or an index card per player.</li><li>A way to track Grit, Dread, Corruption and Embers (tokens, pencil, bones).</li><li>The <i>Player’s Guide</i> for everyone. The Veyl Keeper also needs the <i>Keeper’s Guide</i> and the <i>Bestiary</i>.</li><li>Optional ritual: light one candle per character at the start of the campaign. When a character dies, their player snuffs it. (An LED candle works just as well.)</li></ul>
  <h2 id="p-keeper">What the Keeper does</h2>
  <p><b>The Keeper never rolls.</b> Players roll for their own attacks, their Defy rolls, the Harm that lands on them, and the traps they set. The Keeper describes, decides, and asks for rolls.</p>
  <h2 id="p-roll">One roll</h2>
  <p>When you do something risky and the outcome is uncertain, roll d13 + Attribute, add your <b>Mastery</b> if you are Trained, and compare the total to the <b>Difficulty (DR)</b>. If nothing is at risk, you just do it.</p>
  <div class="tryit"><h3>Try it</h3><p>You are Trained, with +3 in the right attribute and Mastery +1. You are picking a chapel lock before the verger returns: DR 11, Harrowing.</p><button class="btn pri" data-try>Roll the d13</button><div class="tryout" id="tryOut" aria-live="polite"></div></div>
  ${outcomes()}
  <h3>How hard is it?</h3><p>When in doubt, the DR is 11.</p>${drs()}
  <h3>Trained</h3><p>You are <b>Trained</b>, and add Mastery, when one of your <b>Haunts</b> fits the action, or when you use your class’s weapons, armor, tools or Rites. Haunts are short phrases from the life you had before: <i>Grave-robber</i>, <i>Raised in a convent</i>, <i>Rowed the plague-barges</i>. There is no skill list. If you can explain how a Haunt helps, it fits.</p>
  <h3>Anointed and Shadowed</h3><p><b>Anointed: roll 2d13 and keep the higher. Shadowed: roll 2d13 and keep the lower.</b> They never stack. If you are both, roll normally.</p>
  <h2 id="p-toll">Tolls</h2><p>On a Grim Success, the Veyl Keeper picks a Toll or offers you a choice of two.</p>${tolls()}
  <h2 id="p-hope">Embers</h2><p>Embers are hope. You can hold at most 3, and Embers you don’t spend carry over from one session to the next. A new character starts with 1.</p>
  <ul class="ldefs"><li><b>1 Ember, Reroll:</b> reroll one roll you just made and keep the new result.</li><li><b>1 Ember, Endure:</b> ignore one Toll, or clear 2 Dread.</li><li><b>2 Embers, Cheat Death:</b> when you would die, you instead fall unconscious with a Maimed Wound.</li></ul>
  <p>The surest way to earn one is to <b>Tell It Dark</b>: when you take a Wound, Crack, gain a Mark or suffer a Failure, describe it with one vivid, specific sensory detail.</p>
  <h2 id="p-make">Make a character</h2><p>A character takes about fifteen minutes to make. The builder walks you through the same eight steps.</p>
  <ol class="lsteps">${STEPS8.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol>
  <h2 id="p-start">Start</h2>
  ${more([['build', 'Build a character', 'Eight steps, with the rules beside each one'], ['sample', 'Look at a finished one', 'Open a sample character sheet and roll its dice'], ['keeper.html', 'Run a game', 'The Keeper’s Table tracks the party, fights and Doom Clocks'], ['safety', 'Before the first session', 'Agree on tone, Lines and Veils']])}
  <p class="lfine">The <i>Keeper’s Guide</i> includes a starter adventure, <i>The Last Lamp of Mallow Hythe</i>.</p>`;
}
function books(id) {
  return `${crumbs([['home', 'Home'], ['books', 'Core books']])}<h1 class="pl">Core books</h1>
  <p class="lede">VEYL comes in three books. Players need only the <i>Player’s Guide</i>. Players are welcome to read the other two books, but the dark is scarier when you don’t know what it wants.</p>
  <p class="status"><b>In development.</b> The books are not on sale yet. The core rules, races and classes can be read on this site.</p>
  ${BOOKS.map(([f, n, tag, who, what, parts, links, alt]) => `<section class="bookrow" id="book-${f}"><button type="button" class="zoom" data-zoom="${esc(n)}" aria-label="See the cover of ${esc(n)} larger">${img('cover-' + f, `Cover of ${n}: ${alt}`, 720, 1080)}</button><div><h2>${n}</h2><p class="btag">${tag}</p><p>${what}</p><p class="lfine">${who}</p><h3>Inside</h3><ul class="parts">${parts.map(p => `<li>${p}</li>`).join('')}</ul><p class="bookgo">${links.map(([h, t]) => `<a class="btn" href="${h.includes('.html') ? h : '#' + h}">${t}</a>`).join('')}</p></div></section>`).join('')}`;
}
/* The Bestiary is for paying Keepers only. Nothing from inside it may be added to any file of this site. */
const keeperOnly = '<span class="konly">Keeper Exclusive</span>';
const gate = h => `<div class="gatebox">${img('cover-bestiary', 'Cover of The Bestiary: an antlered shape hung with lanterns, a crowned figure in red and a pale rider among graves under the split sun', 720, 1080)}
  <div>${keeperOnly}${h ? '<h2>The Bestiary</h2>' : ''}<p class="btag">Every monster is a question. What does it want?</p><p>The knowledge contained within these pages is reserved for Keepers.</p><p>Sixty-five illustrated horrors, from ghouls to the Four Riders and the Seven. Every horror has a Want, a Bane and three images of terror.</p>`;
function bestiary() {
  return `${crumbs([['home', 'Home'], ['books', 'Core books'], ['bestiary', 'The Bestiary']])}<h1 class="pl">The Bestiary</h1>
  <section class="gate dk">${gate()}</div></div></section>
  <h2>Who can read it</h2>
  <p>The digital Bestiary is for Keepers with an active paid subscription. It is not open yet: there is nothing to sign in to or buy on this site.</p>
  <p>Players do not need it. The dark is scarier when you don’t know what it wants.</p>
  <h2>What everyone can use now</h2>
  ${more([['keeper.html', 'Keeper’s Table', 'Party, fights, clocks, people and sessions. Free, with no account'], ['nethermourne', 'Nethermourne', 'The world, as its survivors know it'], ['books', 'Core books', 'The three books of VEYL']])}`;
}
function rules() {
  const X = R.explain, wt = R.woundTable;
  const box = (id, t, h) => `<section class="lbox" id="${id}"><h2>${t}</h2>${h}</section>`;
  const ps = l => [].concat(l).map(x => `<p>${esc(x)}</p>`).join('');
  return `${crumbs([['home', 'Home'], ['compendium', 'Compendium'], ['rules', 'Rules reference']])}<h1 class="pl">Rules reference</h1>
  <p class="lede">The rules a player reaches for at the table. New here? Start with <a href="#play">How to play</a>.</p>
  <nav class="jump" aria-label="On this page">${[['r-roll', 'The core roll'], ['r-att', 'Attributes'], ['r-toll', 'Tolls'], ['r-fight', 'Violence'], ['r-weap', 'Weapons'], ['r-wound', 'Wounds'], ['r-dread', 'Dread'], ['r-cor', 'Corruption'], ['r-rest', 'Rest']].map(([a, b]) => `<button data-jump="${a}">${b}</button>`).join('')}</nav>
  ${box('r-roll', 'The core roll', `<p>Roll d13 + Attribute, add your Mastery if you are Trained, and compare the total to the Difficulty (DR).</p>${outcomes()}${drs()}<p><b>Anointed:</b> roll 2d13 and keep the higher. <b>Shadowed:</b> roll 2d13 and keep the lower. They never stack. If you are both, roll normally.</p>`)}
  ${box('r-att', 'Attributes', `<div class="scroll"><table class="ltab"><thead><tr><th>Attribute</th><th>Covers</th><th>Defy against</th></tr></thead><tbody>${R.attributes.map(a => `<tr><td class="n">${esc(a.name)}</td><td>${esc(a.covers)}</td><td>${esc(a.defy)}</td></tr>`).join('')}</tbody></table></div>`)}
  ${box('r-toll', 'Tolls', `<p>On a Grim Success, the Veyl Keeper picks a Toll or offers you a choice of two.</p>${tolls()}`)}
  ${box('r-fight', 'Violence', [R.attack, R.defy].map(k => `<p>${esc(k.rule)}</p><ul class="ldefs">${Object.entries(k.outcomes).map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b.replace(/ \(below\)/, ''))}</li>`).join('')}</ul>`).join(''))}
  ${box('r-weap', 'Weapons', `<div class="scroll"><table class="ltab"><thead><tr><th>Weapon</th><th>Damage</th><th>Kind</th><th>Notes</th><th>Price</th></tr></thead><tbody>${R.weapons.map(w => `<tr><td>${esc(w.name)}</td><td class="n">${esc(w.die)}</td><td>${esc(w.kind)}</td><td>${esc(w.notes || '')}</td><td class="n">${esc(w.price || '')}</td></tr>`).join('')}</tbody></table></div>`)}
  ${box('r-wound', 'Wounds', `<div class="scroll"><table class="ltab"><thead><tr><th>Roll</th><th>Wound</th><th>Effect</th><th>Heals</th></tr></thead><tbody>${wt.map(w => `<tr><td class="n">${esc(w.range)}</td><td class="n">${esc(w.name)}</td><td>${esc(w.effect)}</td><td>${esc(w.heals)}</td></tr>`).join('')}</tbody></table></div>`)}
  ${box('r-dread', 'Dread and Cracks', ps(X.dread) + ps(X.crack) + `<ol class="lsteps">${R.crackTable.map(c => `<li>${esc(c.text)}</li>`).join('')}</ol>` + ps(X.brk) + ps(X.clear))}
  ${box('r-cor', 'Corruption and Marks', ps(X.corruption) + ps(X.marks) + ps(X.consumed) + ps(X.cleanse))}
  ${box('r-rest', 'Rest', `<div class="scroll"><table class="ltab"><thead><tr><th></th><th>Short rest</th><th>Long rest</th></tr></thead><tbody>${R.rest.rows.map(r => `<tr><td class="n">${esc(r.what)}</td><td>${esc(r.short)}</td><td>${esc(r.long)}</td></tr>`).join('')}</tbody></table></div>`)}`;
}
/* Bible 2.5, Player's Guide text */
function safety() {
  return `${crumbs([['home', 'Home'], ['safety', 'Content and safety']])}<h1 class="pl">Content and safety</h1>
  <p class="lede">VEYL is a horror game. It deals with death, grief, famine, plague, madness, religious cruelty and body horror, and it is written for tables that have agreed to that.</p>
  <h2>Safety at the table</h2><p>Safety tools override every rule. A game this dark needs them more than most.</p>
  <ul class="ldefs"><li><b>Session zero.</b> Before play, agree on tone and on which of the Four Shades you want.</li><li><b>Lines and Veils.</b> A <i>Line</i> never appears in the game. A <i>Veil</i> can happen, but off-screen. Recommended default Lines: sexual violence and harm to children shown on-screen. The Velvetfang’s Lust is longing and obsession, never sexual content, unless your whole table agrees otherwise.</li><li><b>The X-card.</b> Anyone can tap it (or say “X”) to remove content, no explanation needed.</li><li><b>Fade to black.</b> The Veyl Keeper or any player can cut a scene short and summarize the outcome.</li><li><b>Check in.</b> After a heavy scene, pause and ask how everyone is doing. Horror is fun when everyone chose it.</li></ul>
  ${more([['about', 'The Four Shades', 'Four kinds of horror to lean into or turn down'], ['play', 'How to play', 'What you need, one roll, Tolls and Embers']])}`;
}
function faq() {
  const q = [['What is VEYL?', 'A light, narrative d13 roleplaying game for one Veyl Keeper and 2–6 players, set in a world where the sun split open forty years ago and never healed. <a href="#about">About VEYL</a>'],
    ['Is it finished?', 'It is in development. The books are not on sale yet.'],
    ['What do I need to play?', 'One d13, one d7 and two d4s per player, a character sheet each, and the Player’s Guide. No d13? A suit of playing cards works the same, and so does a d20 rerolled on 14 to 20. <a href="#play">How to play</a>'],
    ['Do players need all three books?', 'No. The Player’s Guide is for everyone. The Veyl Keeper also needs the Keeper’s Guide and the Bestiary.'],
    ['What can I use on this site?', 'Everything on it is free to use today, with no account: the compendium, the character builder and sheets, the dice roller and the Keeper’s Table. One browser holds three characters of your own.'],
    ['Where are my characters saved?', 'Only in the browser you made them in. Clearing that browser’s data deletes them. Use <b>App</b> at the top of the page to save a backup file or move them to another device.'],
    ['Can I use it without the internet?', 'Yes. Open <b>App</b> at the top of the page and install it. It then opens from your home screen or desktop and works offline. Artwork you have not opened yet still needs a connection.'],
    ['Can I print my character?', 'Yes. Open the character’s sheet and choose <b>Download PDF</b>. A blank sheet is there too.'],
    ['What has changed on the site?', '<a href="#updates">Site updates</a> lists each version.'],
    ['How dark does it get?', 'Very, and your table sets the limits. <a href="#safety">Content and safety</a>']];
  return `${crumbs([['home', 'Home'], ['faq', 'Questions']])}<h1 class="pl">Questions</h1>${q.map(([a, b]) => `<details class="ab faq"><summary><span class="abn">${a}</span></summary><div><p>${b}</p></div></details>`).join('')}`;
}
function privacy() {
  return `${crumbs([['home', 'Home'], ['privacy', 'Privacy']])}<h1 class="pl">Privacy</h1>
  <p class="lede">This site has no accounts, no advertising and no tracking. What you make stays on your device.</p>
  <ul class="ldefs"><li><b>What is saved.</b> Your characters, any portrait you add, your Keeper campaigns and your color theme are saved in this browser’s own storage. They are never sent to The Hollow Hive.</li><li><b>Removing it.</b> Delete a character on My characters, or clear this site’s data in your browser settings to remove everything.</li><li><b>Backups.</b> A backup file is made on your device and goes only where you put it.</li><li><b>Outside services.</b> The site is hosted by GitHub Pages, which records visitors’ internet addresses for security. Some copies of the site load their typefaces from Google Fonts.</li></ul>`;
}
/* What changed on the site, newest first. Site changes only: nothing about the books. */
const UPDATES = [
  ['December 28, 2026', ['The Bestiary is now reserved for Keepers. Its plates are no longer shown on this site.']],
  ['December 27, 2026', ['Keeper’s Table: save a fight and bring it back, keep a list of people, and log each session.', 'Covers and Bestiary plates open larger.', 'Long pages have a menu beside them, and each race page shows its god’s land.', 'Every page can be read as a plain page, without scripts.', 'Links to the site show a picture when shared.']],
  ['December 26, 2026', ['New pages: About, Nethermourne, How to play, Core books, Horrors, Rules reference, Compendium search, Questions, Content and safety, Privacy, and a dice roller.', 'Character sheet: Undo, a Fight view and a dice tray that folds away.', 'Builder: a review at the end, notes on what is still to choose, and a warning if saving fails.', 'Keeper’s Table: an overview, and party members and foes can be edited.']],
  ['December 23, 2026', ['The character builder and the Keeper’s Table opened here, as a site that can be installed like an app.']]];
function updates() {
  return `${crumbs([['home', 'Home'], ['updates', 'Site updates']])}<h1 class="pl">Site updates</h1><p class="lede">VEYL is in development, and this site grows with it. Characters and campaigns you saved stay in place when the site changes.</p>
  ${UPDATES.map(([a, l]) => `<section class="upd"><h2>${a}</h2><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}`;
}
/* compendium: one list of everything that can be read, for the search box */
const INDEX = [];
R.races.forEach(r => { INDEX.push({k: 'Race', n: r.name, h: 'race/' + r.id, t: r.desc, x: `${r.of} ${r.gift.name} ${r.curse.name}`}); r.subraces.forEach(s => INDEX.push({k: 'Subrace', n: s.name, h: `subrace/${r.id}/${slug(s.name)}`, t: s.who, x: `${r.name} ${s.boon} ${s.quirk}`})); });
R.classes.forEach(c => { INDEX.push({k: 'Class', n: c.name, h: 'class/' + c.id, t: c.epigraph, x: `${c.sin} ${c.keyAttrs.join(' ')} ${c.casts || ''} ${c.features.map(f => f.name).join(' ')} ${c.temptation.name}`, s: c.sin});
  c.talents.forEach(t => INDEX.push({k: 'Talent', n: t.name, h: 'class/' + c.id, t: t.text, x: c.name}));
  c.signatures.forEach(t => INDEX.push({k: 'Signature', n: t.name, h: 'class/' + c.id, t: t.text, x: c.name}));
  pathsOf(c).forEach(p => INDEX.push({k: 'Rider’s Path', n: p.name, h: `path/${c.id}/${p.id}`, t: p.flavor, x: `${c.name} ${p.rider} ${p.features.map(f => f.name).join(' ')}`})); });
R.traditions.forEach(t => { const c = R.classes.find(x => x.name === t.cls); t.rites.forEach(r => INDEX.push({k: 'Rite', n: r.name, h: 'class/' + (c ? c.id : ''), t: r.effect, x: `${t.name} ${t.cls} circle ${r.circle}`})); });
LANDS.forEach(l => INDEX.push({k: 'Land', n: l[0], h: 'nethermourne', t: l[3].replace(/<[^>]+>/g, ''), x: l[1] + ' ' + l[4]}));
INDEX.push({k: 'Core book', n: 'The Bestiary', h: 'bestiary', t: 'Keeper Exclusive. Sixty-five illustrated horrors, reserved for Keepers.', x: 'horrors monsters creatures keeper'});
[['The core roll', 'Roll d13 + Attribute, add your Mastery if you are Trained.', 'difficulty dr outcome triumph grim success failure anointed shadowed'], ['Tolls', 'On a Grim Success, the Veyl Keeper picks a Toll.', TOLLS.map(t => t[0]).join(' ')], ['Wounds', 'What happens when Grit runs out.', R.woundTable.map(w => w.name).join(' ')], ['Dread and Cracks', 'Fear, and what it makes you do.', 'break scar horror check'], ['Corruption and Marks', 'The price of every Temptation and bargain.', 'consumed sin'], ['Rest', 'The only way back, and why a Hearth matters.', 'hearth short long'], ['Attacking and Defying', R.attack.rule, 'violence fight armor damage'], ['Weapons', 'Damage dice, kinds, notes and prices.', R.weapons.map(w => w.name).join(' ')]].forEach(([n, t, x]) => INDEX.push({k: 'Rule', n, h: 'rules', t, x}));
const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
INDEX.forEach(i => { i.fn = fold(i.n); i.f = fold(`${i.n} ${i.k} ${i.x} ${i.t}`); });
function find(q) {
  const w = fold(q).split(/\s+/).filter(Boolean); if (!w.length) return [];
  return INDEX.filter(i => w.every(x => i.f.includes(x))).map(i => [i, w.every(x => i.fn.includes(x)) ? (i.fn.startsWith(w[0]) ? 0 : 1) : 2]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
function results(q) {
  const l = find(q); if (!q.trim()) return '';
  if (!l.length) return `<p class="hint">Nothing found for “${esc(q)}”. Try a class, a race, a Rider or a Talent.</p>`;
  return `<p class="hint">${l.length} found${l.length > 40 ? ', showing the first 40' : ''}</p><ul class="hits">${l.slice(0, 40).map(i => `<li><a href="#${i.h}"><b>${esc(i.n)}</b><small>${i.k}</small><span>${esc(i.t.length > 130 ? i.t.slice(0, 127).replace(/\s+\S*$/, '') + '…' : i.t)}</span></a></li>`).join('')}</ul>`;
}
function compendium() {
  return `${crumbs([['home', 'Home'], ['compendium', 'Compendium']])}<h1 class="pl">Compendium</h1>
  <label class="f" for="cq">Search races, classes, Paths, Talents, Rites and rules</label><input class="t csearch" id="cq" type="search" autocomplete="off" placeholder="Try Oblivion, Spine or Glamour"><div id="cres" aria-live="polite"></div>
  <div class="lcards" id="chome"><a class="lcard" href="#races"><b>Races</b><span>Seven races, each the child of one of the Seven, with 28 subraces.</span></a><a class="lcard" href="#classes"><b>Classes</b><span>Thirteen classes, each circling one Sin.</span></a><a class="lcard" href="#paths"><b>Rider’s Paths</b><span>52 Paths. Filter them by Rider or class.</span></a><a class="lcard" href="#bestiary"><b>The Bestiary</b><span>Keeper Exclusive.</span></a><a class="lcard" href="#rules"><b>Rules reference</b><span>Rolls, Tolls, Wounds, Dread, Corruption and rest.</span></a><a class="lcard" href="#nethermourne"><b>Nethermourne</b><span>Seven lands under a dead sun.</span></a></div>`;
}
/* the 52 Rider's Paths, filtered */
function pathList(f) {
  const w = fold(f.q || '').split(/\s+/).filter(Boolean); let n = 0;
  const card = (p, c, big) => `<a class="lcard ${big ? 'ico' : ''}" href="#path/${c.id}/${p.id}">${big ? sig(c.sin) : ''}<b>${esc(p.name)}</b>${big ? `<span>${esc(p.flavor)}</span>` : ''}<small>${big ? esc(c.name) + ', marked' : 'Marked'} by ${esc(p.rider)}</small></a>`;
  const hit = c => pathsOf(c).filter(p => (!f.rider || p.rider === f.rider) && w.every(x => fold(`${p.name} ${p.rider} ${c.name} ${c.sin} ${p.flavor} ${p.features.map(y => y.name + ' ' + y.text).join(' ')}`).includes(x)));
  if (f.rider || w.length) {
    const l = R.classes.filter(c => !f.cls || c.id === f.cls).flatMap(c => hit(c).map(p => card(p, c, true)));
    return `<p class="hint" role="status">${l.length === 1 ? '1 Path' : l.length + ' Paths'}</p>${l.length ? `<div class="lcards">${l.join('')}</div>` : '<p>No Path matches. Clear a filter to see more.</p>'}`;
  }
  const html = R.classes.filter(c => !f.cls || c.id === f.cls).map(c => {
    const l = hit(c); n += l.length;
    return l.length ? `<section class="lpath"><h2>${sig(c.sin)}<a href="#class/${c.id}">The ${esc(c.name)}</a></h2><div class="lcards four">${l.map(p => card(p, c)).join('')}</div></section>` : '';
  }).join('');
  return `<p class="hint" role="status">${n === 52 ? 'All 52 Paths' : n + ' Paths'}</p>${html}`;
}
function paths(rider) {
  const on = RIDERS.find(x => slug(x) === rider) || '';
  return `${crumbs([['home', 'Home'], ['compendium', 'Compendium'], ['paths', 'Rider’s Paths']])}<h1>Rider’s Paths</h1><p class="lede">At level 4, one of the Four Riders marks you and you take a Rider’s Path. Each class has one Path for each Rider, with features at levels 4, 9 and 13.</p>
  <div class="pfil"><div class="seg" role="group" aria-label="Rider"><button data-prider="" aria-pressed="${!on}" class="${on ? '' : 'on'}">All Riders</button>${RIDERS.map(r => `<button data-prider="${r}" aria-pressed="${r === on}" class="${r === on ? 'on' : ''}">${r}</button>`).join('')}</div>
  <select class="t" id="pcls" aria-label="Class"><option value="">All classes</option>${R.classes.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select><input class="t" id="pq" type="search" autocomplete="off" aria-label="Search Paths and their features" placeholder="Search Paths and features"></div>
  <div id="plist">${pathList({rider: on})}</div>`;
}
const PAGES = {about, nethermourne, play, books, bestiary, horrors: bestiary, rules, safety, faq, privacy, updates, compendium};
const TITLES = {about: 'About VEYL', nethermourne: 'Nethermourne', play: 'How to play', books: 'Core books', bestiary: 'The Bestiary', horrors: 'The Bestiary', rules: 'Rules reference', safety: 'Content and safety', faq: 'Questions', privacy: 'Privacy', updates: 'Site updates', compendium: 'Compendium', races: 'Races', classes: 'Classes', paths: 'Rider’s Paths', dice: 'Dice roller', build: 'Character builder', characters: 'My characters'};
return {PAGES, TITLES, SINS, SAYINGS, LANDS, gate, bookCards, results, paths, pathList, INDEX};
};
