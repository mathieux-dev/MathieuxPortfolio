export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly titleSuffix: string;
  readonly url: string;
  readonly ariaLabel: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly repoUrl?: string;
  readonly technologies?: readonly string[];
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const projectsData: ProjectItem[] = [
  {
    id: 'eos-brokers',
    title: 'eOS e CRM Brokers',
    titleSuffix: 'Eemovel',
    url: 'https://www.eemovel.com.br/brokers',
    ariaLabel: 'eOS e CRM Brokers da Eemovel (abre em nova aba)',
    description:
      'Evolução do CRM imobiliário e lançamento do eOS, sistema para imobiliárias operado por agentes de IA, com atendimento via WhatsApp, RAG, OCR de documentos e novo módulo de vendas.',
    imageSrc: asset('projects/eos.svg'),
    imageAlt: 'eOS e CRM Brokers',
    technologies: ['.NET', 'Python', 'LLM', 'RAG', 'OCR', 'AWS', 'Azure'],
  },
  {
    id: 'app-previdencia-icatu',
    title: 'Super app e conta digital',
    titleSuffix: 'Icatu Seguros',
    url: 'https://play.google.com/store/apps/details?id=br.com.icatuseguros.appicatu',
    ariaLabel: 'App Icatu Seguros na Play Store (abre em nova aba)',
    description:
      'MVP da conta digital e super app de uma grande seguradora, com mais de 50 mil downloads. APIs de produtos, pagamentos e área logada, com foco em segurança.',
    imageSrc: asset('projects/icatu.svg'),
    imageAlt: 'App Icatu Seguros',
    technologies: ['C#', '.NET', 'Azure', 'Flutter', 'Angular'],
  },
  {
    id: 'fluxpay',
    title: 'FluxPay',
    titleSuffix: 'Gateway de pagamento',
    url: 'https://github.com/mathieux-dev/FluxPay',
    ariaLabel: 'Repositório do FluxPay no GitHub (abre em nova aba)',
    description:
      'Gateway de pagamentos white-label em .NET 9, com API e workers separados, autenticação HMAC e JWT (RS256), criptografia AES-256-GCM, rate limiting, proteção contra replay e audit logs assinados.',
    imageSrc: asset('projects/fluxpay.svg'),
    imageAlt: 'FluxPay',
    technologies: ['.NET 9', 'PostgreSQL', 'Redis', 'xUnit', 'Docker'],
  },
  {
    id: 'good-hamburger',
    title: 'Good Hamburger',
    titleSuffix: 'Sistema de pedidos',
    url: 'https://github.com/mathieux-dev/good-hamburger',
    ariaLabel: 'Repositório do Good Hamburger no GitHub (abre em nova aba)',
    description:
      'API REST com regras de combos e descontos e frontend Blazor Server para caixa e cardápio. Testes de integração com Testcontainers, gate de 90% de cobertura no CI e deploy automático.',
    imageSrc: asset('projects/good-hamburger.svg'),
    imageAlt: 'Good Hamburger',
    technologies: ['.NET 8', 'Blazor', 'PostgreSQL', 'Testcontainers', 'GitHub Actions'],
  },
  {
    id: 'talentvault',
    title: 'TalentVault',
    titleSuffix: 'SaaS de currículos',
    url: 'https://github.com/mathieux-dev/TalentVault',
    ariaLabel: 'Repositório do TalentVault no GitHub (abre em nova aba)',
    description:
      'Plataforma SaaS multi-tenant de banco de currículos: candidatos enviam PDFs e empresas pesquisam e gerenciam candidatos, com isolamento de dados por empresa.',
    imageSrc: asset('projects/talentvault.svg'),
    imageAlt: 'TalentVault',
    technologies: ['.NET 8', 'Clean Architecture', 'Next.js', 'PostgreSQL', 'JWT'],
  },
] as const;
