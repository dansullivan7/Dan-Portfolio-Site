import { getCollection, getEntry } from 'astro:content';

export const getHome = async () => (await getEntry('home', 'home'))!.data;

export const getProjects = async () =>
  (await getCollection('projects', (p) => !p.data.hidden)).sort((a, b) => a.data.order - b.data.order);

/** Turns ==word== into a highlighted span. Escapes everything else. */
export const highlight = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/==(.+?)==/g, '<mark>$1</mark>');

/** Internal link that works both on dansully7.com and on a GitHub preview sub-folder. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

// Any cover.mp4 / hero.mp4 dropped into a content folder is picked up automatically.
const videos = import.meta.glob<string>('/content/**/*.mp4', { query: '?url', import: 'default', eager: true });
export const projectVideo = (id: string) => videos[`/content/projects/${id}/cover.mp4`];
export const heroVideo = () => videos['/content/home/hero.mp4'];
