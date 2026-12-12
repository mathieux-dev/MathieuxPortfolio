import { experienceData } from '../data/experience';
import { ExternalLinkIcon, ArrowRightIcon } from './Icons';
import { SectionHeading } from './SectionHeading';
import { TechList } from './TechList';

export function ExperienceSection() {
  return (
    <section id="experience" aria-label="Experiência profissional" className="mb-16 scroll-mt-16 md:mb-36 md:scroll-mt-24">
      <SectionHeading title="Experiência" />
      <ol className="group/list list-none pl-0">
        {experienceData.map((job) => (
          <li key={job.id} className="mb-12">
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
              <header aria-label={job.period} className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-green-500 sm:col-span-2">
                {job.period}
              </header>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200">
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={job.ariaLabel}
                    className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-green-300 focus-visible:text-green-300"
                  >
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                    <span>
                      {job.title} ·{' '}
                      <span className="inline-block">
                        {job.company}
                        <ExternalLinkIcon className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                      </span>
                    </span>
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-normal">{job.description}</p>
                {job.highlights && (
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-normal marker:text-green-500">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <TechList items={job.technologies} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-12">
        <a
          href="https://www.linkedin.com/in/mateus-mourao/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver perfil completo no LinkedIn (abre em nova aba)"
          className="group inline-flex items-baseline font-semibold leading-tight text-slate-200 hover:text-green-300"
        >
          Ver perfil completo no LinkedIn
          <ArrowRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 -translate-y-px transition-transform group-hover:translate-x-2 motion-reduce:transition-none" />
        </a>
      </div>
    </section>
  );
}
