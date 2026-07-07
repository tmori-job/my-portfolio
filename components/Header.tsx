export const Header = () => {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <a href="#top" className="text-xl font-bold tracking-tight text-white">
          Mori<span className="text-cyan-300">.</span>
        </a>

        <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-200 md:flex">
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link" href="#projects">
            Projects
          </a>
          <a className="nav-link" href="#skills">
            Skills
          </a>
          <a className="nav-link" href="#strength">
            Strength
          </a>
          <a
            href="#contact"
            className="rounded-full bg-cyan-300 px-5 py-3 text-slate-950 shadow-sm shadow-cyan-300/20 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
          >
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-cyan-300/30 bg-white/10 px-4 py-2 text-xs font-bold text-cyan-200 backdrop-blur md:hidden"
        >
          Contact
        </a>
      </div>
    </header>
  );
};
