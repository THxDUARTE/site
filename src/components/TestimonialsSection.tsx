const testimonials = [
  {
    quote: "Migrei 12 sites para a PyroHost e o desempenho melhorou absurdamente. Suporte responde em minutos.",
    name: "Mariana Costa",
    role: "Desenvolvedora Full-Stack",
  },
  {
    quote: "A revenda PRO me permitiu escalar meu negócio sem dor de cabeça. Painel intuitivo e estável.",
    name: "Rafael Duarte",
    role: "Dono de agência",
  },
  {
    quote: "Servidor de Minecraft rodando liso, sem lag. Melhor custo-benefício que já encontrei.",
    name: "Lucas Mendes",
    role: "Streamer & Dev",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="animate-reveal text-sm font-semibold uppercase tracking-widest text-primary">Depoimentos</p>
        <h2 className="animate-reveal animate-reveal-delay-1 mt-3 text-3xl font-bold sm:text-4xl" style={{ textWrap: "balance" as any }}>
          O que nossos clientes dizem
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`animate-reveal animate-reveal-delay-${Math.min(i + 1, 5)} rounded-xl border border-border/60 bg-card p-8`}
            >
              <p className="text-sm leading-relaxed text-muted-foreground italic">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
