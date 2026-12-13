import type { Language } from './types';

export interface UiStrings {
  nav: {
    overview: string;
    research: string;
    career: string;
    publications: string;
    projects: string;
    teaching: string;
    service: string;
    contact: string;
  };
  hero: {
    downloadCv: string;
    copyEmail: string;
    emailCopied: string;
    academicProfiles: string;
    officeLabel: string;
    phoneLabel: string;
    metricsFootnote: string;
  };
  research: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  career: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      academic: string;
      education: string;
      administrative: string;
      consulting: string;
      awards: string;
    };
    expandDetails: string;
    collapseDetails: string;
    studiesHeading: string;
    studiesToggleShow: string;
    studiesToggleHide: string;
  };
  publications: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allYears: string;
    selectedOnly: string;
    categories: {
      selected: string;
      all: string;
      journal: string;
      conference_full: string;
      conference_abstract: string;
      book_chapter: string;
      presentation: string;
      theses: string;
    };
    showingCount: string;
    noResults: string;
    resetFilters: string;
    loadMore: string;
    showAll: string;
    underReview: string;
    viewSource: string;
    selectedBadge: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    statusAll: string;
    statusActive: string;
    statusCompleted: string;
    scopeAll: string;
    scopeEuropean: string;
    scopeNational: string;
    activeBadge: string;
    completedBadge: string;
    europeanBadge: string;
    nationalBadge: string;
    visitProject: string;
    showingCount: string;
    noResults: string;
    loadMore: string;
  };
  teaching: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentCourses: string;
    pastCourses: string;
    undergraduate: string;
    postgraduate: string;
    eclassNotes: string;
    mobilityTitle: string;
    supervisionTitle: string;
    phdLabel: string;
    mscLabel: string;
    diplomaLabel: string;
    ongoingBadge: string;
    showPrevious: string;
    hidePrevious: string;
    seminarsNote: string;
  };
  service: {
    eyebrow: string;
    title: string;
    subtitle: string;
    editorialBoards: string;
    specialIssues: string;
    costActions: string;
    conferences: string;
    reviewerTitle: string;
    evaluatorTitle: string;
    societiesTitle: string;
    skillsTitle: string;
    skillsSubtitle: string;
    languagesTitle: string;
    summerSchoolLabel: string;
  };
  footer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    departmentLine: string;
    updatedNote: string;
    backToTop: string;
  };
  common: {
    lightMode: string;
    darkMode: string;
    switchLang: string;
  };
}

export const uiText: Record<Language, UiStrings> = {
  en: {
    nav: {
      overview: 'Overview',
      research: 'Research',
      career: 'Experience',
      publications: 'Publications',
      projects: 'Projects',
      teaching: 'Teaching',
      service: 'Service',
      contact: 'Contact',
    },
    hero: {
      downloadCv: 'Download CV',
      copyEmail: 'Copy email',
      emailCopied: 'Copied!',
      academicProfiles: 'Academic Profiles',
      officeLabel: 'Office',
      phoneLabel: 'Tel',
      metricsFootnote: 'Bibliometric indicators as reported in CV (September 2026).',
    },
    research: {
      eyebrow: 'Research Focus',
      title: 'Research Interests & Domains',
      subtitle:
        'Core research directions spanning hydrological modelling, climate extremes, hydroinformatics, and sustainable water systems engineering.',
    },
    career: {
      eyebrow: 'Background & Track Record',
      title: 'Academic Career, Education & Distinctions',
      subtitle:
        'Chronological overview of academic appointments, degrees, governance roles, consulting practice, and international peer-review awards.',
      tabs: {
        all: 'All',
        academic: 'Academic',
        education: 'Education',
        administrative: 'Administrative',
        consulting: 'Consulting',
        awards: 'Awards',
      },
      expandDetails: 'Show details',
      collapseDetails: 'Hide details',
      studiesHeading: 'Selected Hydrological, Hydraulic & Environmental Studies (18)',
      studiesToggleShow: 'View all 18 engineering studies & expert reports',
      studiesToggleHide: 'Hide engineering studies list',
    },
    publications: {
      eyebrow: 'Scholarly Output',
      title: 'Publications',
      subtitle:
        'Complete record of peer-reviewed journal articles, conference proceedings, book chapters, presentations, and academic theses.',
      searchPlaceholder: 'Search by title, author, journal, or topic...',
      allYears: 'All years',
      selectedOnly: 'Selected',
      categories: {
        selected: 'Selected',
        all: 'All Works',
        journal: 'Refereed Journals',
        conference_full: 'Conference Proceedings',
        conference_abstract: 'Conference Abstracts',
        book_chapter: 'Books & Special Editions',
        presentation: 'Presentations & Workshops',
        theses: 'Theses',
      },
      showingCount: 'Showing',
      noResults: 'No publications match your current search or filters.',
      resetFilters: 'Reset filters',
      loadMore: 'Load more publications',
      showAll: 'Show all',
      underReview: 'Under Review / In Press',
      viewSource: 'DOI / Link',
      selectedBadge: 'Selected',
    },
    projects: {
      eyebrow: 'Funded Research',
      title: 'Research Programs & Grants',
      subtitle:
        'European and national research projects spanning Horizon 2020, Erasmus+, PRIMA, FP7, Interreg, COST Actions, and Greek national funds (1998–2030).',
      searchPlaceholder: 'Search projects by acronym, title, funding body, or code...',
      statusAll: 'All Status',
      statusActive: 'Active',
      statusCompleted: 'Completed',
      scopeAll: 'All Funding',
      scopeEuropean: 'European / International',
      scopeNational: 'National / Regional',
      activeBadge: 'Active',
      completedBadge: 'Completed',
      europeanBadge: 'European',
      nationalBadge: 'National',
      visitProject: 'Project site',
      showingCount: 'Showing',
      noResults: 'No research projects match your current filters.',
      loadMore: 'Show more projects',
    },
    teaching: {
      eyebrow: 'Academic Instruction',
      title: 'Teaching, Mobility & Thesis Supervision',
      subtitle:
        'Undergraduate and postgraduate instruction at the University of Thessaly, eClass lecture notes, Erasmus+ teaching mobility, and student supervision.',
      currentCourses: 'Current Courses',
      pastCourses: 'Previous Academic Years & Specialized Programs',
      undergraduate: 'Undergraduate (B.Eng. / Diploma)',
      postgraduate: 'Postgraduate (M.Sc.)',
      eclassNotes: 'eClass Notes',
      mobilityTitle: 'Erasmus+ Teaching Mobility',
      supervisionTitle: 'Thesis Supervision',
      phdLabel: 'Ph.D. Dissertations',
      mscLabel: 'M.Sc. Theses',
      diplomaLabel: 'Undergraduate Diploma Theses',
      ongoingBadge: 'Ongoing',
      showPrevious: 'Show previous courses & seminars',
      hidePrevious: 'Hide previous courses & seminars',
      seminarsNote: 'Additional teaching assistantships (1998–2010) and 7 continuing education / vocational training seminars (1998–2000, >340 teaching hours).',
    },
    service: {
      eyebrow: 'Community & Capabilities',
      title: 'Editorial Service, Memberships & Technical Skills',
      subtitle:
        'Editorial board appointments, COST Action representation, conference organization, peer reviewing, and specialized computational tools.',
      editorialBoards: 'Editorial Boards',
      specialIssues: 'Guest Editor — Special Issues',
      costActions: 'COST Action Representation',
      conferences: 'Organizing Committees',
      reviewerTitle: 'International Journal Reviewer (28 Journals)',
      evaluatorTitle: 'Research Proposal Evaluator',
      societiesTitle: 'Scientific & Professional Societies',
      skillsTitle: 'Computational & Modelling Toolkit',
      skillsSubtitle: 'Programming languages, GIS platforms, and hydrological/hydraulic modelling suites.',
      languagesTitle: 'Languages',
      summerSchoolLabel: 'Specialized Training',
    },
    footer: {
      eyebrow: 'Get in Touch',
      title: 'Academic Contact & Collaboration',
      subtitle:
        'For research collaborations, postgraduate supervision, peer review inquiries, or full academic dossiers.',
      departmentLine:
        'Laboratory of Hydrology and Aquatic Systems Analysis · Department of Civil Engineering, University of Thessaly',
      updatedNote: 'Data compiled exclusively from official CV records (Sept–Nov 2026).',
      backToTop: 'Back to top',
    },
    common: {
      lightMode: 'Switch to light mode',
      darkMode: 'Switch to dark mode',
      switchLang: 'Ελληνικά',
    },
  },
  gr: {
    nav: {
      overview: 'Αρχική',
      research: 'Έρευνα',
      career: 'Πορεία',
      publications: 'Δημοσιεύσεις',
      projects: 'Έργα',
      teaching: 'Διδασκαλία',
      service: 'Δραστηριότητες',
      contact: 'Επικοινωνία',
    },
    hero: {
      downloadCv: 'Λήψη CV',
      copyEmail: 'Αντιγραφή email',
      emailCopied: 'Αντιγράφηκε!',
      academicProfiles: 'Ακαδημαϊκά Προφίλ',
      officeLabel: 'Γραφείο',
      phoneLabel: 'Τηλ.',
      metricsFootnote: 'Βιβλιομετρικοί δείκτες σύμφωνα με το βιογραφικό σημείωμα (Σεπτέμβριος 2026).',
    },
    research: {
      eyebrow: 'Ερευνητικό Αντικείμενο',
      title: 'Ερευνητικά Ενδιαφέροντα',
      subtitle:
        'Κύριοι άξονες έρευνας στην υδρολογική και υδροδυναμική προσομοίωση, τα ακραία φαινόμενα, την υδροπληροφορική και τη διαχείριση υδατικών πόρων.',
    },
    career: {
      eyebrow: 'Ακαδημαϊκή & Επαγγελματική Πορεία',
      title: 'Εμπειρία, Σπουδές & Διακρίσεις',
      subtitle:
        'Χρονολογική επισκόπηση ακαδημαϊκών θέσεων, σπουδών, διοικητικού έργου, μελετητικής εμπειρίας και διεθνών διακρίσεων.',
      tabs: {
        all: 'Όλα',
        academic: 'Ακαδημαϊκή',
        education: 'Σπουδές',
        administrative: 'Διοικητικό Έργο',
        consulting: 'Μελέτες',
        awards: 'Διακρίσεις',
      },
      expandDetails: 'Προβολή λεπτομερειών',
      collapseDetails: 'Απόκρυψη λεπτομερειών',
      studiesHeading: 'Ενδεικτικές Υδρολογικές, Υδραυλικές & Περιβαλλοντικές Μελέτες (18)',
      studiesToggleShow: 'Εμφάνιση και των 18 μελετών & πραγματογνωμοσυνών',
      studiesToggleHide: 'Απόκρυψη λίστας μελετών',
    },
    publications: {
      eyebrow: 'Επιστημονικό Έργο',
      title: 'Δημοσιεύσεις',
      subtitle:
        'Πλήρης κατάλογος δημοσιεύσεων σε διεθνή περιοδικά με κρίση, πρακτικά συνεδρίων, βιβλία/ειδικές εκδόσεις, παρουσιάσεις και διατριβές.',
      searchPlaceholder: 'Αναζήτηση σε τίτλο, συγγραφείς, περιοδικό ή θέμα...',
      allYears: 'Όλα τα έτη',
      selectedOnly: 'Επιλεγμένες',
      categories: {
        selected: 'Επιλεγμένες',
        all: 'Όλες',
        journal: 'Διεθνή Περιοδικά',
        conference_full: 'Πρακτικά Συνεδρίων',
        conference_abstract: 'Περιλήψεις Συνεδρίων',
        book_chapter: 'Βιβλία & Ειδικές Εκδόσεις',
        presentation: 'Παρουσιάσεις & Ημερίδες',
        theses: 'Διατριβές',
      },
      showingCount: 'Εμφανίζονται',
      noResults: 'Δεν βρέθηκαν δημοσιεύσεις με τα επιλεγμένα κριτήρια.',
      resetFilters: 'Επαναφορά φίλτρων',
      loadMore: 'Εμφάνιση περισσότερων',
      showAll: 'Εμφάνιση όλων',
      underReview: 'Υπό Κρίση / Υπό Έκδοση',
      viewSource: 'DOI / Σύνδεσμος',
      selectedBadge: 'Επιλεγμένη',
    },
    projects: {
      eyebrow: 'Χρηματοδοτούμενη Έρευνα',
      title: 'Ερευνητικά Προγράμματα',
      subtitle:
        'Συμμετοχή και συντονισμός σε ευρωπαϊκά και εθνικά προγράμματα (Horizon 2020, Erasmus+, PRIMA, FP7, Interreg, COST, ΕΛΚΕ, 1998–2030).',
      searchPlaceholder: 'Αναζήτηση με ακρωνύμιο, τίτλο, φορέα ή κωδικό...',
      statusAll: 'Όλες οι καταστάσεις',
      statusActive: 'Ενεργά',
      statusCompleted: 'Ολοκληρωμένα',
      scopeAll: 'Όλες οι πηγές',
      scopeEuropean: 'Ευρωπαϊκά / Διεθνή',
      scopeNational: 'Εθνικά / Περιφερειακά',
      activeBadge: 'Ενεργό',
      completedBadge: 'Ολοκληρωμένο',
      europeanBadge: 'Ευρωπαϊκό',
      nationalBadge: 'Εθνικό',
      visitProject: 'Ιστοσελίδα έργου',
      showingCount: 'Εμφανίζονται',
      noResults: 'Δεν βρέθηκαν ερευνητικά προγράμματα με τα επιλεγμένα φίλτρα.',
      loadMore: 'Εμφάνιση περισσότερων έργων',
    },
    teaching: {
      eyebrow: 'Διδακτικό Έργο',
      title: 'Διδασκαλία, Κινητικότητα & Επιβλέψεις',
      subtitle:
        'Προπτυχιακά και μεταπτυχιακά μαθήματα στο Πανεπιστήμιο Θεσσαλίας, εκπαιδευτικές σημειώσεις (eClass), κινητικότητα Erasmus+ και επιβλέψεις διατριβών.',
      currentCourses: 'Τρέχοντα Μαθήματα',
      pastCourses: 'Μαθήματα Προγενέστερων Ετών & Ειδικά Προγράμματα',
      undergraduate: 'Προπτυχιακά Μαθήματα (ΠΠΣ)',
      postgraduate: 'Μεταπτυχιακά Μαθήματα (ΠΜΣ / ΔΠΜΣ)',
      eclassNotes: 'Σημειώσεις eClass',
      mobilityTitle: 'Κινητικότητα Διδασκαλίας Erasmus+',
      supervisionTitle: 'Επίβλεψη Διατριβών & Εργασιών',
      phdLabel: 'Διδακτορικές Διατριβές',
      mscLabel: 'Μεταπτυχιακές Διπλωματικές',
      diplomaLabel: 'Προπτυχιακές Διπλωματικές',
      ongoingBadge: 'Σε εξέλιξη',
      showPrevious: 'Εμφάνιση προγενέστερων μαθημάτων & σεμιναρίων',
      hidePrevious: 'Απόκρυψη προγενέστερων μαθημάτων',
      seminarsNote: 'Επιπλέον διδακτική υποστήριξη (1998–2010) και 7 επιμορφωτικά σεμινάρια σε προγράμματα εκπαίδευσης και ΚΕΚ (1998–2000, >340 ώρες).',
    },
    service: {
      eyebrow: 'Επιστημονική Δραστηριότητα & Δεξιότητες',
      title: 'Εκδοτικό Έργο, Φορείς & Τεχνικές Δεξιότητες',
      subtitle:
        'Συμμετοχή σε εκδοτικές και οργανωτικές επιτροπές, προγράμματα COST, κρίση επιστημονικών περιοδικών και εξειδικευμένο λογισμικό υδρολογίας.',
      editorialBoards: 'Εκδοτικές Επιτροπές (Editorial Boards)',
      specialIssues: 'Guest Editor — Ειδικά Τεύχη',
      costActions: 'Εκπροσώπηση σε Δράσεις COST',
      conferences: 'Οργανωτικές Επιτροπές Συνεδρίων',
      reviewerTitle: 'Κριτής Διεθνών Επιστημονικών Περιοδικών (28)',
      evaluatorTitle: 'Αξιολογητής Ερευνητικών Προγραμμάτων',
      societiesTitle: 'Επιστημονικοί Φορείς & Ενώσεις',
      skillsTitle: 'Γνώσεις Πληροφορικής & Εξειδικευμένο Λογισμικό',
      skillsSubtitle: 'Γλώσσες προγραμματισμού, ΓΣΠ (GIS) και λογισμικά υδρολογικής/υδραυλικής προσομοίωσης.',
      languagesTitle: 'Ξένες Γλώσσες',
      summerSchoolLabel: 'Εξειδικευμένη Επιμόρφωση',
    },
    footer: {
      eyebrow: 'Επικοινωνία',
      title: 'Ακαδημαϊκή Επικοινωνία & Συνεργασία',
      subtitle:
        'Για ερευνητικές συνεργασίες, επίβλεψη μεταπτυχιακών/διδακτορικών εργασιών, επιστημονική κρίση ή αναλυτικό βιογραφικό.',
      departmentLine:
        'Εργαστήριο Υδρολογίας και Ανάλυσης Υδατικών Συστημάτων · Τμήμα Πολιτικών Μηχανικών, Πανεπιστήμιο Θεσσαλίας',
      updatedNote: 'Τα δεδομένα αντλήθηκαν αποκλειστικά από τα επίσημα αρχεία βιογραφικού (Σεπτ.–Νοέμ. 2026).',
      backToTop: 'Επιστροφή στην κορυφή',
    },
    common: {
      lightMode: 'Εναλλαγή σε φωτεινό θέμα',
      darkMode: 'Εναλλαγή σε σκοτεινό θέμα',
      switchLang: 'English',
    },
  },
};
