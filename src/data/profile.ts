import type { ProfileData } from './types';

export const profileData: ProfileData = {
  name: {
    en: 'Lampros Vasiliades',
    gr: 'Λάμπρος Βασιλειάδης',
  },
  honorificTitle: {
    en: 'Dr. Lampros Vasiliades',
    gr: 'Δρ. Λάμπρος Βασιλειάδης',
  },
  role: {
    en: 'Assistant Professor',
    gr: 'Επίκουρος Καθηγητής',
  },
  specialization: {
    en: 'Engineering Hydrology',
    gr: 'Τεχνική Υδρολογία',
  },
  department: {
    en: 'Department of Civil Engineering',
    gr: 'Τμήμα Πολιτικών Μηχανικών',
  },
  division: {
    en: 'Hydraulic and Environmental Engineering Division',
    gr: 'Τομέας Υδραυλικής και Περιβαλλοντικής Τεχνικής',
  },
  institution: {
    en: 'University of Thessaly',
    gr: 'Πανεπιστήμιο Θεσσαλίας',
  },
  labName: {
    en: 'Laboratory of Hydrology and Aquatic Systems Analysis',
    gr: 'Εργαστήριο Υδρολογίας και Ανάλυσης Υδατικών Συστημάτων',
  },
  labUrl: 'http://hydrolab.civ.uth.gr/',
  photoUrl: `${import.meta.env.BASE_URL}assets/lv_photo.jpeg`,
  address: {
    en: 'Pedion Areos, 38334 Volos, Greece',
    gr: 'Πεδίον Άρεως, 38334 Βόλος, Ελλάδα',
  },
  officePhone: '+30 2421074115',
  email: 'lvassil@civ.uth.gr',
  shortTagline: {
    en: 'Extreme hydrological events, hydrodynamic modelling, climate resilience & hydroinformatics.',
    gr: 'Ακραία υδρολογικά φαινόμενα, υδροδυναμική προσομοίωση, κλιματική ανθεκτικότητα & υδροπληροφορική.',
  },
  bio: {
    en: 'Dr. Lampros Vasiliades is an Assistant Professor of Engineering Hydrology in the Department of Civil Engineering at the University of Thessaly, Greece, and a founding member of the Laboratory of Hydrology and Aquatic Systems Analysis. He holds a B.Sc. in Environmental Science from the University of the Aegean, an M.Sc. in Environmental Engineering from Newcastle University (UK), and a Ph.D. in Hydrology and Water Resources from the University of Thessaly. His research focuses on the analysis, modeling, and forecasting of extreme hydrological events (floods and droughts), deterministic and stochastic hydrological and hydrodynamic modeling, climate change impacts on water resources, and geoinformatics applications in hydrosystems.',
    gr: 'Ο Δρ. Λάμπρος Βασιλειάδης είναι Επίκουρος Καθηγητής με γνωστικό αντικείμενο «Τεχνική Υδρολογία» στο Τμήμα Πολιτικών Μηχανικών του Πανεπιστημίου Θεσσαλίας και ιδρυτικό μέλος του Εργαστηρίου Υδρολογίας και Ανάλυσης Υδατικών Συστημάτων. Είναι πτυχιούχος του Τμήματος Περιβάλλοντος του Πανεπιστημίου Αιγαίου, κάτοχος M.Sc. στην Περιβαλλοντική Μηχανική από το University of Newcastle Upon Tyne (Ηνωμένο Βασίλειο) και Διδακτορικού Διπλώματος στην Υδρολογία και τους Υδατικούς Πόρους από το Πανεπιστήμιο Θεσσαλίας. Το ερευνητικό του έργο εστιάζει στην ανάλυση, προσομοίωση και πρόγνωση ακραίων υδρολογικών φαινομένων (πλημμύρες και ξηρασίες), στη διαχείριση υδατικών πόρων, στις επιπτώσεις της κλιματικής αλλαγής και στις εφαρμογές ΓΣΠ και τηλεπισκόπησης σε υδροσυστήματα.',
  },
  profileLinks: [
    {
      id: 'scholar',
      label: 'Google Scholar',
      sublabel: 'h-index 28',
      url: 'https://scholar.google.com/citations?user=4LdoQZAAAAAJ&hl=el',
    },
    {
      id: 'scopus',
      label: 'Scopus',
      sublabel: 'ID: 6603646841',
      url: 'https://www.scopus.com/authid/detail.uri?authorId=6603646841',
    },
    {
      id: 'wos',
      label: 'Web of Science',
      sublabel: 'B-4097-2014',
      url: 'https://www.webofscience.com/wos/author/record/B-4097-2014',
    },
    {
      id: 'orcid',
      label: 'ORCID',
      sublabel: '0000-0002-1427-0007',
      url: 'https://orcid.org/0000-0002-1427-0007',
    },
    {
      id: 'lab',
      label: 'Hydrolab UTH',
      sublabel: 'hydrolab.civ.uth.gr',
      url: 'http://hydrolab.civ.uth.gr/',
    },
  ],
  cvDocuments: [
    {
      id: 'cv-en',
      label: {
        en: 'Short CV (English)',
        gr: 'Σύντομο CV (Αγγλικά)',
      },
      meta: {
        en: 'PDF · Nov 2026',
        gr: 'PDF · Νοέμβριος 2026',
      },
      href: `${import.meta.env.BASE_URL}cv/CV_Vasiliades_short_eng_new_pubs.pdf`,
      filename: 'CV_Vasiliades_short_eng_new_pubs.pdf',
    },
    {
      id: 'cv-gr',
      label: {
        en: 'Full CV (Greek)',
        gr: 'Πλήρες CV (Ελληνικά)',
      },
      meta: {
        en: 'PDF · Sept 2026 (33 pp.)',
        gr: 'PDF · Σεπτέμβριος 2026 (33 σελ.)',
      },
      href: `${import.meta.env.BASE_URL}cv/Lampros_gr_cv_20260910.pdf`,
      filename: 'Lampros_gr_cv_20260910.pdf',
    },
  ],
  metrics: [
    {
      id: 'scholar-citations',
      value: 3930,
      suffix: '+',
      label: {
        en: 'Google Scholar Citations',
        gr: 'Αναφορές Google Scholar',
      },
      detail: {
        en: 'h-index: 28 · i10-index: 39',
        gr: 'h-index: 28 · i10-index: 39',
      },
    },
    {
      id: 'scopus-citations',
      value: 2150,
      suffix: '+',
      label: {
        en: 'Scopus Citations',
        gr: 'Αναφορές Scopus',
      },
      detail: {
        en: 'h-index: 23 · >1,990 independent',
        gr: 'h-index: 23 · >1.990 ανεξάρτητες',
      },
    },
    {
      id: 'peer-reviewed',
      value: 140,
      suffix: '+',
      label: {
        en: 'Refereed Publications',
        gr: 'Δημοσιεύσεις με Κρίση',
      },
      detail: {
        en: '51 journals · 89 conference papers',
        gr: '51 περιοδικά · 89 πρακτικά συνεδρίων',
      },
    },
    {
      id: 'research-projects',
      value: 44,
      suffix: '',
      label: {
        en: 'Research Programs',
        gr: 'Ερευνητικά Προγράμματα',
      },
      detail: {
        en: 'Horizon 2020, Erasmus+, PRIMA, COST',
        gr: 'Horizon 2020, Erasmus+, PRIMA, COST',
      },
    },
  ],
  researchInterests: [
    {
      en: 'Deterministic, stochastic, lumped & distributed watershed hydrological modelling',
      gr: 'Υδρολογική προσομοίωση λεκανών απορροής με προσδιοριστικά, στοχαστικά, αδρομερή και κατανεμημένα μοντέλα',
    },
    {
      en: 'Flood discharge & drought estimation, modelling, and forecasting methodologies',
      gr: 'Μεθοδολογίες εκτίμησης πλημμυρικών απορροών και ξηρασιών',
    },
    {
      en: 'Hydraulic & hydrodynamic modelling of mountainous, peri-urban and urban streams',
      gr: 'Υδραυλική-υδροδυναμική προσομοίωση υδατορεμάτων ορεινών, ημιαστικών και αστικών περιοχών',
    },
    {
      en: 'GIS & remote sensing applications in hydrology and water resources management',
      gr: 'Εφαρμογές GIS και τηλεπισκόπησης στην υδρολογία και στη διαχείριση υδατικών πόρων',
    },
    {
      en: 'Hydroinformatics',
      gr: 'Υδροπληροφορική',
    },
    {
      en: 'Climate change impacts on hydrological processes and water resources',
      gr: 'Επιπτώσεις κλιματικής αλλαγής στους υδατικούς πόρους',
    },
    {
      en: 'Land-use change impacts on water resources',
      gr: 'Επιπτώσεις αλλαγών χρήσεων γης στους υδατικούς πόρους',
    },
    {
      en: 'Integrated water resources management',
      gr: 'Διαχείριση υδατικών πόρων',
    },
    {
      en: 'Spatiotemporal distribution analysis of hydrometeorological parameters',
      gr: 'Ανάλυση χωρικής και χρονικής κατανομής υδρο-μετεωρολογικών παραμέτρων',
    },
    {
      en: 'Analysis, design, and operational simulation of hydraulic works & reservoirs',
      gr: 'Ανάλυση, σχεδιασμός και προσομοίωση της λειτουργίας υδροτεχνικών έργων',
    },
    {
      en: 'Water quality & runoff contamination modelling with distributed models',
      gr: 'Ανάλυση και προσομοίωση ποιοτικών χαρακτηριστικών απορροής με χρήση κατανεμημένων υδρολογικών και υδραυλικών μοντέλων',
    },
    {
      en: 'Analysis and modelling of natural environmental hazards',
      gr: 'Μελέτη, ανάλυση και προσομοίωση φυσικών περιβαλλοντικών κινδύνων',
    },
    {
      en: 'Environmental impact assessments for hydraulic engineering projects',
      gr: 'Περιβαλλοντικές μελέτες υδροτεχνικών έργων',
    },
  ],
};
