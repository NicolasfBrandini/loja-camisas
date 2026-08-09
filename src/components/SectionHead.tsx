interface SectionHeadProps {
  kicker: string;
  title: string;
  sub?: string;
  light?: boolean;
}

export default function SectionHead({ kicker, title, sub, light = false }: SectionHeadProps) {
  return (
    <header className="reveal max-w-160 mb-[clamp(2rem,5vw,3.2rem)]">
      <p className={`font-display italic font-semibold uppercase tracking-[0.18em] text-[0.95rem] mb-3 ${light ? "text-[#ff5a70]" : "text-crimson"}`}>{kicker}</p>
      <h2 className="section-title relative pl-4 font-display italic font-bold uppercase leading-[1.02] text-[clamp(2rem,4.5vw,3.1rem)]">{title}</h2>
      {sub && <p className={`mt-3.5 ${light ? "text-neutral-400" : "text-inksoft"}`}>{sub}</p>}
    </header>
  );
}
