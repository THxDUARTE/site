import { Zap, ShieldCheck, HeadphonesIcon, DatabaseBackup } from "lucide-react";

const features = [
  { icon: Zap, title: "Ultra rápido", desc: "SSD NVMe e CDN global para máxima velocidade." },
  { icon: ShieldCheck, title: "99.9% Uptime", desc: "Infraestrutura redundante com monitoramento 24/7." },
  { icon: HeadphonesIcon, title: "Suporte humano", desc: "Equipe técnica real disponível via chat e ticket." },
  { icon: DatabaseBackup, title: "Backup diário", desc: "Seus dados seguros com backups automáticos." },
];

export default function FeaturesSection() {
  return (
    <section id="sobre" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="animate-reveal text-sm font-semibold uppercase tracking-widest text-primary">Por que Pyro-Host?</p>
        <h2 className="animate-reveal animate-reveal-delay-1 mt-3 text-3xl font-bold sm:text-4xl" style={{ textWrap: "balance" as any }}>
          Infraestrutura que você pode confiar
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`animate-reveal animate-reveal-delay-${Math.min(i + 1, 5)} rounded-xl border border-border/60 bg-car p-6`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
