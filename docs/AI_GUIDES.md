# AI guides (Mochi, Byte, Nova, Pixel)

Each design mode has a character who floats on the page, comments on sections,
reacts to clicks and answers questions in a chat panel.

## What a visitor sees

- **Spontaneous lines** as they scroll into each section, plus occasional idle chatter.
  Mochi's lines: `content/pastel.ts` (`guideLines`, `reactions`).
  Byte/Nova/Pixel lines: `components/agent/personas.ts`.
- **Reactions** to pokes, hovering the CGPA or internship cards, copying text,
  leaving and returning to the tab, idling (they get sleepy), and scrolling fast.
- **Chat** that answers questions about Shreya and can act on the page:
  scroll to a section, open a project, open the résumé, show a link,
  turn on pro mode (Mochi only).
- **Calm in the corner:** when a guide rests in the corner it only breathes and blinks,
  so it doesn't distract someone reading. The lively animations play beside headings.

## How the chat works (`app/api/mochi/route.ts`)

1. The browser sends the conversation and the `persona`.
2. The server checks the per-IP rate limit and caps message size and history.
3. It builds the system prompt:
   - the persona's voice and honesty rules (`lib/mochi/knowledge.ts` → `personaPrompt`)
   - the page-action rules (`lib/mochi/actions.ts`)
   - a **compact fact summary** (`coreFacts`), plus **full details only for the jobs,
     projects or research the visitor mentions** (`detailFacts`). Smaller prompts
     answer faster and stretch the free tiers.
4. It tries providers in order (`lib/mochi/providers.ts`), streaming the reply.
   If a provider is busy (429), down or slow to start, the next one is tried.
5. If every provider fails, it answers from the facts offline (`lib/mochi/rag.ts`,
   `lib/mochi/offline.ts`) and labels the reply as offline.

The response header `X-Mochi-Mode` says which happened: `ai`, `fallback` or `offline`.

## Providers and speed

| Order | Provider | Model | Typical time to first word |
|---|---|---|---|
| 1 | Groq | `openai/gpt-oss-120b`, reasoning effort "low" | ~0.3–1.0 s |
| 2 | Google Gemini | `gemini-flash-lite-latest` | ~0.7–1.0 s |
| 3 | OpenRouter (optional) | `meta-llama/llama-3.3-70b-instruct:free` | varies |
| 4 | Any OpenAI-compatible API (optional) | your choice | varies |

Measured from India, December 2026. Free-tier limits and model names change;
override them with the variables in [ENVIRONMENT.md](ENVIRONMENT.md).

Groq's free tier allows only a couple of these questions per minute. When it is
busy it answers "429" immediately and the guide falls straight through to Gemini.

## Page actions (safety)

The AI can only request actions from a fixed allow-list (`lib/mochi/actions.ts`).
Every argument is an enum (section names, project IDs, link names). The server
validates the model's tool calls and the browser validates them again before acting.
Action markers travel in the text stream as `\u001eA{json}\u001e` and only the
server can emit them (the marker character is stripped from model text).

## Honesty rules

The prompt tells the guides to use only the portfolio facts, keep job titles exact,
never invent metrics or results, and say "I don't know, email her" for anything
not in the facts (salary, notice period, etc.). Only the public email, LinkedIn and
GitHub are ever shared.
