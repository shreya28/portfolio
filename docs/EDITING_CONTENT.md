# Editing content

All the words on the site live in `content/`. You almost never need to touch
`components/`.

| File | What's in it |
|---|---|
| `content/site.ts` | The facts used by every design and by the AI guides: name, links, education, CGPA, experience, projects, research, skills, achievements, certifications, activities |
| `content/pastel.ts` | Pastel-only copy: tagline, Mochi's section lines (`guideLines`), Mochi's reactions and idle chatter (`reactions`), pastel skill groups, project description overrides |
| `content/classic.ts` | Classic-mode copy |
| `components/agent/personas.ts` | Byte, Nova and Pixel's lines |
| `public/resume.pdf` | The résumé every "Resume" button opens |

## Typical edits

**Add an internship:** add an entry to `experience` in `content/site.ts`
(organization, role, period, contributions, technologies). It appears in all four
designs, the internship counters update automatically, and the guides learn it.

**Add a project:** add an entry to `projects` in `content/site.ts`. Optional fields
(`github`, `live`, `stack`, `features`, `approach`) only show when filled in, so
the site never displays empty placeholders.

**Change a Mochi line:** edit `content/pastel.ts`. Each line is
`{ text: "...", mood: "excited" }`. Moods: happy, excited, laughing, surprised,
thinking, sleepy. Lists are picked at random or in rotation.

## After editing

```powershell
npm run dev        # look at it on http://localhost:3001
npm run check      # catches typos in the code before you publish
git add -A
git commit -m "Add <what you changed>"
git push
npm run deploy     # publish to the live site
```

## Rule

Only put verified facts in `content/`. The AI guides repeat what is there to
recruiters, so an invented number would be repeated too.
