export const essays = Object.entries(import.meta.glob('./content/essays/*.md', { eager: true })).map(([path, mod]: [string, any]) => ({
  slug: path.split('/').pop()!.replace(/\.md$/, ''), ...mod.frontmatter, Content: mod.Content,
})).sort((a,b) => a.order - b.order);
