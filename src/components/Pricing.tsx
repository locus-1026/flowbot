const tiers = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    description: "For solo founders just getting started with automation.",
    features: [
      "Up to 1,000 contacts",
      "1 messaging channel",
      "Basic flow templates",
      "Community support",
    ],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    cadence: "per month",
    description: "Everything growing teams need to convert and retain customers.",
    features: [
      "Up to 25,000 contacts",
      "All messaging channels",
      "AI-powered replies",
      "A/B testing & analytics",
      "Priority support",
      "Zapier & API access",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Business",
    price: "Custom",
    cadence: "talk to sales",
    description: "Advanced controls, security, and scale for serious operators.",
    features: [
      "Unlimited contacts",
      "Dedicated success manager",
      "SSO + role-based access",
      "Custom integrations",
      "99.99% uptime SLA",
      "SOC 2 + GDPR compliant",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28 lg:py-36">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#00E676]/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold text-[#00E676] uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-bold tracking-tight">
            Plans that scale{" "}
            <span className="text-[#00E676]">with your business</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed">
            Start free. Upgrade when you outgrow it. Cancel anytime — no
            contracts, no surprise fees.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-3xl p-8 flex flex-col transition-all ${
                tier.highlighted
                  ? "bg-gradient-to-br from-[#00E676]/10 to-[#112240] border-2 border-[#00E676] shadow-2xl shadow-[#00E676]/10 lg:-translate-y-4"
                  : "bg-[#112240] border border-white/5 hover:border-white/15"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#00E676] text-[#0A1628] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                  Most popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed min-h-[40px]">
                  {tier.description}
                </p>

                <div className="mt-6 mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold tracking-tight">
                      {tier.price}
                    </span>
                    <span className="text-slate-400 text-sm">{tier.cadence}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-slate-200"
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        tier.highlighted
                          ? "bg-[#00E676] text-[#0A1628]"
                          : "bg-[#00E676]/15 text-[#00E676]"
                      }`}
                    >
                      <svg
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`block text-center font-bold px-6 py-3.5 rounded-full transition-all ${
                  tier.highlighted
                    ? "bg-[#00E676] hover:bg-[#00C853] text-[#0A1628] shadow-lg shadow-[#00E676]/20 hover:scale-[1.02]"
                    : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400 mt-12">
          All plans include unlimited team members and 99.9% uptime. Need
          something different?{" "}
          <a href="#" className="text-[#00E676] hover:underline font-medium">
            Talk to us →
          </a>
        </p>
      </div>
    </section>
  );
}
