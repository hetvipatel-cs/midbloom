# Mid-Bloom
 
Mid-Bloom is a calm, scroll-style website for writers who feel stuck, or who just want a low-stimulation place to practice. Visitors wander through small **seeds** (writing prompts to start from) and **blooms** (short craft ideas or writing tips). Every step has an easy way out, and nothing is scored.
 
> **Status:** Work in progress. Planning is finished and the front end is being built (week 1 of a 14-week plan).
 
## Who it is for
 
A beginner author, or any author, who hits a dead end and starts second-guessing. Success is a writer going back to their own page, not spending more time on this site.
 
## Core ideas
 
- **Seeds:** short prompts, each with an "or try this instead" alternative.
- **Blooms:** short craft ideas or writing tips with a public-domain excerpt and a brief breakdown.
- **Paths:** two short guided trails through the cards.
- **Always an out:** *More like this*, *Different style*, and *Surprise me* on every card.
- **Write your way:** write on paper or in your own app, or tap *Write about this* to write on the site. Writing is never required.
- **Free-write:** a blank page to get any and all ideas out.
- **Pause:** an optional one-minute breathing pause.
- **No pressure:** no scores, no streaks, and everything works without an account.
 
## Planned features
 
- [ ] Card view, Wander, and the footer exits
- [ ] "Or try" alternatives and tags
- [ ] Favorites saved in the browser
- [ ] Two guided paths with progress
- [ ] Free-write page (writing stays on the device, with Copy and Download)
- [ ] Breathing pause
- [ ] Text-to-speech available
- [ ] Home screen, responsive design, and accessibility checks
- [ ] Optional accounts with favorites synced across devices
 
## Tech stack
 
**Front end (building now)**
 
- HTML, CSS, and plain JavaScript
- JSON files for content (`data/cards.json`, `data/paths.json`)
- Hosted on GitHub Pages
 
**Back end (planned, phase 4)**
 
- Python with FastAPI
- SQLite for local development, PostgreSQL when deployed
- pytest and GitHub Actions for tests
- Hosted on Render
 
## Project structure
 
```
mid-bloom/
  index.html
  css/
    style.css
  js/
    app.js
    storage.js
  data/
    cards.json
    paths.json
  README.md
  .gitignore
```
 
The back end will go in its own `backend/` folder when it is added.
 
## How it fits together
 
```
cards.json + paths.json   (the content)
        |  read by
        v
     app.js               (picks cards, handles clicks)
        |  builds
        v
index.html + style.css    (what the visitor sees)
 
storage.js                (saves favorites: browser now, server later)
```
 
In phase 4, the browser will call a small FastAPI server for accounts and favorites. Free-write text never leaves the visitor's device.
 
## Running it locally
 
1. Clone the repository.
2. Open the folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.
 
Live Server is needed because browsers block loading local JSON files when you open an HTML file by double-clicking it.
 
## Build plan
 
| Phase | Weeks | Focus |
|---|---|---|
| 1 | 1-4 | A card on the page, JSON content, Wander, "or try," and exits |
| 2 | 5-7 | Favorites, paths, free-write, the pause, and text-to-speech |
| 3 | 8-9 | Home screen, polish, accessibility, and launch |
| 4 | 10-14 | FastAPI backend, login, synced favorites, tests, and deployment |
 
After week 14: a version 2 with TypeScript and React.
 
## Content notes
 
- Seeds and craft breakdowns are original.
- Excerpts come from public-domain works, taken from older editions (not modern translations or annotated editions).
 
## Privacy and security (planned)
 
- Free-write text is stored only in the visitor's browser.
- Accounts will store only an email address and a securely hashed password.
- Secrets such as keys and database passwords are kept out of this repository in a local `.env` file.
- The site is intended for ages 13 and up.
 
## License
 
TBD