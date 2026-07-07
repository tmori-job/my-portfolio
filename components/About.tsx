const aboutCards = [
  {
    icon: "01",
    title: "志望領域",
    text: "ゲーム・配信など\nエンタメ領域のWeb開発",
  },
  {
    icon: "02",
    title: "現在の軸",
    text: "React / Next.js / TypeScript\nを用いたフロントエンド開発",
  },
  {
    icon: "03",
    title: "開発姿勢",
    text: "ユーザビリティ・速度・\n保守性を意識した改善",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-slate-800 bg-slate-900 py-20 text-white sm:py-24"
    >
      <div className="section-shell">
        <p className="section-kicker">ABOUT ME</p>
        <h2 className="section-title !text-white">
          配信から元気をもらう一人のユーザーとして。
        </h2>

        <div className="mt-10 grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-300/15 via-fuchsia-400/10 to-slate-950 shadow-2xl shadow-slate-950/40">
            <div className="absolute inset-5 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-cyan-300 px-3 py-1 text-[10px] font-black text-slate-950">
                  MORI
                </span>
                <span className="text-[10px] font-bold text-slate-400">
                  Frontend Engineer
                </span>
              </div>
              <div className="mt-16">
                <p className="text-4xl font-bold tracking-tight">森立</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  迷わず使える画面と、長く育てられる実装を大切にしています。
                </p>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 h-36 w-36 rounded-full bg-cyan-300/20 blur-2xl" />
          </div>

          <div>
            <p className="text-lg font-bold leading-8 text-white sm:text-xl">
              新卒でIT企業に入社し、テスト業務からフロントエンド開発へ領域を広げてきました。
            </p>
            <p className="mt-5 text-sm leading-8 text-slate-300">
              業務系Webアプリでは、基本設計・画面詳細設計・コンポーネント実装・API連携・テストまで担当。
              不要なAPI呼び出しの抑制や重複コードの共通化など、ユーザー体験と保守性の両方を意識した改善に取り組んできました。
            </p>
            <p className="mt-4 text-sm leading-8 text-slate-300">
              今後は、日々楽しんでいるゲーム・配信領域で、ユーザーが「今見たいもの」「遊びたいもの」に自然に辿り着けるWeb体験をつくりたいです。
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {aboutCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:bg-white/[0.07]"
                >
                  <span className="text-xs font-black text-cyan-300">
                    {card.icon}
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-[11px] leading-5 text-slate-400">
                    {card.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
