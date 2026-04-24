import { STATS } from "@/constants/site";

export function StatsBar() {
  return (
    <section className="bg-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="text-3xl font-extrabold text-white">{stat.value}</dt>
              <dd className="mt-1 text-sm text-indigo-200">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
