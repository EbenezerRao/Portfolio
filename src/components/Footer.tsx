export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full border-t border-white/5 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">

        {/* Three-column top row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

          {/* Left: Brand — unified format matching navbar */}
          <div className="space-y-1.5">
            <p className="font-mono text-white font-bold tracking-widest text-sm">
              &lt; EBBY /&gt;
            </p>
            <p className="text-zinc-500 text-sm">
              Building high-performance ecosystems.
            </p>
          </div>

          {/* Middle: Links — all real, no dead hrefs */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                {
                  label: 'GitHub',
                  href: 'https://github.com/EbenezerRao',
                },
                {
                  label: 'LinkedIn',
                  href: 'https://www.linkedin.com/in/ebenezer-rao-dev/',
                },
                {
                  label: 'Wikimedia Phabricator',
                  href: 'https://phabricator.wikimedia.org',
                },
                {
                  label: 'Resume',
                  href: '/resume.pdf',
                },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-zinc-500 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Status */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-zinc-400 text-sm">
              Open to Opportunities &amp; Collaborations
            </span>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-8 pt-6 border-t border-white/[0.04]">
          <p className="text-zinc-600 text-xs text-center">
            © {currentYear} Ebenezer Rao. Crafted with Next.js &amp; Tailwind.
          </p>
        </div>

      </div>
    </footer>
  );
}
