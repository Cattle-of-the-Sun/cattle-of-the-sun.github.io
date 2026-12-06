# cattleofthesun.github.io

Website of **Cattle of the Sun**, served by GitHub Pages from `main` (plain HTML and CSS, no build step).

- `index.html`: studio home (games, about, contact)
- `phosphor-sea/`: *Fury ’Neath the Phosphor Sea* game page
- `assets/css/site.css`: all styles (studio look; `body.phosphor` for game pages)
- `assets/fonts/`: Cinzel and Nunito (SIL OFL 1.1, licences alongside), subset to Latin as WOFF
- `assets/img/`: studio logos (from the game repo's `branding/studio/`) and game art (from `branding/steam/`)

Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000.

A new game: copy `phosphor-sea/` to a new folder, swap its art and copy, and add a card to the Games section of `index.html`.
