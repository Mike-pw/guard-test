# About this site

Notes for the next agent. What the site is for, anything the owner asked for that isn't obvious from the pages, and any interactive part with its tag and the page it is on. Keep it short. Rules that hold for every Carapace site are in `AGENTS.md`, not here.

- **What it is:** the site of Crumb & Co, a small bakery in Toronto. Pages: home, menu, about, contact and hours, and a blog in `content/blog/`.
- **Sample facts, to replace:** the owner asked for test values while the site is set up. The menu items and prices, the opening hours, the address (123 Sample Street, also the footer line in `content/site.json`), the email (hello@crumbandco.example) and the phone (416-555-0123) are samples. The Menu and Contact pages each have a note saying so. Remove those notes when the real facts go in.
- **Blog:** Carapace has no automatic post list. `content/blog/index.mdoc` lists the posts by hand, newest first. Add a card there for each new post. The `date` field isn't shown on the page, so each post also states its date in its first line.
- **Look:** cream, dark brown and one terracotta accent, in `src/styles/custom.css`. Headings use Fraunces (`src/assets/fonts/`).
