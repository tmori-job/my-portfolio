const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    category: "Styling / UI",
    items: ["SCSS", "CSS Modules", "Figmaからの実装"],
  },
  {
    category: "State / API",
    items: ["useState", "useEffect", "Zustand", "API連携", "CSVアップロード"],
  },
  { category: "Test", items: ["Jest", "Playwright", "Cypress"] },
  {
    category: "Workflow",
    items: ["GitHub", "GitHub Actions", "CI/CD", "Code Review"],
  },
  {
    category: "AI Development",
    items: ["GitHub Copilot", "Claude Opus 4.5", "設計支援", "コードレビュー"],
  },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-white py-20 text-slate-950 sm:py-24"
    >
      <div className="section-shell">
        <p className="section-kicker">SKILLS</p>
        <h2 className="section-title !text-slate-950">
          実務で扱ってきた技術。
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <div
              key={skill.category}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl"
            >
              <span className="text-xs font-black text-cyan-600">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-950">
                {skill.category}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
