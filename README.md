# Algolia InstantSearch React Demo

A single-page React experience that highlights Algolia InstantSearch with neural-style recommendations:

- `/` – search page with InstantSearch widgets, card grid hits, and an inline modal that surfaces “Recommended for you” results whenever a product is selected

The app ships with Algolia’s public `instant_search` dataset so it works out of the box, but you can drop in your own credentials through environment variables.

## Getting started

```bash
npm install
npm run dev
```

This runs Vite on `http://localhost:5173`.

## Configuring Algolia

Create a `.env` (or `.env.local`) in the project root and override any of the defaults:

```
VITE_ALGOLIA_APP_ID=latency
VITE_ALGOLIA_API_KEY=6be0576ff61c053d5f9a3225e2a90f76
VITE_ALGOLIA_INDEX_NAME=instant_search
```

The PDP pulls single records via `getObject`, so make sure the detail page speaks to the same index you use on the search page.

## Project structure

- `src/config/algolia.js` – central place for the search client/index
- `src/pages/SearchPage.jsx` – InstantSearch widgets, modal logic, and recommendation fetching
- `src/App.jsx` – shared `InstantSearch` provider + router

Feel free to extend the layout, swap datasets, or add your own widgets. The InstantSearch hooks API makes it straightforward to add query rules, insights, or personalization next. 
