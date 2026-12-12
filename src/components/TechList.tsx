export function TechList({ items }: { items: readonly string[] }) {
  return (
    <ul aria-label="Tecnologias utilizadas" className="mt-2 flex flex-wrap pl-0">
      {items.map((tech) => (
        <li key={tech} className="mr-1.5 mt-2">
          <div className="flex items-center rounded-full bg-green-400/10 px-3 py-1 text-xs font-medium leading-5 text-green-300">{tech}</div>
        </li>
      ))}
    </ul>
  );
}
