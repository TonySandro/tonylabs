import fs from 'fs/promises';
import path from 'path';

export type TopicCluster = 'backend' | 'cloud' | 'devops' | 'ia';

export interface Article {
  slug: string;
  title: string;
  description: string;
  cluster: TopicCluster;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  readingTime: string;
  keywords: string[];
  ogImage?: string;
  content: string;
  relatedProjects?: string[];
  relatedSaas?: string[];
}

export async function getArticles(locale: string): Promise<Article[]> {
  try {
    const blogDir = path.join(process.cwd(), 'content', 'blog');
    const files = await fs.readdir(blogDir);
    const suffix = locale === 'pt' ? '.pt-BR.json' : '.en.json';
    const matchingFiles = files.filter(f => f.endsWith(suffix));

    const articles: Article[] = [];
    for (const file of matchingFiles) {
      const fullPath = path.join(blogDir, file);
      const content = await fs.readFile(fullPath, 'utf8');
      const article = JSON.parse(content) as Article;
      articles.push(article);
    }
    
    return articles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  } catch (error) {
    console.error('Error in getArticles:', error);
    return [];
  }
}

export async function getArticleBySlug(slug: string, locale: string): Promise<Article | null> {
  try {
    const suffix = locale === 'pt' ? 'pt-BR.json' : 'en.json';
    const fullPath = path.join(process.cwd(), 'content', 'blog', `${slug}.${suffix}`);
    const content = await fs.readFile(fullPath, 'utf8');
    return JSON.parse(content) as Article;
  } catch (error) {
    console.error(`Error reading article ${slug}:`, error);
    return null;
  }
}

export async function getArticlesByCluster(cluster: TopicCluster, locale: string): Promise<Article[]> {
  const articles = await getArticles(locale);
  return articles.filter(a => a.cluster === cluster);
}

export async function getRelatedArticles(slugs: string[], locale: string): Promise<Article[]> {
  const articles = await getArticles(locale);
  return articles.filter(a => slugs.includes(a.slug));
}
