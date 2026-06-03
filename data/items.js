/* Items, loot, services — anything Crawlers acquire or interact with.

   Required fields:
     name    string        item name
     kind    string        short type ("Weapon", "Focus", "Utility", "Service", etc.)
     floor   int | string  where it's first obtained, or "—" / "all"
     effect  string        one-line description of what it does / matters
     reveal  {b,c}         book + chapter when first seen on-page
     owner   string        one of the crawler ids in data/crawlers.js, or:
                             "shared"  used by Carl & Donut together
                             "world"   sold or given to anyone (saferoom shops)
                             "any"     generic class of item (potions, etc.)

   Optional:
     stub    bool          true if this entry is approximate / needs canon check
*/
window.DCC = window.DCC || {};
window.DCC.items = [

  /* ─────── Carl's loadout ─────── */
  { name: "Leather jacket",                          owner: "carl", kind: "Starting clothing",     floor: 1, effect: "What Carl was wearing when the world ended. Loud, durable, and the closest thing he has to armour for the first stretch.",        reveal: { b: 1, c: 1 } },
  { name: "Heart-print boxer shorts (Bea's choice)", owner: "carl", kind: "Starting clothing",     floor: 1, effect: "Mocked nonstop. Becomes a signature look the alien audience never lets him retire.",                                          reveal: { b: 1, c: 1 } },
  { name: "Pink Crocs (Bea's, too small)",           owner: "carl", kind: "Footwear",              floor: 1, effect: "Borrowed from his ex-girlfriend. Lost early on Floor 1. Replaced by no shoes ever.",                                            reveal: { b: 1, c: 1 } },
  { name: "Hobgoblin's hand cannon",                 owner: "carl", kind: "Weapon",                floor: 1, effect: "Comically large revolver looted from a Floor-1 hobgoblin. Loud, slow, devastating.",                                            reveal: { b: 1, c: 8 } },
  { name: "Enchanted Pedicure Kit of the Sylph",     owner: "carl", kind: "Cursed/blessed buff",   floor: 1, effect: "Renders Carl's feet invulnerable. Trade-off: he can never wear shoes again. The System AI's favourite gift.",                    reveal: { b: 1, c: 10 } },
  { name: "Unstable Soul Crystal",                   owner: "carl", kind: "Volatile artifact",     floor: 1, effect: "Essentially a ticking bomb Carl carries around for a while before resolving it.",                                                reveal: { b: 1, c: 20 } },
  { name: "The Dungeon Anarchist's Cookbook",        owner: "carl", kind: "Underground manual",    floor: 4, effect: "Survival guide passed between crawlers. Carl is the 25th holder. Invisible to viewers. Visible to the System AI, with opinions.", reveal: { b: 3, c: 1 } },
  { name: "Ring of Divine Suffering",                owner: "carl", kind: "Cursed ring",           floor: 4, effect: "Acquired at the Desperado Club. Seems like a punishment. The side effects develop into a major plot thread.",                    reveal: { b: 3, c: 30 } },
  { name: "Arrow of Enthusiastic Double Gonorrhea",  owner: "carl", kind: "Cursed projectile",     floor: 5, effect: "Projectile that creates enemies at the divine tier. Does exactly what the name suggests.",                                     reveal: { b: 4, c: 30 } },
  { name: "Enchanted BigBoi Boxers (white w/ hearts)", owner: "carl", kind: "Enchanted clothing",  floor: 9, effect: "Replacement enchanted underwear by Floor 9 — non-magical clothing is no longer available to him.",                              reveal: { b: 7, c: 1 } },
  { name: "Enchanted Roll of Never-Ending Duct Tape", owner: "carl", kind: "Utility",              floor: 9, effect: "Confirmed Floor-9 loadout item. Used for exactly what you would expect.",                                                       reveal: { b: 7, c: 1 } },
  { name: "Jug O'Boom",                              owner: "carl", kind: "Weapon",                floor: 9, effect: "An explosive weapon. Compensated-Anarchist diplomacy in a single container.",                                                    reveal: { b: 7, c: 1 } },

  /* ─────── Donut's loadout ─────── */
  { name: "Enchanted Tiara of a Thousand Lights",   owner: "donut", kind: "Focus (signature)",     floor: 1, effect: "Donut's primary magical focus and signature accessory. Upgraded multiple times across the series.",                            reveal: { b: 1, c: 1 } },
  { name: "Grooming kit",                            owner: "donut", kind: "Cosmetic",             floor: "all", effect: "Sponsor-supplied. Donut will not enter combat un-groomed.",                                                                 reveal: { b: 1, c: 4 } },
  { name: "Battle deck (Floor 8)",                   owner: "donut", kind: "Card collection",      floor: 8, effect: "Donut's Deck-Master cards: a seal creature, Raul the crab, a terrifying giant cat, Alpha Carl, and Lazarus (Uzi Jesus + Asojano).", reveal: { b: 6, c: 30 } },

  /* ─────── Mongo ─────── */
  { name: "Bonded-pet collar",                       owner: "mongo", kind: "Pet tack",             floor: 2, effect: "Marks Donut as his crawler. Required for the bond to take.",                                                                   reveal: { b: 1, c: 50 } },
  { name: "Mongo's combat saddle",                   owner: "mongo", kind: "Mount tack",           floor: 3, effect: "Made so Donut can ride Mongo. Practical and absolutely ridiculous.",                                                            reveal: { b: 2, c: 30 } },

  /* ─────── Katia ─────── */
  { name: "Mass-bound equipped gear",                owner: "katia", kind: "Adaptive gear",        floor: 3, effect: "Whatever Katia is wearing gets folded into her Doppelgänger mass-pool. Loadout reshapes when she does.",                       reveal: { b: 2, c: 15 } },

  /* ─────── Imani ─────── */
  { name: "Obsidian Butterfly wings (racial)",       owner: "imani", kind: "Racial gear",          floor: 3, effect: "Imani's Floor-3 race grants flight; her wings also impart healing-buffs.",                                                     reveal: { b: 2, c: 5 } },

  /* ─────── Bautista ─────── */
  { name: "Beanie babies (~1,000)",                  owner: "bautista", kind: "Pet collection",    floor: 4, effect: "Used in combat via Bautista's Tame spell. Yes, really.",                                                                       reveal: { b: 3, c: 12 } },

  /* ─────── Shared (Carl + Donut, & party) ─────── */
  { name: "Mordecai's contract (game-guide)",        owner: "shared", kind: "Service contract",     floor: "—",   effect: "On-demand veteran advice from a former crawler. Charged by the call.",                                                  reveal: { b: 1, c: 2 } },
  { name: "Saferoom suite (Carl & Donut's quarters)", owner: "shared", kind: "Lodging upgrade",     floor: "all", effect: "Upgraded living quarters that grow with their crawler points. Cooks, baths, the works.",                                  reveal: { b: 2, c: 14 } },

  /* ─────── World / open-market ─────── */
  { name: "Saferoom Bopca shop",                     owner: "world", kind: "Service",              floor: "all", effect: "Class picks, gear, healing — between-fight respite. Every saferoom has one.",                                              reveal: { b: 1, c: 3 } },
  { name: "Health potion (generic)",                 owner: "world", kind: "Consumable",           floor: "all", effect: "Drink to recover HP. Tiers improve as floors progress.",                                                                  reveal: { b: 1, c: 3 } },
  { name: "Stamina potion (generic)",                owner: "world", kind: "Consumable",           floor: "all", effect: "Refills stamina between fights. Standard everywhere.",                                                                   reveal: { b: 1, c: 3 } },
  { name: "Mana potion (generic)",                   owner: "world", kind: "Consumable",           floor: "all", effect: "Tops casters up. Donut runs through them.",                                                                                reveal: { b: 1, c: 6 } },
  { name: "Sponsorship box (variable contents)",     owner: "world", kind: "Reward",               floor: "all", effect: "Dropped by viewer-sponsors. Contents vary wildly; some boxes are series-defining gifts.",                                  reveal: { b: 1, c: 14 } },
  { name: "Enhanced Pet Biscuit",                    owner: "world", kind: "One-time consumable",  floor: 1,     effect: "Eaten by Donut on Floor 1. She melted into goo and re-emerged sapient. Probably do not feed to non-pets.",                  reveal: { b: 1, c: 3 } },
];
