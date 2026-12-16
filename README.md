# Dr. Lampros Vasiliades — Academic Website

Personal & academic website for **Dr. Lampros Vasiliades**, Assistant Professor of Engineering Hydrology, Department of Civil Engineering, University of Thessaly.

- **Live Site:** https://lamprosvasiliades.github.io/lvassil/
- **Visual CMS (Browser Editing):** https://app.pagescms.org (Sign in with GitHub → select `lamprosvasiliades/lvassil`)
- **Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide Icons

---

## Εύκολη Ενημέρωση από τον Browser (Pages CMS — χωρίς κώδικα)

1. Άνοιξε το **https://app.pagescms.org** και κάνε σύνδεση με τον λογαριασμό σου στο GitHub (`lamprosvasiliades`).
2. Επίλεξε το repository **`lamprosvasiliades/lvassil`**.
3. Από το αριστερό μενού μπορείς να επεξεργαστείς όλες τις ενότητες μέσω απλών φορμών:
   - **Profile, Bio & Metrics** (`src/data/content/profile.json`) — αναφορές, h-index, βιογραφικό, σύνδεσμοι CV PDF.
   - **Publications → Recent Publications (2024+)** (`src/data/content/publications_recent.json`) — γρήγορη προσθήκη νέων δημοσιεύσεων.
   - **Publications → Publications Archive (1995–2023)** (`src/data/content/publications_archive.json`) — ιστορικό αρχείο δημοσιεύσεων.
   - **Research Projects** (`src/data/content/projects.json`) — ερευνητικά προγράμματα.
   - **Teaching & Supervision** (`src/data/content/teaching.json`) — μαθήματα, eClass, Erasmus+ mobility, επιβλέψεις διατριβών.
   - **Career, Education & Awards** (`src/data/content/experience.json`) — εμπειρία, σπουδές, μελέτες, διακρίσεις.
   - **Service, Editorial & Skills** (`src/data/content/serviceAndSkills.json`) — εκδοτικό έργο, COST Actions, δεξιότητες.
   - **Media → CV PDF Files / Profile & Images** — ανέβασμα νέου PDF CV (`public/cv/`) ή φωτογραφίας (`public/assets/`).
4. Πάτα **Save** — το Pages CMS κάνει commit στο `main` και το **GitHub Actions** ανανεώνει αυτόματα το live site σε ~45 δευτερόλεπτα.

---

## Updating Content via JSON / Local Development

All structured CV content lives in `src/data/content/*.json`, imported by typed wrappers in `src/data/*.ts`:

```bash
npm install
npm run dev      # local development server
npm run build    # TypeScript check + production build
```

Any push to `main` triggers `.github/workflows/deploy.yml` to build and publish automatically to GitHub Pages.

---

## Αυτόματος Συγχρονισμός Αναφορών (Google Scholar & Scopus)

Το workflow `.github/workflows/sync-metrics.yml` τρέχει αυτόματα **κάθε Δευτέρα** (και χειροκίνητα από **Actions → Sync Bibliometric Metrics → Run workflow**), ενημερώνει τους δείκτες στο `src/data/content/profile.json` και κάνει αυτόματα redeploy το site.

Για να ενεργοποιηθεί, πρόσθεσε τα API keys στο **Settings → Secrets and variables → Actions → New repository secret**:

- `SERPAPI_KEY` — Δωρεάν κλειδί από https://serpapi.com (100 αναζητήσεις/μήνα δωρεάν· η εβδομαδιαία ενημέρωση καταναλώνει μόλις 4/μήνα) για **Google Scholar** (`citations`, `h-index`, `i10-index`).
- `SCOPUS_API_KEY` — Δωρεάν ακαδημαϊκό κλειδί από https://dev.elsevier.com για **Scopus** (`citations`, `indexed documents`, και `h-index` εφόσον υπάρχει ιδρυματική πρόσβαση).
- `SCOPUS_INSTTOKEN` *(προαιρετικό)* — Ιδρυματικό Elsevier token (αν διατίθεται από το Π.Θ.) για πλήρη πρόσβαση στο `h-index`.

