import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Zap,
  Headphones,
  Server,
  Globe,
  Mail,
  Gamepad2,
  RotateCcw,
  ArrowRight,
  Star,
} from "lucide-react";
import { ParticleGrid } from "../components/ParticleGrid";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionHeading } from "../components/SectionHeading";
import { PricingCard } from "../components/PricingCard";

const benefits = [
  { icon: Zap, title: "Ultra rápido", desc: "SSD NVMe e CDN global para máxima velocidade." },
  { icon: Shield, title: "99.9% Uptime", desc: "Infraestrutura redundante com monitoramento 24/7." },
  { icon: Headphones, title: "Suporte humano", desc: "Equipe técnica real disponível via chat e ticket." },
  { icon: RotateCcw, title: "Backup diário", desc: "Seus dados seguros com backups automáticos." },
];

const services = [
  { icon: Globe, title: "Hospedagem", desc: "Sites WordPress, PHP e mais com Plesk.", to: "/produtos" },
  { icon: RotateCcw, title: "Revenda", desc: "Monte seu negócio de hospedagem.", to: "/produtos" },
  { icon: Server, title: "VPS & Dedicados", desc: "Poder total para projetos exigentes.", to: "/produtos" },
 /* { icon: Gamepad2, title: "Game Servers", desc: "Minecraft, FiveM e outros jogos.", to: "/produtos" },
  { icon: Mail, title: "E-mail Profissional", desc: "Domínio próprio, anti-spam e webmail.", to: "/produtos" },
  { icon: Globe, title: "Domínios", desc: "Registre e gerencie seus domínios.", to: "/dominios" }, */
];

const testimonials = [
  { name: "Mariana", role: "Desenvolvedora Full-Stack", text: "Migrei 12 sites para a PyroHost e o desempenho melhorou absurdamente. Suporte responde em minutos." },
  { name: "Rafael", role: "Dono de agência", text: "A revenda PRO me permitiu escalar meu negócio sem dor de cabeça. Painel intuitivo e estável." },
  { name: "Luis", role: "Streamer & Dev", text: "Servidor de Minecraft rodando liso, sem lag. Melhor custo-benefício que já encontrei." },
];

const featuredPlans = [
  {
    name: "Hospedagem Padrão",
    price: "R$100",
    features: ["Sites ilimitados", "SSL grátis", "Plesk incluso", "Suporte prioritário", "Backup diário", "CDN incluso"],
    popular: true,
    label: "Recomendado",
    resources: "10 GB SSD · Link 1Gbs",
  },
  
  {
    name: "Revenda Host",
    price: "R$500",
    popular: true,
    label: "Mais popular",
    features: ["Cria Revendedores", "Tudo do Ilimitada", "Prioridade no suporte", "LiteSpeed Web Server", "CloudLinux", "IP dedicado", "DNS personalizado"],
    resources: "200 GB SSD · 12 vCPU · 24 GB RAM · Link 1Gbs",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <ParticleGrid />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <ScrollReveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Infraestrutura de alta performance
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl" style={{ lineHeight: 1.1 }}>
              Hospedagem{" "}
              <span className="gradient-text">poderosa</span>,
              <br className="hidden sm:block" /> simples e escalável
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Da hospedagem compartilhada ao servidor dedicado. Tudo que você precisa para colocar seu projeto online com velocidade e segurança.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/produtos"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors active:scale-[0.97]"
              >
                Começar agora
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/sobre"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground hover:bg-card transition-colors"
              >
                Conhecer a PyroHost
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-16 flex flex-wrap gap-8">
              {[
                { value: "99.9%", label: "Uptime" },
                { value: "<50ms", label: "Latência" },
                { value: "24/7", label: "Suporte" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-bold font-mono text-primary text-glow">
                    {s.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Serviços" title="Soluções para cada necessidade" description="Do site pessoal ao servidor dedicado, temos o plano ideal." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.06}>
                <Link to={s.to} className="group flex items-start gap-4 rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg">
                  <s.icon className="h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 /30">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Por que a PyroHost?" title="Infraestrutura que faz a diferença" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 0.08}>
                <div className="rounded-xl border border-border/60 bg-card p-6">
                  <b.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Plans */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Destaques" title="Planos mais populares" description="Comece com os planos favoritos dos nossos clientes." />
          <div className="grid gap-6 sm:grid-cols-2 max-w-3xl">
            {featuredPlans.map((plan, i) => (
              <PricingCard key={plan.name} {...plan} delay={i * 0.1} />
            ))}
          </div>
          <ScrollReveal delay={0.2}>
            <Link to="/produtos" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
              Ver todos os planos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Depoimentos" title="O que nossos clientes dizem" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.08}>
                <div className="rounded-xl border border-border/60 bg-card p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">"{t.text}"</p>
                  <div className="mt-4">
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold sm:text-4xl">Pronto para começar?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              Crie sua conta em menos de 2 minutos e coloque seu projeto online com a performance que você merece.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <Link
              to="/produtos"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors active:scale-[0.97]"
            >
              Começar agora
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
