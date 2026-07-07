const links = [
  {
    mark: "GH",
    title: "GitHub",
    detail: "tmori-job",
    href: "https://github.com/tmori-job/",
  },
  {
    mark: "✉",
    title: "Email",
    detail: "tatsu.mori0211@gmail.com",
    href: "mailto:tatsu.mori0211@gmail.com",
  },
  { mark: "SNS", title: "SNS", detail: "Coming soon", href: "#" },
];

export const Contact = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-slate-950 py-20 text-white"
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="section-kicker">CONTACT</p>
            <h2 className="section-title !text-white">
              お話しできる機会を楽しみにしています。
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-6 text-slate-400">
            ゲーム・配信領域のWeb開発、自社サービス開発、フロントエンド開発に関するご相談をお待ちしています。
          </p>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:-translate-y-1 hover:bg-white/[0.07]"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-300 text-[11px] font-black text-slate-950">
                {link.mark}
              </span>
              <span className="min-w-0">
                <strong className="block text-xs text-white">
                  {link.title}
                </strong>
                <small className="mt-1 block truncate text-[9px] text-slate-400">
                  {link.detail}
                </small>
              </span>
              <span className="ml-auto text-cyan-300 transition group-hover:translate-x-1">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
