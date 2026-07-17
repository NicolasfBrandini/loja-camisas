const ITEMS = [
  ["📸", "Fotos reais dos produtos"],
  ["⚡", "Atendimento rápido"],
  ["📏", "Tamanhos sob consulta"],
  ["🚚", "Envio para todo o Brasil"],
  ["💬", "Pedido direto no WhatsApp"],
];

export default function TrustBar() {
  return (
    <section className="bg-ink text-white py-4 border-t-[3px] border-crimson">
      <div className="mx-auto w-[min(1160px,100%-2.5rem)] flex flex-wrap justify-between max-sm:justify-start gap-x-8 gap-y-3">
        {ITEMS.map(([emoji, label]) => (
          <div
            key={label}
            className="inline-flex items-center gap-2 font-display italic font-semibold uppercase tracking-wider opacity-95"
          >
            <span className="text-lg">{emoji}</span> {label}
          </div>
        ))}
      </div>
    </section>
  );
}
