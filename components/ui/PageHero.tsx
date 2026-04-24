type PageHeroProps = {
  badge: string;
  title: string;
  description: string;
  centered?: boolean;
};

/**
 * Dark hero header used at the top of inner pages (nosotros, servicios, precios, contacto).
 * For the home hero (larger, with CTAs) use components/home/Hero.tsx instead.
 */
export function PageHero({ badge, title, description, centered = false }: PageHeroProps) {
  const alignment = centered ? "text-center mx-auto" : "";

  return (
    <section className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={alignment}>
          <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-950 rounded-full">
            {badge}
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl max-w-2xl">{title}</h1>
          <p className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">{description}</p>
        </div>
      </div>
    </section>
  );
}
