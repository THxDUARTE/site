import { SectionHeading } from "../components/SectionHeading";
import { ScrollReveal } from "../components/ScrollReveal";
import { Target, Eye, Heart, Server, Shield, Users } from "lucide-react";

const values = [
  { icon: Target, title: "Missão", desc: "Democratizar o acesso à hospedagem de alta performance, com preços justos e suporte humanizado." },
  { icon: Eye, title: "Visão", desc: "Ser referência nacional em soluções de hospedagem e infraestrutura cloud para desenvolvedores e empresas." },
  { icon: Heart, title: "Valores", desc: "Transparência, excelência técnica, inovação contínua e compromisso real com cada cliente." },
];

const stats = [
  { value: "5.000+", label: "Sites hospedados" },
  { value: "99.9%", label: "Uptime médio" },
  { value: "3", label: "Data centers" },
  { value: "24/7", label: "Suporte ativo" },
];

export default function AboutPage() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Sobre nós" title="Conheça a PyroHost" />

        <div className="max-w-3xl space-y-4">
          <ScrollReveal>
            <p className="text-muted-foreground">
              A PyroHost nasceu da necessidade de oferecer hospedagem realmente confiável, com suporte técnico que entende o que você precisa.
              Com data centers estrategicamente posicionados e infraestrutura de última geração, garantimos performance e estabilidade
              para projetos de qualquer escala.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.05}>
            <p className="text-muted-foreground">
              Nossa equipe é formada por profissionais apaixonados por tecnologia, com anos de experiência em administração de servidores,
              redes e segurança. Cada detalhe da nossa plataforma foi pensado para tornar sua experiência simples e eficiente.
            </p>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <ScrollReveal delay={0.1}>
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-border/60 bg-card p-6 text-center">
                <p className="text-3xl font-bold font-mono gradient-text">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Mission Vision Values */}
        <div className="mt-20">
          <SectionHeading title="Nossos pilares" />
          <div className="grid gap-6 sm:grid-cols-3">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.08}>
                <div className="rounded-xl border border-border/60 bg-card p-6">
                  <v.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Infrastructure */}
        <div className="mt-20">
          <SectionHeading title="Infraestrutura" description="Tecnologia de ponta em cada camada." />
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { icon: Server, title: "SSD NVMe", desc: "Armazenamento ultrarrápido em todos os planos." },
              { icon: Shield, title: "DDoS Protection", desc: "Proteção contra ataques em todas as camadas." },
              { icon: Users, title: "Equipe dedicada", desc: "Engenheiros monitorando 24 horas por dia." },
              { icon: Server, title: "Recursos", desc: "Planos “ilimitados” Uso livre dentro de padrões normais, com política de uso justo para garantir estabilidade." },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <div className="rounded-xl border border-border/60 bg-card p-6">
                  <item.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
