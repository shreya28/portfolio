# Project status

_Last updated: 20 Dec 2026_

## Live

- https://shreyasudhakar.vercel.app (main)
- https://shreya-portfolio-gray-nu.vercel.app (Vercel's auto alias, same site)

## Checks run on 20 Dec 2026

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `next build` | Pass: 4 pages pre-rendered as static, 2 API routes |
| Console errors on `/`, `/cyber`, `/classic`, `/studio` (live) | None |
| Layout shift (CLS) on all four pages (live) | 0 |
| Server response time for pages (live, from India) | ~40–60 ms (CDN cache) |
| Mochi chat (live) | AI answers, ~1.1–1.3 s to first word |
| Secret scan before first commit | No keys in the repository |

## Working

- Four design modes with their guides (Mochi, Byte, Nova, Pixel)
- AI chat with Groq → Gemini → offline fallback, and page actions
- Résumé viewer and download

## Not set up yet

- Contact form email delivery (needs Resend keys; see docs/ENVIRONMENT.md).
  Until then the form says it isn't connected and never fakes a send.
- Auto-deploy on git push (optional; see docs/DEPLOYMENT.md).

## Known limits

- Groq's free tier allows only a couple of chat questions a minute; beyond that
  the guide falls back to Gemini (slower, ~1 s more) and, if both fail, offline answers.
- Free AI model names change. If chat goes offline, check docs/AI_GUIDES.md and
  override the model in the environment variables.
- Text fades in on load by design, so the main content appears at about 1.4–2 s on a
  fresh visit even though the page itself arrives in under 0.1 s.
