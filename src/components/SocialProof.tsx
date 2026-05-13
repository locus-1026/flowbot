const stats = [
  { value: "1M+", label: "Businesses automated" },
  { value: "4B+", label: "Conversations sent" },
  { value: "190+", label: "Countries served" },
  { value: "4.8/5", label: "Average rating" },
];

const testimonials = [
  {
    quote:
      "FlowBot replaced our entire SDR team's first-touch process. We're booking 3× more demos and our reps only talk to qualified leads.",
    author: "Marcus Chen",
    role: "Head of Growth, Linnea Apparel",
    avatar: "MC",
  },
  {
    quote:
      "Setup took an afternoon. Within a week we'd recovered $40K in abandoned carts that would have just disappeared. Wild ROI.",
    author: "Priya Ramaswamy",
    role: "Founder, Studio Nine",
    avatar: "PR",
  },
  {
    quote:
      "Our support team handles 5× the volume with the same headcount. Customers are happier because answers come instantly, day or night.",
    author: "Jonas Weber",
    role: "Director of CX, Northbound Co.",
    avatar: "JW",
  },
];

export default function SocialProof() {
  return (
    <section id="customers" className="relative py-28 lg:py-36 bg-[#091221]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-24">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#00E676] tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Logo bar */}
        <div className="text-center mb-20">
          <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-8">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-slate-400">
            {["Acme Corp", "Helix Labs", "Northwind", "Lumen Co", "Fjord", "Vertex"].map(
              (logo) => (
                <span
                  key={logo}
                  className="text-xl lg:text-2xl font-bold tracking-tight opacity-60 hover:opacity-100 transition-opacity"
                >
                  {logo}
                </span>
              )
            )}
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Loved by{" "}
            <span className="text-[#00E676]">growth-driven teams</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.author}
              className="bg-[#112240] border border-white/5 rounded-3xl p-7 hover:border-[#00E676]/30 transition-colors"
            >
              <div className="flex gap-0.5 mb-4 text-[#00E676]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-slate-200 leading-relaxed text-[15px] mb-6">
                “{t.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E676] to-[#00C853] flex items-center justify-center text-[#0A1628] font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.author}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
