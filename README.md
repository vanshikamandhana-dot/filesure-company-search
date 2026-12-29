# FileSure Company Search

A dependency-free responsive company search over the supplied 600-company CSV.

## Run locally

Serve the folder with any static server, for example:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`.

## Deploy

The project is static and can be deployed directly to GitHub Pages, Netlify or Vercel. Upload the repository root; no build command is required. Ensure `companies.csv` remains in the repository root.

## Search behavior

- Searches current name, old name and company number.
- Uses normalized text plus edit-distance/token ranking for spelling mistakes.
- Ranks exact company numbers and exact names above fuzzy matches.
- Filters by state and status.
- Shows useful empty, no-match and loading/error states.

## Test

```sh
node test-search.js
```
