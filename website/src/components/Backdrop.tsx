/** Decorative page backdrop: animated grid, soft light and drifting data points. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(31_111_230/0.18),transparent_60%)]" />
      <div className="grid-backdrop absolute inset-0 motion-safe:animate-drift" />
      <div className="absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-signal-500/10 blur-3xl" />
      <div className="absolute -right-32 top-[42rem] h-[24rem] w-[24rem] rounded-full bg-aqua-300/5 blur-3xl" />
      <svg className="absolute right-[3%] top-[34rem] hidden h-56 w-56 motion-safe:animate-float 2xl:block" viewBox="0 0 200 200">
        <g fill="none" stroke="#64abff" strokeOpacity="0.18">
          <circle cx="100" cy="100" r="60" />
          <circle cx="100" cy="100" r="88" strokeDasharray="2 6" />
          <path d="M40 100 L100 40 L160 100 L100 160 Z" />
        </g>
        <g fill="#a3cdff">
          <circle cx="100" cy="40" r="2.5" />
          <circle cx="160" cy="100" r="2" />
          <circle cx="100" cy="160" r="2.5" />
          <circle cx="40" cy="100" r="2" />
        </g>
      </svg>
    </div>
  );
}
