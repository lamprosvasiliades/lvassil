import rawProfile from './content/profile.json';
import { resolveAssetUrl } from './assetUrl';
import type { ProfileData } from './types';

const parsed = rawProfile as ProfileData;

export const profileData: ProfileData = {
  ...parsed,
  photoUrl: resolveAssetUrl(parsed.photoUrl),
  cvDocuments: parsed.cvDocuments.map((doc, idx) => ({
    ...doc,
    id: doc.id || `cv-${idx}`,
    href: resolveAssetUrl(doc.href),
    filename: doc.filename || doc.href.split('/').pop() || 'CV.pdf',
  })),
};
