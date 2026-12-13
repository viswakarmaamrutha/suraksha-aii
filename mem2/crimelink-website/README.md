# CrimeLink — Bengaluru Crime Map & Admin Dashboard

A responsive frontend prototype built with HTML5, CSS3, JavaScript, Bootstrap 5, Leaflet and Chart.js. It implements the requested frontend responsibilities: admin dashboard, interactive Bengaluru map, green/yellow/red risk zones, locality statistics, trend charts, risk outlook cards and backend API connection controls.

## Run the website

1. Extract the ZIP file.
2. Open `index.html` in a modern browser. For best results, use a local static server (for example, VS Code Live Server) so browser networking behaves consistently.
3. Internet access is required for the CDN libraries, Google Fonts and OpenStreetMap tiles.

## Demo-data notice

All counts, risk scores, area rankings, trend values and predictions in this project are **illustrative sample data**. They are not official Bengaluru Police records and must not be used for policing, public safety decisions, or claims about real neighbourhood crime rates. Replace them with authorized, verified data before any real deployment.

## Backend API integration

The UI's API connector expects a base URL and these endpoints:

- `GET /dashboard/summary`
- `GET /crime/areas`
- `GET /crime/trends`
- `GET /crime/predictions`

The connector currently checks all four endpoints and loads area records if the `/crime/areas` response is a JSON array or an object containing an `areas` array. Suggested area object:

```json
{
  "name": "Whitefield",
  "sub": "East Bengaluru",
  "incidents": 120,
  "change": "+4.2%",
  "risk": "Moderate",
  "score": 55,
  "lat": 12.9698,
  "lng": 77.7500,
  "type": "Theft"
}
```

Allowed risk values: `Low`, `Moderate`, `High`. The backend should implement authentication and role-based authorization, validate inputs, apply CORS only for trusted frontend origins, and avoid exposing personally identifiable or sensitive case details. Do not put API secrets in frontend JavaScript. For production, use HTTPS and an authenticated backend session/token flow.

## Project structure

- `index.html` — page structure and dashboard sections
- `styles.css` — responsive styling and layout
- `app.js` — demo data, map, charts, table, CSV export and API connector
- `README.md` — setup and integration notes

## Libraries

- Bootstrap 5.3.3
- Leaflet 1.9.4 + OpenStreetMap tiles
- Chart.js 4.4.4
