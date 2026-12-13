import type { ConsultingStudy, TimelineEntry } from './types';

export const timelineEntries: TimelineEntry[] = [
  // Academic positions
  {
    id: 'acad-asst-prof',
    category: 'academic',
    period: {
      en: 'Nov 2022 – Present',
      gr: 'Νοέμβριος 2022 – Σήμερα',
    },
    title: {
      en: 'Assistant Professor of Engineering Hydrology',
      gr: 'Επίκουρος Καθηγητής «Τεχνική Υδρολογία»',
    },
    organization: {
      en: 'Department of Civil Engineering, University of Thessaly',
      gr: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    },
    location: {
      en: 'Volos, Greece',
      gr: 'Βόλος',
    },
    badge: {
      en: 'Current Position',
      gr: 'Τρέχουσα Θέση',
    },
    summary: {
      en: 'Hydraulic and Environmental Engineering Division (OGG 2759/2.11.2022/Vol. C & 3457/13.07.2026/Vol. C). Teaching undergraduate and postgraduate courses and leading research in flood/drought hydrology and climate resilience.',
      gr: 'Τομέας Υδραυλικής και Περιβαλλοντικής Τεχνικής (ΦΕΚ 2759/2.11.2022/τ.Γ’ & 3457/13.07.2026/τ.Γ΄). Οργάνωση και διδασκαλία προπτυχιακών και μεταπτυχιακών μαθημάτων και επιστημονική ευθύνη ερευνητικών προγραμμάτων.',
    },
    details: [
      {
        en: 'Undergraduate teaching: Geographic Information Systems; Hydrology; Surface and Groundwater Resources Simulation; Management of Extreme Hydrological Phenomena; Spatial Analysis Techniques and Remote Sensing Applications in Civil Engineering.',
        gr: 'Προπτυχιακά μαθήματα ΠΠΣ: Γεωγραφικά Συστήματα Πληροφοριών, Υδρολογία, Προσομοίωση Επιφανειακών και Υπόγειων Υδατικών Πόρων, Διαχείριση Ακραίων Υδρολογικών Φαινομένων, Ειδικές Χωρικές Αναλύσεις και Εφαρμογές Τηλεπισκόπησης.',
      },
      {
        en: 'Postgraduate teaching in MSc "Prevention, Management and Restoration of Natural Disasters and Climate Change Impacts in the Built Environment" and Interdepartmental MSc "Sustainable Management of Environmental Changes and Circular Economy [BiDiPAKO]".',
        gr: 'Μεταπτυχιακά μαθήματα στο ΠΜΣ «Πρόληψη, διαχείριση και αποκατάσταση επιπτώσεων των φυσικών καταστροφών και της κλιματικής αλλαγής στο δομημένο περιβάλλον» και στο ΔΠΜΣ ΒιΔιΠΑΚΟ.',
      },
    ],
  },
  {
    id: 'acad-edip',
    category: 'academic',
    period: {
      en: 'Jun 2014 – Oct 2022',
      gr: 'Ιούνιος 2014 – Οκτώβριος 2022',
    },
    title: {
      en: 'Teaching & Research Staff (EDIP) — Hydrology & Modelling of Aquatic and Environmental Systems',
      gr: 'Εργαστηριακό Διδακτικό Προσωπικό (ΕΔΙΠ) — Υδρολογία & Προσομοίωση Υδατικών και Περιβαλλοντικών Συστημάτων',
    },
    organization: {
      en: 'Department of Civil Engineering, University of Thessaly',
      gr: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    },
    location: {
      en: 'Volos, Greece',
      gr: 'Βόλος',
    },
    summary: {
      en: 'Hydraulic and Environmental Engineering Division (OGG 1591/17-6-2014/Vol. B). Independent teaching and co-teaching of undergraduate and postgraduate courses.',
      gr: 'Τομέας Υδραυλικής και Περιβαλλοντικής Τεχνικής (ΦΕΚ 1591/17-6-2014/τ.Β’). Οργάνωση και διδασκαλία/συνδιδασκαλία μαθημάτων σε προπτυχιακό και μεταπτυχιακό επίπεδο.',
    },
    details: [
      {
        en: 'Covered GIS, Hydrology, Hydrological Modelling and Forecasting, Stochastic Hydrology, Reservoir & Dam Design, Water Resources Management, Hydroinformatics, Floods, Droughts, and Hydrometeorological Hazards.',
        gr: 'Αντικείμενα: ΓΣΠ, υδρολογία, υδρολογική προσομοίωση & πρόγνωση, στοχαστική υδρολογία, σχεδιασμός ταμιευτήρων & φραγμάτων, διαχείριση υδατικών πόρων, υδροπληροφορική, πλημμύρες, ξηρασίες και πρόγνωση κινδύνων.',
      },
    ],
  },
  {
    id: 'acad-pd407',
    category: 'academic',
    period: {
      en: 'Feb 2011 – Jun 2014',
      gr: 'Φεβρουάριος 2011 – Ιούνιος 2014',
    },
    title: {
      en: 'Adjunct Lecturer (PD 407/80)',
      gr: 'Διδάσκων ΠΔ 407/80',
    },
    organization: {
      en: 'Department of Civil Engineering & Greek-French MSc "Hydrohasards", University of Thessaly',
      gr: 'Τμήμα Πολιτικών Μηχανικών & Ελληνο-Γαλλικό ΠΜΣ «Hydrohasards», Πανεπιστήμιο Θεσσαλίας',
    },
    location: {
      en: 'Volos, Greece',
      gr: 'Βόλος',
    },
    summary: {
      en: 'Undergraduate instruction in Stochastic Hydrology, Hydrology, and Reservoirs & Dams, and postgraduate instruction in Droughts, Floods, and Forecasting of Hydrohazards.',
      gr: 'Διδασκαλία προπτυχιακών μαθημάτων στο ΠΠΣ Τμήματος Πολιτικών Μηχανικών και μεταπτυχιακών μαθημάτων στο ΠΜΣ «Διαχείριση Υδρομετεωρολογικών Κινδύνων – Hydrohasards».',
    },
  },
  {
    id: 'acad-idax',
    category: 'academic',
    period: {
      en: 'Aug 2004 – Jun 2014',
      gr: 'Αύγουστος 2004 – Ιούνιος 2014',
    },
    title: {
      en: 'Environmental Scientist Staff (IDAX)',
      gr: 'Προσωπικό ΙΔΑΧ (ΠΕ Περιβάλλοντος)',
    },
    organization: {
      en: 'Hydraulic and Environmental Engineering Division, Department of Civil Engineering, University of Thessaly',
      gr: 'Τομέας Υδραυλικής και Περιβαλλοντικής Τεχνικής, Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    },
    location: {
      en: 'Volos, Greece',
      gr: 'Βόλος',
    },
    summary: {
      en: 'Research, laboratory support, teaching assistance (2005–2010), and diploma/postgraduate thesis technical support in the Hydraulic Engineering Division.',
      gr: 'Ερευνητική και εργαστηριακή υποστήριξη, βοηθός διδασκαλίας (2005–2010) και υποστήριξη διπλωματικών και μεταπτυχιακών εργασιών στον υδραυλικό τομέα.',
    },
  },
  {
    id: 'acad-collab',
    category: 'academic',
    period: {
      en: 'Jul 1998 – Jul 2004',
      gr: 'Ιούλιος 1998 – Ιούλιος 2004',
    },
    title: {
      en: 'Scientific & Laboratory Associate',
      gr: 'Επιστημονικός & Εργαστηριακός Συνεργάτης',
    },
    organization: {
      en: 'Dept. of Rural Environment & Natural Resources Management (PSE), University of Thessaly',
      gr: 'Τμήμα Διαχείρισης Αγροτικού Περιβάλλοντος & Φυσικών Πόρων (ΠΣΕ), Πανεπιστήμιο Θεσσαλίας',
    },
    location: {
      en: 'Volos, Greece',
      gr: 'Βόλος',
    },
    summary: {
      en: 'Teaching assistant across 8 environmental and water resources courses and laboratory support for undergraduate theses.',
      gr: 'Βοηθός διδασκαλίας σε 8 μαθήματα υδρολογίας, υδατικών πόρων, κλιματικής μεταβλητότητας και ΜΠΕ, καθώς και υποστήριξη πτυχιακών εργασιών.',
    },
  },

  // Education
  {
    id: 'edu-phd',
    category: 'education',
    period: {
      en: '2005 – 2010',
      gr: '2005 – 2010',
    },
    title: {
      en: 'Ph.D. in Hydrology and Water Resources',
      gr: 'Διδακτορικό Δίπλωμα στην Υδρολογία και τους Υδατικούς Πόρους',
    },
    organization: {
      en: 'Department of Civil Engineering, University of Thessaly',
      gr: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    },
    location: {
      en: 'Volos, Greece',
      gr: 'Βόλος',
    },
    summary: {
      en: 'Dissertation: "Spatiotemporal analysis, simulation, and forecasting of drought in the Pinios river basin, Thessaly" (391 pp.).',
      gr: 'Διδακτορική Διατριβή: «Χωροχρονική ανάλυση, προσομοίωση, και πρόγνωση ξηρασίας στην υδρολογική λεκάνη του Πηνειού ποταμού Θεσσαλίας» (391 σελ.).',
    },
    url: 'https://www.didaktorika.gr/eadd/handle/10442/22285',
  },
  {
    id: 'edu-msc',
    category: 'education',
    period: {
      en: '1995 – 1996',
      gr: '1995 – 1996',
    },
    title: {
      en: 'M.Sc. in Environmental Engineering',
      gr: 'Μεταπτυχιακό Δίπλωμα Ειδίκευσης (M.Sc.) στην Περιβαλλοντική Μηχανική',
    },
    organization: {
      en: 'Department of Civil Engineering, University of Newcastle Upon Tyne',
      gr: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Newcastle Upon Tyne',
    },
    location: {
      en: 'Newcastle upon Tyne, UK',
      gr: 'Ηνωμένο Βασίλειο',
    },
    summary: {
      en: 'Thesis: "A comparison of urban drainage software packages for the design of sewers" (130 pp.).',
      gr: 'Μεταπτυχιακή εργασία: «A comparison of urban drainage software packages for the design of sewers» (130 σελ.).',
    },
  },
  {
    id: 'edu-bsc',
    category: 'education',
    period: {
      en: '1990 – 1995',
      gr: '1990 – 1995',
    },
    title: {
      en: 'B.Sc. in Environmental Science',
      gr: 'Πτυχίο Τμήματος Περιβάλλοντος',
    },
    organization: {
      en: 'Department of Environment, University of the Aegean',
      gr: 'Τμήμα Περιβάλλοντος, Πανεπιστήμιο Αιγαίου',
    },
    location: {
      en: 'Mytilene, Greece',
      gr: 'Μυτιλήνη',
    },
    summary: {
      en: 'Thesis (with I. Mitragkos): "Polycyclic aromatic hydrocarbons (PAHs) in the environment & the use of HPLC in their determination" (260 pp.).',
      gr: 'Πτυχιακή Εργασία (με Ι. Μητράγκο): «Οι πολυκυκλικοί αρωματικοί υδρογονάνθρακες (ΡΑΗ) στο περιβάλλον & η χρήση της HPLC στον προσδιορισμό τους» (260 σελ.).',
    },
  },

  // Academic Administrative Experience
  {
    id: 'admin-dept-committees',
    category: 'administrative',
    period: {
      en: '2022 – Present',
      gr: '2022 – Σήμερα',
    },
    title: {
      en: 'Departmental Committees & Research Ethics Coordinator',
      gr: 'Μέλος Επιτροπών Τμήματος & Συντονιστής Υποεπιτροπής Ηθικής και Δεοντολογίας Έρευνας',
    },
    organization: {
      en: 'Department of Civil Engineering, University of Thessaly',
      gr: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    },
    summary: {
      en: 'Active member of academic governance committees across undergraduate, internship, ethics, and postdoctoral research oversight.',
      gr: 'Συμμετοχή στις επιτροπές ακαδημαϊκής διοίκησης, συμβουλευτικής φοιτητών, δεοντολογίας και μεταδιδακτορικής έρευνας του Τμήματος.',
    },
    details: [
      {
        en: '2025–Present: Academic Advisors Committee; Research Ethics & Deontology Subcommittee (Coordinator).',
        gr: '2025–Σήμερα: Επιτροπή Ακαδημαϊκών Συμβούλων, Υποεπιτροπή Ηθικής και Δεοντολογίας Έρευνας (Συντονιστής).',
      },
      {
        en: '2022–2024: Course & Exam Scheduling Committee; Academic Advisors Committee; Internship Advisor; Ethics & Deontology Subcommittee (Coordinator); Postdoctoral Research Committee.',
        gr: '2022–2024: Επιτροπή Προγραμματισμού Μαθημάτων & Εξετάσεων, Επιτροπή Ακαδημαϊκών Συμβούλων, Σύμβουλος Πρακτικής Άσκησης, Υποεπιτροπή Ηθικής & Δεοντολογίας (Συντονιστής), Επιτροπή Μεταδιδακτορικής Έρευνας.',
      },
    ],
  },
  {
    id: 'admin-msc-governance',
    category: 'administrative',
    period: {
      en: '2023 – Present',
      gr: '2023 – Σήμερα',
    },
    title: {
      en: 'Postgraduate Programs Governance & Deputy Scientific Director',
      gr: 'Διοίκηση Μεταπτυχιακών Προγραμμάτων & Αναπληρωτής Επιστημονικά Υπεύθυνος ΔΠΜΣ',
    },
    organization: {
      en: 'University of Thessaly',
      gr: 'Πανεπιστήμιο Θεσσαλίας',
    },
    summary: {
      en: 'Deputy Scientific Responsible (Project Code 5829), Steering & Curriculum Committee Member of BiDiPAKO MSc, and Annual Evaluation Report Committee Member for the Natural Disasters MSc.',
      gr: 'Αναπληρωτής Επιστημονικά Υπεύθυνος (κωδ. 5829), μέλος Συντονιστικής Επιτροπής & Επιτροπής Προγράμματος Σπουδών του ΔΠΜΣ ΒιΔιΠΑΚΟ (2023–Σήμερα) και Επιτροπής Ετήσιας Έκθεσης Αξιολόγησης του ΠΜΣ Φυσικών Καταστροφών (2024–Σήμερα).',
    },
  },
  {
    id: 'admin-hydrolab',
    category: 'administrative',
    period: {
      en: '2008 – Present',
      gr: '2008 – Σήμερα',
    },
    title: {
      en: 'Founding Member — Laboratory of Hydrology and Aquatic Systems Analysis',
      gr: 'Ιδρυτικό Μέλος — Εργαστήριο Υδρολογίας και Ανάλυσης Υδατικών Συστημάτων',
    },
    organization: {
      en: 'Department of Civil Engineering, University of Thessaly',
      gr: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    },
    summary: {
      en: 'Founding member contributing to laboratory research infrastructure, national/European project execution, and postgraduate mentoring.',
      gr: 'Ιδρυτικό μέλος του Εργαστηρίου με διαρκή συμβολή στην έρευνα, την υποδομή και την εκπόνηση εθνικών και ευρωπαϊκών προγραμμάτων.',
    },
    url: 'http://hydrolab.civ.uth.gr/',
  },

  // Professional / Consulting
  {
    id: 'cons-present',
    category: 'consulting',
    period: {
      en: 'Aug 2004 – Present',
      gr: 'Αύγουστος 2004 – Σήμερα',
    },
    title: {
      en: 'Hydrological, Hydraulic & Environmental Engineering Consultant',
      gr: 'Μελετητής σε Περιβαλλοντικές, Υδρολογικές & Υδραυλικές Μελέτες',
    },
    organization: {
      en: 'Public & Private Sector Projects / Official Expert Witness Committees',
      gr: 'Δημόσιος & Ιδιωτικός Τομέας / Επιτροπές Πραγματογνωμοσύνης',
    },
    summary: {
      en: 'Contributor and expert investigator on major River Basin & Flood Risk Management Plans (GR04, GR05, GR08), Karditsa flood masterplans, Volos stormwater engineering, and official Medicane "Ianos" forensic flood reports.',
      gr: 'Συμμετοχή σε Σχέδια Διαχείρισης Λεκανών Απορροής & Πλημμυρών (GR04, GR05, GR08), masterplan αντιπλημμυρικής προστασίας Καρδίτσας, υδραυλικές μελέτες Δήμου Βόλου και επίσημες πραγματογνωμοσύνες για τον «Ιανό».',
    },
  },
  {
    id: 'cons-tyrnavos',
    category: 'consulting',
    period: {
      en: 'Jul 1998 – Jul 2004',
      gr: 'Ιούλιος 1998 – Ιούλιος 2004',
    },
    title: {
      en: 'Principal — Environmental Studies & Consulting Office',
      gr: 'Γραφείο Περιβαλλοντικών Μελετών (Ελεύθερος Επαγγελματίας)',
    },
    organization: {
      en: 'Tyrnavos, Larissa Prefecture',
      gr: 'Τύρναβος, Ν. Λάρισας',
    },
    summary: {
      en: 'Licensed Class A Consulting Engineer in Categories 1 (Spatial Planning Studies) & 27 (Environmental Impact Assessments) — Registry No. 13696.',
      gr: 'Κάτοχος Μελετητικού Πτυχίου Α’ τάξης στις κατηγορίες 1 (Χωροταξικές Μελέτες) και 27 (Μελέτες Περιβαλλοντικών Επιπτώσεων) (Αρ. Μητρώου: 13696).',
    },
  },

  // Awards & Distinctions
  {
    id: 'award-ecws7',
    category: 'awards',
    period: {
      en: '2023',
      gr: '2023',
    },
    title: {
      en: 'Best Abstract Award — 7th International Electronic Conference on Water Sciences (ECWS-7)',
      gr: 'Βραβείο Καλύτερης Περίληψης (Best Abstract Award) — 7th ECWS',
    },
    organization: {
      en: 'MDPI / Sciforum — ECWS-7',
      gr: 'MDPI / Sciforum — ECWS-7',
    },
    summary: {
      en: 'Awarded for the paper "A monthly water balance model for assessing streamflow uncertainty in hydrologic studies" (Vasiliades, L. & Mastraftsis, I.).',
      gr: 'Για την εργασία «A monthly water balance model for assessing streamflow uncertainty in hydrologic studies».',
    },
    url: 'https://ecws-7.sciforum.net/',
  },
  {
    id: 'award-hydrology-2020',
    category: 'awards',
    period: {
      en: '2020',
      gr: '2020',
    },
    title: {
      en: 'Best Paper Award 2020 — Hydrology Journal (MDPI)',
      gr: 'Βραβείο Καλύτερης Εργασίας (Best Paper Award 2020) — Περιοδικό Hydrology (MDPI)',
    },
    organization: {
      en: 'MDPI Hydrology Journal',
      gr: 'Περιοδικό Hydrology (MDPI)',
    },
    summary: {
      en: 'Awarded for "An operational method for Flood Directive implementation in ungauged urban areas", Hydrology, 5(2), 24.',
      gr: 'Για τη δημοσίευση «An operational method for Flood Directive implementation in ungauged urban areas», Hydrology, 5(2), 24.',
    },
    url: 'https://www.mdpi.com/journal/hydrology/awards/850',
  },
  {
    id: 'award-publons-2019',
    category: 'awards',
    period: {
      en: '2019',
      gr: '2019',
    },
    title: {
      en: 'Publons Top Peer Reviewer 2019 (Top 1%)',
      gr: 'Διάκριση Publons Top Peer Reviewer 2019 (Top 1%)',
    },
    organization: {
      en: 'Clarivate / Publons',
      gr: 'Clarivate / Publons',
    },
    summary: {
      en: 'Recognized among the Top 1% of global peer reviewers in both Environment/Ecology and Cross-Field categories (2018–2019 award year).',
      gr: '1) Top 1% κριτών παγκοσμίως στην κατηγορία Environment/Ecology και 2) Top 1% στην κατηγορία Cross-Field (2018–2019).',
    },
  },
  {
    id: 'award-publons-2018',
    category: 'awards',
    period: {
      en: '2018',
      gr: '2018',
    },
    title: {
      en: 'Publons Peer Review Awards 2018 (Top 1% & #2 in Water Journal)',
      gr: 'Διάκριση Publons Peer Review Awards 2018 (Top 1% & 2ος στο Water)',
    },
    organization: {
      en: 'Clarivate / Publons',
      gr: 'Clarivate / Publons',
    },
    summary: {
      en: 'Ranked Top 1% of reviewers in Environment/Ecology and 2nd among Top 10 reviewers globally in the journal Water (2017–2018 award year).',
      gr: '1) Top 1% κριτών στην κατηγορία Environment/Ecology και 2) 2η θέση στους Top 10 κριτές του περιοδικού Water (2017–2018).',
    },
  },
];

export const consultingStudies: ConsultingStudy[] = [
  {
    id: 'study-1',
    year: '2025',
    title: {
      en: 'Final Hydraulic Design Study of Stormwater Drainage Network, Rigas Feraios Square Area, Municipality of Volos',
      gr: 'Μελέτη εκπόνησης οριστικής υδραυλικής μελέτης αποχέτευσης ομβρίων υδάτων περιοχής πλατείας Ρήγα Φεραίου Δήμου Βόλου',
    },
    client: {
      en: 'DEYAMB (Contractor: F. Ganoulis)',
      gr: 'ΔΕΥΑΜΒ (Ανάδοχος: Φίλιππος Γκανούλης)',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-2',
    year: '2024–2025',
    title: {
      en: 'Flood Risk Analysis and Flood Protection Works Masterplan for Karditsa',
      gr: 'Ανάλυση διακινδύνευσης πλημμύρας και masterplan έργων αντιπλημμυρικής προστασίας Καρδίτσας',
    },
    client: {
      en: 'Hydroexigiantiki Engineering Consultants',
      gr: 'Hydroexigiantiki Engineering Consultants',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-3',
    year: '2020–2021',
    title: {
      en: 'Official Forensic Expert Report on the September 18, 2020 Flood in the Greater Karditsa Area',
      gr: 'Πραγματογνωμοσύνη για την Πλημμύρα στην ευρύτερη περιοχή της Καρδίτσας την 18η Σεπτεμβρίου 2020',
    },
    client: {
      en: 'Karditsa Fire Service Directorate',
      gr: 'Διεύθυνση Πυροσβεστικής Υπηρεσίας Καρδίτσας',
    },
    role: {
      en: 'Expert Committee (Vasiliades L., Farsirotou E., Psilovikos A.)',
      gr: 'Επιτροπή Πραγματογνωμοσύνης (Βασιλειάδης Λ., Φαρσιρώτου Ε., Ψιλοβίκος Α.)',
    },
  },
  {
    id: 'study-4',
    year: '2020–2021',
    title: {
      en: 'Official Forensic Expert Report on the September 18, 2020 Flood in Mouzaki & Argithea Municipalities',
      gr: 'Πραγματογνωμοσύνη για την Πλημμύρα στην ευρύτερη περιοχή Δήμων Μουζακίου και Αργιθέας την 18η Σεπτεμβρίου 2020',
    },
    client: {
      en: 'Mouzaki Fire Service',
      gr: 'Πυροσβεστική Υπηρεσία Μουζακίου',
    },
    role: {
      en: 'Expert Committee (Vasiliades L., Mylopoulos N.)',
      gr: 'Επιτροπή Πραγματογνωμοσύνης (Βασιλειάδης Λ., Μυλόπουλος Ν.)',
    },
  },
  {
    id: 'study-5',
    year: '2015–2016',
    title: {
      en: 'Flood Risk Management Plans for Water Districts GR04, GR05, and GR08',
      gr: 'Σχέδια Διαχείρισης Πλημμυρών Υδατικών Διαμερισμάτων GR04, GR05, GR08',
    },
    client: {
      en: 'G. Karavokyris & Partners Consulting Engineers',
      gr: 'Γ. Καραβοκύρης & Συνεργάτες Σύμβουλοι Μηχανικοί',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-6',
    year: '2010–2012',
    title: {
      en: 'River Basin Management Plans for Water Districts GR04, GR05, and GR08',
      gr: 'Σχέδια Διαχείρισης Λεκανών Απορροής Υδατικών Διαμερισμάτων GR04, GR05, GR08',
    },
    client: {
      en: 'G. Karavokyris & Partners Consulting Engineers',
      gr: 'Γ. Καραβοκύρης & Συνεργάτες Σύμβουλοι Μηχανικοί',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-7',
    year: '2004–2010',
    title: {
      en: 'Stormwater Collection & Disposal Network Study for IASO Thessalias Private Hospital',
      gr: 'Μελέτη Δικτύου Συλλογής και Διάθεσης Ομβρίων του Χώρου του Ιδιωτικού Νοσοκομείου ΙΑΣΩ Θεσσαλίας',
    },
    client: {
      en: 'IASO Thessalias (Contractor: D. Siokatas)',
      gr: 'ΙΑΣΩ Θεσσαλίας (Ανάδοχος: Δημήτριος Σιώκατας)',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-8',
    year: '2004–2010',
    title: {
      en: 'Hydraulic Study for Improvement of Aridaia – Exaplatanos – Mandalo Road Axis',
      gr: 'Βελτίωση Οδικού Άξονα Αριδαία - Εξαπλάτανος – Μάνδαλο: Υδραυλική Μελέτη',
    },
    client: {
      en: 'Pella Prefecture (Highway Engineering Lab, UTH)',
      gr: 'Νομαρχιακή Αυτοδιοίκηση Πέλλας (Εργαστήριο Οδοποιίας Π.Θ.)',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-9',
    year: '2004–2010',
    title: {
      en: 'Hydrological Study for Vasiliada–Melissotopos Dam Construction, Kastoria Prefecture',
      gr: 'Υδρολογική Μελέτη: Κατασκευή Φράγματος Βασιλειάδας-Μελισσοτόπου, Ν. Καστοριάς',
    },
    client: {
      en: 'Municipality of Agioi Anargyroi, Kastoria (Contractor: I. Chatzistefanou)',
      gr: 'Δήμος Αγίων Αναργύρων Ν. Καστοριάς (Ανάδοχος: Ηλίας Χατζηστεφάνου)',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-10',
    year: '2004–2010',
    title: {
      en: 'Stream Regulation Study of Lagoudi Stream, Afissos, Magnesia',
      gr: 'Διευθέτηση Υδατορεύματος Λαγούδι, Άφυσσος Μαγνησίας',
    },
    client: {
      en: 'Private Client (Contractor: G. Tamias)',
      gr: 'Ιδιώτης (Ανάδοχος: Γιάννης Ταμίας)',
    },
    role: { en: 'Participation', gr: 'Συμμετοχή' },
  },
  {
    id: 'study-11',
    year: '1998–2004',
    title: {
      en: 'Siting Pre-approval & EIA for Reservoir and Dam at Namata, Municipality of Platykampos',
      gr: 'Μελέτη Προέγκρισης Χωροθέτησης & ΜΠΕ δημιουργίας ταμιευτήρα και φράγματος Δ.Δ. Ναμάτων, Δήμου Πλατυκάμπου',
    },
    client: {
      en: 'Larissa Prefecture — Directorate of Land Reclamation',
      gr: 'Νομαρχιακή Αυτοδιοίκηση Λάρισας, Διεύθυνση Εγγείων Βελτιώσεων',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
  {
    id: 'study-12',
    year: '1998–2004',
    title: {
      en: 'EIA for Municipal Water Supply Borehole at Profitis Ilias, Municipality of Tyrnavos',
      gr: 'Μελέτη Περιβαλλοντικών Επιπτώσεων ανόρυξης υδρευτικής γεώτρησης στην περιοχή Προφήτη Ηλία, Δήμου Τυρνάβου',
    },
    client: {
      en: 'DEYA Tyrnavou',
      gr: 'Δημοτική Επιχείρηση Ύδρευσης Αποχέτευσης Τυρνάβου',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
  {
    id: 'study-13',
    year: '1998–2004',
    title: {
      en: 'EIA for Regeneration of Vrysi Area, Municipality of Tyrnavos',
      gr: 'Μελέτη Περιβαλλοντικών Επιπτώσεων ανάπλασης περιοχής Βρύσης, Δήμου Τυρνάβου',
    },
    client: {
      en: 'Municipality of Tyrnavos',
      gr: 'Δήμος Τυρνάβου',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
  {
    id: 'study-14',
    year: '1998–2004',
    title: {
      en: 'Siting Pre-approval & EIA for Reservoir at Eleftherio, Municipality of Platykampos',
      gr: 'Μελέτη Προέγκρισης Χωροθέτησης & ΜΠΕ δημιουργίας ταμιευτήρα Δ.Δ. Ελευθερίου, Δήμου Πλατυκάμπου',
    },
    client: {
      en: 'Larissa Prefecture — Directorate of Land Reclamation',
      gr: 'Νομαρχιακή Αυτοδιοίκηση Λάρισας, Διεύθυνση Εγγείων Βελτιώσεων',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
  {
    id: 'study-15',
    year: '1998–2004',
    title: {
      en: 'Siting Pre-approval & EIA for Stomio Wastewater Treatment Plant',
      gr: 'Μελέτη Προέγκρισης Χωροθέτησης & ΜΠΕ Δημιουργίας Βιολογικού Καθαρισμού Στομίου',
    },
    client: {
      en: 'Larissa Prefecture — Directorate of Technical Services',
      gr: 'Νομαρχιακή Αυτοδιοίκηση Λάρισας, Διεύθυνση Τεχνικών Υπηρεσιών',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
  {
    id: 'study-16',
    year: '1998–2004',
    title: {
      en: 'Siting Pre-approval & EIA for Reservoir at Platykampos Municipal District',
      gr: 'Μελέτη Προέγκρισης Χωροθέτησης & ΜΠΕ δημιουργίας ταμιευτήρα Δ.Δ. Πλατυκάμπου',
    },
    client: {
      en: 'Larissa Prefecture — Directorate of Land Reclamation',
      gr: 'Νομαρχιακή Αυτοδιοίκηση Λάρισας, Διεύθυνση Εγγείων Βελτιώσεων',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
  {
    id: 'study-17',
    year: '1998–2004',
    title: {
      en: 'Siting Pre-approval & EIA for Livadi Dam Irrigation Network, Municipality of Livadi',
      gr: 'Μελέτη Προέγκρισης Χωροθέτησης & ΜΠΕ του Έργου «Αρδευτικό δίκτυο φράγματος Λιβαδίου»',
    },
    client: {
      en: 'Larissa Prefecture — Directorate of Land Reclamation',
      gr: 'Νομαρχιακή Αυτοδιοίκηση Λάρισας, Διεύθυνση Εγγείων Βελτιώσεων',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
  {
    id: 'study-18',
    year: '1998–2004',
    title: {
      en: 'Siting Pre-approval & EIA for Fishing Shelter Construction, Municipality of Artemida, Magnesia',
      gr: 'Μελέτη Προέγκρισης Χωροθέτησης & ΜΠΕ του Έργου «Κατασκευή αλιευτικού καταφυγίου Δήμου Αρτέμιδας»',
    },
    client: {
      en: 'Municipality of Artemida, Magnesia',
      gr: 'Δήμος Αρτέμιδας, Ν. Μαγνησίας',
    },
    role: { en: 'Lead Author', gr: 'Εκπόνηση' },
  },
];
