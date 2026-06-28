# E3I Command Center

A lightweight demand detail prototype focused on demand relationship traceability.

## Features

- Demand detail page with a Relationships tab.
- Create and remove relationships between demands.
- Supported relationship types: `depends_on`, `blocks`, `complements`, `duplicates`, `originates`, `part_of`, and `evolves_to`.
- Inbound and outbound relationship lists for each demand.
- Blocked demand warnings and visual blocked indicators.
- Relationship summary counts persisted in local storage.

## Development

Run checks and tests:

```bash
npm test
npm run check
```

Open `index.html` in a browser, or serve the repository with any static file server.
