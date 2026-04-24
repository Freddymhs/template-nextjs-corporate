type SectionTitleProps = {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export function SectionTitle({ badge, title, subtitle, centered = true }: SectionTitleProps) {
  const alignment = centered ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment} mb-12`}>
      {badge && (
        <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 rounded-full">
          {badge}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-slate-600">{subtitle}</p>}
    </div>
  );
}
