import { getCollection } from 'astro:content';

export const getArticles = async () => (await getCollection('artiklar')).sort((a, b) => +b.data.date - +a.data.date);
export const getCases = async () => (await getCollection('case')).sort((a, b) => b.data.order - a.data.order);
export const getOldCases = async () => (await getCollection('old-cases')).sort((a, b) => b.data.year - a.data.year);
export const getClients = async () => (await getCollection('kund')).sort((a, b) => a.data.order - b.data.order);
export const getServices = async () => (await getCollection('tjanster')).sort((a, b) => a.data.order - b.data.order);
export const getTeam = async () => (await getCollection('team')).sort((a, b) => a.data.order - b.data.order);
export const getSkills = async () => (await getCollection('kompetens')).sort((a, b) => a.id.localeCompare(b.id));

/** De tre följande i listan, från början igen när listan tar slut. De tre första om den aktuella inte finns med. */
export const nextThree = <T extends { id: string }>(list: T[], current: T) => {
  const i = list.findIndex(({ id }) => id === current.id);
  return [...list, ...list].slice(i + 1, i + 4);
};
