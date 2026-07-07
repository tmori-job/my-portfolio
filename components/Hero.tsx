export const Hero = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950 pt-24 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_82%_18%,rgba(168,85,247,0.2),transparent_28%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />

      <div className="relative mx-auto grid min-h-[680px] max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 md:grid-cols-[0.95fr_1.05fr]">
        <div className="animate-rise">
          <p className="mb-4 text-xs font-bold tracking-[0.22em] text-cyan-300">
            FRONTEND ENGINEER / ENTERTAINMENT WEB
          </p>
          <h1 className="text-[2.8rem] font-bold leading-[1.14] tracking-[-0.055em] text-white sm:text-6xl md:text-[4.2rem]">
            配信・ゲーム領域の
            <br />
            体験を支える。
          </h1>

          <p className="mt-5 text-4xl font-bold tracking-tight text-cyan-300 sm:text-5xl">
            森立
          </p>

          <p className="mt-5 text-lg font-bold text-slate-100">
            設計・実装・テスト・改善まで取り組むフロントエンドエンジニア
          </p>

          <p className="mt-2 text-sm font-semibold text-slate-300">
            React / Next.js / TypeScript
          </p>

          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300">
            毎日配信から元気をもらっている一人のユーザーとして、
            「見たいものに迷わず辿り着ける体験」に関心があります。
            業務系Webアプリで培った設計力と改善経験を、エンタメ領域の開発に活かしたいです。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-md bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 shadow-sm shadow-cyan-300/30 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
            >
              実績を見る <span className="ml-2">↗</span>
            </a>
            <a
              href="https://github.com/tmori-job/"
              className="rounded-md border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              target="_blank"
              rel="noreferrer"
            >
              GitHubを見る
            </a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {[
              ["4+年", "開発・テスト経験"],
              ["10名", "業務アプリ開発"],
              ["AI活用", "設計からレビューまで"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <strong className="block text-2xl text-white">{value}</strong>
                <span className="mt-1 block text-[10px] leading-4 text-slate-400">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="relative w-full max-w-[560px] rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-cyan-950/40 backdrop-blur">
            <div className="rounded-[1.5rem] bg-slate-950 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-cyan-300">
                    PERSONAL PROJECT
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    推し配信スケジュール
                  </h2>
                </div>
                <span className="rounded-full bg-red-500/15 px-3 py-1 text-[10px] font-bold text-red-300">
                  LIVE NOW
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
                <div className="overflow-hidden rounded-2xl border border-red-400/20 bg-gradient-to-br from-red-500/20 to-fuchsia-500/10 p-4">
                  <div className="mb-4 aspect-video rounded-xl bg-[radial-gradient(circle_at_30%_30%,#f472b6,transparent_35%),linear-gradient(135deg,#1e293b,#020617)]" />
                  <p className="text-xs font-bold text-white">
                    【配信中】新作ゲーム初見プレイ
                  </p>
                  <p className="mt-2 text-[10px] text-slate-400">
                    20:00 - 配信中 / 推しA
                  </p>
                </div>
                <div className="space-y-3">
                  {["推しA", "推しB", "推しC"].map((name, index) => (
                    <div
                      key={name}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                    >
                      <div className="mb-2 h-14 rounded-lg bg-slate-800" />
                      <p className="text-[10px] font-bold">{name} の予定</p>
                      <p className="mt-1 text-[9px] text-slate-500">
                        {index + 21}:00 START
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["All", "配信中", "予定", "お気に入り"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
