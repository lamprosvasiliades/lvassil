import type {
  ConferenceCommittee,
  CostAction,
  EditorialRole,
  LocalizedText,
  SkillGroup,
  SpecialIssue,
} from './types';

export const editorialBoards: EditorialRole[] = [
  {
    id: 'ed-water',
    journal: 'Water (MDPI)',
    period: { en: '2018 – Present', gr: '2018 – Σήμερα' },
    url: 'http://www.mdpi.com/journal/water/editors',
  },
  {
    id: 'ed-earth',
    journal: 'Earth (MDPI)',
    period: { en: '2020 – Present', gr: '2020 – Σήμερα' },
    url: 'https://www.mdpi.com/journal/earth/editors',
  },
  {
    id: 'ed-frontiers',
    journal: 'Frontiers in Environmental Science',
    period: { en: '2021 – Present', gr: '2021 – Σήμερα' },
    url: 'https://www.frontiersin.org/journals/environmental-science/editors',
  },
  {
    id: 'ed-hee',
    journal: 'Hydroecology and Engineering (SciePublish)',
    period: { en: '2024 – Present', gr: '2024 – Σήμερα' },
    url: 'https://www.sciepublish.com/journals/hee/editors',
  },
];

export const specialIssues: SpecialIssue[] = [
  {
    id: 'si-1',
    journal: 'Water (MDPI)',
    title: 'Hydrological Hazards: Modelling, Monitoring, Management and Mitigation Measures',
    url: 'https://www.mdpi.com/journal/water/special_issues/2SONI9LA3J',
  },
  {
    id: 'si-2',
    journal: 'Water (MDPI)',
    title: 'Understanding, Modelling and Mitigating Flood, Drought and other Extreme Weather Events',
    url: 'https://www.mdpi.com/journal/water/special_issues/flood_drought_extreme_weather',
  },
  {
    id: 'si-3',
    journal: 'Water (MDPI)',
    title: 'Hydrological and Hydro-Meteorological Extremes and Related Risk and Uncertainty',
    url: 'https://www.mdpi.com/journal/water/special_issues/hydrological_hydrometeorological_extremes',
  },
  {
    id: 'si-4',
    journal: 'Sustainability (MDPI)',
    title: 'Natural Disasters: Modelling, Monitoring, Management and Mitigation Procedures',
    url: 'https://www.mdpi.com/journal/sustainability/special_issues/WBTTWT024F',
  },
  {
    id: 'si-5',
    journal: 'Frontiers in Water',
    title: 'Innovations in Water Management and Hydrological Insights from Integration of On-Farm Strategies and Remote Sensing',
    url: 'https://www.frontiersin.org/research-topics/59009/innovations-in-water-management-and-hydrological-insights-from-integration-of-on-farm-strategies-and-remote-sensing',
  },
];

export const costActions: CostAction[] = [
  {
    id: 'cost-ca15206',
    code: 'COST CA15206',
    title: 'Payments for Ecosystem Services (Forests for Water) (PES)',
    role: {
      en: 'Substitute National Representative for Greece',
      gr: 'Αναπληρωματικός Εθνικός Εκπρόσωπος Ελλάδας',
    },
    period: '2016–2020',
  },
  {
    id: 'cost-es1404',
    code: 'COST ES1404',
    title: 'A European network for a harmonised monitoring of snow for the benefit of climate change scenarios, hydrology and numerical weather prediction (Harmosnow)',
    role: {
      en: 'National Representative for Greece',
      gr: 'Εθνικός Εκπρόσωπος Ελλάδας',
    },
    period: '2016–2018',
  },
  {
    id: 'cost-es0901',
    code: 'COST ES0901',
    title: 'National Procedures for Flood Frequency Analysis (FloodFreq)',
    role: {
      en: 'Substitute National Representative for Greece',
      gr: 'Αναπληρωματικός Εθνικός Εκπρόσωπος Ελλάδας',
    },
    period: '2011–2014',
  },
];

export const conferenceCommittees: ConferenceCommittee[] = [
  {
    id: 'conf-2026-ecws10',
    year: 2026,
    title: '10th International Electronic Conference on Water Sciences: "Innovations in Water Sciences for Managing Water-Related Risks and Vulnerable Water Systems"',
    dateLocation: '24–27 November 2026',
  },
  {
    id: 'conf-2026-iocea',
    year: 2026,
    title: '1st International Online Conference on Earth Science (IOCEA 2026)',
    dateLocation: '2–4 September 2026',
  },
  {
    id: 'conf-2026-iconhic',
    year: 2026,
    title: 'International Conference ICONHIC 2026 — Special Session "Disasters in Thessaly after Daniel and Elias storms"',
    dateLocation: '29 June – 2 July 2026 · Chania, Greece',
  },
  {
    id: 'conf-2025-ecws9',
    year: 2025,
    title: '9th International Electronic Conference on Water Sciences: "Recent Advances in Water Sciences under a Variable and Changing Environment"',
    dateLocation: '11–14 November 2025',
  },
  {
    id: 'conf-2024-ecws8',
    year: 2024,
    title: '8th International Electronic Conference on Water Sciences: "Innovative Trends to Reshape the Water Science, Technology and Engineering"',
    dateLocation: '14–16 October 2024',
  },
  {
    id: 'conf-2023-ecws7',
    year: 2023,
    title: '7th International Electronic Conference on Water Sciences: "Adaptive Water Resources Management in an Era of Changing Climatic, Environmental and Social Conditions"',
    dateLocation: 'March 2023',
    url: 'https://ecws-7.sciforum.net/',
  },
  {
    id: 'conf-2018-ecws3',
    year: 2018,
    title: '3rd International Electronic Conference on Water Sciences: "Hydrological Extremes and Related Risk and Uncertainty"',
    dateLocation: 'November 2018',
    url: 'https://sciforum.net/conference/ECWS-3',
  },
  {
    id: 'conf-2012-volos',
    year: 2012,
    title: 'International Conference on Advanced Methods for Flood Estimation in a Variable and Changing Environment',
    dateLocation: 'October 2012 · Volos, Greece',
  },
  {
    id: 'conf-2006-hydromedon',
    year: 2006,
    title: 'Δίκτυο «υδροΜΕΔΩΝ» — 3η Πανελλήνια Ημερίδα Υδρολογίας και Υδατικών Πόρων',
    dateLocation: '3 November 2006 · Volos, Greece',
  },
  {
    id: 'conf-2003-gis',
    year: 2003,
    title: 'International Symposium on Geographical Information Systems and Remote Sensing: Environmental Applications',
    dateLocation: 'November 2003 · Volos, Greece',
  },
];

export const reviewerJournals: string[] = [
  'Advances in Geosciences',
  'Advances in Meteorology',
  'Agricultural Water Management',
  'Applied Water Science',
  'Atmosphere',
  'Climate Dynamics',
  'Desalination and Water Treatment',
  'Environmental Processes',
  'European Water',
  'Fresenius Environmental Bulletin',
  'Geosciences',
  'Global NEST Journal',
  'Hydrological Processes',
  'Hydrology Research',
  'International Journal of Climatology',
  'International Journal of Water',
  'Journal of Hydro-Environment Research',
  'Journal of Hydrology',
  'Journal of Spatial Hydrology',
  'Natural Hazards and Earth System Sciences',
  'Regional Environmental Change',
  'Science of the Total Environment',
  'Stochastic Environmental Research and Risk Assessment',
  'Theoretical and Applied Climatology',
  'Water',
  'Water Policy',
  'Water Resources Management',
  'Water Supply',
];

export const researchEvaluations: LocalizedText[] = [
  {
    en: 'Proposal Evaluator — EEA Grants 2014–2021 "Water Management" Programme, Call No. 2 ("Specific measures related to Greece\'s supported programme of measures")',
    gr: 'Αξιολογητής προτάσεων στο Πρόγραμμα «Διαχείρισης Υδάτων» του ΧΜ ΕΟΧ 2014–2021, Πρόσκληση Νο 2',
  },
  {
    en: 'Proposal Evaluator — RIS3Crete Priority Axis 1, Action 1.b.1 ("Energy and Environment" thematic field)',
    gr: 'Αξιολογητής προτάσεων RIS3Crete, Α.Π. 1 / Δράση 1.b.1 στο θεματικό πεδίο «Ενέργεια και Περιβάλλον»',
  },
  {
    en: 'Proposal Evaluator — Operational Programme "Education and Lifelong Learning" (PEGA, "Environment" thematic field)',
    gr: 'Αξιολογητής προτάσεων «Πρόγραμμα Επικαιροποίησης Γνώσεων Αποφοίτων ΑΕΙ» (ΠΕΓΑ) στο θεματικό πεδίο «Περιβάλλον»',
  },
  {
    en: 'Proposal Evaluator — University of Patras Basic Research Program "K. Caratheodory" ("Environment" field)',
    gr: 'Αξιολογητής προτάσεων Βασικής Έρευνας «Κ. Καραθεοδωρή» του Πανεπιστημίου Πατρών («Περιβάλλον»)',
  },
  {
    en: 'Registered Evaluator — General Secretariat for Research and Innovation (GSRI / ΓΓΕΤ)',
    gr: 'Εγγεγραμμένος στο Μητρώο Αξιολογητών της Γενικής Γραμματείας Έρευνας και Τεχνολογίας',
  },
];

export interface SocietyItem {
  acronym: string;
  name: LocalizedText;
  url?: string;
}

export const scientificSocieties: SocietyItem[] = [
  {
    acronym: 'IAHS',
    name: { en: 'International Association of Hydrological Sciences', gr: 'International Association of Hydrological Sciences (IAHS)' },
    url: 'https://iahs.info/',
  },
  {
    acronym: 'EGU',
    name: { en: 'European Geosciences Union', gr: 'European Geophysical Union (EGU)' },
    url: 'https://www.egu.eu/',
  },
  {
    acronym: 'IAHR',
    name: { en: 'International Association for Hydro-Environment Engineering and Research', gr: 'International Association for Hydro-Environment Engineering and Research (IAHR)' },
    url: 'https://www.iahr.org/',
  },
  {
    acronym: 'EWRA',
    name: { en: 'European Water Resources Association', gr: 'European Water Resources Association (EWRA)' },
    url: 'https://www.ewra.net/',
  },
  {
    acronym: 'iEMSs',
    name: { en: 'International Environmental Modelling and Software Society', gr: 'International Environmental Modelling and Software Society (iEMSs)' },
    url: 'https://iemss.org/',
  },
  {
    acronym: 'Global NEST',
    name: { en: 'Global Network for Environmental Science and Technology', gr: 'Global Network for Environmental Science and Technology (Global Nest)' },
    url: 'https://www.gnest.org/',
  },
  {
    acronym: 'HHA / ΕΥΕ',
    name: { en: 'Hellenic Hydrotechnical Association', gr: 'Ελληνική Υδροτεχνική Ένωση (ΕΥΕ)' },
    url: 'https://eye.web.auth.gr/',
  },
  {
    acronym: 'HMS / ΕΜΤΕ',
    name: { en: 'Hellenic Meteorological Society', gr: 'Ελληνική Μετεωρολογική Ένωση (ΕΜΤΕ)' },
    url: 'http://www.emte.gr/index.php/gr/',
  },
  {
    acronym: 'ΕΠΠΕ',
    name: { en: 'Association of Greek Environmental Scientists', gr: 'Ένωση Πτυχιούχων Περιβαλλοντολόγων Ελλάδας (ΕΠΠΕ)' },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'hydro-modelling',
    title: {
      en: 'Hydrological, Hydraulic & Groundwater Modelling',
      gr: 'Υδρολογική, Υδραυλική & Υπόγεια Προσομοίωση',
    },
    items: [
      'HEC-HMS',
      'HEC-RAS',
      'MIKE FLOOD',
      'MIKE SHE',
      'MIKE URBAN',
      'SWMM (Storm Water Management Model)',
      'HydroWorks',
      'MOUSE (DHI)',
      'EPANET',
      'MODFLOW',
      'UBC Watershed Model',
    ],
  },
  {
    id: 'gis-cad',
    title: {
      en: 'GIS, Remote Sensing & CAD',
      gr: 'ΓΣΠ (GIS), Τηλεπισκόπηση & CAD',
    },
    items: ['ArcGIS', 'QGIS', 'AutoCAD'],
  },
  {
    id: 'programming',
    title: {
      en: 'Programming & Scientific Computing',
      gr: 'Γλώσσες Προγραμματισμού & Ανάλυση Δεδομένων',
    },
    items: ['R-project / RStudio', 'MATLAB', 'Fortran', 'Visual Basic'],
  },
  {
    id: 'office',
    title: {
      en: 'Productivity & Office Suites',
      gr: 'Αυτοματισμός Γραφείου',
    },
    items: ['Microsoft Office', 'LibreOffice'],
  },
];

export const languagesList: { name: LocalizedText; level: LocalizedText }[] = [
  {
    name: { en: 'Greek', gr: 'Ελληνικά' },
    level: { en: 'Native', gr: 'Μητρική γλώσσα' },
  },
  {
    name: { en: 'English', gr: 'Αγγλικά' },
    level: {
      en: 'Fluent (M.Sc. UK, 1996 · Cambridge First Certificate, 1992)',
      gr: 'Άριστη γνώση (Πτυχίο Αγγλικού Πανεπιστημίου 1996 · First Certificate Cambridge 1992)',
    },
  },
  {
    name: { en: 'Italian', gr: 'Ιταλικά' },
    level: { en: 'Basic / Limited working knowledge', gr: 'Περιορισμένη γνώση' },
  },
];

export const summerSchoolInfo: LocalizedText = {
  en: 'COST 719 Summer School: "Applications of GIS in Meteorology and Climatology", 26–30 September 2005, Florence, Italy.',
  gr: 'Summer School COST 719: «Applications of GIS in Meteorology and Climatology», 26–30 Σεπτεμβρίου 2005, Φλωρεντία, Ιταλία.',
};
