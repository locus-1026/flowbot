import Link from "next/link";

export default function Navbar() {
  const links = [
    { href: "#features", label: "Features" },
    { href: "#customers", label: "Customers" },
    { href: "#pricing", label: "Pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0A1628]/80 border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#00E676] flex items-center justify-center text-[#0A1628] font-black text-lg group-hover:scale-110 transition-transform">
            F
          </div>
          <span className="font-bold text-lg tracking-tight">FlowBot</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-[#00E676] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden sm:inline-block text-sm text-slate-300 hover:text-white transition-colors"
          >
            Sign in
          </a>
          <a
            href="#pricing"
            className="text-sm font-semibold bg-[#00E676] hover:bg-[#00C853] text-[#0A1628] px-4 py-2 rounded-full transition-colors"
          >
            Get started free
          </a>
        </div>
      </nav>
    </header>
  );
}
