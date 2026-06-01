import fs from 'fs/promises';
import path from 'path';

function getFileNameByLocale(locale: string): string {
  return locale === 'pt' ? 'pt-BR.json' : 'en.json';
}

async function readContentFile<T>(relativePath: string): Promise<T | null> {
  try {
    const fullPath = path.join(process.cwd(), 'content', relativePath);
    const fileContents = await fs.readFile(fullPath, 'utf8');
    return JSON.parse(fileContents) as T;
  } catch (error) {
    console.error(`Error reading content file ${relativePath}:`, error);
    return null;
  }
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies?: string[];
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  period: string;
  description?: string;
}

export interface Profile {
  id: string;
  name: string;
  displayName: string;
  primaryRole: string;
  secondaryRole: string;
  headline: string;
  summary: string;
  bio: string;
  location?: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  specialties: string[];
  experiences: Experience[];
  education: Education[];
}

export interface SaaSProduct {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  problem: string;
  targetAudience: string[];
  benefits: string[];
  features: { title: string; description: string }[];
  officialUrl: string;
  ctaLabel: string;
  ctaUrl: string;
  status: string;
  isFeatured: boolean;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  architecture?: string;
  technologies: string[];
  categories: string[];
  challenges?: string[];
  results?: string[];
  demoUrl?: string | null;
  repositoryUrl?: string | null;
  isFeatured: boolean;
  status: string;
  locale: string;
}

export async function getProfile(locale: string): Promise<Profile | null> {
  const fileName = getFileNameByLocale(locale);
  return readContentFile<Profile>(`profile/${fileName}`);
}

export async function getFeaturedSaaS(locale: string): Promise<SaaSProduct[]> {
  const fileName = locale === 'pt' ? 'npp-avalia.pt-BR.json' : 'npp-avalia.en.json';
  const saas = await readContentFile<SaaSProduct>(`saas/${fileName}`);

  if (saas && saas.isFeatured) {
    return [saas];
  }
  return [];
}

export async function getProjects(locale: string): Promise<Project[]> {
  try {
    const projectsDir = path.join(process.cwd(), 'content', 'projects');
    const files = await fs.readdir(projectsDir);
    const suffix = locale === 'pt' ? '.pt-BR.json' : '.en.json';
    const matchingFiles = files.filter(f => f.endsWith(suffix));

    const projects: Project[] = [];
    for (const file of matchingFiles) {
      const project = await readContentFile<Project>(`projects/${file}`);
      if (project) {
        projects.push(project);
      }
    }
    return projects;
  } catch (error) {
    console.error('Error in getProjects:', error);
    return [];
  }
}

export async function getProjectBySlug(slug: string, locale: string): Promise<Project | null> {
  const suffix = locale === 'pt' ? 'pt-BR.json' : 'en.json';
  const relativePath = `projects/${slug}.${suffix}`;
  return readContentFile<Project>(relativePath);
}

export async function getSaaSProducts(locale: string): Promise<SaaSProduct[]> {
  try {
    const saasDir = path.join(process.cwd(), 'content', 'saas');
    const files = await fs.readdir(saasDir);
    const suffix = locale === 'pt' ? '.pt-BR.json' : '.en.json';
    const matchingFiles = files.filter(f => f.endsWith(suffix));

    const products: SaaSProduct[] = [];
    for (const file of matchingFiles) {
      const saas = await readContentFile<SaaSProduct>(`saas/${file}`);
      if (saas) {
        products.push(saas);
      }
    }
    return products;
  } catch (error) {
    console.error('Error in getSaaSProducts:', error);
    return [];
  }
}

export async function getSaaSProductBySlug(slug: string, locale: string): Promise<SaaSProduct | null> {
  const products = await getSaaSProducts(locale);
  return products.find(p => p.slug === slug) || null;
}

