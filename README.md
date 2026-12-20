# Shreya Sudhakar — Portfolio

My personal portfolio website: four design modes, each with an AI guide.

**Live:** https://shreyasudhakar.vercel.app

| Mode | URL | Guide |
|---|---|---|
| Pastel (default) — "Mochi's World" | `/` | Mochi the bunny |
| Cyber | `/cyber` | Byte the robot |
| Classic | `/classic` | Nova the star |
| Studio | `/studio` | Pixel the paint blob |

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion.
The guides chat using free AI tiers (Groq first, Google Gemini as backup) and can
drive the page: scroll to a section, open a project, open the résumé.

---

## Run it on any computer

You need **Node.js 20 or newer** (`node -v` to check) and **git**.

```powershell
git clone https://github.com/shreya28/portfolio.git
cd portfolio
npm install
copy .env.example .env.local     # then paste your API keys into .env.local
npm run dev                      # open http://localhost:3001
```

The site works without any keys: the guides then answer from offline notes.
Every setting is explained in [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md).

## Common tasks

| I want to… | Do this |
|---|---|
| Change text, jobs, projects, skills | Edit `content/site.ts` ([docs/EDITING_CONTENT.md](docs/EDITING_CONTENT.md)) |
| Change what Mochi says | Edit `content/pastel.ts` (`guideLines`, `reactions`) |
| Replace the résumé | Overwrite `public/resume.pdf` |
| Check for mistakes before publishing | `npm run check` (type-check + production build) |
| Publish to the live site | `npm run deploy` ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)) |
| Save my changes to GitHub | `git add -A`, `git commit -m "what changed"`, `git push` |

## Folder map

```
app/                  Pages and API routes (Next.js App Router)
  (pastel)/           "/"         default design
  (cyber)/            "/cyber"
  (classic)/          "/classic"
  (studio)/           "/studio"
  api/mochi/          Chat endpoint for all four guides (AI + fallbacks)
  api/contact/        Contact form endpoint (Resend email)
components/
  pastel/             Pastel design + Mochi (guide, chat, speech bubbles)
  classic/            Classic design
  studio/             Studio design
  sections/ ui/ layout/ visuals/   Cyber design
  agent/              Shared floating guide for Byte, Nova and Pixel
content/              ALL the words on the site: edit these, not components
  site.ts             Facts: education, jobs, projects, research, certificates
  pastel.ts           Mochi's lines and pastel-only copy
  classic.ts          Classic-mode copy
lib/mochi/            Guide brain: AI providers, prompt, page actions, offline answers
lib/contact.ts        Contact form validation
public/               resume.pdf and other static files
docs/                 How everything works (start with ARCHITECTURE.md)
archive/              Old design versions kept for reference (not built or deployed)
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the site is put together
- [docs/AI_GUIDES.md](docs/AI_GUIDES.md): how Mochi and the other guides work
- [docs/EDITING_CONTENT.md](docs/EDITING_CONTENT.md): changing what the site says
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): publishing, domains, rollbacks
- [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md): every environment variable
- [PROJECT_STATUS.md](PROJECT_STATUS.md): current state and known limits

## Rules this project follows

- Only verified facts go in `content/`. Nothing invented: no fake metrics, users or awards.
- Secrets live only in `.env.local` (git-ignored) and in Vercel's settings, never in code.
