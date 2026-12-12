import { skillGroups } from '../data/skills';
import { SectionHeading } from './SectionHeading';

export function StackSection() {
  return (
    <section id="stack" aria-label="Stack e competências" className="mb-16 scroll-mt-16 md:mb-36 md:scroll-mt-24">
      <SectionHeading title="Stack" />
      <dl className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <dt className="mb-2 text-xs font-semibold uppercase tracking-wide text-green-500">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-green-400/10 px-3 py-1 text-xs font-medium leading-5 text-green-300">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
