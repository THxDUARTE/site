import { useState } from "react";
import { SectionHeading } from "../components/SectionHeading";
import { ScrollReveal } from "../components/ScrollReveal";
import { Send, MessageCircle, MapPin, Mail, Phone } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Preencha todos os campos.");
      return;
    }
    toast.success("Mensagem enviada com sucesso! Retornaremos em breve.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Contato" title="Fale conosco" description="Estamos prontos para ajudar com seu projeto." />

        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Nome</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full h-11 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-primary/50 transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">E-mail</label>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full h-11 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:border-primary/50 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Mensagem</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors resize-none"
                  placeholder="Como podemos ajudar?"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors active:scale-[0.97]"
              >
                <Send className="h-4 w-4" />
                Enviar mensagem
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-xl border border-border/60 bg-card p-6">
                <h3 className="font-semibold mb-4">Informações de contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 text-primary" />
                    contato@PyroHost.com.br
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" />
                    (11) 9999-9999
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    São Paulo, SP - Brasil
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border/60 bg-card p-6">
                <h3 className="font-semibold mb-2">Suporte rápido</h3>
                <p className="text-sm text-muted-foreground mb-4">Precisa de ajuda imediata? Fale pelo WhatsApp.</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-lg bg-[hsl(142_70%_45%)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="h-4 w-4" />
                  Abrir WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
