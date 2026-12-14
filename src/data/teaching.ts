import rawTeaching from './content/teaching.json';
import type { Course, TeachingMobility, ThesisSupervision } from './types';

interface TeachingFile {
  courses: Course[];
  mobilities: TeachingMobility[];
  theses: ThesisSupervision[];
}

const data = rawTeaching as TeachingFile;

export const coursesData: Course[] = data.courses.map((item, idx) => ({
  ...item,
  id: item.id || `course-${idx}`,
  eclassUrl: item.eclassUrl?.trim() || undefined,
}));

export const teachingMobilities: TeachingMobility[] = data.mobilities.map((item, idx) => ({
  ...item,
  id: item.id || `mobility-${idx}`,
}));

export const thesisSupervisions: ThesisSupervision[] = data.theses.map((item, idx) => ({
  ...item,
  id: item.id || `thesis-${idx}`,
  program: item.program?.trim() || undefined,
}));
