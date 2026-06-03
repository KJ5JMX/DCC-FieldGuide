# Contributing

Welcome, fellow Crawler. This guide is a fan tribute to Matt Dinniman's *Dungeon Crawler Carl*. The thing that makes it different from a normal wiki is the **spoiler gate**: every single fact carries a `{book, chapter}` tag, and the reader's slider position decides what's visible. Contributing means adding facts with their correct reveal point.

## The golden rules

1. **Be conservative.** If you can't point to the page where a fact is revealed, don't add it. We'd rather have a smaller correct guide than a bigger speculative one.
2. **No book excerpts.** Original summaries only. A few words of quoted dialogue to identify a character is fine; copying paragraphs is not.
3. **Tag every fact with its first on-page reveal.** Not when the character realises it; when the *reader* learns it.
4. **No information beyond the reveal point.** If you're adding a Book-1 entry, don't include "later becomes…" foreshadowing. That belongs in a later sub-fact with a later reveal tag.

## How the data is organised

Five files under `data/`:

| File             | What goes in it                          |
| ---------------- | ---------------------------------------- |
| `books.js`       | The book list (rarely edited)            |
| `crawlers.js`    | Player-character crawlers                |
| `floors.js`      | Floors and their locations               |
| `bestiary.js`    | Monsters and notable NPCs                |
| `items.js`       | Items, loot, services                    |

Each file assigns to `window.DCC.<section>`. Order of the entries doesn't matter; the UI sorts and filters by reveal time.

## To preview your changes locally

Easiest path: just double-click `index.html`. In **Firefox** that works out of the box. In **Chrome**, local script loads from `file://` are blocked, so run a tiny server in this folder:

```
python3 -m http.server
```

…then open <http://localhost:8000>.

## Schema cheat-sheet

The "reveal" pattern is the same everywhere: `{ b: 1, c: 5 }` means "book 1, chapter 5."

### Adding a Crawler (`data/crawlers.js`)

```js
{
  id: "donut",                            // url-safe slug, unique
  name: "Princess Donut, the Queen Anne Chonk",
  epithet: "Persian show cat; two-time Best in Show",
  species: "Earth feline, dungeon-sapient",
  firstAppears: { b: 1, c: 1 },           // when this character first appears on-page

  bio: [                                  // each item only shows after its reveal
    { text: "Bea's pampered show cat.", reveal: { b: 1, c: 1 } },
    { text: "Adopts Carl as 'her' crawler.", reveal: { b: 1, c: 2 } },
  ],
  class: [
    { name: "Former Child Actor", reveal: { b: 1, c: 3 } },
    { name: "Sorceress",
      note: "Magic-focused build.",       // shows as a System-blue callout
      reveal: { b: 1, c: 6 } },
  ],
  stats: { str:1, con:2, dex:6, int:6, wis:4, cha:8,
           note: "Charisma is her tentpole stat.",
           reveal: { b: 1, c: 6 } },
  skills: [ { name: "Magic Missile", desc: "Single-target damage.", reveal: { b: 1, c: 5 } } ],
  gear:   [ { name: "Tiara",          desc: "Magical focus.",         reveal: { b: 1, c: 1 } } ],
  quirks: [ { text: "Will not enter combat with split ends.",       reveal: { b: 1, c: 4 } } ],
}
```

Every list field is optional. Omit a list if there's nothing yet.

### Adding a Floor (`data/floors.js`)

```js
{
  n: 1,
  name: "The First Floor (Tutorial)",
  biome: "Grid of halls and tunnels with fast-food saferooms.",
  firstAppears: { b: 1, c: 1 },
  locations: [
    // x, y position the pin on the floor map (0–100 horizontal, 0–50 vertical).
    // Pick rough placements that communicate the floor's geometry.
    { name: "First Saferoom", desc: "Bopca-run shop.", x: 50, y: 30, reveal: { b: 1, c: 3 } },
  ],
}
```

If you want a floor to show up as locked in the sidebar (you know it exists but haven't filled it in), add `placeholder: true`.

### Adding a Bestiary entry (`data/bestiary.js`)

```js
{ name: "Goblin", type: "Common mob", floor: 1,
  note: "Floor 1 starter trash. Lethal in groups.",
  reveal: { b: 1, c: 2 } },
```

### Adding an Item (`data/items.js`)

The `owner` field groups items in the Items tab so readers see who is wearing what. Use one of the crawler `id`s from `data/crawlers.js`, or `"shared"` for party-wide items, `"world"` for saferoom-shop / sponsor items, `"any"` for generic loot.

```js
{ name: "Hobgoblin's hand cannon", owner: "carl", kind: "Weapon", floor: 1,
  effect: "Massive single-shot damage. Slow reload.",
  reveal: { b: 1, c: 8 } },
```

## Finding the right "reveal" chapter

A good rule of thumb: open the book and search for the first time the noun appears. That chapter is the answer. For audiobook-only listeners, the audiobook chapter numbering matches the print edition.

If you're unsure between two adjacent chapters, **pick the later one.** Better to under-reveal than over-reveal.

## Style

- One-sentence facts beat paragraphs. The point is "what does the reader know," not a deep-dive.
- Keep voice neutral and a touch dry. The guide is the in-universe field journal; the System's notifications are the only thing that should sound corporate.
- Use British or American spelling, just be consistent inside a single entry.

## Sending a change

1. Fork the repo, create a branch.
2. Edit the relevant `data/*.js` file. No build step.
3. Sanity-check by opening `index.html` and dragging the slider to the chapter you added — your new entry should appear at that position and not before.
4. Open a pull request. In the description, include the page or chapter you sourced each fact from.

For non-code suggestions (corrections, "this character is missing," etc.) use the issue templates under "New issue" → pick the matching template.

Thank you. Have fun. Don't get crushed by a freight train.
