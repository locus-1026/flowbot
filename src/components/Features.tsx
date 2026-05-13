const features = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    title: "Visual Flow Builder",
    description:
      "Drag-and-drop conversation flows that branch on user input. Build complex automations in minutes — no code, no engineers, no headaches.",
    points: ["100+ pre-built templates", "AI-suggested next steps", "Live preview as you build"],
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8M8 13h6" />
      </svg>
    ),
    title: "Omnichannel Inbox",
    description:
      "Reach customers wherever they hang out. One inbox unifies Instagram DMs, WhatsApp, Messenger, SMS, and live chat into a single view.",
    points: ["7+ messaging channels", "Unified contact profiles", "Smart routing & handoffs"],
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 4 5-5" />
      </svg>
    ),
    title: "Conversion Analytics",
    description:
      "See exactly which messages drive revenue. Track conversions, A/B test flows, and optimize the funnel from first hello to paid customer.",
    points: ["Real-time dashboards", "Revenue attribution", "Cohort insights"],
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold text-[#00E676] uppercase tracking-widest">
            Features
          </span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-bold tracking-tight">
            Everything you need to{" "}
            <span className="text-[#00E676]">scale conversations</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed">
            Powerful tools that work together so your team can focus on what
            humans do best — and let FlowBot handle the rest.
          </p>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative bg-[#112240] border border-white/5 rounded-3xl p-8 hover:border-[#00E676]/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/0 via-transparent to-[#00E676]/0 group-hover:from-[#00E676]/5 group-hover:to-[#00E676]/10 rounded-3xl transition-all duration-300" />

              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-[#00E676]/10 text-[#00E676] flex items-center justify-center mb-6 group-hover:bg-[#00E676] group-hover:text-[#0A1628] transition-colors">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-300 text-[15px] leading-relaxed mb-6">
                  {feature.description}
                </p>

                <ul className="space-y-2">
                  {feature.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-slate-400"
                    >
                      <svg
                        className="w-4 h-4 text-[#00E676] mt-0.5 flex-shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
