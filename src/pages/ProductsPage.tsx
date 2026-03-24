import { SectionHeading } from "../components/SectionHeading";
import { PricingCard } from "../components/PricingCard";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticleGrid } from "../components/ParticleGrid";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";

const hosting = [
  {
    name: "Start",
    price: "R$35",
    features: [ "1 site", "SSL grátis",, "Suporte por ticket", "Backup semanal"],
    resources: "1 GB SSD · Link 500Mbs",
  },
    {
    name: "Padrão",
    price: "R$50",
    popular: true,
    label: "Recomendado",
    features: ["Sites 15", "SSL grátis", "Suporte Whatsapp", "Backup semanal", "CDN incluso"],
    resources: "10 GB SSD ·  Link 500Mbs"
  },
  {
    name: "Premium",
    price: "R$100",
    popular: false,
    label: "Recomendado",
    features: ["Sites ilimitados", "SSL grátis", "Suporte prioritário", "Backup diário", "CDN incluso"],
    resources: "50 GB SSD · Link 500Mbs"
  },
  
];

const reseller = [
  {
    name: "Revenda Ilimitada",
    price: "R$300",
    features: ["Cria Usuarios", "SSL grátis", "Backup diário", "Suporte técnico"],
    resources: "Armazenamento expansível · vCPU Ilimitado · RAM Escalável · Link 1Gcbs",
  },
  {
    name: "Revenda Host",
    price: "R$500",
    popular: true,
    label: "Mais popular",
    features: ["Cria Revendedores", "Prioridade no suporte",],
    resources: "200 GB SSD · 12 vCPU · 24 GB RAM · Link 1Gbs",
  },
  {
    name: "Revenda Host ULTRA",
    price: "R$620",
    label: "Melhor custo-benefício",
    features: ["Tudo do PRO", "DNS personalizado", "Gerente de conta dedicado"],
    resources: "400 GB SSD · 16 vCPU · 32 GB RAM · Link 1Gbs", 
  },
];

const vps = [
  {
    name: "VPS Essencial",
    price: "R$89",
    features: ["Root access", "Painel opcional", "2 TB tráfego"],
    resources: "2 vCPU · 4 GB RAM · 80 GB SSD · Link 500Mbs",
  },
  {
    name: "VPS Performance",
    price: "R$199",
    popular: true,
    label: "Mais vendido",
    features: ["Root access", "Plesk incluso", "IP dedicado", "5 TB tráfego"],
    resources: "4 vCPU · 8 GB RAM · 160 GB NVMe · Link 500Mbs",
  },
  {
    name: "VPS Enterprise",
    price: "R$449",
    features: ["Root access", "Plesk incluso", "DDoS protection", "10 TB tráfego"],
    resources: "8 vCPU · 16 GB RAM · 320 GB NVMe · Link 500Mbs",
  },
];

const gameServers = [
  {
    name: "Minecraft",
    price: "R$29",
    features: ["Slots ilimitados", "Mods/plugins", "Painel de controle", "DDoS protection"],
    resources: "2 GB RAM · SSD NVMe · Link 500Mbs",
  },
  {
    name: "FiveM / MTA",
    price: "R$59",
    popular: true,
    label: "Popular",
    features: ["Slots ilimitados", "Scripts personalizados", "Painel de controle", "DDoS protection", "Baixa latência"],
    resources: "4 GB RAM · SSD NVMe · Link 500Mbs",
  },
  {
    name: "Dedicado Gamer",
    price: "R$199",
    features: ["Qualquer jogo", "Configuração assistida", "DDoS protection", "Backup automático", "Suporte gamer"],
    resources: "8 GB RAM · SSD NVMe · Link 500Mbs",
  },
];

const email = [
  {
    name: "E-mail Starter",
    price: "R$9",
    period: "/mês por conta",
    features: ["Anti-spam", "Webmail incluso", "IMAP/POP3/SMTP", "Domínio próprio"],
    resources: "5 GB de armazenamento",
  },
  {
    name: "E-mail Business",
    price: "R$19",
    period: "/mês por conta",
    popular: true,
    label: "Recomendado",
    features: ["Anti-spam avançado", "Webmail profissional", "Calendário e contatos", "Domínio próprio", "Aliases ilimitados"],
    resources: "50 GB de armazenamento",
  },
];

const categories = [
  { id: "hospedagem", label: "Hospedagem", plans: hosting },
  { id: "revenda", label: "Revenda", plans: reseller },
  /*{ id: "vps", label: "VPS", plans: vps },
  { id: "games", label: "Game Servers", plans: gameServers },
  { id: "email", label: "E-mail", plans: email },*/
];

export default function ProductsPage() {
  return (
    <section className="relative py-24">
      <ParticleGrid />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Produtos"
          title="Encontre o plano ideal"
          description="Hospedagem, revenda."
        />

        <Tabs defaultValue="hospedagem" className="mt-8">
          <TabsList className="flex flex-wrap gap-1 bg-card border border-border/60 rounded-lg p-1 w-fit">
            {categories.map((c) => (
              <TabsTrigger key={c.id} value={c.id} className="text-sm rounded-md">
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cat.plans.map((plan, i) => (
                  <PricingCard key={plan.name} {...plan} delay={i * 0.08} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
