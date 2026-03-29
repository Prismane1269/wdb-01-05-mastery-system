# Web Developer Bootcamp 01-05 Mastery System

This folder contains a complete static learning product built from the bundled transcript file:

- `1. MD(1-5).md`

It includes:

- a content-driven mastery hub covering Phases 0-10
- a companion static project that applies the module concepts in a real build
- no framework, no bundler, and no backend requirement

## Folder Structure

```text
module-01-05-mastery/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── app.js
│       ├── render.js
│       └── content/
│           └── module-01-05.js
└── projects/
    └── marathon-mastery-site/
        ├── index.html
        └── styles.css
```

## How To Open It

Because the hub uses JavaScript modules loaded as local files, the safest way to preview it is through a tiny local web server.

From this folder:

```bash
cd module-01-05-mastery
python3 -m http.server 4173
```

Then open:

- `http://127.0.0.1:4173/`

## What The Mastery Hub Includes

- **Phase 0**: transcript analysis, syllabus extraction, dependency map, knowledge gaps, roadmap
- **Phase 1**: deep teaching for Modules 01-05 using a structured topic template
- **Phase 2**: interactive concept checks, guided practice, reflection, active recall, mastery criteria
- **Phase 3**: fundamentals backfill for missing prerequisite knowledge
- **Phase 4**: real-world application guidance and implementation drills
- **Phase 5**: mastery task ladder from foundation to challenge work
- **Phase 6**: project recommendation, design system, planning, and mapping
- **Phase 7**: project build execution notes plus the finished companion site
- **Phase 8**: recap and cheat sheets
- **Phase 9**: assessment and challenge bank
- **Phase 10**: professional insights and next steps

## Companion Project

The companion build lives here:

- `projects/marathon-mastery-site/index.html`

It demonstrates:

- semantic HTML landmarks
- structured headings and lists
- tables for event schedule data
- accessible labels and grouped form controls
- native HTML validation
- responsive, polished CSS

## Notes

- The mastery hub stores some UI progress in `localStorage`.
- The project is intentionally HTML/CSS-first to match the learning stage of Modules 01-05.
- The authored teaching content expands the transcript substantially instead of summarizing it.
