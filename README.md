# Final Project Collection (Solo Project)

Project Type: Solo project

Description: A set of small web apps built solo—Calculator, Stopwatch, Weather, and Cat Facts (with live API + fallback). Each app is standalone and runs in the browser.

## Git Clone Tutorial
1. Install Git from https://git-scm.com/downloads (choose Windows installer, keep defaults).
2. Copy this repo's URL from GitHub, e.g. https://github.com/lemeryquinto4/final-project-elec3.git.
3. Open PowerShell or VS Code Terminal and move to your projects folder, e.g. `cd C:\Projects`.
4. Clone the code: `git clone https://github.com/lemeryquinto4/final-project-elec3.git`.
5. Enter the folder: `cd final-project-elec3`.
6. Confirm the remote is set: `git remote -v` (should show origin with your repo URL).
7. See the files: `ls` (calculator, stopwatch, weather-api, cat-facts).
8. Pull future updates anytime: `git pull`.
9. Open in VS Code: `code .` (optional but handy).

## Project Overview
- Calculator: Four-function calculator with clear/delete and responsive grid keys.
- Stopwatch: Start/stop/reset timer with hours, minutes, seconds, hundredths.
- Weather: City search, unit toggle (°C/°F), theme switch, live result panel.
- Cat Facts: Random facts (single or batches), load-more pagination, graceful fallbacks, polished UI.

## Main Features
- Multiple mini-apps in one repo (calculator, timer, weather lookup, cat facts browser).
- Responsive layouts and keyboard-friendly controls where relevant.
- Cat Facts: pagination with "Load More", offline-friendly fallback facts, error handling.
- Weather: unit switcher, form validation, and live results panel.
- Clean, student-friendly code with vanilla HTML/CSS/JS.

## APIs Used (Cat Facts)
- **API Name**: catfact.ninja
- **Base URL**: https://catfact.ninja
- **Endpoints**:
  - `/fact` — get one random fact.
  - `/facts` — list facts.
  - `/facts?limit={n}&page={p}` — pagination for multiple facts.
- **Parameters**: `limit` (number), `page` (number) when paginating; defaults handled by the API.
- **Authentication**: None (public API).
- **Usage in project**: Fetches cat facts for single view, 5-pack batches, and appends additional pages via Load More; local fallback facts cover API downtime.

## Technologies Used
- HTML, CSS (responsive layouts, gradients, cards)
- JavaScript (vanilla), Fetch API
- No build tools required; runs directly in the browser

## How to Run the Project
1. Install tools: modern browser (Chrome/Edge/Firefox). Optional: VS Code.
2. Clone: 
   ```bash
   git clone <repo-url>
   cd final-project-elec3
   ```
3. API keys: None needed (catfact.ninja is public).
4. Run locally:
   - Quick: open each `index.html` file in your browser.
   - Recommended: start a static server for best CORS behavior, e.g. `npx serve .` then open the shown localhost URL.
5. Open apps:
   - Calculator → calculator/index.html
   - Stopwatch → stopwatch/index.html
   - Weather → weather-api/index.html
   - Cat Facts → cat-facts/index.html

## Credits / API Attribution
- Cat facts provided by catfact.ninja (public, no auth).

## Developer Information
- Developer Name: Lemery Soriano
- Role: Solo Developer
- Responsibilities: API integration (Cat Facts), JavaScript logic & data processing, UI & CSS design, GitHub & documentation.
