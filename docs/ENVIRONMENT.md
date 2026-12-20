# Environment variables

Locally they live in `.env.local` (copy `.env.example`; it is git-ignored).
On the live site they live in Vercel → Settings → Environment Variables.
**Never commit real values.**

Everything is optional. With nothing set, the site still works: the guides answer
from offline notes and the contact form says it isn't connected yet.

## AI guides

| Variable | Purpose |
|---|---|
| `GROQ_API_KEY` | Groq key (free at console.groq.com). Tried first: fastest. |
| `GEMINI_API_KEY` | Google AI Studio key (free at aistudio.google.com). Backup. |
| `OPENROUTER_API_KEY` | Optional third backup (openrouter.ai). |
| `MOCHI_PROVIDER_ORDER` | Order to try providers. Default `groq,gemini,openrouter,custom`. |
| `GROQ_MODEL`, `GEMINI_MODEL`, `OPENROUTER_MODEL` | Override the default model if a free model is retired. |
| `MOCHI_CUSTOM_BASE_URL`, `MOCHI_CUSTOM_API_KEY`, `MOCHI_CUSTOM_MODEL` | Any other OpenAI-compatible API (Cerebras, Mistral, local Ollama…). |
| `MOCHI_AI_ENABLED` | Set to `false` to force offline answers. |

## Contact form (Resend)

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend key |
| `CONTACT_TO_EMAIL` | Where messages are delivered |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain, e.g. `Portfolio <hello@yourdomain.com>` |

All three must be set for the form to send. Not set yet on the live site.

## Added automatically

`VERCEL_OIDC_TOKEN` is written into `.env.local` by `npx vercel link`. It is Vercel's
own short-lived token; the site doesn't use it. Leave it alone.
