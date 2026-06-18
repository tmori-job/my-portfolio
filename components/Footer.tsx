export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-7 text-white">
      <div className="section-shell flex items-center justify-between">
        <p className="text-[10px] font-medium text-slate-400">© 2026 森立</p>
        <a
          href="#top"
          aria-label="ページ上部へ戻る"
          className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-sm text-slate-300 transition hover:bg-white hover:text-slate-950"
        >
          ↑
        </a>
      </div>
    </footer>
  );
};
