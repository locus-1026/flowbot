export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#00E676]/10 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00E676]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-32 lg:pt-28 lg:pb-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
              Now with AI-powered replies
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Automate Your{" "}
              <span className="text-[#00E676]">Business Conversations</span>
            </h1>

            <p className="mt-6 text-lg lg:text-xl text-slate-300 max-w-xl lg:max-w-none mx-auto leading-relaxed">
              FlowBot turns every chat into a sales opportunity. Build smart
              flows that qualify leads, book meetings, and close deals across
              Instagram, WhatsApp, Messenger, and SMS — 24/7.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#pricing"
                className="w-full sm:w-auto pulse-glow bg-[#00E676] hover:bg-[#00C853] text-[#0A1628] font-bold px-8 py-4 rounded-full text-base transition-all hover:scale-105 shadow-xl shadow-[#00E676]/20"
              >
                Get started free →
              </a>
              <a
                href="#features"
                className="w-full sm:w-auto text-slate-200 hover:text-white font-semibold px-8 py-4 rounded-full border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all"
              >
                Watch demo
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-400">
              Free forever plan · No credit card required · 5-min setup
            </p>
          </div>

          {/* Right: chat preview mock */}
          <div className="relative">
            <div className="relative mx-auto max-w-md float">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#00E676]/30 to-transparent blur-3xl -z-10" />

              <div className="bg-[#112240] rounded-3xl border border-white/10 shadow-2xl shadow-black/50 overflow-hidden">
                <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5">
                  <div className="w-3 h-3 rounded-full bg-red-400/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                  <div className="w-3 h-3 rounded-full bg-green-400/70" />
                  <span className="ml-3 text-xs text-slate-400 font-mono">
                    flowbot.live · @sarah
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <Bubble side="left" avatar="🤖">
                    Hey Sarah! 👋 Looking for the size 8 sneakers?
                  </Bubble>
                  <Bubble side="right">Yes! Are they back in stock?</Bubble>
                  <Bubble side="left" avatar="🤖">
                    Just restocked 30 minutes ago. Want me to hold a pair for
                    you?
                  </Bubble>
                  <Bubble side="right">Yes please 🙌</Bubble>
                  <Bubble side="left" avatar="🤖" highlight>
                    Done! Reserved until 6pm. Tap to checkout →
                  </Bubble>

                  <div className="flex items-center gap-2 pt-2">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" />
                    </div>
                    <span className="text-xs text-slate-500">
                      FlowBot is typing…
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating stat card */}
              <div className="hidden sm:flex absolute -bottom-6 -left-8 bg-white text-[#0A1628] rounded-2xl px-4 py-3 shadow-2xl items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00E676]/20 flex items-center justify-center text-xl">
                  ⚡
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">
                    Avg response
                  </div>
                  <div className="text-lg font-bold">0.8s</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bubble({
  side,
  children,
  avatar,
  highlight,
}: {
  side: "left" | "right";
  children: React.ReactNode;
  avatar?: string;
  highlight?: boolean;
}) {
  const isLeft = side === "left";
  return (
    <div className={`flex items-end gap-2 ${isLeft ? "" : "flex-row-reverse"}`}>
      {avatar && (
        <div className="w-8 h-8 rounded-full bg-[#00E676]/20 flex items-center justify-center text-sm flex-shrink-0">
          {avatar}
        </div>
      )}
      <div
        className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isLeft
            ? highlight
              ? "bg-[#00E676] text-[#0A1628] font-semibold rounded-bl-sm"
              : "bg-white/10 text-slate-100 rounded-bl-sm"
            : "bg-[#1e3a5f] text-slate-100 rounded-br-sm"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
