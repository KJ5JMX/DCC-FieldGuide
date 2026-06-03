# DCC Field Guide

A spoiler-safe, chapter-gated fan field guide to Matt Dinniman's *Dungeon Crawler Carl*.

**The idea:** every fact in the guide — a character's class, an item's existence, a floor's name, even a monster's first sighting — carries a `{book, chapter}` tag. You set your current reading position at the top of the page and the guide only shows what's been revealed on-page so far. No "wait, who is that?" No accidental scrolling into a spoiler. Floors you haven't reached are fogged on the map.

This is a **non-commercial fan tribute.** Not affiliated with the author or publisher. No book excerpts are reproduced. We're huge fans, that's all.

## Try it locally

No build step. No dependencies.

- **Firefox:** just double-click `index.html`.
- **Chrome / Safari:** local script loads from `file://` are blocked, so run a tiny server in this folder and open `http://localhost:8000`:
  ```
  python3 -m http.server
  ```

## Deploying to a real URL (GitHub Pages)

1. Create a GitHub repository (call it whatever you like — e.g. `dcc-field-guide`).
2. Push the contents of this folder to it.
3. In the repo settings → **Pages**, set the source to `main` branch, root folder.
4. GitHub gives you a URL like `https://your-username.github.io/dcc-field-guide/`. That's it. Live.

If you later buy a domain (Namecheap, Cloudflare, Porkbun — about $12/year), you can point it at the same Pages site through the same settings page.

## Project layout

```
.
├── index.html              ← the app (UI, no data)
├── data/
│   ├── books.js            ← list of books + chapter counts
│   ├── crawlers.js         ← player-character crawlers
│   ├── floors.js           ← floors + locations
│   ├── bestiary.js         ← monsters and notable NPCs
│   └── items.js            ← items, loot, services
├── CONTRIBUTING.md         ← schema + how to add entries
└── .github/ISSUE_TEMPLATE/ ← templates for non-coders to suggest changes
```

The HTML is data-free. The data files are plain JS that assign to `window.DCC.*`. To grow the guide you only ever edit the data files — never the HTML — unless you want a new feature.

## Why "spoiler gate" instead of a normal wiki

Existing DCC fan wikis are great, but they're optimised for "I finished the book, now let me look up the lore." This guide is optimised for the **reader who is in the middle of a book and wants to remember who someone is** without being spoiled on the next page. The Fandom wiki can tell you Donut's eventual final class. This guide can only tell you what you have already read.

## Help wanted

This is open-source and fan-driven. If you want to add an entry, fix a wrong reveal chapter, or fill in a future book — see [CONTRIBUTING.md](CONTRIBUTING.md). If you don't want to touch code, use the issue templates and someone with the repo open will land it for you.

## Sources

Initial content was compiled from the canonical Dungeon Crawler Carl wiki at <https://dungeon-crawler-carl.fandom.com> and the fan resource <https://crawlerscookbook.com>. Many thanks to the maintainers of both — they did the actual reading work this guide rests on. Spotted something inaccurate? Open an issue and someone will land a fix.

## License

The code is released to the public domain (Unlicense / CC0). The book series, characters, and world belong to Matt Dinniman.
