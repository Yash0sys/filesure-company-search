[README.md](https://github.com/user-attachments/files/37055845/README.md)
# FileSure Company Search

A responsive company-search application built for the FileSure take-home assignment. It helps users find the right company from a dataset of 600 fictional Indian companies, even when they search using a former name, a misspelling, a different word order, or part of a company number.

**Live application:** https://yash0sys.github.io/filesure-company-search/  
**Source repository:** https://github.com/Yash0sys/filesure-company-search

> This is a take-home project using fictional sample data. It is not the official FileSure website and does not provide official company records.

## Features

### Company search

- Search by current registered company name.
- Search by previous company name.
- Search by company number, including exact, partial and closest-number matches.
- Tolerate common spelling differences, typographical errors, alternate spelling forms, missing spaces and reordered words.
- Distinguish complete matches, close-spelling matches and partial matches with explicit messages and match details.
- Preserve separate records when multiple companies share the same current name.
- Highlight the matched words and identify when a result matched through its previous name.

### Filters and results

- Filter by Indian state and company status, independently or together.
- Combine the search query and selected filters using AND semantics.
- Show counts for filter options based on the current query and the other active filter.
- Display the first 20 results initially, with a **Show more** control for additional results.
- Show clear guidance for empty input, short or invalid queries, no results, partial matches, and matches excluded by filters.
- Keep the search query and filters in the URL so the current search can be refreshed or shared.

### Interactive India state map

The map-enabled development branch includes an interactive map beside the search results:

- Shows the number of matching companies for each state represented in the sample dataset.
- Uses graduated shading to make differences in state counts easier to see.
- Selecting a mapped state applies the state filter; selecting it again clears that state selection.
- On wider screens (960px and above), the map appears in a side panel alongside the results.
- On smaller screens, the map is available through a **Show map / Hide map** control to keep the results layout usable.
- Map regions are keyboard-operable and expose state names and match counts to assistive technology.
- Delhi is also exposed through a separate control because its map region is small.

The map uses `@svg-maps/india`. Attribution is provided in the interface to the map project and its **CC BY 4.0** licence.

### Company result cards

Each result card presents the current company name, status, former name where available, state, incorporation date, paid-up capital, company type and company number. It also provides a copy control for the company number. Duplicate-name warnings help users distinguish companies using their state, incorporation date and company number.

### Dataset download

The page links to the original supplied CSV file:

https://careers.filesure.in/public/data/companies.csv

This is a link to the source dataset, not an in-app export of filtered search results.

## Dataset

The application loads `public/data/companies.csv` at runtime using Papa Parse. The CSV has these fields:

| Field | Description |
|---|---|
| `company_number` | Unique company identifier; kept as a string |
| `name` | Current registered company name |
| `old_name` | Previous company name, when present |
| `state` | State associated with the company record |
| `incorporated` | Incorporation date in `YYYY-MM-DD` format |
| `status` | Company status |
| `paid_up_capital_inr` | Paid-up capital in whole rupees |

The supplied dataset contains 600 fictional records and 600 unique company numbers. It is sample data only; it must not be interpreted as official or current MCA data.

## Technology stack

- **React** for the user interface.
- **Vite** for development and production builds.
- **JavaScript** and plain CSS for application logic and styling.
- **Papa Parse** for CSV parsing.
- **Custom search modules** for normalization, matching, ranking and filtering; no external fuzzy-search package is used.
- **`@svg-maps/india`** for the interactive India map in the map-enabled branch.
- **Vitest** for automated tests.
- **GitHub Pages** with `gh-pages` for hosting.

## How it works

The application follows this data flow:

```text
companies.csv
     |
     v
Fetch and parse with Papa Parse
     |
     v
Build the company search index
     |
     v
Search by query and apply state/status filters
     |
     v
Rank matches and calculate filter counts
     |
     v
Render messages, result cards and the state map
```

The search implementation is kept separate from React so its normalization, matching and ranking behavior can be tested independently. The index is built from the loaded company records. Search results retain the original company record and information about the match, including which name field matched.

The map receives the state counts produced for the current search and filter context. It does not replace the dropdown filter; it provides another way to select a state.

## Project structure

```text
public/
  data/
    companies.csv

src/
  components/
    Filters.jsx
    Message.jsx
    ResultCard.jsx
    ResultList.jsx
    SearchBox.jsx
    StateMap.jsx
    StateMap.test.jsx
  data/
    loadCompanies.js
  hooks/
    useUrlState.js
  search/
    match.js
    normalise.js
    search.js
    search.test.js
  utils/
    format.js
  App.jsx
  main.jsx
  styles.css

index.html
package.json
pnpm-lock.yaml
vite.config.js
```

### Main module responsibilities

- `src/data/loadCompanies.js` fetches the CSV, parses it, validates the required columns and reports load errors.
- `src/search/normalise.js` normalizes queries and company names, including approved abbreviations and spelling forms.
- `src/search/match.js` compares words, handles typo distance and evaluates distinct word pairings and joined-word matches.
- `src/search/search.js` builds the search index, performs company-name and company-number searches, ranks matches and applies filters.
- `src/hooks/useUrlState.js` reads and writes the query and filters in the URL.
- `src/components/SearchBox.jsx` provides the labelled search input, example queries and clear behavior.
- `src/components/Filters.jsx` provides state and status filters and their counts.
- `src/components/ResultCard.jsx` renders company information, match highlighting and company-number copy feedback.
- `src/components/Message.jsx` renders the search hints, no-result guidance and other search states.
- `src/components/StateMap.jsx` renders the interactive map and connects map selections to the state filter.
- `src/utils/format.js` formats incorporation dates, paid-up capital and company type.
- `src/App.jsx` coordinates data loading, URL state, search results, filters, result pagination and map visibility.

## Run locally

This repository uses **pnpm** and includes `pnpm-lock.yaml`. Use pnpm rather than creating another package-manager lockfile.

### Prerequisites

- Node.js (a current version supported by Vite 7).
- pnpm.

### Install dependencies

```bash
pnpm install
```

### Start the development server

```bash
pnpm dev
```

Open the local URL printed by Vite in the terminal.

### Run automated tests

```bash
pnpm test
```

### Create a production build

```bash
pnpm run build
```

### Preview the production build locally

```bash
pnpm run preview
```

## Deployment

The Vite configuration uses the GitHub Pages project base path:

```js
base: '/filesure-company-search/'
```

The deployment script publishes the generated `dist` directory to the `gh-pages` branch:

```bash
pnpm run deploy
```

The package defines a `predeploy` script that runs the production build before deployment. In the GitHub repository settings, configure **Settings → Pages → Deploy from a branch**, select `gh-pages`, and select the root (`/`) folder.

After deployment, verify the public page in a private/incognito browser window and test it on both desktop and mobile.

## Testing and verification

The repository includes Vitest coverage for the custom search modules and a map-data test that checks that every state represented in the company CSV has a corresponding region in the India map package.

Useful manual checks include:

- Search by current name, former name and company number.
- Try spelling mistakes, alternate spellings, reordered words and joined words.
- Confirm exact, partial and closest company-number labels are not confused.
- Confirm duplicate company names remain separate results.
- Combine state and status filters and verify that counts update.
- Confirm query and filter values survive a page refresh.
- Check empty, whitespace-only, one-character, filler-only, invalid-character and long queries.
- Check the map count labels and confirm that selecting a state updates the state filter and results.
- Check map visibility at desktop and mobile widths, including keyboard operation.
- Check the CSV download link.
- Check the layout at 360px and narrower for horizontal overflow and clipped controls.

Run the commands above and record the actual output before describing a test or deployment as successful. This README does not claim that tests or browser checks have passed merely because the corresponding test files or features exist.

## Design and accessibility

The interface uses a restrained, data-first layout with responsive company cards and native filter controls. The implementation includes visible labels, keyboard focus styling, keyboard-accessible controls, status text, match explanations and mobile-specific map behavior. The map regions support keyboard activation and expose their state and count through accessible labels.

The application is intended to remain usable on phones and laptops. The target mobile viewport in the assignment is 360px wide; test this viewport and narrower screens as part of final verification.

## Scope and limitations

- The dataset contains 600 fictional companies, not official company records.
- Search runs in the browser over the supplied dataset; there is no application backend.
- The dataset does not contain LLP records.
- The map visualizes counts for states represented in the sample dataset. It is a state-filter aid, not a geographic company-location or route map.
- This take-home implementation is not designed to search FileSure's production-scale database of millions of companies and LLPs.

A production-scale search would require a server-side index (for example, PostgreSQL trigram indexing or a dedicated search engine), server-side pagination, handling or cancellation of stale requests, and support for LLP number formats. These are future production considerations, not part of the approved take-home scope.

## AI-assisted development

AI tools were used during planning, implementation and review, in line with the assignment. Generated code and recommendations were checked against the project requirements, source data, tests and browser behavior. The assignment submission separately requires the full, unedited AI conversation exports in an `ai-chats/` directory; this README is not a substitute for those exports.

## Repository and deployment note

This README documents the **map-enabled `feature/map` branch** as inspected on 31 December 2026.

- `main` points to `d6610c91d83406307c6e4947dfeb8c981d432474` and does not contain `src/components/StateMap.jsx`.
- `feature/map` points to `991dd7c5dd33ad5d59b1d24eb8403e9001b2e3e4` and contains the interactive map component, its map-data test, and the map integration in `App.jsx`.
- The inspected `gh-pages` branch contains the compiled `StateMap` chunk, map-related CSS and the mobile map-toggle code. This confirms that map code is present in the published build assets. It does not, by itself, replace a visual browser test of the live map.

For a clean repository history, merge the map-enabled branch into `main` when ready, then rebuild and redeploy from `main`. Until then, use `feature/map` as the source branch for the map-enabled implementation and do not assume that the default-branch source contains it.

---

**Footer shown in the application:** “Take-home project with made-up data. Not the official FileSure site.”
