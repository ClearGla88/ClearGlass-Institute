/** Original mark: two offset panes of glass and the line of light through them. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cgi-pane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a3cdff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#3a8dff" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect x="4.5" y="7.5" width="22" height="26" rx="5" fill="none" stroke="url(#cgi-pane)" strokeWidth="1.6" />
      <rect x="13.5" y="4.5" width="22" height="26" rx="5" fill="#3a8dff" fillOpacity="0.12" stroke="#cfe5ff" strokeOpacity="0.7" strokeWidth="1.6" />
      <path d="M8 31 L33 8" stroke="#86e9f2" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-semibold tracking-tight text-text">ClearGlass</span>{" "}
        <span className="label-mono mt-1 text-[0.6rem] tracking-[0.3em] text-signal-300">Institute</span>
      </span>
    </span>
  );
}
