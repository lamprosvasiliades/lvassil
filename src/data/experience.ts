import rawExperience from './content/experience.json';
import type { ConsultingStudy, TimelineEntry } from './types';

interface ExperienceFile {
  timeline: TimelineEntry[];
  consultingStudies: ConsultingStudy[];
}

const data = rawExperience as ExperienceFile;

export const timelineEntries: TimelineEntry[] = data.timeline.map((item, idx) => ({
  ...item,
  id: item.id || `timeline-${idx}`,
}));

export const consultingStudies: ConsultingStudy[] = data.consultingStudies.map((item, idx) => ({
  ...item,
  id: item.id || `study-${idx}`,
}));
