/* Books in the Dungeon Crawler Carl series, with rough chapter counts so the
   slider knows its bounds. Set placeholder:true on books you haven't yet
   populated content for; they'll appear in the dropdown but be disabled.

   Floor coverage notes (the dungeon has 18 floors total in canon):
     Book 1  → Floors 1–2
     Book 2  → Floor 3 (The Over City)
     Book 3  → Floor 4 (The Iron Tangle)
     Book 4  → Floor 5 (The Bubbles)
     Book 5  → Floor 6 (The Hunting Grounds)
     Book 6  → Floors 7–8 (glass tunnels + Earth replica)
     Book 7  → Floor 9 (Faction Wars)
     Book 8  → Floor 10 onwards
*/
window.DCC = window.DCC || {};
window.DCC.books = [
  { n: 1, title: "Dungeon Crawler Carl",             chapters: 53 },
  { n: 2, title: "Carl's Doomsday Scenario",         chapters: 50 },
  { n: 3, title: "The Dungeon Anarchist's Cookbook", chapters: 60 },
  { n: 4, title: "The Gate of the Feral Gods",       chapters: 60 },
  { n: 5, title: "The Butcher's Masquerade",         chapters: 60 },
  { n: 6, title: "The Eye of the Bedlam Bride",      chapters: 60 },
  { n: 7, title: "This Inevitable Ruin",             chapters: 60 },
  { n: 8, title: "A Parade of Horribles",            chapters: 60 },
];
