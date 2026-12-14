# Portfolio + Chatbot — Nithish Sriram Srinivasan

A portfolio you talk to. Visitors ask questions and get answers with links to the relevant page or repo.
It's a static site: no backend, no API key, no build step.

## How the site is organized
The page reads like a data pipeline. Each stage is one part of who I am:

| Stage | Pipeline meaning | On the site | Interaction |
|---|---|---|---|
| 01 Ingest | raw inputs | background: education → IBM → M.S. → Project 990 → research → now | clickable career timeline |
| 02 Validate | quality checks | core craft: data validation and ground truth | "Run validation" demo on a messy batch + real evidence |
| 03 Explore | feature space | skills, each with the evidence of where it was used | skill explorer |
| 04 Model | training runs | experience (roles as runs) | — |
| 05 Evaluate | held-out results | projects + baseline → final metrics | 3-screen project pop-ups |
| 06 Deploy | live in production | what I'm doing now and what's next | — |

The hero animation is one diffusion process (noise → sample) on three domains: Quantum, Computer Vision and Autonomous Racing.

## Files
- `profile.js`: **the facts about me**: roles, education, certifications, awards, skills (with evidence) and cross-cutting themes. The page and the chatbot both read it.
- `projects.js`, `projects.css`: every project (summary, why, repo/demo, images, charts) and the 3-screen pop-up. Projects with `repo: null` show a "private repository" screen.
- `bot.js`: the chatbot engine. It builds every answer from `profile.js` + `projects.js`, so **edit facts there, not in the bot**. It says when something isn't in the data instead of guessing.
- `index.html`, `portfolio.css`, `portfolio.js`: the main page (lifecycle stages, featured repositories, achievements).
- `about.html`, `about.js`: the full summary page. Experience, projects, skills, education and achievements are rendered from `profile.js` + `projects.js`; the story and "how I work" text is in the HTML.
- `field.js`: the background, contour lines of an energy landscape that lose their noise as you scroll (like a diffusion model's reverse process). Shared by both pages.

Style: night #16191c, steel #d5dbe0, white, and one alarm-red accent #e8251a used sparingly. Inter Tight for headings, Inter for text.
- `chat.html`, `chat.css`, `app.js`, `data.js`: the chat page; `data.js` only holds the suggested starter questions.
- `assets/`: resume PDF, favicon, and project images in `assets/projects/`.

After editing, bump the `?v=` number on the script/style links in `index.html` and `chat.html` so visitors don't get a stale mix of old and new files.

## Run locally
```bash
python3 -m http.server 5173
```
Then open http://localhost:5173

## Add a new topic
Add an object to `TOPICS` in `data.js`:
```js
{
  id: "newproject",
  keywords: ["my new project", "keyword"],   // multi-word phrases score higher
  answer: `<p>HTML answer…</p>`,
  links: [{ label: "Repo", url: "https://github.com/…", icon: "github" }],
  followups: ["Tell me about your projects"],
}
```

## Deploy (GitHub Pages)
1. Create a repo such as `nithishsrirams.github.io` and push these files.
2. In the repo, go to Settings → Pages → Deploy from branch → `main` / root.
3. The site will be live at `https://nithishsrirams.github.io`.

Deep link to a question: `?q=What+did+you+do+at+IBM`
