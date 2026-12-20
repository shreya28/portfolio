# Deployment

The site is hosted on **Vercel** (free Hobby plan), project `shreya-portfolio`.

- Main address: https://shreyasudhakar.vercel.app
- Also works: https://shreya-portfolio-gray-nu.vercel.app (Vercel's auto-generated alias)

`shreya-portfolio.vercel.app` belongs to someone else, so it can't be used.

## Publish from this computer

```powershell
npm run check      # make sure it builds
npm run deploy     # = npx vercel deploy --prod
```

## Publish from a new computer

```powershell
git clone https://github.com/shreya28/portfolio.git
cd portfolio
npm install
npx vercel login                                   # sign in in the browser
npx vercel link --project shreya-portfolio --yes   # connect this folder to the Vercel project
npm run deploy
```

No Claude account is involved at any point: only GitHub, Vercel and Node.js.

## API keys on Vercel

The live site reads its keys from Vercel, not from `.env.local`:
Vercel → `shreya-portfolio` → Settings → Environment Variables.
Currently set (Production, type Secret): `GEMINI_API_KEY`, `GROQ_API_KEY`.
After changing a variable, redeploy so it takes effect.

## Rolling back a bad deploy

Vercel → `shreya-portfolio` → Deployments → pick the last good one → "Promote to
Production". Instant, no rebuild.

## Optional: auto-deploy on every git push

Vercel → `shreya-portfolio` → Settings → Git → connect `shreya28/portfolio`.
After that, every `git push` to `main` publishes automatically.

## What is and isn't uploaded

`.vercelignore` keeps `.env*`, `archive/`, `docs/`, `node_modules/` and build
folders out of uploads. Secrets never leave this computer except through Vercel's
own settings page.
