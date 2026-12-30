# BriefReady frontend

A React + Vite frontend prototype for the BriefReady project, using the approved Midnight Black, Burnt Orange and Warm Ivory visual system.

## Included screens

- Overview dashboard
- New project analysis
- Requirement analysis results
- Editable project brief

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev` and open the local URL printed by Vite.

## Backend integration

The frontend currently uses a clearly marked mock analysis in `src/services/api.js` so the screens can be explored before the Spring Boot API is ready. Replace that mock with the real endpoint when available. Set `VITE_API_BASE_URL` in a `.env` file if your API base URL differs from `http://localhost:8080/api`.

Suggested future endpoint contract:

- `POST /api/analysis` with `{ "description": "..." }`
- Return an analysis object containing `confirmed`, `unclear`, `missing`, and `questions` arrays.

Dashboard metrics and recent projects are sample UI data until connected to persistent backend data. The brief editor currently supports local editing, copy and Markdown export; persistence and PDF/DOCX export can be connected later.
