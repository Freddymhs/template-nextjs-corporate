import { Button } from "@/components/ui/Button";
import type { PricingPlan } from "@/constants/pricing";

type PricingCardProps = {
  plan: PricingPlan;
};

export function PricingCard({ plan }: PricingCardProps) {
  const isHighlighted = plan.highlighted;

  return (
    <div
      className={`relative flex flex-col rounded-2xl p-8 ${
        isHighlighted
          ? "bg-indigo-600 text-white shadow-2xl ring-2 ring-indigo-600 scale-105"
          : "bg-white border border-slate-200 text-slate-900"
      }`}
    >
      {isHighlighted && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-800 text-white text-xs font-bold px-4 py-1 rounded-full">
          Más popular
        </span>
      )}

      <div>
        <h3
          className={`text-lg font-semibold ${
            isHighlighted ? "text-indigo-100" : "text-slate-600"
          }`}
        >
          {plan.name}
        </h3>

        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-4xl font-extrabold">{plan.price}</span>
          {plan.period && (
            <span className={`text-sm ${isHighlighted ? "text-indigo-200" : "text-slate-500"}`}>
              {plan.period}
            </span>
          )}
        </div>

        <p
          className={`mt-3 text-sm leading-relaxed ${
            isHighlighted ? "text-indigo-100" : "text-slate-600"
          }`}
        >
          {plan.description}
        </p>
      </div>

      <ul className="mt-8 space-y-3 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <svg
              className={`w-4 h-4 mt-0.5 shrink-0 ${
                isHighlighted ? "text-indigo-200" : "text-indigo-500"
              }`}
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
            <span className={isHighlighted ? "text-indigo-50" : "text-slate-600"}>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Button
          href="/contacto"
          variant={isHighlighted ? "secondary" : "primary"}
          className={`w-full ${isHighlighted ? "bg-white text-indigo-600 hover:bg-indigo-50" : ""}`}
        >
          {plan.cta}
        </Button>
      </div>
    </div>
  );
}
