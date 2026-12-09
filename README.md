# Small Business Two-Page Application Demos

A single-repository showcase containing **three distinct two-page web applications** designed for small businesses:

1. **Alder & Wrench** (`/home-repair` → `/home-repair/summary`)  
   Local home repair & dispatch request workbench with selectable service tiles, urgency priority, live preview sidebar, and a printable dispatch ticket.

2. **Kestrel Brand Works** (`/studio-brief` → `/studio-brief/summary`)  
   Dark-mode agency & consulting project inquiry flow with multi-select deliverables, budget/timeline selectors, and a project dossier with one-click Markdown copy and light-mode print styling.

3. **Linden Care Studio** (`/wellness-booking` → `/wellness-booking/summary`)  
   Calm physiotherapy & wellness clinic booking sheet with duration/fee treatment rows, practitioner preferences, time-slot selection, and a printable confirmation pass.

## Built-in UX Features

- **Mobile-first responsive layout** verified down to `320px` width (48px coarse touch targets, 16px form inputs to prevent iOS zoom, zero horizontal overflow).
- **One-click "Fill sample" button** on every demo form + **"Preview summary"** shortcut from the Showcase Hub for fast client evaluation.
- **Persistent state** via `localStorage` so Page 2 survives refreshes and clicking **Edit** restores every field on Page 1.
- **Actionable Page 2 summaries** with formatted clipboard copy and clean `@media print` PDF styling.
- **Ready for quick deployment** with preconfigured `vercel.json`, `netlify.toml`, and `public/_redirects`.

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

Deploy directly by importing the repository in **Vercel** or **Netlify** (framework preset: Vite, build command: `npm run build`, output directory: `dist`).
