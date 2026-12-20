# Architecture

## Overview

A single Next.js 16 app (App Router) that serves four complete designs of the same
portfolio. Every page is **pre-rendered at build time** (static HTML), so visitors get
it straight from Vercel's CDN with no server work. Only two things run on a server:

- `POST /api/mochi` — the AI guide chat
- `POST /api/contact` — the contact form

```
Visitor ──► Vercel CDN (static pages, cached worldwide)
   │
   └─ chat ──► /api/mochi (serverless function)
                  ├─► Groq       (fastest, tried first)
                  ├─► Google Gemini (backup if Groq is busy)
                  ├─► OpenRouter / custom (optional extra backups)
                  └─► offline answers from portfolio facts (if every AI fails)
```

## Design modes

Each mode is a Next.js *route group* with its own layout and CSS, so their styles
never leak into each other:

| Folder | URL | Components |
|---|---|---|
| `app/(pastel)` | `/` | `components/pastel/` |
| `app/(cyber)` | `/cyber` | `components/sections/`, `components/ui/`, `components/layout/` |
| `app/(classic)` | `/classic` | `components/classic/` |
| `app/(studio)` | `/studio` | `components/studio/` |

All four read the same facts from `content/site.ts`, so a job or project changes
everywhere at once.

## The guides

- **Mochi** (pastel) has her own richer implementation in `components/pastel/`
  (`Guide.tsx` walks her between sections, `MochiContext.tsx` holds her mood and
  speech bubble, `MochiChat.tsx` is the chat panel).
- **Byte, Nova, Pixel** share one component: `components/agent/AgentLayer.tsx`,
  with their drawings in `Characters.tsx` and their lines in `personas.ts`.

All four call the same `/api/mochi` endpoint with a `persona` field.
Details: [AI_GUIDES.md](AI_GUIDES.md).

## Performance choices

- Static pre-rendering for every page; CDN cache hit on repeat visits.
- Fonts via `next/font` (self-hosted, no layout shift).
- Animations use CSS transforms and Framer Motion springs (GPU-friendly);
  they switch off for visitors who prefer reduced motion.
- Chat streams its answer as it is generated; the fastest provider goes first;
  the prompt sends a compact fact summary and adds full details only for what the
  visitor asks about.

## Security choices

- API keys only in environment variables, never sent to the browser.
- Chat: per-IP rate limit, message size and history caps, untrusted-input rules in
  the system prompt, and an allow-list of page actions validated on both server
  and browser.
- Contact form: server-side validation, HTML escaping, honeypot, rate limit.
- Security headers (frame-deny, no-sniff, referrer and permissions policy) set in
  `next.config.ts`.
