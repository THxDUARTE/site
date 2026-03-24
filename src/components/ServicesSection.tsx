import { Globe, Users, Server, Gamepad2, Mail, Link2 } from "lucide-react";

const services = [
  { icon: Globe, title: "Hospedagem", desc: "Sites WordPress, PHP e mais com Plesk." },
  { icon: Users, title: "Revenda", desc: "Monte seu negócio de hospedagem." },
  { icon: Server, title: "VPS & Dedicados", desc: "Poder total para projetos exigentes." },
  { icon: Gamepad2, title: "Game Servers", desc: "Minecraft, FiveM e outros jogos." },
  { icon: Mail, title: "E-mail Profissional", desc: "Domínio próprio, anti-spam e webmail." },
  { icon: Link2, title: "Domínios", desc: "Registre e gerencie seus domínios." },
];

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="animate-reveal text-sm font-semibold uppercase tracking-widest text-primary">Serviços</p>
        <h2 className="animate-reveal animate-reveal-delay-1 mt-3 text-3xl font-bold sm:text-4xl" style={{ textWrap: "balance" as any }}>
          Tudo para sua presença online
        </h2>
        <p className="animate-reveal animate-reveal-delay-2 mt-4 max-w-lg text-muted-foreground">
          Soluções completas de hospedagem para desenvolvedores, empresas e gamers.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <a
              key={s.title}
              href="#"
              className={`animate-reveal animate-reveal-delay-${Math.min(i + 1, 5)} group rounded-xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_-10px_hsl(160_84%_40%/0.15)]`}
            >
              <s.icon className="h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-105 group-active:scale-95" />
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
