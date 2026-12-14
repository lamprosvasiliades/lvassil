import rawService from './content/serviceAndSkills.json';
import type {
  ConferenceCommittee,
  CostAction,
  EditorialRole,
  LocalizedText,
  SkillGroup,
  SpecialIssue,
} from './types';

export interface SocietyItem {
  acronym: string;
  name: LocalizedText;
  url?: string;
}

interface ServiceAndSkillsFile {
  editorialBoards: EditorialRole[];
  specialIssues: SpecialIssue[];
  costActions: CostAction[];
  conferenceCommittees: ConferenceCommittee[];
  reviewerJournals: string[];
  researchEvaluations: LocalizedText[];
  scientificSocieties: SocietyItem[];
  skillGroups: SkillGroup[];
  languagesList: { name: LocalizedText; level: LocalizedText }[];
  summerSchoolInfo: LocalizedText;
}

const data = rawService as ServiceAndSkillsFile;

export const editorialBoards: EditorialRole[] = data.editorialBoards.map((item, idx) => ({
  ...item,
  id: item.id || `ed-${idx}`,
}));

export const specialIssues: SpecialIssue[] = data.specialIssues.map((item, idx) => ({
  ...item,
  id: item.id || `si-${idx}`,
}));

export const costActions: CostAction[] = data.costActions.map((item, idx) => ({
  ...item,
  id: item.id || `cost-${idx}`,
}));

export const conferenceCommittees: ConferenceCommittee[] = data.conferenceCommittees.map(
  (item, idx) => ({
    ...item,
    id: item.id || `conf-${idx}`,
    year: Number(item.year) || 0,
    url: item.url?.trim() || undefined,
  })
);

export const reviewerJournals: string[] = data.reviewerJournals;
export const researchEvaluations: LocalizedText[] = data.researchEvaluations;
export const scientificSocieties: SocietyItem[] = data.scientificSocieties.map((s) => ({
  ...s,
  url: s.url?.trim() || undefined,
}));
export const skillGroups: SkillGroup[] = data.skillGroups.map((g, idx) => ({
  ...g,
  id: g.id || `skill-${idx}`,
}));
export const languagesList = data.languagesList;
export const summerSchoolInfo: LocalizedText = data.summerSchoolInfo;
