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
- `index.html`, `portfolio.css`, `portfolio.js`: the portfolio. The timeline, validation demo and skill data live at the bottom of `portfolio.js`.
- `projects.js`, `projects.css`: projects and the pop-up (Summary → Why this project → Code access).
  The CV and racing diffusion projects are marked `pending: true`. Fill in their summary and why, then remove `pending`.
- `chat.html`, `chat.css`, `app.js`, `data.js`: the chatbot. `data.js` holds its content.
- `assets/`: resume PDF and favicon. `assets/projects/` holds images pulled from the public repos (MatXtract, Neural Compression).

Project images and graphs: add `gallery: [{ src, caption }]` and/or `charts: [...]` to a project in `projects.js`.
Chart types: `ba` (before → after bars) and `bars` (single values; the best one is highlighted).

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
