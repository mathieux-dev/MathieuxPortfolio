export interface RelatedLink {
  readonly id: string;
  readonly href: string;
  readonly ariaLabel: string;
  readonly text: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly title: string;
  readonly company: string;
  readonly companyUrl: string;
  readonly ariaLabel: string;
  readonly description: string;
  readonly highlights?: readonly string[];
  readonly technologies: readonly string[];
  readonly additionalTitles?: readonly string[];
  readonly relatedLinks?: readonly RelatedLink[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: 'stefanini',
    period: 'Out 2025 — Presente',
    title: 'Analista Desenvolvedor',
    company: 'Stefanini (Ferreira Costa)',
    companyUrl: 'https://www.stefanini.com/',
    ariaLabel: 'Analista Desenvolvedor na Stefanini, alocado na Ferreira Costa (abre em nova aba)',
    description:
      'Modernização de sistemas internos e sustentação do e-commerce da Ferreira Costa em produção.',
    highlights: [
      'Migração de mais da metade do sistema de romaneio (separação, conferência, expedição e carregamento) de Delphi para NestJS integrado ao Oracle.',
      'Sustentação do e-commerce: diagnóstico de causa raiz em captura de pagamento, pedidos travados e integração com gateways, com correção direta no Oracle.',
      'Análise de recorrência dos incidentes de pedido para direcionar correções definitivas aos times responsáveis.',
      'Uso de IA generativa na análise, refatoração, testes e documentação de código.',
    ],
    technologies: ['NestJS', 'Node.js', 'TypeScript', '.NET', 'Oracle', 'Delphi', 'IA Generativa'],
  },
  {
    id: 'eemovel',
    period: 'Nov 2024 — Dez 2026',
    title: 'Desenvolvedor Backend',
    company: 'Eemovel',
    companyUrl: 'https://www.eemovel.com.br/',
    ariaLabel: 'Desenvolvedor Backend na Eemovel (abre em nova aba)',
    description:
      'Backend do eOS, novo sistema para imobiliárias operado por agentes de IA, que absorve a base do CRM Eemovel Brokers (300+ cidades, 40M+ anúncios).',
    highlights: [
      'Backend dos agentes de IA do eOS: integração com LLMs, pipeline de RAG e orquestração de ferramentas para atendimento via WhatsApp, qualificação e distribuição de leads.',
      'Solução de OCR com IA para leitura e validação automática de documentos, reduzindo a conferência manual.',
      'Integração com APIs externas (Meta/WhatsApp, portais imobiliários, serviços de IA) com autenticação, controle de acesso e proteção de dados.',
      'Entrega do novo módulo de vendas do CRM, com serviços em Azure e AWS.',
      'Code review e passagem de conhecimento na estruturação de um time multidisciplinar.',
    ],
    technologies: ['C#', '.NET', 'Python', 'LLM', 'RAG', 'OCR', 'PostgreSQL', 'MongoDB', 'ElasticSearch', 'Azure', 'AWS'],
  },
  {
    id: 'ed-solucoes',
    period: 'Out 2021 — Mar 2024',
    title: 'Desenvolvedor Full Stack',
    company: 'Ed Soluções (Icatu Seguros)',
    companyUrl: 'https://ed.dev.br/',
    ariaLabel: 'Desenvolvedor Full Stack na Ed Soluções (abre em nova aba)',
    description:
      'Projetos estratégicos da Icatu Seguros, incluindo o MVP da conta digital e o super app, com mais de 50 mil downloads na Play Store.',
    highlights: [
      'APIs .NET de produtos, pagamentos, integrações e área logada da conta digital, com deploy em Azure.',
      'Autenticação, autorização e proteção de dados sensíveis nas APIs de um app financeiro.',
      'Desenvolvimento de partes do frontend e do mobile, em squads ágeis (SCRUM e Kanban).',
    ],
    technologies: ['C#', '.NET', 'Azure', 'Node.js', 'NestJS', 'Flutter', 'Angular', 'React', 'PostgreSQL'],
  },
  {
    id: 'fitbank',
    period: 'Jun 2021 — Out 2021',
    title: 'Desenvolvedor Full Stack',
    company: 'FitBank',
    companyUrl: 'https://www.fitbank.com.br/',
    ariaLabel: 'Desenvolvedor Full Stack no FitBank (abre em nova aba)',
    description:
      'Manutenção e modernização do sistema legado e novas funcionalidades para Open Banking e PIX, com APIs REST e microsserviços hospedados em Azure.',
    technologies: ['C#', '.NET', 'ASP.NET MVC', 'Azure', 'SQL Server', 'PostgreSQL', 'React', 'TypeScript'],
  },
  {
    id: 'astef',
    period: 'Jan 2021 — Jun 2021',
    title: 'Desenvolvedor Backend',
    company: 'Fundação ASTEF',
    companyUrl: 'https://www.ufc.br/',
    ariaLabel: 'Desenvolvedor Backend na Fundação ASTEF (abre em nova aba)',
    description:
      'Plataforma de Open Banking para inclusão financeira, depois absorvida pelo FitBank. Modelagem de dados, procedures, integrações e ciclo completo de backend.',
    technologies: ['C#', '.NET Framework', 'PostgreSQL', 'SCRUM'],
  },
] as const;
