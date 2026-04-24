import type { Service } from "@/constants/services";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all bg-white">
      <span className="text-4xl">{service.icon}</span>
      <h3 className="mt-4 text-xl font-semibold text-slate-900">{service.title}</h3>
      <p className="mt-2 text-slate-600 leading-relaxed">{service.description}</p>
      <ul className="mt-6 space-y-2">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
            <svg
              className="w-4 h-4 text-indigo-500 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
