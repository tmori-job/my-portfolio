export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-24">
      <div className="absolute right-0 top-0 h-[420px] w-[420px] rounded-bl-[180px] bg-blue-100/70" />
      <div className="absolute right-28 top-32 h-72 w-72 rounded-full bg-blue-100" />

      <div className="relative mx-auto grid min-h-[560px] max-w-6xl items-center gap-10 px-8 py-16 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">
            フロントエンドで
            <br />
            価値をつくる
          </h1>

          <p className="mt-4 text-5xl font-bold text-blue-500 md:text-6xl">
            Your Name
          </p>

          <p className="mt-4 text-xl font-bold text-slate-900">
            フロントエンドエンジニア
          </p>

          <p className="mt-2 text-base font-semibold text-slate-900">
            React / Next.js / TypeScript
          </p>

          <p className="mt-6 max-w-md text-sm leading-7 text-slate-600">
            ユーザー体験を大切にし、設計から実装・テストまで
            一貫して開発できるエンジニアを目指しています。
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="rounded-md bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm"
            >
              View Projects
            </a>
            <a
              href="#about"
              className="rounded-md border border-blue-600 px-6 py-3 text-sm font-bold text-blue-600"
            >
              About Me
            </a>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="relative h-[320px] w-full max-w-[520px]">
            <div className="absolute bottom-4 right-0 h-48 w-80 rounded-lg bg-slate-700 shadow-2xl" />
            <div className="absolute bottom-28 right-8 h-40 w-56 rounded-md bg-slate-900 shadow-xl">
              <div className="m-3 space-y-2">
                <div className="h-2 w-32 rounded bg-blue-400" />
                <div className="h-2 w-40 rounded bg-slate-500" />
                <div className="h-2 w-28 rounded bg-green-400" />
                <div className="h-2 w-36 rounded bg-yellow-400" />
              </div>
            </div>
            <div className="absolute bottom-12 left-16 h-28 w-44 rounded-md bg-slate-900 shadow-xl">
              <div className="m-3 space-y-2">
                <div className="h-2 w-24 rounded bg-blue-400" />
                <div className="h-2 w-32 rounded bg-slate-500" />
                <div className="h-2 w-20 rounded bg-green-400" />
              </div>
            </div>
            <div className="absolute bottom-8 left-4 h-12 w-12 rounded-full bg-slate-800" />
            <div className="absolute bottom-12 right-0 h-24 w-10 rounded-t-full bg-green-500" />
          </div>
        </div>
      </div>
    </section>
  );
};
