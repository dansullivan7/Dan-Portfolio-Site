import { getCollection, getEntry } from 'astro:content';

export const getHome = async () => (await getEntry('home', 'home'))!.data;

export const getProjects = async () =>
  (await getCollection('projects', (p) => !p.data.hidden)).sort((a, b) => a.data.order - b.data.order);

/** Turns *word* into a highlighted span. Escapes everything else. */
export const highlight = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*(.+?)\*/g, '<mark>$1</mark>');

/** Internal link that works both on dansully7.com and on a GitHub preview sub-folder. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
