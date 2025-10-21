# Todo Lite

A minimal, dependency-free to-do app built with vanilla HTML/CSS/JS.

## Features

- Add, edit inline (double-click or Edit), toggle complete, delete
- Filters: All / Active / Completed with live counter
- Persists to your browser's localStorage
- Keyboard: Enter to add and save edits, Esc to cancel
- Responsive and accessible; light/dark via system preference

## Run

- Option 1: Open `index.html` in your browser (double‑click the file)
- Option 2: Serve locally (optional)
  - Python 3: `python3 -m http.server 5173`
  - Then open: `http://localhost:5173`

## Project Structure

- `index.html` – markup and app shell
- `style.css` – styling
- `app.js` – application logic

## Notes

- Data is stored locally per browser/device. Clearing site data will remove tasks.
