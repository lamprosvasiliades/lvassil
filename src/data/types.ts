export type Language = 'en' | 'gr';

export interface LocalizedText {
  en: string;
  gr: string;
}

export interface ProfileLink {
  id: 'scholar' | 'scopus' | 'wos' | 'orcid' | 'lab';
  label: string;
  sublabel?: string;
  url: string;
}

export interface KeyMetric {
  id: string;
  value: number;
  suffix?: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface CvDocument {
  id: string;
  label: LocalizedText;
  meta: LocalizedText;
  href: string;
  filename: string;
}

export interface ProfileData {
  name: LocalizedText;
  honorificTitle: LocalizedText;
  role: LocalizedText;
  specialization: LocalizedText;
  department: LocalizedText;
  division: LocalizedText;
  institution: LocalizedText;
  labName: LocalizedText;
  labUrl: string;
  photoUrl: string;
  address: LocalizedText;
  officePhone: string;
  email: string;
  bio: LocalizedText;
  shortTagline: LocalizedText;
  profileLinks: ProfileLink[];
  cvDocuments: CvDocument[];
  metrics: KeyMetric[];
  metricsFootnote?: LocalizedText;
  researchInterests: LocalizedText[];
}

export type TimelineCategory = 'academic' | 'education' | 'administrative' | 'consulting' | 'awards';

export interface TimelineEntry {
  id: string;
  category: TimelineCategory;
  period: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  location?: LocalizedText;
  badge?: LocalizedText;
  summary: LocalizedText;
  details?: LocalizedText[];
  url?: string;
}

export interface ConsultingStudy {
  id: string;
  year: string;
  title: LocalizedText;
  client: LocalizedText;
  role: LocalizedText;
}

export type PublicationCategory =
  | 'journal'
  | 'conference_full'
  | 'conference_abstract'
  | 'book_chapter'
  | 'presentation'
  | 'theses';

export interface Publication {
  id: string;
  category: PublicationCategory;
  year: number;
  authors: string;
  title: string;
  venue: string;
  url?: string;
  selected?: boolean;
  status?: 'under_review';
}

export type ProjectScope = 'european' | 'national';
export type ProjectStatus = 'active' | 'completed';

export interface ResearchProject {
  id: string;
  acronym?: string;
  title: LocalizedText;
  funding: LocalizedText;
  code?: string;
  period: string;
  startYear: number;
  endYear: number;
  status: ProjectStatus;
  scope: ProjectScope;
  role?: LocalizedText;
  url?: string;
  featured?: boolean;
}

export interface Course {
  id: string;
  level: 'undergraduate' | 'postgraduate' | 'seminar';
  status: 'current' | 'past';
  title: LocalizedText;
  program?: LocalizedText;
  period: LocalizedText;
  notes?: LocalizedText;
  eclassUrl?: string;
}

export interface ThesisSupervision {
  id: string;
  level: 'phd' | 'msc' | 'diploma';
  student: string;
  year: string;
  title: string;
  program?: string;
  ongoing?: boolean;
}

export interface TeachingMobility {
  id: string;
  period: string;
  institution: string;
  location: LocalizedText;
  program: LocalizedText;
  hours: string;
}

export interface EditorialRole {
  id: string;
  journal: string;
  period: LocalizedText;
  url: string;
}

export interface SpecialIssue {
  id: string;
  journal: string;
  title: string;
  url: string;
}

export interface ConferenceCommittee {
  id: string;
  year: number;
  title: string;
  dateLocation: string;
  url?: string;
}

export interface CostAction {
  id: string;
  code: string;
  title: string;
  role: LocalizedText;
  period: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}
