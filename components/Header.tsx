export const Header = () => {
  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-6">
        <a href="#" className="text-xl font-bold text-slate-900">
          Portfolio.
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-900 md:flex">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#strength">Strength</a>
          <a href="#contact">Contact</a>
          <a
            href="#contact"
            className="rounded-full bg-blue-600 px-5 py-3 text-white shadow-sm"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};
