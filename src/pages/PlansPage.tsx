const plans = [
  {
    name: "Explorer",
    price: "$0",
    detail: "The interface you are using now.",
    points: ["Studio tools", "Local drafts", "0 credits", "No checkout"],
  },
  {
    name: "Creator",
    price: "$24",
    detail: "Planned monthly plan. Not for sale.",
    points: ["Credit pack, amount TBD", "Library history", "Standard queue", "Personal use"],
  },
  {
    name: "Studio",
    price: "$64",
    detail: "Planned monthly plan. Not for sale.",
    points: ["Larger credit pack", "Priority queue", "Team seats later", "Commercial terms later"],
  },
];

export function PlansPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
      <h2 className="text-2xl font-semibold tracking-tight">Plans</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">
        Prices are a layout for Stage 6. There is no payment, no subscription, and your balance stays at 0 credits.
      </p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.name} className="flex flex-col rounded-3xl border border-white/10 bg-panel/80 p-6">
            <h3 className="text-lg font-medium">{plan.name}</h3>
            <p className="mt-4 text-4xl font-semibold tracking-tight">
              {plan.price}
              <span className="text-base font-normal text-white/40"> / mo</span>
            </p>
            <p className="mt-2 text-sm text-white/50">{plan.detail}</p>
            <ul className="mt-5 space-y-2 text-sm text-white/75">
              {plan.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-glow" />
                  {point}
                </li>
              ))}
            </ul>
            <button
              type="button"
              disabled
              className="mt-6 cursor-not-allowed rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/40"
            >
              Unavailable until Stage 6
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
