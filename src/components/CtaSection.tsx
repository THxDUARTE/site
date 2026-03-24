import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaSection() {
  return (
    <section id="contato" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="animate-reveal rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-12 text-center sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl" style={{ textWrap: "balance" as any }}>
            Pronto para começar?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            Crie sua conta em menos de 2 minutos e coloque seu projeto online com a performance que você merece.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="gap-2">
              Criar conta grátis <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
              Falar com suporte
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
