import { getCollection } from 'astro:content';

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getProjectPages() {
  const pages = await getCollection('projects');
  return pages.sort((a, b) => a.data.order - b.data.order);
}
