# Auto Aouad

A French-language car dealership website for **Auto Aouad**, a premium automobile dealer in Morocco.

## Structure

- `pages/index.html` — Main homepage (hero, inventory, contact form, footer)
- `pages/vehicule/*/index.html` — Individual vehicle detail pages (one per car)
- `css/vehicule.css` — Styles for vehicle detail pages
- `js/vehicule.js` — Vehicle data + gallery/lightbox logic for detail pages
- `images/` — Vehicle photos and logo
- `fonts/` — Inter and DM Serif Display font files
- `server.py` — Python HTTP server (serves on port 5000)

## Running

The app is served by `server.py` using Python's built-in `http.server`. The workflow **Start application** runs `python server.py` on port 5000.

## Vehicles

10 vehicles currently listed: Dacia Duster, Renault Megane, Range Rover Sport, Audi Q3, Ford Focus, Ford Kuga, Hyundai Tucson, Hyundai Accent, Peugeot 2008, Mercedes GLC 220d.

Vehicle data (specs, images, pricing) lives in the `VEHICLES` object in `js/vehicule.js`.

## User preferences

- Language: French (all content is in French)
- Color scheme: Dark (#111111) + Red (#dc2626)
- Contact: WhatsApp 0661305910 / 0659367423, email aouad886@gmail.com
