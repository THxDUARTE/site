import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "99.9%", label: "Uptime" },
  { value: "<50ms", label: "Latência" },
  { value: "24/7", label: "Suporte" },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-primary/40 animate-float-particle"
          style={{
            left: `${8 + (i * 7.5) % 90}%`,
            top: `${10 + (i * 13) % 80}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}

      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <div className="animate-reveal inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Infraestrutura de alta performance
          </div>

          <h1 className="animate-reveal animate-reveal-delay-1 mt-8 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl" style={{ textWrap: "balance" as any }}>
            Hospedagem{" "}
            <span className="text-primary">poderosa</span>,{" "}
            simples e escalável
          </h1>

          <p className="animate-reveal animate-reveal-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Da hospedagem compartilhada ao servidor dedicado. Tudo que você precisa para colocar seu projeto online com velocidade e segurança.
          </p>

          <div className="animate-reveal animate-reveal-delay-3 mt-10 flex flex-wrap gap-4">
            <Button size="lg" className="gap-2">
              Começar agora <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
              Conhecer a PyroHost
            </Button>
          </div>

          <div className="animate-reveal animate-reveal-delay-4 mt-16 flex gap-12">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-primary">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
