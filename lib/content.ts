import fs from 'fs/promises';
import path from 'path';

/**
 * Mapeia o locale da rota ('en', 'pt') para o nome do arquivo JSON correspondente.
 */
function getFileNameByLocale(locale: string): string {
  return locale === 'pt' ? 'pt-BR.json' : 'en.json';
}

/**
 * Lê e faz parse de um arquivo JSON do diretório content.
 */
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

// Interfaces baseadas no content-model.md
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

/**
 * Retorna os dados do Profile para a home.
 */
export async function getProfile(locale: string): Promise<Profile | null> {
  const fileName = getFileNameByLocale(locale);
  return readContentFile<Profile>(`profile/${fileName}`);
}

/**
 * Retorna os SaaS em destaque. (No MVP, é lido um arquivo fixo de exemplo npp-avalia)
 */
export async function getFeaturedSaaS(locale: string): Promise<SaaSProduct[]> {
  const fileName = locale === 'pt' ? 'npp-avalia.pt-BR.json' : 'npp-avalia.en.json';
  const saas = await readContentFile<SaaSProduct>(`saas/${fileName}`);
  
  if (saas && saas.isFeatured) {
    return [saas];
  }
  return [];
}
