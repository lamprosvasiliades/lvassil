import rawProjects from './content/projects.json';
import type { ResearchProject } from './types';

export const projectsData: ResearchProject[] = (rawProjects as ResearchProject[])
  .map((proj, idx) => ({
    ...proj,
    id: proj.id || `proj-${idx}`,
    startYear: Number(proj.startYear) || 0,
    endYear: Number(proj.endYear) || 0,
    acronym: proj.acronym?.trim() || undefined,
    code: proj.code?.trim() || undefined,
    url: proj.url?.trim() || undefined,
  }))
  .sort((a, b) => {
    if (a.status !== b.status) return a.status === 'active' ? -1 : 1;
    if (b.endYear !== a.endYear) return b.endYear - a.endYear;
    return b.startYear - a.startYear;
  });
