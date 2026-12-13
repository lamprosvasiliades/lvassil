import type { Course, TeachingMobility, ThesisSupervision } from './types';

export const coursesData: Course[] = [
  // Current Undergraduate Courses
  {
    id: 'ug-gis',
    level: 'undergraduate',
    status: 'current',
    title: {
      en: 'Geographic Information Systems',
      gr: 'Γεωγραφικά Συστήματα Πληροφοριών',
    },
    period: {
      en: 'Fall Semester · 2014–2015 to 2025–2026',
      gr: 'Χειμερινό Εξάμηνο · 2014–2015 έως 2025–2026',
    },
    notes: {
      en: 'Independent teaching',
      gr: 'Αυτοδύναμη διδασκαλία',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CULT_U_132/',
  },
  {
    id: 'ug-hydrology',
    level: 'undergraduate',
    status: 'current',
    title: {
      en: 'Engineering Hydrology',
      gr: 'Υδρολογία',
    },
    period: {
      en: 'Spring Semester · 2019–2020 to 2025–2026 (also 2012–2013 & 2017–2018)',
      gr: 'Εαρινό Εξάμηνο · 2019–2020 έως 2025–2026 (επίσης 2012–2013 & 2017–2018)',
    },
    notes: {
      en: 'Independent teaching',
      gr: 'Αυτοδύναμη διδασκαλία',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CULT_U_242/',
  },
  {
    id: 'ug-extremes',
    level: 'undergraduate',
    status: 'current',
    title: {
      en: 'Management of Extreme Hydrological Phenomena',
      gr: 'Διαχείριση Ακραίων Υδρολογικών Φαινομένων',
    },
    period: {
      en: 'Fall Semester · 2017–2018 to 2025–2026',
      gr: 'Χειμερινό Εξάμηνο · 2017–2018 έως 2025–2026',
    },
    notes: {
      en: 'Independent teaching (1/2 of course)',
      gr: 'Αυτοδύναμη διδασκαλία (½ του μαθήματος)',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CULT_U_140/',
  },
  {
    id: 'ug-spatial-rs',
    level: 'undergraduate',
    status: 'current',
    title: {
      en: 'Spatial Analysis Techniques and Remote Sensing Applications in Civil Engineering',
      gr: 'Ειδικές Χωρικές Αναλύσεις και Εφαρμογές Τηλεπισκόπησης σε Έργα Πολιτικού Μηχανικού',
    },
    period: {
      en: 'Fall Semester · 2017–2018 to 2025–2026',
      gr: 'Χειμερινό Εξάμηνο · 2017–2018 έως 2025–2026',
    },
    notes: {
      en: 'Independent teaching (1/2 of course)',
      gr: 'Αυτοδύναμη διδασκαλία (½ του μαθήματος)',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CULT_U_155/',
  },
  {
    id: 'ug-sim-water',
    level: 'undergraduate',
    status: 'current',
    title: {
      en: 'Simulation of Surface and Groundwater Resources',
      gr: 'Προσομοίωση Επιφανειακών και Υπόγειων Υδατικών Πόρων',
    },
    period: {
      en: 'Current Undergraduate Curriculum (Civil Engineering UTH)',
      gr: 'ΠΠΣ Τμήματος Πολιτικών Μηχανικών Π.Θ.',
    },
    notes: {
      en: 'Organization & instruction',
      gr: 'Οργάνωση & διδασκαλία',
    },
  },

  // Current Postgraduate Courses
  {
    id: 'pg-flood-modelling',
    level: 'postgraduate',
    status: 'current',
    title: {
      en: 'Modelling of Floods and Flood Protection Works',
      gr: 'Προσομοίωση Πλημμυρών και Αντιπλημμυρικά Έργα',
    },
    program: {
      en: 'M.Sc. "Prevention, Management & Restoration of Natural Disasters and Climate Change Impacts in the Built Environment"',
      gr: 'ΠΜΣ «Πρόληψη, διαχείριση και αποκατάσταση επιπτώσεων των φυσικών καταστροφών και της κλιματικής αλλαγής στο δομημένο περιβάλλον»',
    },
    period: {
      en: 'Fall Semester · 2023–2024 to 2025–2026',
      gr: 'Χειμερινό Εξάμηνο · 2023–2024 έως 2025–2026',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CIV_P_116/',
  },
  {
    id: 'pg-hydrohazards-forecast',
    level: 'postgraduate',
    status: 'current',
    title: {
      en: 'Management and Forecasting of Hydrometeorological Hazards',
      gr: 'Διαχείριση και Πρόγνωση Υδρομετεωρολογικών Κινδύνων',
    },
    program: {
      en: 'M.Sc. "Prevention, Management & Restoration of Natural Disasters and Climate Change Impacts in the Built Environment"',
      gr: 'ΠΜΣ «Πρόληψη, διαχείριση και αποκατάσταση επιπτώσεων των φυσικών καταστροφών και της κλιματικής αλλαγής στο δομημένο περιβάλλον»',
    },
    period: {
      en: 'Spring Semester · 2023–2024 to 2025–2026',
      gr: 'Εαρινό Εξάμηνο · 2023–2024 έως 2025–2026',
    },
    notes: {
      en: 'Co-teaching',
      gr: 'Συνδιδασκαλία',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CIV_P_123/',
  },
  {
    id: 'pg-natural-disasters',
    level: 'postgraduate',
    status: 'current',
    title: {
      en: 'Natural Disasters and Water Resources Management',
      gr: 'Φυσικές Καταστροφές και Διαχείριση Υδάτων και Υδατικών Πόρων',
    },
    program: {
      en: 'M.Sc. "Prevention, Management & Restoration of Natural Disasters and Climate Change Impacts in the Built Environment"',
      gr: 'ΠΜΣ «Πρόληψη, διαχείριση και αποκατάσταση επιπτώσεων των φυσικών καταστροφών και της κλιματικής αλλαγής στο δομημένο περιβάλλον»',
    },
    period: {
      en: 'Spring Semester · 2023–2024 to 2024–2025',
      gr: 'Εαρινό Εξάμηνο · 2023–2024 έως 2024–2025',
    },
    notes: {
      en: 'Co-teaching',
      gr: 'Συνδιδασκαλία',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CIV_P_122/',
  },
  {
    id: 'pg-circular-water',
    level: 'postgraduate',
    status: 'current',
    title: {
      en: 'Water Resources Management and Circular Economy',
      gr: 'Διαχείριση Υδατικών Πόρων και Κυκλική Οικονομία',
    },
    program: {
      en: 'Interdepartmental M.Sc. "Sustainable Management of Environmental Changes & Circular Economy" [BiDiPAKO]',
      gr: 'ΔΠΜΣ «Βιώσιμη Διαχείριση Περιβαλλοντικών Αλλαγών και Κυκλική Οικονομία» [ΒιΔιΠΑΚΟ]',
    },
    period: {
      en: 'Spring Semester · 2021–2022 to 2025–2026',
      gr: 'Εαρινό Εξάμηνο · 2021–2022 έως 2025–2026',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/PRD_P_226/',
  },
  {
    id: 'pg-geospatial-env',
    level: 'postgraduate',
    status: 'current',
    title: {
      en: 'Geospatial Technologies in Environmental Management',
      gr: 'Γεωχωρικές Τεχνολογίες στη Διαχείριση του Περιβάλλοντος',
    },
    program: {
      en: 'Interdepartmental M.Sc. "Sustainable Management of Environmental Changes & Circular Economy" [BiDiPAKO]',
      gr: 'ΔΠΜΣ «Βιώσιμη Διαχείριση Περιβαλλοντικών Αλλαγών και Κυκλική Οικονομία» [ΒιΔιΠΑΚΟ]',
    },
    period: {
      en: 'Fall Semester · 2018–2019 to 2025–2026',
      gr: 'Χειμερινό Εξάμηνο · 2018–2019 έως 2025–2026',
    },
    notes: {
      en: '1/4 of course',
      gr: '1/4 του μαθήματος',
    },
  },

  // Past Undergraduate & Postgraduate Courses
  {
    id: 'ug-hydro-mod-past',
    level: 'undergraduate',
    status: 'past',
    title: {
      en: 'Hydrologic Modelling and Forecasting',
      gr: 'Υδρολογική Προσομοίωση και Πρόγνωση',
    },
    period: {
      en: 'Spring · 2015–2016 to 2021–2022',
      gr: 'Εαρινό · 2015–2016 έως 2021–2022',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CULT_U_219/',
  },
  {
    id: 'ug-wrm-past',
    level: 'undergraduate',
    status: 'past',
    title: {
      en: 'Water Resources Management',
      gr: 'Διαχείριση Υδατικών Πόρων',
    },
    period: {
      en: 'Spring · 2016–2017',
      gr: 'Εαρινό · 2016–2017',
    },
  },
  {
    id: 'ug-reservoirs-past',
    level: 'undergraduate',
    status: 'past',
    title: {
      en: 'Reservoirs and Dams',
      gr: 'Ταμιευτήρες – Φράγματα',
    },
    period: {
      en: 'Fall · 2011–2012 to 2016–2017',
      gr: 'Χειμερινό · 2011–2012 έως 2016–2017',
    },
  },
  {
    id: 'ug-stochastic-past',
    level: 'undergraduate',
    status: 'past',
    title: {
      en: 'Stochastic Hydrology',
      gr: 'Στοχαστική Υδρολογία',
    },
    period: {
      en: 'Spring · 2010–2011 to 2012–2013',
      gr: 'Εαρινό · 2010–2011 έως 2012–2013',
    },
  },
  {
    id: 'pg-hydropower-past',
    level: 'postgraduate',
    status: 'past',
    title: {
      en: 'Design of Reservoirs and Hydropower Generation',
      gr: 'Σχεδιασμός Ταμιευτήρων και Παραγωγής Υδροηλεκτρικής Ενέργειας',
    },
    program: {
      en: 'M.Sc. "Analysis and Design of Energy Infrastructure Structures"',
      gr: 'ΠΜΣ «Ανάλυση και σχεδιασμός κατασκευών ενεργειακών υποδομών»',
    },
    period: {
      en: 'Fall · 2018–2019 to 2021–2022',
      gr: 'Χειμερινό · 2018–2019 έως 2021–2022',
    },
    eclassUrl: 'https://eclass.uth.gr/courses/CIV_P_108/',
  },
  {
    id: 'pg-sim-past',
    level: 'postgraduate',
    status: 'past',
    title: {
      en: 'Simulation of Surface and Groundwater Resources Systems',
      gr: 'Προσομοίωση Συστημάτων Επιφανειακών και Υπόγειων Υδατικών Πόρων',
    },
    program: {
      en: 'M.Sc. "Simulation and Design of Civil Engineering Works"',
      gr: 'ΠΜΣ «Προσομοίωση και Σχεδιασμός Έργων Πολιτικού Μηχανικού»',
    },
    period: {
      en: 'Fall · 2013–2014',
      gr: 'Χειμερινό · 2013–2014',
    },
  },
  {
    id: 'pg-hydrohasards-droughts',
    level: 'postgraduate',
    status: 'past',
    title: {
      en: 'Droughts',
      gr: 'Droughts (Ξηρασίες)',
    },
    program: {
      en: 'Common Greek-French M.Sc. "Management of Hydrometeorological Hazards – Hydrohasards"',
      gr: 'Ελληνο-Γαλλικό ΠΜΣ «Διαχείριση Υδρομετεωρολογικών Κινδύνων – Hydrohasards»',
    },
    period: {
      en: 'Spring · 2010–2016',
      gr: 'Εαρινό · 2010–2016',
    },
  },
  {
    id: 'pg-hydrohasards-floods',
    level: 'postgraduate',
    status: 'past',
    title: {
      en: 'Floods',
      gr: 'Floods (Πλημμύρες)',
    },
    program: {
      en: 'Common Greek-French M.Sc. "Management of Hydrometeorological Hazards – Hydrohasards"',
      gr: 'Ελληνο-Γαλλικό ΠΜΣ «Διαχείριση Υδρομετεωρολογικών Κινδύνων – Hydrohasards»',
    },
    period: {
      en: 'Spring · 2010–2016',
      gr: 'Εαρινό · 2010–2016',
    },
  },
  {
    id: 'pg-hydrohasards-forecast',
    level: 'postgraduate',
    status: 'past',
    title: {
      en: 'Forecasting of Hydrohazards',
      gr: 'Forecasting of Hydrohazards',
    },
    program: {
      en: 'Common Greek-French M.Sc. "Management of Hydrometeorological Hazards – Hydrohasards"',
      gr: 'Ελληνο-Γαλλικό ΠΜΣ «Διαχείριση Υδρομετεωρολογικών Κινδύνων – Hydrohasards»',
    },
    period: {
      en: 'Spring · 2010–2016',
      gr: 'Εαρινό · 2010–2016',
    },
  },
  {
    id: 'pg-hydrohasards-gis',
    level: 'postgraduate',
    status: 'past',
    title: {
      en: 'GIS and Remote Sensing Applications in Hydrohazards Analysis',
      gr: 'GIS and Remote Sensing Applications in Hydrohazards Analysis',
    },
    program: {
      en: 'Common Greek-French M.Sc. "Management of Hydrometeorological Hazards – Hydrohasards"',
      gr: 'Ελληνο-Γαλλικό ΠΜΣ «Διαχείριση Υδρομετεωρολογικών Κινδύνων – Hydrohasards»',
    },
    period: {
      en: 'Spring · 2014–2015',
      gr: 'Εαρινό · 2014–2015',
    },
  },
];

export const teachingMobilities: TeachingMobility[] = [
  {
    id: 'mob-naples',
    period: '03–10 July 2024',
    institution: 'Università degli Studi di Napoli Federico II',
    location: { en: 'Naples, Italy', gr: 'Νάπολη, Ιταλία' },
    program: {
      en: 'Erasmus+ Blended Intensive Program (BIP) "Be Prepared to Extreme Events (BEEP)"',
      gr: 'Erasmus+ Blended Intensive Program (BIP) «Be Prepared to Extreme Events (BEEP)»',
    },
    hours: '16 hours',
  },
  {
    id: 'mob-catania',
    period: '09–13 October 2023',
    institution: 'Department of Civil Engineering and Architecture (DICAR), University of Catania',
    location: { en: 'Catania, Italy', gr: 'Κατάνια, Ιταλία' },
    program: {
      en: 'Erasmus+ Staff Mobility for Teaching',
      gr: 'Erasmus+ Κινητικότητα Διδακτικού Προσωπικού',
    },
    hours: '8 hours',
  },
  {
    id: 'mob-messina',
    period: '06–10 May 2019',
    institution: 'Dipartimento di Ingegneria, Università di Messina',
    location: { en: 'Messina, Italy', gr: 'Μεσσίνα, Ιταλία' },
    program: {
      en: 'Erasmus+ Staff Mobility for Teaching',
      gr: 'Erasmus+ Κινητικότητα Διδακτικού Προσωπικού',
    },
    hours: '8 hours',
  },
];

export const thesisSupervisions: ThesisSupervision[] = [
  // PhD (4 ongoing)
  {
    id: 'phd-1',
    level: 'phd',
    student: 'Μπίλλιος Μ.',
    year: '04/2023 – Present',
    title: 'Χρήση στοχαστικών μοντέλων και όμβριων καμπυλών στην προσομοίωση απορροής ακραίων βροχοπτώσεων',
    program: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    ongoing: true,
  },
  {
    id: 'phd-2',
    level: 'phd',
    student: 'Ξυλομένος Κ.',
    year: '03/2024 – Present',
    title: 'Διαχείριση πλημμυρικού κινδύνου υπό συνθήκες κλιματικής αλλαγής στο υδατικό διαμέρισμα Θεσσαλίας',
    program: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    ongoing: true,
  },
  {
    id: 'phd-3',
    level: 'phd',
    student: 'Τρουμπουτζά Σ.',
    year: '05/2026 – Present',
    title: 'Ανάπτυξη συστήματος έγκαιρης προειδοποίησης πλημμυρών μέσω σύζευξης υδροδυναμικής προσομοίωσης και μοντέλων υποκατάστασης (surrogate models) μηχανικής μάθησης',
    program: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    ongoing: true,
  },
  {
    id: 'phd-4',
    level: 'phd',
    student: 'Μαραγκός Γ.',
    year: '08/2026 – Present',
    title: 'Επιχειρησιακή Παρακολούθηση της Ξηρασίας στον Ελλαδικό Χώρο: Σύνθεση Δορυφορικών Δεδομένων μέσω Τεχνητής Νοημοσύνης και Νεφοϋπολογιστικών Γεωχωρικών Συστημάτων',
    program: 'Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
    ongoing: true,
  },

  // MSc (15 completed)
  {
    id: 'msc-1',
    level: 'msc',
    student: 'Καλαμάς Αθ.',
    year: '2026',
    title: 'Ανάλυση ακραίων βροχοπτώσεων για τον σχεδιασμό υδροσυστημάτων σε συνθήκες μη στασιμότητας χρονοσειρών',
    program: 'ΠΜΣ Φυσικών Καταστροφών & Κλιματικής Αλλαγής, Π.Θ.',
  },
  {
    id: 'msc-2',
    level: 'msc',
    student: 'Μαραγκός Γ.',
    year: '2026',
    title: 'Χωροχρονική ανάλυση ξηρασίας στην Ελλάδα',
    program: 'ΠΜΣ Φυσικών Καταστροφών & Κλιματικής Αλλαγής, Π.Θ.',
  },
  {
    id: 'msc-3',
    level: 'msc',
    student: 'Τζήκα Α.',
    year: '2025',
    title: 'Σύστημα αυτοματοποιημένης προετοιμασίας και εξαγωγής δεδομένων για μοντελοποίηση πλημμυρών',
    program: 'ΠΜΣ Φυσικών Καταστροφών & Κλιματικής Αλλαγής, Π.Θ.',
  },
  {
    id: 'msc-4',
    level: 'msc',
    student: 'Μπίλλιος Μ.',
    year: '2024',
    title: 'Ανάλυση αβεβαιότητας στη χωρική παρεμβολή των παραμέτρων της γενικευμένης κατανομής ακραίων τιμών χρησιμοποιώντας τη θεωρία ασαφών συνόλων',
    program: 'ΔΠΜΣ ΒιΔιΠΑΚΟ, Π.Θ.',
  },
  {
    id: 'msc-5',
    level: 'msc',
    student: 'Κουρόγιωργας Η.',
    year: '2024',
    title: 'Υπολογισμός Ωφέλιμου Όγκου Ταμιευτήρα στον Ποταμό Πάμισο Θεσσαλίας',
    program: 'ΠΜΣ Ανάλυση & Σχεδιασμός Κατασκευών Ενεργειακών Υποδομών, Π.Θ.',
  },
  {
    id: 'msc-6',
    level: 'msc',
    student: 'Μαριτσούδης Ν.',
    year: '2024',
    title: 'Υδρολογική διερεύνηση της λεκάνης απορροής της Μεσοχώρας Τρικάλων με σκοπό τη διαστασιολόγηση ταμιευτήρα στον ποταμό Αχελώο',
    program: 'ΠΜΣ Ανάλυση & Σχεδιασμός Κατασκευών Ενεργειακών Υποδομών, Π.Θ.',
  },
  {
    id: 'msc-7',
    level: 'msc',
    student: 'Stamatatou N.',
    year: '2017',
    title: 'Bivariate frequency analysis of extreme rainfall and floods using copulas',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-8',
    level: 'msc',
    student: 'Karampatakis Th.',
    year: '2017',
    title: 'Regional analysis of meteorological drought indices',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-9',
    level: 'msc',
    student: 'Plitsi D.',
    year: '2016',
    title: 'Evaluation of 1-D and 2-D hydraulic numerical models for flood risk assessment',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-10',
    level: 'msc',
    student: 'Paraskeuas I.',
    year: '2015',
    title: 'A generic framework for the identification of hydrological droughts through the propagation of runoff generation mechanisms in semi-arid catchments',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-11',
    level: 'msc',
    student: 'Ali Reza Matin',
    year: '2014',
    title: 'Flood frequency analysis through hydrological simulation and regionalization',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-12',
    level: 'msc',
    student: 'Dewaele H.',
    year: '2013',
    title: 'Regionalization procedures for hydrological drought assessment in ungauged watersheds',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-13',
    level: 'msc',
    student: 'Gkilimanakis E.',
    year: '2013',
    title: 'Identification of uncertainty in hydrological modelling using several model structures, optimisation algorithms and objective functions',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-14',
    level: 'msc',
    student: 'Lysitsa G.',
    year: '2013',
    title: 'The impacts of climate change on droughts in Acheloos river basin',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },
  {
    id: 'msc-15',
    level: 'msc',
    student: 'Anagnostopoulou A.',
    year: '2013',
    title: 'Analysis and modification of meteorological drought indices in diverse hydroclimatic environments',
    program: 'M.Sc. Hydrohasards, University of Thessaly',
  },

  // Diploma Theses (22 completed)
  {
    id: 'dip-1',
    level: 'diploma',
    student: 'Στεργιούλας Φώτιος',
    year: '2026',
    title: 'Υδραυλική προσομοίωση υδατορέματος με χρήση ψηφιακού μοντέλου εδάφους (DTM) υψηλής χωρικής ακρίβειας: Η περίπτωση του Αλυγαρορέματος στο Δήμο Βόλου',
  },
  {
    id: 'dip-2',
    level: 'diploma',
    student: 'Τρουμπουτζά Σταματέλα',
    year: '2026',
    title: 'Ολοκληρωμένο πλαίσιο ανάλυσης ημερήσιων βροχοπτώσεων στο υδατικό διαμέρισμα Θεσσαλίας',
  },
  {
    id: 'dip-3',
    level: 'diploma',
    student: 'Βαρελάς Κοσμάς',
    year: '2025',
    title: 'Εκτίμηση και Σχεδιασμός ταμιευτήρα με χρήση προσομοίωσης',
  },
  {
    id: 'dip-4',
    level: 'diploma',
    student: 'Κεχαγιά Αικατερίνη',
    year: '2025',
    title: 'Διδιάστατη υδροδυναμική προσομοίωση πλημμυρών σε αστικές περιοχές',
  },
  {
    id: 'dip-5',
    level: 'diploma',
    student: 'Πρεβενίου Χριστίνα-Μαρία',
    year: '2024',
    title: 'Υδρολογική και υδροδυναμική προσομοίωση ρέματος Χαλόρεμα στον Πλατανιά Νοτίου Πηλίου',
  },
  {
    id: 'dip-6',
    level: 'diploma',
    student: 'Ντάνα Βασιλική',
    year: '2024',
    title: 'Εκτίμηση ωφέλιμου όγκου ταμιευτήρα για επιλεγμένες χρήσεις νερού και διάφορα ποσοστά ικανοποίησης της ζήτησης',
  },
  {
    id: 'dip-7',
    level: 'diploma',
    student: 'Μανιός Ιωάννης',
    year: '2023',
    title: 'Υδροδυναμική προσομοίωση παροχών σχεδιασμού στο ρέμα Ξηριάς Αλμυρού, Μαγνησίας',
  },
  {
    id: 'dip-8',
    level: 'diploma',
    student: 'Πιτσιούγκα Βασιλεία',
    year: '2023',
    title: 'Επίδραση των γεωμορφολογικών χαρακτηριστικών στην πλημμύρα σχεδιασμού: εφαρμογή στην υδρολογική λεκάνη Ξηριάς Αλμυρού Μαγνησίας',
  },
  {
    id: 'dip-9',
    level: 'diploma',
    student: 'Μαστραφτσής Ιωάννης',
    year: '2023',
    title: 'Μηνιαία υδρολογική προσομοίωση με χρήση της γλώσσας προγραμματισμού R-project: εφαρμογή στη λεκάνη απορροής Πορταϊκού ποταμού',
  },
  {
    id: 'dip-10',
    level: 'diploma',
    student: 'Ευαγγελόπουλος Ευάγγελος',
    year: '2023',
    title: 'Ελαχιστοποίηση πλημμυρικού κινδύνου με χρήση υδραυλικής προσομοίωσης: Η περίπτωση του ποταμού Πάμισου',
  },
  {
    id: 'dip-11',
    level: 'diploma',
    student: 'Μπίλλιος Μάριος',
    year: '2021',
    title: 'Εφαρμογή στοχαστικών μοντέλων σε διάφορες χρονικές κλίμακες για το σχεδιασμό υδροτεχνικών έργων',
  },
  {
    id: 'dip-12',
    level: 'diploma',
    student: 'Παπαδομανωλάκης Αχιλλέας',
    year: '2021',
    title: 'Σχεδιασμός και προσομοίωση υδρευτικού δικτύου της πόλης των Φαρσάλων',
  },
  {
    id: 'dip-13',
    level: 'diploma',
    student: 'Καρώνη Γεωργία & Τζιμίκα Ελευθερία',
    year: '2021',
    title: 'Χαρτογράφηση πλημμύρας με χρήση Τηλεπισκόπησης και GIS στο Νομό Καρδίτσας',
  },
  {
    id: 'dip-14',
    level: 'diploma',
    student: 'Γκρέκου Αναστασία-Νικολέττα Θ. & Ζιντοπούλου Βασιλική Β.',
    year: '2021',
    title: 'Μοντελοποίηση και προσομοίωση εδαφικής διάβρωσης με τη χρήση γεωγραφικών συστημάτων πληροφορίας',
  },
  {
    id: 'dip-15',
    level: 'diploma',
    student: 'Μυλωνάς Ιωάννης Ν.',
    year: '2020',
    title: 'Πρόγνωση τριμηνιαίας κατανάλωσης ύδρευσης της πόλης του Βόλου με εφαρμογή γραμμικών μοντέλων στο λογισμικό RSTUDIO',
  },
  {
    id: 'dip-16',
    level: 'diploma',
    student: 'Τσινούδη Αθανασία',
    year: '2019',
    title: 'Μοντελοποίηση και προσομοίωση συστημάτων ταμιευτήρων της Θεσσαλίας',
  },
  {
    id: 'dip-17',
    level: 'diploma',
    student: 'Γκιούρτζης Στυλιανός',
    year: '2019',
    title: 'Διερεύνηση μεθόδων υπολογισμού επιφανειακής βροχόπτωσης στην υδρολογική προσομοίωση επιφανειακού υδατικού δυναμικού της Θεσσαλίας',
  },
  {
    id: 'dip-18',
    level: 'diploma',
    student: 'Λουλάκη Μαρία',
    year: '2019',
    title: 'Εφαρμογή των δεικτών υδρολογικής τροποποίησης στην προσομοίωση και αξιολόγηση των υδατικών πόρων',
  },
  {
    id: 'dip-19',
    level: 'diploma',
    student: 'Μαραγκός Σωτήριος',
    year: '2019',
    title: 'Μοντελοποίηση αποτίμησης πλημμυρικού κινδύνου με χρήση γεωγραφικών πληροφοριακών συστημάτων',
  },
  {
    id: 'dip-20',
    level: 'diploma',
    student: 'Βασιλόπουλος Ευάγγελος',
    year: '2018',
    title: 'Ανάλυση ευαισθησίας υδραυλικής/υδροδυναμικής προσομοίωσης πλημμυρών. Η περίπτωση του χειμάρρου Ξηριά',
  },
  {
    id: 'dip-21',
    level: 'diploma',
    student: 'Ασαρίδης Παναγιώτης Ν.',
    year: '2017',
    title: 'Ανάλυση ευαισθησίας πλημμύρας σχεδιασμού για την αστική ζώνη του χειμάρρου Κραυσίδωνα της πόλης του Βόλου',
  },
  {
    id: 'dip-22',
    level: 'diploma',
    student: 'Σαραηλίδης Γεώργιος',
    year: '2015',
    title: 'Ποσοτικοποίηση της μεθόδου κατωφλιού στην ανάλυση χαμηλών παροχών',
  },
];
