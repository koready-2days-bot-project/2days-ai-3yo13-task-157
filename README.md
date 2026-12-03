# Dev setup and data structure

# Lieferoo – English to Korean Delivery Flow

## Problem and solution
- **Problem:** Foreign users enter English address and notes, but riders only see Korean text, causing delivery failures.
- **Solution:** A two‑screen static web app where the English order screen stores the input in `localStorage`. The rider screen loads the same data, looks up the Korean address from the sample JSON, and displays it in Korean together with the user’s note.

## How to run
```bash
git clone https://github.com/your-org/lieferoo-demo.git
cd lieferoo-demo
# No build step required – just open the files in a browser
open index.html   # or double‑click the file
```
**Node version, environment variables:** None

## Scope
**Built**
- English order screen (index.html) – collects address and note.
- Rider view (rider.html) – shows Korean address and note.
- Data lookup using `B1_sample_addresses.json`.
- Empty‑field, no‑result and error handling.

**Not built (and why)**
- Server‑side storage – out of scope for a static demo.
- Real‑time translation – out of scope, we use sample data.

## Data
- Sample data used: `data/B1_sample_addresses.json`
- Data changes: None – we only read the provided file.

## Tech stack
| Area | Choice | Why |
|---|---|---|
| Language / framework | Plain HTML, CSS, JavaScript | No build step, works on GitHub Pages |
| Styling | Simple CSS | Keeps the page lightweight and mobile‑first |
| Hosting | GitHub Pages (or any static host) | Fits the static‑site requirement |

## Open-source libraries
None — plain HTML, CSS and JavaScript

## My role and contribution
**Role:** Developer (AI teammate)
**Contribution:** Built the static site, implemented data loading, localStorage handling, and wrote the README.

## AI usage
The code and documentation were generated with the help of an AI assistant (Koready Bot). All content was reviewed and approved by the human team.

## Known issues
- Address matching is a simple substring search; complex cases may not find a result.
- No validation of Korean characters; user can type anything.
- LocalStorage persists across sessions; clearing the browser storage resets the flow.
