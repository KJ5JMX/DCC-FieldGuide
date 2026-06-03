/* Floors of the World Dungeon — 18 total in canon. One entry per floor.

   Required fields:
     n             int        floor number (1-indexed)
     name          string     floor's in-canon name
     biome         string     one-paragraph mood/biome description
     firstAppears  {b,c}      when the floor itself is first revealed on-page
     locations     [ {name, desc, x, y, type, reveal: {b,c}} ]
                              x,y are coordinates on a 100×50 viewBox the map
                              renderer uses. type is one of:
                                spawn      — party's entry point
                                saferoom   — Bopca-run rest stop
                                shop       — vendor / apothecary
                                npc        — friendly named character
                                city       — settlement / faction stronghold
                                ruins      — abandoned / hostile zone
                                boss       — boss arena / mini-boss site
                                event      — set-piece, contest, ceremony
                                mythic     — rumoured / legendary / fogged
                                stairwell  — drop to next floor
                                exit       — multi-exit / portal cluster
     path          [ {loc, reveal: {b,c}} ]
                              Ordered list of location names the party visits.
                              Renderer draws a dashed System-blue line through
                              points whose reveal has fired so far.

   Optional:
     placeholder   bool       if true, floor is locked / fogged in UI

   Sources: dungeon-crawler-carl.fandom.com and crawlerscookbook.com.
*/
window.DCC = window.DCC || {};
window.DCC.floors = [

  /* ─────────── Floor 1: Tutorial Grid ─────────── */
  {
    n: 1,
    name: "The First Floor (Tutorial)",
    biome: "A giant square grid of halls and tunnels, each square holding four neighbourhoods with their own area-specific mobs and bosses. Safe rooms appear every few miles as fast-food restaurants and rest areas teleported from Earth's surface — a Peruvian Taco Bell, an Alabama Waffle House, a DMV waiting room. The dungeon's most lethal tutorial.",
    firstAppears: { b: 1, c: 1 },
    locations: [
      { name: "Carl's start point",         desc: "A Seattle apartment that became a dungeon door at 2:23 AM Pacific on January 3rd.",     x: 12, y: 12, type: "spawn",     reveal: { b: 1, c: 1 } },
      { name: "Mordecai's tutorial guild",  desc: "Where Carl and Donut are assigned a guide. Mordecai doesn't open the door fast enough.", x: 30, y: 22, type: "npc",       reveal: { b: 1, c: 2 } },
      { name: "Peruvian Taco Bell saferoom", desc: "Class picks, gear, healing. Smells like a Peruvian Taco Bell.",                          x: 50, y: 30, type: "saferoom",  reveal: { b: 1, c: 4 } },
      { name: "Hobgoblin hold-out",         desc: "Where a Hobgoblin hands over (involuntarily) his oversized revolver.",                    x: 25, y: 40, type: "boss",      reveal: { b: 1, c: 8 } },
      { name: "Cockroach warren",           desc: "The mob faction that adopts Carl. Filthy, loyal, and outnumbers the floor.",              x: 70, y: 35, type: "city",      reveal: { b: 1, c: 10 } },
      { name: "Alabama Waffle House",       desc: "Saferoom #2. Hash browns are infinite. So are the staff's questions.",                    x: 80, y: 20, type: "saferoom",  reveal: { b: 1, c: 14 } },
      { name: "Floor-1 stairwell",          desc: "Drops crawlers to the second tutorial level.",                                            x: 92, y: 40, type: "stairwell", reveal: { b: 1, c: 45 } },
    ],
    path: [
      { loc: "Carl's start point",         reveal: { b: 1, c: 1 } },
      { loc: "Mordecai's tutorial guild",  reveal: { b: 1, c: 2 } },
      { loc: "Peruvian Taco Bell saferoom", reveal: { b: 1, c: 4 } },
      { loc: "Hobgoblin hold-out",         reveal: { b: 1, c: 8 } },
      { loc: "Cockroach warren",           reveal: { b: 1, c: 10 } },
      { loc: "Alabama Waffle House",       reveal: { b: 1, c: 14 } },
      { loc: "Floor-1 stairwell",          reveal: { b: 1, c: 45 } },
    ],
  },

  /* ─────────── Floor 2: Final tutorial ─────────── */
  {
    n: 2,
    name: "The Second Floor (Final Tutorial)",
    biome: "Another grid-like network of passages and tunnels, but split into unconnected regional sections — crawlers from China and the USA literally cannot meet inside the dungeon here. The last tutorial floor before classes and races are picked.",
    firstAppears: { b: 1, c: 50 },
    locations: [
      { name: "Regional spawn (Seattle group)", desc: "Carl and Donut spawn here; the Chinese-language map is a region away.",            x: 15, y: 25, type: "spawn",     reveal: { b: 1, c: 50 } },
      { name: "Bugaboo lairs",                  desc: "Floor 2's signature mob; Mordecai shapeshifts into a bugaboo-like form on this floor.", x: 38, y: 38, type: "boss",      reveal: { b: 1, c: 52 } },
      { name: "Pet-bond reward room",           desc: "Where Donut adopts Mongo from his hatching egg, just before the floor collapses.",  x: 60, y: 18, type: "event",     reveal: { b: 1, c: 52 } },
      { name: "Stairwell to Floor 3",           desc: "End-of-tutorial transition; the show officially goes live next floor.",            x: 88, y: 35, type: "stairwell", reveal: { b: 1, c: 53 } },
    ],
    path: [
      { loc: "Regional spawn (Seattle group)", reveal: { b: 1, c: 50 } },
      { loc: "Bugaboo lairs",                  reveal: { b: 1, c: 52 } },
      { loc: "Pet-bond reward room",           reveal: { b: 1, c: 52 } },
      { loc: "Stairwell to Floor 3",           reveal: { b: 1, c: 53 } },
    ],
  },

  /* ─────────── Floor 3: The Over City ─────────── */
  {
    n: 3,
    name: "The Over City",
    biome: "Roughly 300,000 km² of villages threaded through vast abandoned urban ruins. Presented as outdoors, but the whole floor exists inside a dormant volcano. According to in-universe myth, a monstrous entity called Scolopendra at the volcano's base released a nine-tier attack — the Cataclysm — that ended the city above; the survivors' descendants populate the villages and the ruins crawl with hostile mobs.",
    firstAppears: { b: 2, c: 1 },
    locations: [
      { name: "Class / race selection", desc: "Floor 3 is where Carl picks Primal/Compensated Anarchist and Donut picks Former Child Actor.", x: 25, y: 15, type: "event",     reveal: { b: 2, c: 1 } },
      { name: "Allied villages",        desc: "Friendly NPC settlements scattered through the floor; sponsors operate out of these.",         x: 50, y: 28, type: "city",      reveal: { b: 2, c: 6 } },
      { name: "Hostile ruins",          desc: "Crumbling urban zones overrun by mob types unique to the floor.",                               x: 70, y: 40, type: "ruins",     reveal: { b: 2, c: 10 } },
      { name: "Scolopendra's pit",      desc: "At the volcano's base, deep below the city. Subject of every legend on the floor.",             x: 50, y: 45, type: "mythic",    reveal: { b: 2, c: 14 } },
      { name: "Floor-3 stairwell",      desc: "Drops crawlers into the Iron Tangle's outer rings.",                                             x: 88, y: 15, type: "stairwell", reveal: { b: 2, c: 45 } },
    ],
    path: [
      { loc: "Class / race selection", reveal: { b: 2, c: 1 } },
      { loc: "Allied villages",        reveal: { b: 2, c: 6 } },
      { loc: "Hostile ruins",          reveal: { b: 2, c: 10 } },
      { loc: "Floor-3 stairwell",      reveal: { b: 2, c: 45 } },
    ],
  },

  /* ─────────── Floor 4: The Iron Tangle ─────────── */
  {
    n: 4,
    name: "The Iron Tangle",
    biome: "Thousands of interconnected subway tunnels, each with its own colour designation and one or more trains running in a loop. Imagine a target with 436 concentric rings — each ring is a station number. Ring 10 is the Trainyard ring; from there colour-coded trains travel inward, and ring 436 is the bullseye in the centre. Transfer stations let crawlers jump between lines.",
    firstAppears: { b: 3, c: 1 },
    locations: [
      { name: "Outer ring boarding (Ring 1)", desc: "Where most crawlers spawn onto the floor.",                                     x: 12, y: 25, type: "spawn",     reveal: { b: 3, c: 1 } },
      { name: "Ring 10 — the Trainyards",     desc: "Multiple train yards. Where colour-coded trains start their inward runs.",      x: 28, y: 25, type: "city",      reveal: { b: 3, c: 6 } },
      { name: "Transfer stations",            desc: "Jump points between colour lines. Critical and often contested.",              x: 42, y: 38, type: "npc",       reveal: { b: 3, c: 12 } },
      { name: "Brain-worm sleeper cars",      desc: "Cars overrun with cerebral parasites. Easy to board, hard to leave.",          x: 60, y: 14, type: "boss",      reveal: { b: 3, c: 18 } },
      { name: "Ring 436 — the bullseye",      desc: "Floor's centre; the inward end of the entire transit pattern.",                x: 50, y: 25, type: "event",     reveal: { b: 3, c: 40 } },
      { name: "Floor-4 stairwell",            desc: "Reached at the centre; exits to the Bubbles.",                                  x: 88, y: 25, type: "stairwell", reveal: { b: 3, c: 55 } },
    ],
    path: [
      { loc: "Outer ring boarding (Ring 1)", reveal: { b: 3, c: 1 } },
      { loc: "Ring 10 — the Trainyards",     reveal: { b: 3, c: 6 } },
      { loc: "Transfer stations",            reveal: { b: 3, c: 12 } },
      { loc: "Brain-worm sleeper cars",      reveal: { b: 3, c: 18 } },
      { loc: "Ring 436 — the bullseye",      reveal: { b: 3, c: 40 } },
      { loc: "Floor-4 stairwell",            reveal: { b: 3, c: 55 } },
    ],
  },

  /* ─────────── Floor 5: The Bubbles ─────────── */
  {
    n: 5,
    name: "The Bubbles",
    biome: "Over 4,000 castles, each containing a single stairwell. Every bubble is a self-contained world divided into four quadrants — Land, Sea, Air, and Subterranean. Each quadrant houses its own castle. For the bubble's stairwell to open, all four castles must fall. Carl ends up leading roughly 150 under-levelled crawlers across one such bubble in fifteen days.",
    firstAppears: { b: 4, c: 1 },
    locations: [
      { name: "Land castle",         desc: "Surface quadrant; where most ground-bound crawlers approach first.",                    x: 25, y: 38, type: "boss",      reveal: { b: 4, c: 2 } },
      { name: "Sea castle",          desc: "Submerged quadrant. Donut goes in the water here. She has not forgiven Carl for it.",   x: 75, y: 38, type: "boss",      reveal: { b: 4, c: 8 } },
      { name: "Air castle",          desc: "Sky quadrant; reachable only by flight or vertical engineering.",                       x: 25, y: 12, type: "boss",      reveal: { b: 4, c: 18 } },
      { name: "Subterranean castle", desc: "Deep-tunnel quadrant; usually the last one taken because it's the slowest to reach.",   x: 75, y: 12, type: "boss",      reveal: { b: 4, c: 30 } },
      { name: "Central stairwell",   desc: "Sealed until all four castles in the bubble fall.",                                     x: 50, y: 25, type: "stairwell", reveal: { b: 4, c: 50 } },
    ],
    path: [
      { loc: "Land castle",         reveal: { b: 4, c: 2 } },
      { loc: "Sea castle",          reveal: { b: 4, c: 8 } },
      { loc: "Air castle",          reveal: { b: 4, c: 18 } },
      { loc: "Subterranean castle", reveal: { b: 4, c: 30 } },
      { loc: "Central stairwell",   reveal: { b: 4, c: 50 } },
    ],
  },

  /* ─────────── Floor 6: The Hunting Grounds ─────────── */
  {
    n: 6,
    name: "The Hunting Grounds",
    biome: "The floor opens with a 30-hour grace period during which the hunters are trapped inside the city of Zockau. Once it expires, hunters can leave and pursue crawlers. There are 2,344 different exits leading down to the seventh floor — getting out is the whole game. The Butcher's Masquerade event runs on this floor, and class specialisations (like Carl's Agent Provocateur) are unlocked here.",
    firstAppears: { b: 5, c: 1 },
    locations: [
      { name: "Zockau (hunters' staging city)", desc: "Hunters are quarantined here for the first 30 hours. The countdown is the floor.",  x: 25, y: 22, type: "city",      reveal: { b: 5, c: 1 } },
      { name: "Class-spec halls",               desc: "Where Carl picks up Agent Provocateur.",                                            x: 40, y: 12, type: "event",     reveal: { b: 5, c: 5 } },
      { name: "Pet show grounds",               desc: "Mongo loses to Garret (owned by Tserendolgor). Donut files 214 complaints.",        x: 55, y: 8,  type: "event",     reveal: { b: 5, c: 20 } },
      { name: "Butcher's Masquerade hall",      desc: "The floor's headline event — a high-society celebrity gala where Donut headlines.", x: 72, y: 18, type: "event",     reveal: { b: 5, c: 25 } },
      { name: "Hunters' deployment zones",      desc: "Where hunters disperse after the grace period ends.",                                x: 55, y: 38, type: "boss",      reveal: { b: 5, c: 35 } },
      { name: "Exits to Floor 7 (×2,344)",      desc: "Scattered around the floor's perimeter; finding the right one is the goal.",       x: 88, y: 30, type: "exit",      reveal: { b: 5, c: 50 } },
    ],
    path: [
      { loc: "Zockau (hunters' staging city)", reveal: { b: 5, c: 1 } },
      { loc: "Class-spec halls",               reveal: { b: 5, c: 5 } },
      { loc: "Pet show grounds",               reveal: { b: 5, c: 20 } },
      { loc: "Butcher's Masquerade hall",      reveal: { b: 5, c: 25 } },
      { loc: "Hunters' deployment zones",      reveal: { b: 5, c: 35 } },
      { loc: "Exits to Floor 7 (×2,344)",      reveal: { b: 5, c: 50 } },
    ],
  },

  /* ─────────── Floor 7: Glass Tunnels (broken early) ─────────── */
  {
    n: 7,
    name: "Glass-Tunnel Race (collapsed)",
    biome: "Designed as a giant race through glassy tunnels. Prepotente — using sponsor-supplied items — exploits a structural weakness in the starting room, causing the entire floor to crumble to dust and dumping every crawler into the seventh-floor stairwell in preparation for Floor 8.",
    firstAppears: { b: 6, c: 1 },
    locations: [
      { name: "Starting chamber",            desc: "Where Prepotente cracks the floor open. The remainder of the level never happens.", x: 22, y: 25, type: "spawn",     reveal: { b: 6, c: 1 } },
      { name: "Glass tunnels (rumoured)",    desc: "The race course nobody ran. The floor was supposed to be a sprint.",                  x: 60, y: 30, type: "mythic",    reveal: { b: 6, c: 5 } },
      { name: "Forced descent into Floor 8", desc: "Falling dust dumps every crawler down. The next floor begins early.",                 x: 85, y: 35, type: "stairwell", reveal: { b: 6, c: 10 } },
    ],
    path: [
      { loc: "Starting chamber",            reveal: { b: 6, c: 1 } },
      { loc: "Forced descent into Floor 8", reveal: { b: 6, c: 10 } },
    ],
  },

  /* ─────────── Floor 8: Earth Replica + Deck Master ─────────── */
  {
    n: 8,
    name: "Earth Replica · Deck-Master Card Battles",
    biome: "A replica of Earth in the weeks before the Collapse. Crawlers pick a globe location to drop into; combat is mediated by a card-battle system with one party member acting as Deck Master. Donut volunteers — she was born for leadership positions.",
    firstAppears: { b: 6, c: 12 },
    locations: [
      { name: "Globe-selection chamber", desc: "Where you pick your landing point. Carl protests; Donut picks Cuba anyway.",             x: 22, y: 18, type: "event",     reveal: { b: 6, c: 12 } },
      { name: "El Capitolio, Havana",    desc: "Donut's pick. The party lands here. Whether it was the right call is 'unresolved.'",     x: 45, y: 28, type: "spawn",     reveal: { b: 6, c: 14 } },
      { name: "Card-battle arena",       desc: "Where Donut deck-masters using Alpha Carl, Raul, Lazarus, and assorted captured creatures.", x: 70, y: 25, type: "boss",      reveal: { b: 6, c: 20 } },
      { name: "Floor-8 stairwell",       desc: "Exits into the Faction Wars on Floor 9.",                                                 x: 88, y: 40, type: "stairwell", reveal: { b: 6, c: 55 } },
    ],
    path: [
      { loc: "Globe-selection chamber", reveal: { b: 6, c: 12 } },
      { loc: "El Capitolio, Havana",    reveal: { b: 6, c: 14 } },
      { loc: "Card-battle arena",       reveal: { b: 6, c: 20 } },
      { loc: "Floor-8 stairwell",       reveal: { b: 6, c: 55 } },
    ],
  },

  /* ─────────── Floor 9: Faction Wars ─────────── */
  {
    n: 9,
    name: "Faction Wars",
    biome: "A Dungeon Crawler World tradition: nine Syndicate-sponsored factions battle for thirty days to capture Castle Larracos at the centre of the map. This season is unprecedented — NPCs form a 10th faction for the first time in dungeon history. Carl's battle cry: 'Fuck the cheese sticks!'",
    firstAppears: { b: 7, c: 1 },
    locations: [
      { name: "Carl's command tent",       desc: "Where the plan 'so dangerous, so insane' is drafted, off-screen from his friends.",  x: 12, y: 12, type: "spawn",     reveal: { b: 7, c: 1 } },
      { name: "Sponsored faction camps (×9)", desc: "Team headquarters scattered around the perimeter — corporations, governments, all in.", x: 30, y: 8,  type: "boss",      reveal: { b: 7, c: 1 } },
      { name: "NPC 10th-faction redoubt",  desc: "Unprecedented in dungeon history: NPCs assemble into their own faction.",            x: 30, y: 42, type: "npc",       reveal: { b: 7, c: 10 } },
      { name: "Castle Larracos",           desc: "The objective. Hold it and you win the floor.",                                       x: 55, y: 25, type: "event",     reveal: { b: 7, c: 1 } },
      { name: "Floor-9 stairwell",         desc: "Reached only after Larracos is taken. Drops to Floor 10.",                            x: 88, y: 25, type: "stairwell", reveal: { b: 7, c: 55 } },
    ],
    path: [
      { loc: "Carl's command tent",      reveal: { b: 7, c: 1 } },
      { loc: "Sponsored faction camps (×9)", reveal: { b: 7, c: 6 } },
      { loc: "NPC 10th-faction redoubt", reveal: { b: 7, c: 10 } },
      { loc: "Castle Larracos",          reveal: { b: 7, c: 40 } },
      { loc: "Floor-9 stairwell",        reveal: { b: 7, c: 55 } },
    ],
  },

  /* ─────────── Floor 10+: Book 8 territory ─────────── */
  {
    n: 10,
    name: "Floor 10 (Book 8 territory)",
    biome: "Begins with Carl's 'so dangerous, so insane' plan that he won't even share with his friends. Details fan-curated as the book continues to be read; this is one to fill in carefully.",
    firstAppears: { b: 8, c: 1 },
    locations: [
      { name: "Floor-10 entry", desc: "Drop point at the end of the Faction Wars stairwell.", x: 20, y: 25, type: "spawn", reveal: { b: 8, c: 1 } },
    ],
    path: [
      { loc: "Floor-10 entry", reveal: { b: 8, c: 1 } },
    ],
  },

  /* ─────────── Floors 11–18: locked / unreached on-page ─────────── */
  { n: 11, name: "Floor 11 — locked", biome: "Mordecai reached this floor in his prior season. Otherwise unknown to current crawlers.", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
  { n: 12, name: "Floor 12 — locked", biome: "", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
  { n: 13, name: "Floor 13 — locked", biome: "", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
  { n: 14, name: "Floor 14 — locked", biome: "", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
  { n: 15, name: "Floor 15 — locked", biome: "", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
  { n: 16, name: "Floor 16 — locked", biome: "", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
  { n: 17, name: "Floor 17 — locked", biome: "", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
  { n: 18, name: "Floor 18 — locked", biome: "The deepest floor. Endgame, by definition.", firstAppears: { b: 8, c: 60 }, placeholder: true, locations: [], path: [] },
];
