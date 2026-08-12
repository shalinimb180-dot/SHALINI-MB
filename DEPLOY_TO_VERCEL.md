Deployment to Vercel

Two options to deploy this Vite React app to Vercel.

1) GitHub (recommended)
- Push your repo to GitHub (already done).
- In Vercel dashboard, click "Import Project" → choose GitHub repo.
- Framework Preset: "Vite" (or leave Automatic).
- Build Command: `npm run build`
- Output Directory: `dist`
- Import and deploy.

2) Vercel CLI
- Install the CLI: `npm i -g vercel`
- Login: `vercel login`
- From project root: `vercel` and follow prompts.

Notes
- `vercel.json` is included to ensure static-build uses `dist` and SPA routes fallback to `index.html`.
