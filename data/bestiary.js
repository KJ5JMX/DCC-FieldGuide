/* Bestiary — monsters, mobs, and notable NPC creatures.

   Required fields:
     name    string        creature / NPC name
     type    string        short classification ("Common mob", "Boss", "Faction NPC", etc.)
     floor   int | string  floor number, or "—" / "all" for non-floor-specific
     note    string        one-sentence sighting note, no foreshadowing past reveal
     reveal  {b,c}         book + chapter when first seen on-page
*/
window.DCC = window.DCC || {};
window.DCC.bestiary = [

  /* ─── Floor 1 ─── */
  { name: "Goblin",                       type: "Common mob",          floor: 1, note: "Floor-1 starter trash. Lethal in groups, embarrassing solo. Carl's first kill is one of these, stomped barefoot.", reveal: { b: 1, c: 2 } },
  { name: "Hobgoblin",                    type: "Mini-boss flavour",   floor: 1, note: "Carries serious gear, including the oversized revolver Carl ends up with.",                                          reveal: { b: 1, c: 8 } },
  { name: "Kobold (merchants & mobs)",    type: "NPC + mob",           floor: 1, note: "Some are saferoom proprietors, some are out for blood. The dungeon doesn't label them on sight.",                    reveal: { b: 1, c: 4 } },
  { name: "Cockroach mob (sapient)",      type: "Faction NPC",         floor: 1, note: "A loyal, filthy sapient mob faction that adopts Carl. They outnumber every other Floor-1 species combined.",         reveal: { b: 1, c: 10 } },
  { name: "Ralph",                        type: "Named mob",           floor: 1, note: "An enemy Carl crushes with one stomp. The entire dungeon groans on cue.",                                            reveal: { b: 1, c: 14 } },
  { name: "Bopca (saferoom proprietor)",  type: "Shopkeeper NPC",      floor: 1, note: "Runs the saferoom shop, class selection, and emotional damage. Has Opinions.",                                       reveal: { b: 1, c: 3 } },

  /* ─── Floor 2 ─── */
  { name: "Bugaboo",                      type: "Common mob",          floor: 2, note: "Rat-like creatures unique to Floor 2. Mordecai's Floor-2 shapeshift form takes after them.",                         reveal: { b: 1, c: 52 } },
  { name: "Reward-room hatchlings",       type: "Pet egg pool",        floor: 2, note: "Where Donut bonds Mongo. Hatch-ling raptors start at 7 inches.",                                                     reveal: { b: 1, c: 50 } },

  /* ─── Floor 3 — Over City ─── */
  { name: "Friendly village NPCs",        type: "Faction NPC",         floor: 3, note: "The descendants of the survivors of Scolopendra's Cataclysm. Live in scattered villages; trade and politick.",       reveal: { b: 2, c: 6 } },
  { name: "Ruined-city mobs",             type: "Common mob",          floor: 3, note: "Hostile creatures that populate the abandoned urban zones outside the friendly villages.",                          reveal: { b: 2, c: 10 } },
  { name: "Prepotente",                   type: "Named antagonist",    floor: 3, note: "A haughty, nasally-accented talking goat. Minor annoyance on Floor 3. Reappears very differently later.",            reveal: { b: 3, c: 1 } },
  { name: "Scolopendra",                  type: "Mythic entity",       floor: 3, note: "The volcano-base entity whose nine-tier 'Cataclysm' destroyed the city above. Heard about more than seen.",          reveal: { b: 2, c: 14 } },

  /* ─── Floor 4 — Iron Tangle ─── */
  { name: "Brain worm",                   type: "Parasite",            floor: 4, note: "Embeds in the host; controls actions. Sleeper-car infestations are common; getting on the wrong train is dangerous.", reveal: { b: 3, c: 18 } },
  { name: "Train-line mobs (per colour)", type: "Common mob",          floor: 4, note: "Each colour-coded line carries its own mob composition. Boarding mob to be expected at most stops.",                 reveal: { b: 3, c: 6 } },
  { name: "Transfer-station ambushers",   type: "Mid-tier mob",        floor: 4, note: "Mobs that camp at line transfers — high-value chokepoints, high-value loot.",                                         reveal: { b: 3, c: 12 } },

  /* ─── Floor 5 — Bubbles ─── */
  { name: "Frenzied gerbils (wave mob)",  type: "Endless-wave swarm",  floor: 5, note: "The AI sends an unlimited wave when Carl refuses to stomp them. He eventually crushes fifty.",                       reveal: { b: 4, c: 30 } },
  { name: "Bubble shark",                 type: "Sea-castle mob",      floor: 5, note: "Hunts in the submerged quadrants. Donut, regrettably, encounters them at close quarters.",                            reveal: { b: 4, c: 8 } },
  { name: "Land-castle garrison",         type: "Bosses (per bubble)", floor: 5, note: "Each Land castle has its own boss. Every bubble's roster is different.",                                              reveal: { b: 4, c: 4 } },

  /* ─── Floor 6 — Hunting Grounds ─── */
  { name: "Hunters (faction)",            type: "Antagonist faction",  floor: 6, note: "Trapped in Zockau for the first 30 hours, then released to pursue crawlers across the entire floor.",                reveal: { b: 5, c: 1 } },
  { name: "Garret (pet show winner)",     type: "Named NPC pet",       floor: 6, note: "Owned by Tserendolgor. Beat Mongo at the Floor-6 pet show. Donut maintains this was a fix.",                          reveal: { b: 5, c: 20 } },
  { name: "Masquerade attendees",         type: "High-society NPCs",   floor: 6, note: "The Butcher's Masquerade is the floor's headline event; sponsors, executives, and crawler-celebrities all attend.",  reveal: { b: 5, c: 25 } },

  /* ─── Floor 7 — collapsed early ─── */
  { name: "Glass-tunnel mobs (theoretical)", type: "Race-course mob",  floor: 7, note: "Would have populated the race course. Prepotente collapses the floor before they meaningfully appear.",              reveal: { b: 6, c: 1 } },

  /* ─── Floor 8 — Earth Replica + card battles ─── */
  { name: "Alpha Carl",                   type: "Card-deck creature",  floor: 8, note: "A card version of Carl with better hair and a cooler voice. Carl loathes him. Alpha Carl does not care.",            reveal: { b: 6, c: 20 } },
  { name: "Raul the crab",                type: "Card-deck creature",  floor: 8, note: "In Donut's battle deck. Crab. Plays well.",                                                                            reveal: { b: 6, c: 22 } },
  { name: "Terrifying giant cat",         type: "Card-deck creature",  floor: 8, note: "Earns Donut's grudging respect (which she will deny). In her deck.",                                                  reveal: { b: 6, c: 22 } },
  { name: "Lazarus (Uzi Jesus + Asojano)", type: "Card-deck composite", floor: 8, note: "A merged entity in Donut's deck. Genuinely as alarming as the name suggests.",                                        reveal: { b: 6, c: 30 } },

  /* ─── Floor 9 — Faction Wars ─── */
  { name: "Sponsored-faction soldiers",   type: "Faction army",        floor: 9, note: "Nine sponsored factions. Each fields its own composition and tactics. Thirty days of war.",                          reveal: { b: 7, c: 1 } },
  { name: "NPC 10th faction",             type: "Unprecedented faction", floor: 9, note: "Dungeon NPCs assemble into their own faction for the first time in the show's history.",                            reveal: { b: 7, c: 10 } },
  { name: "Castle Larracos garrison",     type: "Boss garrison",       floor: 9, note: "Defends the central castle that's the whole prize. Holds out grimly.",                                                reveal: { b: 7, c: 6 } },

  /* ─── Misc / Cross-floor ─── */
  { name: "Tummyacher (any floor)",       type: "Recurring named mob", floor: "—", note: "A creature that, on at least one occasion, Mongo swallows whole and then regurgitates. The Tummyacher was fine.", reveal: { b: 4, c: 1 } },
];
