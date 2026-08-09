import Btn from "./Btn";

export default function CtaFinal() {
  return (
    <section className="cta-bg relative overflow-hidden py-[clamp(4rem,8vw,6rem)] text-center text-white">
      <div className="reveal relative mx-auto w-[min(720px,100%-2.5rem)]">
        <p className="mb-3 font-display text-sm font-bold tracking-[0.2em] uppercase italic text-white/75">
          Kratz Club
        </p>
        <h2 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.02] font-bold uppercase italic">
          Seu próximo manto{" "}
          <mark className="bg-white px-[0.35em] text-crimsondark box-decoration-clone">
            começa aqui
          </mark>
        </h2>
        <p className="mx-auto mt-4 mb-8 max-w-[34rem] text-[1.08rem] opacity-95">
          Fale com a Kratz Club pelo WhatsApp, consulte os modelos disponíveis e escolha a camisa que combina com a sua torcida.
        </p>
        <Btn
          size="xl"
          icon
          className="shadow-[0_14px_36px_rgba(0,0,0,.3)] max-sm:w-full max-sm:text-xl"
          msg="Olá, vim pelo site da Kratz Club e quero consultar as camisas disponíveis."
        >
          Falar com a Kratz Club
        </Btn>
        <p className="mt-4 text-sm opacity-80">Atendimento direto pelo WhatsApp</p>
      </div>
    </section>
  );
}
