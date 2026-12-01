export default function BrandLogo({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-3 ${className}`}
      aria-label="SV Dynamic Constro"
    >
      <img
        aria-hidden="true"
        className="h-11 w-11 shrink-0"
        src="/sv-dynamic-constro-logo.svg"
        alt=""
      />
      <span className="flex flex-col leading-none">
        <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-offwhite sm:text-xs">
          SV Dynamic
        </span>
        <span className="mt-1.5 text-lg font-bold uppercase tracking-[0.22em] text-gold sm:text-xl">
          Constro
        </span>
        <span className="mt-1 hidden text-[8px] font-medium uppercase tracking-[0.28em] text-white/45 sm:block">
          Builders · Developers
        </span>
      </span>
    </span>
  );
}
