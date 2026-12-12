export interface SkillGroup {
  readonly id: string;
  readonly label: string;
  readonly items: readonly string[];
}

export const skillGroups: SkillGroup[] = [
  { id: 'backend', label: 'Backend', items: ['C#', '.NET', 'NestJS', 'Node.js', 'Python', 'APIs REST', 'Microsserviços'] },
  { id: 'ai', label: 'IA', items: ['LLM', 'RAG', 'Agentes de IA', 'OCR', 'IA Generativa'] },
  { id: 'frontend', label: 'Frontend e mobile', items: ['React', 'Angular', 'Flutter', 'TypeScript', 'Dart'] },
  { id: 'data', label: 'Dados', items: ['PostgreSQL', 'SQL Server', 'Oracle', 'MySQL', 'MongoDB', 'ElasticSearch', 'Redis'] },
  { id: 'cloud', label: 'Cloud e DevOps', items: ['Azure', 'AWS', 'Docker', 'GitHub Actions', 'Azure DevOps'] },
  { id: 'architecture', label: 'Arquitetura', items: ['Clean Architecture', 'DDD', 'SOLID', 'TDD', 'Design Patterns'] },
  { id: 'domains', label: 'Domínios', items: ['Open Banking', 'PIX', 'Pagamentos', 'Segurança de APIs', 'Modernização de legado'] },
] as const;
