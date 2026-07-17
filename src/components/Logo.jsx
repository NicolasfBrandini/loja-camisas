import { STORE_NAME } from "../config.js";

export default function Logo({ light = false }) {
  const [first, ...rest] = STORE_NAME;
  return (
    <a
      href="#inicio"
      className={`inline-flex items-center gap-2 no-underline ${light ? "text-white" : "text-ink"}`}
    >
      <span className="grid place-items-center w-10 h-10 bg-ink text-white font-display italic font-extrabold text-2xl rounded-[10px] -skew-x-6 border-b-[3px] border-crimson">
        {first}
      </span>
      <span className="font-display italic font-bold uppercase text-2xl tracking-tight">
        Manto<em className="text-crimson not-italic font-display italic">Store</em>
      </span>
    </a>
  );
}
