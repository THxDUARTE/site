import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Revenda Ilimitada",
    price: "R$300",
    badge: null,
    features: ["Contas ilimitadas", "Plesk incluso", "SSL grátis", "Suporte 24/7"],
  },
  {
    name: "Revenda PRO",
    price: "R$500",
    badge: "Mais popular",
    features: ["Tudo do Ilimitado", "SSD NVMe", "CDN incluso", "Prioridade no suporte", "Backup diário"],
  },
  {
    name: "Revenda ULTRA",
    price: "R$620",
    badge: "Melhor custo-benefício",
    features: ["Tudo do PRO", "IP dedicado", "LiteSpeed", "Recursos dobrados", "Gerente de conta"],
  },
];

export default function PricingSection() {
  return (
    <section id="dominios" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="animate-reveal text-sm font-semibold uppercase tracking-widest text-primary">Revenda</p>
        <h2 className="animate-reveal animate-reveal-delay-1 mt-3 text-3xl font-bold sm:text-4xl" style={{ textWrap: "balance" as any }}>
          Planos de revenda de hospedagem
        </h2>
        <p className="animate-reveal animate-reveal-delay-2 mt-4 max-w-lg text-muted-foreground">
          Monte seu negócio de hospedagem com nossa infraestrutura. Marca própria, painel completo.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const featured = i === 1;
            return (
              <div
                key={p.name}
                className={`animate-reveal animate-reveal-delay-${Math.min(i + 1, 5)} relative rounded-xl border p-8 transition-all duration-300 ${
                  featured
                    ? "border-primary/60 bg-primary/5 shadow-[0_0_40px_-12px_hsl(160_84%_40%/0.2)]"
                    : "border-border/60 bg-card hover:border-primary/30"
                }`}
              >
                {p.badge && (
                  <span className="absolute -top-3 right-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {p.badge}
                  </span>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-4">
                  <span className="text-4xl font-extrabold">{p.price}</span>
                  <span className="text-muted-foreground">/mês</span>
                </p>
                <ul className="mt-8 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className="mt-8 w-full" variant={featured ? "default" : "outline"}>
                  Comprar agora
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
