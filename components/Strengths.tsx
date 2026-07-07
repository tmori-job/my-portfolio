const strengths = [
  {
    icon: "UX",
    title: "ユーザビリティ",
    text: "配信中コンテンツを目立たせる、1画面で完結させるなど、迷わず操作できる画面構成を意識します。",
  },
  {
    icon: "PF",
    title: "パフォーマンス",
    text: "不要なAPI呼び出しや再レンダリングを抑え、表示速度と操作時の体感品質を改善します。",
  },
  {
    icon: "MT",
    title: "保守性",
    text: "責務分離、共通化、関数・定数の整理により、チームで読みやすく変更しやすい実装を目指します。",
  },
  {
    icon: "AI",
    title: "AI活用",
    text: "GitHub CopilotやClaude Opus 4.5を設計、実装、テストケース作成、レビューに活用しています。",
  },
];

export const Strengths = () => {
  return (
    <section
      id="strength"
      className="scroll-mt-24 bg-slate-100 py-20 text-slate-950 sm:py-24"
    >
      <div className="section-shell">
        <p className="section-kicker">DEVELOPMENT VALUES</p>
        <h2 className="section-title !text-slate-950">
          開発で大切にしていること。
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((strength, index) => (
            <article
              key={strength.title}
              className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm"
            >
              <span className="absolute right-6 top-6 text-[10px] font-bold text-slate-300">
                0{index + 1}
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-sm font-black text-cyan-300">
                {strength.icon}
              </span>
              <h3 className="mt-6 text-base font-bold text-slate-900">
                {strength.title}
              </h3>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                {strength.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
