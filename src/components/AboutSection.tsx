import type { ReactNode } from 'react';
import { SectionHeading } from './SectionHeading';

const Strong = ({ children }: { children: ReactNode }) => (
  <span className="font-medium text-slate-200">{children}</span>
);

export function AboutSection() {
  return (
    <section id="about" aria-label="Sobre mim" className="mb-16 scroll-mt-16 md:mb-36 md:scroll-mt-24">
      <SectionHeading title="Sobre" />
      <div>
        <p className="mb-4">
          Sou desenvolvedor Full Stack com <Strong>5+ anos de experiência</Strong> em <Strong>C#, .NET, NestJS, APIs e microsserviços</Strong>. Hoje divido meu tempo entre modernizar sistemas legados no varejo e construir produtos com <Strong>IA aplicada</Strong>: agentes com LLM e RAG, OCR para validação de documentos e IA generativa no dia a dia do desenvolvimento.
        </p>
        <p className="mb-4">
          Já trabalhei com <Strong>sistemas financeiros</Strong> (Open Banking, PIX, pagamentos), <Strong>seguros</Strong> e <Strong>CRM imobiliário</Strong>, do MVP à sustentação em produção. Meu foco é estabilidade: diagnosticar a causa raiz, corrigir de vez e deixar o código mais fácil de manter.
        </p>
        <p className="mb-4">
          Trabalho com Clean Architecture, DDD, SOLID e TDD, em nuvem Azure e AWS, e também atuo em frontend (React, Angular) e mobile (Flutter) quando o projeto pede.
        </p>
        <p>
          Moro em <Strong>Crateús, Ceará</Strong>, e sou <Strong>Tecnólogo em Análise e Desenvolvimento de Sistemas</Strong> pela FAM. Falo inglês fluente e espanhol intermediário.
        </p>
      </div>
    </section>
  );
}
