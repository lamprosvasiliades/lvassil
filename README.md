# Dr. Lampros Vasiliades — Academic Website

Personal & academic website for **Dr. Lampros Vasiliades**, Assistant Professor of Engineering Hydrology, Department of Civil Engineering, University of Thessaly.

- **Live Site:** https://lamprosvasiliades.github.io/lvassil/
- **Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide Icons

## Updating Content (`src/data/`)

All CV content is separated from the UI in typed data modules under `src/data/`:

- `src/data/profile.ts` — Bio (EN/GR), academic profile links, contact info, metrics, research interests, CV PDF references
- `src/data/experience.ts` — Academic career, education, administrative roles, consulting studies, awards
- `src/data/publications.ts` — Complete catalog of publications (journals, conference proceedings, abstracts, books, presentations, theses)
- `src/data/projects.ts` — Funded European and national research programs
- `src/data/teaching.ts` — Undergraduate & postgraduate courses, eClass notes links, Erasmus+ mobility, thesis supervisions
- `src/data/serviceAndSkills.ts` — Editorial boards, Special Issues, COST Actions, societies, conference committees, technical skills

CV PDFs and the portrait photo live under `public/cv/` and `public/assets/`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
