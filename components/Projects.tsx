const experiences = [
  {
    title: "飲料メーカー向け 自販機管理Webアプリ",
    description:
      "法人向け自販機管理システムのフロントエンド開発。設計から実装、単体・E2Eテストまで一貫して担当。",
    tags: ["React", "TypeScript", "Zustand", "Jest", "Playwright"],
    period: "2026.01 - 2026.06",
    role: "Member / 10人規模",
  },
  {
    title: "音楽データ分析ツール",
    description:
      "画面仕様書の作成・改修、新機能追加に伴うコンポーネント実装、API連携、テストを担当。",
    tags: ["Next.js", "TypeScript", "Jest", "E2E"],
    period: "2022.08 - 2025.08",
    role: "Member / 10人規模",
  },
  {
    title: "コーポレートサイト改修",
    description:
      "既存画面のテキスト・スタイル修正、UIコンポーネント作成、JavaScriptによる動的制御を担当。",
    tags: ["HTML", "SCSS", "JavaScript", "Figma"],
    period: "2021.12 - 2022.07",
    role: "Member / 6人規模",
  },
];

const VendingPreview = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-cyan-300/15 bg-slate-950 p-4">
      <div className="grid min-h-[340px] gap-4 md:grid-cols-[180px_1fr]">
        <aside className="rounded-2xl bg-white/[0.04] p-4">
          <div className="mb-8 h-8 w-20 rounded bg-cyan-300" />
          <div className="space-y-3">
            {["Dashboard", "Machines", "CSV Upload", "Reports"].map(
              (item, i) => (
                <div
                  key={item}
                  className={`rounded-xl px-3 py-3 text-[10px] font-bold ${i === 1 ? "bg-cyan-300 text-slate-950" : "bg-white/[0.05] text-slate-400"}`}
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </aside>
        <div className="rounded-2xl bg-slate-900 p-4">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="h-4 w-36 rounded bg-white" />
              <div className="mt-2 h-2 w-52 rounded bg-slate-700" />
            </div>
            <div className="h-9 w-28 rounded-full bg-cyan-300" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/[0.05] p-4">
              <div className="h-3 w-12 rounded bg-slate-600" />
              <div className="mt-8 h-7 w-20 rounded bg-white" />
            </div>
            <div className="rounded-2xl bg-white/[0.05] p-4">
              <div className="h-3 w-12 rounded bg-slate-600" />
              <div className="mt-8 h-7 w-16 rounded bg-cyan-300" />
            </div>
            <div className="rounded-2xl bg-white/[0.05] p-4">
              <div className="h-3 w-12 rounded bg-slate-600" />
              <div className="mt-8 h-7 w-24 rounded bg-fuchsia-300" />
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-white/[0.05] p-4">
            <div className="mb-4 flex gap-2">
              <div className="h-8 w-28 rounded bg-slate-700" />
              <div className="h-8 w-24 rounded bg-slate-800" />
            </div>
            <div className="space-y-2">
              {[80, 92, 68, 86].map((width) => (
                <div
                  key={width}
                  className="grid grid-cols-[1fr_80px_80px] gap-3"
                >
                  <div className="h-8 rounded bg-slate-800" />
                  <div className="h-8 rounded bg-slate-800" />
                  <div
                    className="h-8 rounded bg-slate-800"
                    style={{ opacity: width / 100 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Projects = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-slate-950 py-20 text-white sm:py-24"
    >
      <div className="section-shell">
        <p className="section-kicker">PROJECTS</p>
        <h2 className="section-title !text-white">
          実務経験と、これから作るもの。
        </h2>

        <article className="mt-10 grid gap-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-slate-950/30 lg:grid-cols-[1.08fr_0.92fr] lg:p-6">
          <VendingPreview />
          <div className="flex flex-col justify-center p-2 lg:p-4">
            <p className="text-xs font-black tracking-[0.18em] text-cyan-300">
              FEATURED EXPERIENCE
            </p>
            <h3 className="mt-4 text-3xl font-bold tracking-tight text-white">
              自販機管理Webアプリ
            </h3>
            <p className="mt-5 text-sm leading-8 text-slate-300">
              法人向け管理画面のフロントエンド開発に従事。基本設計・画面詳細設計・状態管理設計・
              CSVアップロード・API連携・テストまで担当しました。
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "不要なAPI呼び出しを抑え、表示速度とレンダリング負荷を改善",
                "重複コードを共通化し、可読性・保守性を向上",
                "関数・定数・責務を分離し、見通しの良い構成を意識",
                "GitHub Copilot / Claude Opus 4.5 を設計・実装・テスト・レビューで活用",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-xs leading-6 text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </article>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {experiences.map((project) => (
            <article
              key={project.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1.5 hover:bg-white/[0.07]"
            >
              <p className="text-[10px] font-bold text-cyan-300">
                {project.period}
              </p>
              <h3 className="mt-3 text-base font-bold text-white">
                {project.title}
              </h3>
              <p className="mt-1 text-[10px] font-semibold text-slate-500">
                {project.role}
              </p>
              <p className="mt-4 min-h-20 text-xs leading-6 text-slate-400">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <article className="mt-8 grid gap-8 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black tracking-[0.18em] text-cyan-300">
              PERSONAL PROJECT / PLANNING
            </p>
            <h3 className="mt-4 text-3xl font-bold tracking-tight text-white">
              推し配信スケジュールアプリ
            </h3>
            <p className="mt-5 text-sm leading-8 text-slate-300">
              複数の推しを追う中で「今見るべき配信」が分かりづらい課題を解決するための、
              1画面完結型スケジュール管理アプリを制作予定です。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Next.js",
                "TypeScript",
                "YouTube Data API",
                "推し登録",
                "推しフィルタ",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-950/60 px-3 py-1.5 text-[10px] font-bold text-cyan-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-slate-950 p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold text-white">
                LIVE SCHEDULE
              </span>
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-[10px] font-bold text-red-300">
                配信中を優先表示
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-cyan-300/10 p-4">
                <div className="mb-4 aspect-video rounded-xl bg-slate-800" />
                <p className="text-sm font-bold">今見るべき配信</p>
                <p className="mt-2 text-[10px] text-slate-400">
                  情報量を絞り、視線移動を少なくするUI
                </p>
              </div>
              <div className="space-y-3">
                <div className="rounded-2xl bg-white/[0.05] p-4 text-xs text-slate-300">
                  推しフィルタ
                </div>
                <div className="rounded-2xl bg-white/[0.05] p-4 text-xs text-slate-300">
                  予定一覧
                </div>
                <div className="rounded-2xl bg-white/[0.05] p-4 text-xs text-slate-300">
                  通知 / 視聴履歴（拡張）
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
