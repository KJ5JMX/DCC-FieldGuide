/* Crawlers and major NPCs.

   Required fields:
     id            string  url-safe slug, unique
     name          string  display name
     epithet       string  one-line subtitle / role
     species       string  short race/species note
     firstAppears  {b,c}   book + chapter the character first appears on-page

   Optional fields (each sub-fact carries its own {reveal: {b,c}} so the UI
   can hide later reveals until the reader's slider catches up):
     bio       [ {text, reveal: {b,c}} ]
     class     [ {name, note?, reveal: {b,c}} ]
     stats     [ {str, con, dex, int, wis, cha, note?, reveal: {b,c}} ]
                 An array of snapshots. The renderer shows the most-recently-
                 revealed snapshot at the slider's current position, so the
                 sheet evolves across the books. Each stat field may be `null`
                 — it renders as "?". Use `note` to narrate state where exact
                 figures aren't documented.
     skills    [ {name, desc, reveal: {b,c}} ]
     gear      [ {name, desc, reveal: {b,c}} ]
     quirks    [ {text, reveal: {b,c}} ]

   See CONTRIBUTING.md for the full schema and worked examples.
   Sources: crawlerscookbook.com and dungeon-crawler-carl.fandom.com.
*/
window.DCC = window.DCC || {};
window.DCC.crawlers = [

  /* ──────────────────────────────── Carl ──────────────────────────────── */
  {
    id: "carl",
    role: "crawler",
    name: "Carl",
    epithet: "Crawler #4,122 · 25th holder of the Dungeon Anarchist's Cookbook",
    species: "Primal (Earthling, Coast Guard veteran)",
    firstAppears: { b: 1, c: 1 },
    bio: [
      { text: "27 years old, U.S. Coast Guard veteran, marine technician who fixed electrical systems for rich owners and their party boats.",                                        reveal: { b: 1, c: 1 } },
      { text: "Lived in Seattle with girlfriend Beatrice and her award-winning show cat, Princess Donut. Beatrice cheated on him; that's the state of play when the world ends.",   reveal: { b: 1, c: 1 } },
      { text: "Earth's man-made structures collapse at 2:23 AM Pacific on January 3rd. Carl survives because he was outside chasing the cat in his underwear.",                     reveal: { b: 1, c: 1 } },
      { text: "Wears boxer shorts, a leather jacket, and his ex-girlfriend's too-small pink Crocs. The wardrobe situation never fully resolves.",                                    reveal: { b: 1, c: 1 } },
      { text: "His catchphrase 'Goddammit, Donut' is adopted by the alien audience before Carl realises it's a catchphrase. Documented 181+ uses across the series.",               reveal: { b: 1, c: 3 } },
      { text: "Carl is the 25th holder of the Dungeon Anarchist's Cookbook — an underground guide passed between crawlers, invisible to producers, visible to the System AI.",      reveal: { b: 3, c: 1 } },
    ],
    class: [
      { name: "Crawler (no class yet)",
        note: "Floors 1–2 are tutorial; classes are picked on Floor 3.",
        reveal: { b: 1, c: 2 } },
      { name: "Compensated Anarchist",
        note: "A Monk/Rogue trap-making, bomb-making, social-media dynamo. Will throw a Molotov and then plead on camera for the violence to stop. Carl is the only crawler this season to pick it.",
        reveal: { b: 2, c: 1 } },
      { name: "Race: Primal",
        note: "Selected on Floor 3 alongside the class.",
        reveal: { b: 2, c: 1 } },
      { name: "Class spec: Agent Provocateur",
        note: "Floor-6 specialisation of Compensated Anarchist — bomb-focused.",
        reveal: { b: 5, c: 1 } },
    ],
    stats: [
      { reveal: { b: 1, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floors 1-2 are tutorial. The System doesn't issue a class — or a stat sheet — until Floor 3." },
      { reveal: { b: 2, c: 1 }, str: null, con: null, dex: 10, int: null, wis: null, cha: 25,
        note: "Carl picks Compensated Anarchist on Floor 3. Class minima force CHA 25 and DEX 10. He dumps 17 of 36 free points into CHA and 6 into DEX, leaving 13 to distribute (the wiki doesn't specify where)." },
      { reveal: { b: 3, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Iron-Tangle leveling. Carl gains stat points each level; per-floor figures aren't on the wiki. Compensated Anarchist scales hardest in CHA, DEX, and INT." },
      { reveal: { b: 4, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 5 — Carl leads ~150 under-levelled crawlers across the Bubbles. Levels (and stat points) accumulate sharply through this stretch." },
      { reveal: { b: 5, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 6 — Agent Provocateur class specialisation unlocks. Significant stat-point rewards from the spec; trap and bomb scaling improves." },
      { reveal: { b: 6, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floors 7-8. The Ring of Divine Suffering and the AI-deterioration plot threads start to affect Carl's effective stats in non-numeric ways." },
      { reveal: { b: 7, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 9 Faction Wars. Carl is by now a top-tier crawler with command of a 30-day campaign for Castle Larracos. Specific stat figures still not documented." },
    ],
    skills: [
      { name: "Bare Knuckles",                desc: "Unarmed strike. Carl's opener while still in his underwear.",                                                                        reveal: { b: 1, c: 3 } },
      { name: "Iron Punch",                   desc: "Charged unarmed strike — the version that follows after Bare Knuckles.",                                                             reveal: { b: 1, c: 5 } },
      { name: "Barefoot combat (Pedicure-buffed)", desc: "Feet are invulnerable while the Pedicure Kit is equipped. Kicks and stomps scale unreasonably.",                                  reveal: { b: 1, c: 10 } },
      { name: "Explosives Handling",          desc: "Class skill line. By the time he picks Compensated Anarchist he's already at Level 5 in this.",                                       reveal: { b: 2, c: 1 } },
      { name: "Trap-building / demolitions",  desc: "Compensated Anarchist toolkit — Carl's preferred way of starting any fight.",                                                          reveal: { b: 2, c: 5 } },
    ],
    gear: [
      { name: "Leather jacket, heart-print boxer shorts, pink Crocs",
        desc: "Starting equipment. Crocs are lost early; the boxer-shorts theme stays for the entire series.",
        reveal: { b: 1, c: 1 } },
      { name: "Enchanted Pedicure Kit of the Sylph",
        desc: "Makes Carl's feet invulnerable. Comes with a permanent restriction: he can never wear shoes again. The System AI's favourite gift.",
        reveal: { b: 1, c: 10 } },
      { name: "Soul crystal (unstable)",
        desc: "Essentially a ticking bomb. Carl carries it around for a while before resolving the situation.",
        reveal: { b: 1, c: 20 } },
      { name: "The Dungeon Anarchist's Cookbook",
        desc: "Underground survival guide. Carl is its 25th holder. Invisible to viewers, visible to the System AI, which has opinions about his reading speed.",
        reveal: { b: 3, c: 1 } },
      { name: "Ring of Divine Suffering",
        desc: "Cursed ring from the Desperado Club. The side effects are complicated and don't fully surface until later books.",
        reveal: { b: 3, c: 30 } },
      { name: "Arrow of Enthusiastic Double Gonorrhea",
        desc: "Projectile that does exactly what the name suggests. Creates enemies at the divine tier.",
        reveal: { b: 4, c: 30 } },
      { name: "Enchanted BigBoi Boxers (white with red hearts)",
        desc: "His non-magical underwear is unsalvageable; the dungeon eventually supplies enchanted replacements.",
        reveal: { b: 7, c: 1 } },
      { name: "Enchanted Roll of Never-ending Duct Tape",
        desc: "Confirmed loadout item by Floor 9. Carl uses it for exactly what you would expect.",
        reveal: { b: 7, c: 1 } },
      { name: "Jug O'Boom",
        desc: "Explosive weapon. Compensated-Anarchist diplomacy.",
        reveal: { b: 7, c: 1 } },
    ],
    quirks: [
      { text: "Stomping enemies barefoot earns him the 'Podophilia!' achievement on Floor 1. The System AI starts calling itself 'daddy.' This is a recurring problem.", reveal: { b: 1, c: 10 } },
      { text: "On Floor 5 he refuses to stomp a wave of frenzied gerbils; the AI sends an endless wave until he gives in and crushes fifty. Achievement: 'You're the Reason Why Daddy Drinks!'", reveal: { b: 4, c: 30 } },
      { text: "Refuses to leave a teammate behind. Adopts the cockroaches on Floor 1 and the under-levelled crawlers on Floor 5.",                                    reveal: { b: 4, c: 1 } },
      { text: "Solves political problems with explosives. This is not a metaphor.",                                                                                  reveal: { b: 5, c: 1 } },
    ],
  },

  /* ──────────────────────────────── Princess Donut ──────────────────────────────── */
  {
    id: "donut",
    role: "crawler",
    name: "Princess Donut the Queen Anne Chonk",
    epithet: "Party Leader · Grand Champion Best in Dungeon · #1 Ranked Crawler",
    species: "Cat (Enhanced Growth Buff) — tortoiseshell Persian",
    firstAppears: { b: 1, c: 1 },
    bio: [
      { text: "Award-winning show cat. Former owner: Miss Bea, Carl's ex-girlfriend. Two-time Best in Show before the world ended.",                                                  reveal: { b: 1, c: 1 } },
      { text: "Watched Lifetime, HGTV, and The A-Team before the dungeon. Understood narrative structure before she could talk; insisted on telling Carl so the moment she could.",   reveal: { b: 1, c: 2 } },
      { text: "Becomes sapient on Floor 1 by eating an Enhanced Pet Biscuit despite Carl's protest — melts into 'a furry heap of goo' and re-emerges talking, casting, and pristine.", reveal: { b: 1, c: 3 } },
      { text: "First act as a sapient being: renames the party 'The Royal Court of Princess Donut' and demotes Carl to 'Royal Bodyguard.'",                                          reveal: { b: 1, c: 4 } },
      { text: "Highest Charisma stat in the entire dungeon. The System confirms it. It is not a boast.",                                                                              reveal: { b: 1, c: 6 } },
      { text: "Picks up Mongo from a Floor 2 reward room — a velociraptor in need of a crawler bond before the floor collapsed. Donut wanted a dinosaur; Donut got a dinosaur.",      reveal: { b: 1, c: 45 } },
      { text: "By Book 7 she is Level 135 with roughly 47 billion galactic followers.",                                                                                               reveal: { b: 7, c: 1 } },
    ],
    class: [
      { name: "Former Child Actor",
        note: "A bard/rogue hybrid that lets Donut pick a temporary new class on every floor. Selected on Floor 3.",
        reveal: { b: 2, c: 1 } },
      { name: "Class spec: Legendary Diva",
        note: "Floor-6 specialisation — Donut casts spells by SINGING. Mordecai's face when he learned was reportedly the most satisfying moment of her career.",
        reveal: { b: 5, c: 1 } },
      { name: "Role: Deck Master",
        note: "Floor 8's card-battle system. Donut plays the battle cards in combat; chooses summons; runs the deck.",
        reveal: { b: 6, c: 30 } },
    ],
    stats: [
      { reveal: { b: 1, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Sapience day-zero. Donut has just eaten the Enhanced Pet Biscuit; her formal stat sheet isn't issued yet." },
      { reveal: { b: 1, c: 6 }, str: 1,    con: 2,    dex: 6,    int: 6,    wis: 4,    cha: 8,
        note: "Initial stat block on the tutorial floors. The System will later confirm her Charisma as the highest in the entire dungeon." },
      { reveal: { b: 2, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: 12,
        note: "Floor 3: picks Former Child Actor (bard/rogue hybrid). Free class-pick each floor; CHA leads the leaderboard." },
      { reveal: { b: 4, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 5 — knocked unconscious into the water at the Sea castle. Survives and emerges with damp dignity and several new levels." },
      { reveal: { b: 5, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 6: Legendary Diva specialisation. Casts spells by singing. Becomes #1 ranked crawler in the dungeon. Headlines the Butcher's Masquerade." },
      { reveal: { b: 6, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floors 7-8: takes the Deck Master role for card-battle combat. Deck includes Alpha Carl, Raul the crab, Lazarus." },
      { reveal: { b: 7, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: 99,
        note: "Level 135 by Book 7. ~47 billion galactic followers. Unlocks the spell 'War Crime.' Charisma still tops the dungeon leaderboard (placeholder figure used here — exact number not documented)." },
    ],
    skills: [
      { name: "Torch",          desc: "Cantrip-level light. Standard caster issue.",                                                  reveal: { b: 1, c: 4 } },
      { name: "Magic Missile",  desc: "Reliable single-target damage. Donut's first real spell.",                                     reveal: { b: 1, c: 5 } },
      { name: "Bedazzle",       desc: "Charm-line spell. Crowd-control by way of fan adoration.",                                     reveal: { b: 1, c: 9 } },
      { name: "Cast-by-singing", desc: "Legendary Diva mechanic. Donut cannot technically sing. The spells work anyway.",             reveal: { b: 5, c: 1 } },
      { name: "Summoner kit",   desc: "Fights at range; getting dirty is beneath her.",                                               reveal: { b: 2, c: 10 } },
      { name: "War Crime",      desc: "Floor-9 signature spell. Not subtle. The name is accurate.",                                   reveal: { b: 7, c: 30 } },
    ],
    gear: [
      { name: "Enchanted Tiara of a Thousand Lights",
        desc: "Donut's signature headgear and magical focus. Upgraded multiple times across the series; details classified because they're fabulous.",
        reveal: { b: 1, c: 1 } },
      { name: "Grooming kit",
        desc: "Sponsor-supplied. Donut will not enter combat un-groomed.",
        reveal: { b: 1, c: 4 } },
      { name: "Battle deck",
        desc: "Floor 8 only. Includes a seal creature, Raul the crab, a terrifying giant cat, Alpha Carl, and the combined entity 'Lazarus' (Uzi Jesus + Asojano).",
        reveal: { b: 6, c: 30 } },
    ],
    quirks: [
      { text: "Will not enter combat with split ends.",                                                                                                                    reveal: { b: 1, c: 4 } },
      { text: "Hates dogs — all of them. Hates water. Hates being underestimated. Hates the System AI's foot fetish.",                                                     reveal: { b: 1, c: 10 } },
      { text: "Speaks in ALL CAPS when stressed. 'I AM YELLING, CARL' is her clarification when Carl complains about the caps.",                                           reveal: { b: 1, c: 12 } },
      { text: "'I am a Princess, Carl. I don't do stealth.' — said in every book.",                                                                                        reveal: { b: 1, c: 20 } },
      { text: "Mongo lost the Floor 6 pet show to Garret (owned by Tserendolgor). Donut has filed 214 formal complaints. She intends to file 214 more.",                   reveal: { b: 5, c: 1 } },
    ],
  },

  /* ──────────────────────────────── Mongo ──────────────────────────────── */
  {
    id: "mongo",
    role: "companion",
    name: "Mongo",
    epithet: "Donut's velociraptor · royal steed of the Royal Court",
    species: "Velociraptor (Jurassic-Park-scale variant)",
    firstAppears: { b: 1, c: 45 },
    bio: [
      { text: "Hatched on Floor 2 from a reward-room egg. Started at 7 inches tall. Has grown considerably.",                                                                  reveal: { b: 1, c: 45 } },
      { text: "Bonded with Donut, not Carl. This is correct — Donut called dibs.",                                                                                              reveal: { b: 1, c: 45 } },
      { text: "Stomach is a mystery of dungeon biology. He has consumed items that should not be consumable and regurgitated items that should not have survived the trip.",   reveal: { b: 2, c: 1 } },
      { text: "Once swallowed a reincarnated Tummyacher whole. Then barfed it up. The Tummyacher was fine. Nobody else was fine.",                                              reveal: { b: 4, c: 1 } },
    ],
    class: [
      { name: "Dinosaur (no class selection for pets)", reveal: { b: 1, c: 45 } },
    ],
    stats: [
      { reveal: { b: 1, c: 45 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Pets in the dungeon don't receive a stat sheet the way crawlers do. Mongo levels through bond-XP shared with Donut." },
      { reveal: { b: 2, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 3: Mongo grows substantially; his bite is now a credible combat opener." },
      { reveal: { b: 5, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 6: enters the pet show. Loses to Garret (allegedly rigged). Combat performance is unaffected by competitive judging." },
      { reveal: { b: 7, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 9 Faction Wars: Mongo has become a credible heavy-mounted shock unit when Donut rides him." },
    ],
    skills: [
      { name: "Bite / pounce",  desc: "Closes distance, removes a face. Often the opener.",                  reveal: { b: 2, c: 1 } },
      { name: "SKREEE",         desc: "Communication. Combat shrieking. Joy. All-purpose.",                  reveal: { b: 1, c: 45 } },
      { name: "Garbage disposal", desc: "Eats anything; will eat it again after throwing it up.",            reveal: { b: 2, c: 1 } },
    ],
    gear: [
      { name: "Bonded-pet collar",   desc: "Standard issue. Marks Donut as his crawler.",  reveal: { b: 1, c: 45 } },
      { name: "Combat saddle",       desc: "Eventually fitted so Donut can ride him into a fight. Practical and absolutely ridiculous.", reveal: { b: 2, c: 30 } },
    ],
    quirks: [
      { text: "Loud, hungry, single-minded affection. He adores Donut with the uncomplicated devotion of a creature whose brain is 90% appetite.", reveal: { b: 1, c: 45 } },
      { text: "Was ROBBED at the Floor 6 pet show. Donut will die on this hill. She will kill on this hill.",                                       reveal: { b: 5, c: 1 } },
    ],
  },

  /* ──────────────────────────────── Mordecai ──────────────────────────────── */
  {
    id: "mordecai",
    role: "npc",
    name: "Mordecai",
    epithet: "Game guide · former crawler · perpetually exasperated",
    species: "Kua-tin (aquatic alien race, shapeshifter)",
    firstAppears: { b: 1, c: 2 },
    bio: [
      { text: "A kua-tin who once crawled himself — reached Floor 11 in a previous season of Dungeon Crawler World before his run ended.",                                  reveal: { b: 1, c: 2 } },
      { text: "Operates a tutorial guild on Floor 1. Carl and Donut are assigned to him, which he experiences as a personal disaster.",                                      reveal: { b: 1, c: 2 } },
      { text: "Shapeshifts forms by floor — appears as a rat-like bugaboo on Floor 2, among other forms.",                                                                   reveal: { b: 1, c: 50 } },
      { text: "Mongo once crapped in Mordecai's mother's ashes. His response: 'This is so not worth it. Not worth it at all.' He stayed anyway. He always stays.",           reveal: { b: 2, c: 1 } },
      { text: "Later becomes Donut's manager as well as Carl's guide.",                                                                                                      reveal: { b: 2, c: 5 } },
    ],
    class: [
      { name: "Former Crawler (Floor 11)", reveal: { b: 1, c: 4 } },
    ],
    stats: [
      { reveal: { b: 1, c: 4 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "NPC game guide. Mordecai isn't on the leaderboard, but he reached Floor 11 in a previous season — implying serious power even now." },
      { reveal: { b: 2, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Becomes Donut's manager in addition to Carl's guide. Workload increasing; patience decreasing." },
      { reveal: { b: 5, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "By the Butcher's Masquerade arc he has resigned himself to Donut casting spells by singing. Stats are not really the metric here." },
    ],
    skills: [
      { name: "Shapeshifting",      desc: "Kua-tin racial. Different forms for different floors and tasks.",                          reveal: { b: 1, c: 50 } },
      { name: "Alchemy knowledge",  desc: "Surprisingly deep. Useful for potions, antidotes, and reading the system mechanics.",     reveal: { b: 2, c: 6 } },
      { name: "Meta knowledge",      desc: "Decades of context on Borant, sponsors, faction politics. Explains the rules of the show itself.", reveal: { b: 2, c: 3 } },
    ],
    gear: [],
    quirks: [
      { text: "Patience is a finite resource Carl and Donut deplete daily.",                                                                                       reveal: { b: 1, c: 4 } },
      { text: "Will hang up if you waste his time. Will always answer when it matters.",                                                                            reveal: { b: 2, c: 4 } },
    ],
  },

  /* ──────────────────────────────── Katia Grimmsdottir ──────────────────────────────── */
  {
    id: "katia",
    role: "crawler",
    name: "Katia Grimmsdottir",
    epithet: "Icelandic art professor · 'Grim' in her crawler ID",
    species: "Doppelgänger (race selected later)",
    firstAppears: { b: 1, c: 20 },
    bio: [
      { text: "Former art professor from Iceland. Encountered by Carl and Donut during the chaos of the early floors.",                                                      reveal: { b: 2, c: 1 } },
      { text: "Persuaded by her game guide Bannon to pick the Monster Truck Driver class and Doppelgänger race.",                                                            reveal: { b: 2, c: 10 } },
      { text: "Becomes one of the few people Carl trusts without reservation.",                                                                                              reveal: { b: 3, c: 1 } },
    ],
    class: [
      { name: "Monster Truck Driver",
        note: "A momentum-based tank class with a constitution buff. Joined to her Doppelgänger race, she becomes a moving wall that can also rearrange its own shape.",
        reveal: { b: 2, c: 10 } },
      { name: "Race: Doppelgänger",
        note: "Lets Katia reshape her body and equipped gear like clay into any form of equal mass.",
        reveal: { b: 2, c: 10 } },
    ],
    stats: [
      { reveal: { b: 1, c: 20 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Pre-Floor-3. No class picked yet. Tutorial-tier crawler." },
      { reveal: { b: 2, c: 10 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Picks Monster Truck Driver (Doppelgänger race) on Floor 3. Momentum-based CON buff — she gets tougher the faster she moves." },
      { reveal: { b: 3, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Iron Tangle. Mass-shaping starts being a serious tactical asset." },
      { reveal: { b: 5, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Hunting Grounds. One of the few crawlers Carl trusts without reservation." },
      { reveal: { b: 7, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 9 Faction Wars. Stats not on the wiki, but she's by now a tier-1 problem for anyone she charges." },
    ],
    skills: [
      { name: "Mass-shaping",      desc: "Reshape body and gear into any form of equal mass.",                                  reveal: { b: 2, c: 15 } },
      { name: "Momentum tanking",  desc: "Constitution scales with kinetic energy; she gets tougher the faster she's moving.",  reveal: { b: 2, c: 20 } },
    ],
    gear: [
      { name: "Equipped gear (mass-bound)", desc: "Whatever she's wearing becomes part of her reshape pool. Loadout details vary by what she just reshaped through.", reveal: { b: 2, c: 15 } },
    ],
    quirks: [
      { text: "Quieter than the rest of the party by a wide margin. Tougher than any of them by a wider margin.", reveal: { b: 3, c: 1 } },
    ],
  },

  /* ──────────────────────────────── Samantha / Psamathe ──────────────────────────────── */
  {
    id: "samantha",
    role: "companion",
    name: "Samantha (Psamathe)",
    epithet: "Banished demi-goddess of Unrequited Love — in a sex-doll head",
    species: "Lesser deity, currently a decapitated Lika sex-doll head",
    firstAppears: { b: 4, c: 1 },
    bio: [
      { text: "Psamathe, a banished lesser deity of Unrequited Love, now inhabits the severed head of a Lika sex doll. The System AI acknowledges that this is a lot.",                  reveal: { b: 4, c: 1 } },
      { text: "Joins the party on Floor 5 and travels with Carl from there.",                                                                                                            reveal: { b: 4, c: 1 } },
    ],
    class: [],
    stats: [
      { reveal: { b: 4, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Banished and reduced. She's a head. The traditional six-stat sheet doesn't really apply." },
      { reveal: { b: 5, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 6: divine remnants still useful for knowledge and certain magics, even in this condition." },
      { reveal: { b: 7, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Faction Wars era. Travels with Carl; relevance to the plot exceeds her physical capacity by a wide margin." },
    ],
    skills: [
      { name: "Divine remnants",  desc: "Some of her former godhood still works — knowledge, certain magics — but in a deeply diminished state.", reveal: { b: 4, c: 4 } },
    ],
    gear: [
      { name: "Her own head",     desc: "She is the head. Has to be carried around. The party takes turns.", reveal: { b: 4, c: 1 } },
    ],
    quirks: [
      { text: "Demi-divinity in the world's least dignified container. She has Opinions.", reveal: { b: 4, c: 4 } },
    ],
  },

  /* ──────────────────────────────── Imani ──────────────────────────────── */
  {
    id: "imani",
    role: "crawler",
    name: "Imani",
    epithet: "Guildmaster of Safehome Yolanda · Meadow Lark party",
    species: "Obsidian Butterfly (race selected on Floor 3)",
    firstAppears: { b: 2, c: 1 },
    bio: [
      { text: "Before the Transformation: a caregiver at Meadow Lark Elder Care Facility in Wenatchee, WA.",                            reveal: { b: 2, c: 1 } },
      { text: "Member of the Meadow Lark party and guildmaster of Safehome Yolanda — one of Carl and Donut's most trusted allies.",     reveal: { b: 3, c: 1 } },
    ],
    class: [
      { name: "Race: Obsidian Butterfly",
        note: "Selected on Floor 3. Grants flight.",
        reveal: { b: 2, c: 5 } },
      { name: "Fire Spiritualist",
        note: "Support / healer class capable of imparting buffs with her wings.",
        reveal: { b: 2, c: 5 } },
    ],
    stats: [
      { reveal: { b: 2, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "First seen on the Over City. Pre-class allocation." },
      { reveal: { b: 2, c: 5 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 3: picks Fire Spiritualist + Obsidian Butterfly race. Wing-based buff caster; allocation prioritises support stats." },
      { reveal: { b: 3, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Becomes guildmaster of Safehome Yolanda. Coordinates a whole alliance, not just her party." },
      { reveal: { b: 5, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Hunting Grounds: critical ally in the survival logistics of multiple parties at once." },
    ],
    skills: [
      { name: "Flight (winged)",  desc: "Obsidian Butterfly racial. Lets her reposition mid-fight and bypass terrain.", reveal: { b: 2, c: 5 } },
      { name: "Healing & buffs",  desc: "Wings impart support magic — keeps her group alive in long engagements.",      reveal: { b: 2, c: 5 } },
    ],
    gear: [],
    quirks: [
      { text: "Quiet and devoutly religious. Soft-spoken until protecting someone — at which point she becomes whatever is required.", reveal: { b: 3, c: 1 } },
    ],
  },

  /* ──────────────────────────────── Bautista ──────────────────────────────── */
  {
    id: "bautista",
    role: "crawler",
    name: "Daniel Bautista",
    epithet: "Swashbuckler · entered the dungeon with sisters and cousins",
    species: "Tigran (race selected, later regretted)",
    firstAppears: { b: 3, c: 1 },
    bio: [
      { text: "Of Asian descent (possibly Filipino). Enters the dungeon with his sisters and cousins, several of whom survive into later floors.",  reveal: { b: 3, c: 1 } },
      { text: "Picks the Tigran race. Later admits he regrets it.",                                                                                  reveal: { b: 3, c: 10 } },
    ],
    class: [
      { name: "Swashbuckler",
        note: "Bonus when fighting alongside other Swashbucklers — Bautista builds a small cooperating party around the synergy.",
        reveal: { b: 3, c: 10 } },
    ],
    stats: [
      { reveal: { b: 3, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "First appears on the Iron Tangle. Tigran race; class still locked." },
      { reveal: { b: 3, c: 10 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Picks Swashbuckler. Same-class synergy means his pack of relatives builds around the bonus." },
      { reveal: { b: 5, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor 6: thousand-beanie-baby pet army via the Tame spell is fully operational." },
    ],
    skills: [
      { name: "Tame",  desc: "Pacifies / dominates target. Bautista uses it on his less cooperative beanie babies.", reveal: { b: 3, c: 12 } },
    ],
    gear: [
      { name: "Roughly a thousand beanie babies",
        desc: "Used as combat pets via the Tame spell. Yes, really.",
        reveal: { b: 3, c: 12 } },
    ],
    quirks: [
      { text: "The beanie-baby thing is not a bit. He has a thousand. He uses them.", reveal: { b: 3, c: 12 } },
    ],
  },

  /* ──────────────────────────────── Lucia Mar ──────────────────────────────── */
  {
    id: "lucia",
    role: "crawler",
    name: "Lucia Mar",
    epithet: "Child crawler · Royal Court (from Book 5) · terrifying",
    species: "Earth crawler",
    firstAppears: { b: 4, c: 1 },
    bio: [
      { text: "A young crawler with only a partial grip on reality. Talks to herself and imagines insults that weren't spoken.",     reveal: { b: 4, c: 1 } },
      { text: "Joins the Royal Court of Princess Donut in Book 5 — Donut personally approves her admission as a 'high honour.'",     reveal: { b: 5, c: 1 } },
      { text: "Ranks near the very top of the leaderboard for most of the middle books.",                                            reveal: { b: 5, c: 30 } },
    ],
    class: [],
    stats: [
      { reveal: { b: 4, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "First sighting. Her class isn't on-page yet, but the damage she does suggests she's already specced into reflection." },
      { reveal: { b: 5, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Joins the Royal Court. The detachment with which she kills is more dangerous than any single stat." },
      { reveal: { b: 7, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Faction Wars-era. A top-ranked leaderboard fixture." },
    ],
    skills: [
      { name: "Damage reflection",  desc: "Powerful reflexive damage on attackers. Among the reasons engaging her in melee is a mistake.", reveal: { b: 4, c: 30 } },
    ],
    gear: [],
    quirks: [
      { text: "Kills casually. The detachment is the most disturbing part.",                                                  reveal: { b: 4, c: 1 } },
      { text: "Loyal to Donut once admitted to the Court; the rest of the alliance is, at best, conditional.",                reveal: { b: 5, c: 10 } },
    ],
  },

  /* ──────────────────────────────── Hekla ──────────────────────────────── */
  {
    id: "hekla",
    role: "crawler",
    name: "Hekla",
    epithet: "Antagonist crawler · Earther faction",
    species: "Earth crawler (Iceland)",
    firstAppears: { b: 5, c: 1 },
    bio: [
      { text: "Plays a long game against Carl and Donut — tries to bait Carl into attacking first so she can retaliate inside the rules.", reveal: { b: 5, c: 30 } },
      { text: "Carl picks her plan apart and reacts calmly; the manoeuvre ends with Hekla's own death rather than Carl's.",                reveal: { b: 5, c: 50 } },
    ],
    class: [],
    stats: [
      { reveal: { b: 5, c: 1 },  str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Hunting Grounds-era antagonist. High enough on the leaderboard to plausibly threaten Carl in single combat — until she actually tries." },
      { reveal: { b: 5, c: 50 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Plan goes wrong. Stats no longer applicable." },
    ],
    skills: [],
    gear: [],
    quirks: [
      { text: "Confident, methodical, and ultimately too clever by half.", reveal: { b: 5, c: 50 } },
    ],
  },

  /* ──────────────────────────────── Prepotente ──────────────────────────────── */
  {
    id: "prepotente",
    role: "crawler",
    name: "Prepotente",
    epithet: "Talking goat · sometime antagonist · 'best friend' of Carl (in his own head)",
    species: "Sapient goat (later a bipedal goat-humanoid)",
    firstAppears: { b: 3, c: 1 },
    bio: [
      { text: "Bursts onto the scene in Book 3 as a haughty, nasally-accented minor antagonist.",                                                                          reveal: { b: 3, c: 1 } },
      { text: "By Book 5, re-emerges as a bipedal goat-humanoid 'profane crawler' covered in satanic tattoos. Has decided that Carl is his best friend. Carl does not know.", reveal: { b: 5, c: 1 } },
      { text: "Exploits a weakness in the Floor-7 starting room with sponsor-supplied items, causing the entire floor to crumble to dust and dumping every crawler into the next stairwell.", reveal: { b: 6, c: 30 } },
    ],
    class: [],
    stats: [
      { reveal: { b: 3, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Floor-3 antagonist. Goat-shaped at this point. More annoying than dangerous." },
      { reveal: { b: 5, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Re-emerges as a bipedal goat-humanoid 'profane crawler' covered in satanic tattoos. Now genuinely dangerous." },
      { reveal: { b: 6, c: 30 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Breaks Floor 7 in act one. The kind of stat sheet you only get from sponsorship rather than discipline." },
    ],
    skills: [],
    gear: [],
    quirks: [
      { text: "How does a goat break a floor? By being Prepotente.", reveal: { b: 6, c: 30 } },
    ],
  },

  /* ──────────────────────────────── Zev (NPC) ──────────────────────────────── */
  {
    id: "zev",
    role: "npc",
    name: "Zev",
    epithet: "Borant Corporation PR agent assigned to Carl and Donut",
    species: "Borant employee",
    firstAppears: { b: 2, c: 1 },
    bio: [
      { text: "Carl and Donut's official Borant PR liaison. Manages sponsors, public appearances, and merchandising; serves a different master than Mordecai.",  reveal: { b: 2, c: 1 } },
      { text: "Working relationship with Mordecai is complicated by the fact that they answer to different masters with different goals.",                       reveal: { b: 3, c: 1 } },
    ],
    class: [],
    stats: [
      { reveal: { b: 2, c: 1 }, str: null, con: null, dex: null, int: null, wis: null, cha: null,
        note: "Borant PR agent, not a crawler. The combat-stat sheet doesn't apply; her metric is sponsorship dollars and brand safety." },
    ],
    skills: [],
    gear: [],
    quirks: [],
  },
];
