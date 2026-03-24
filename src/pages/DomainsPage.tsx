import { useState } from "react";
import { Search, Globe } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { ScrollReveal } from "../components/ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";

const extensions = [
  { ext: ".com.br", price: "R$40/ano" },
  { ext: ".com", price: "R$55/ano" },
  { ext: ".net", price: "R$60/ano" },
  { ext: ".dev", price: "R$75/ano" },
  { ext: ".io", price: "R$90/ano" },
  { ext: ".app", price: "R$70/ano" },
];

export default function DomainsPage() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) setSearched(true);
  };

  const baseName = query.replace(/\.[a-z]+$/, "").trim();

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Domínios"
          title="Registre seu domínio"
          description="Encontre o endereço perfeito para seu projeto."
        />

        <ScrollReveal>
          <form onSubmit={handleSearch} className="mt-8 flex max-w-xl rounded-xl border border-border bg-card overflow-hidden">
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSearched(false); }}
              placeholder="Digite o domínio desejado (ex: meusite)"
              className="flex-1 bg-transparent px-4 py-4 text-sm outline-none placeholder:text-muted-foreground"
            />
            <button type="submit" className="px-6 bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2">
              <Search className="h-4 w-4" />
              Buscar
            </button>
          </form>
        </ScrollReveal>

        <AnimatePresence>
          {searched && baseName && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-8"
            >
              <p className="text-sm text-muted-foreground mb-4">Resultados para <strong className="text-foreground">{baseName}</strong>:</p>
              <div className="space-y-3 max-w-xl">
                {extensions.map((e, i) => (
                  <motion.div
                    key={e.ext}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
                  >
                    <div className="flex items-center gap-3">
                      <Globe className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">{baseName}{e.ext}</span>
                      <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">Disponível</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold">{e.price}</span>
                      <button className="rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                        Registrar
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Extension prices */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {extensions.map((e) => (
              <div key={e.ext} className="rounded-xl border border-border/60 bg-card p-4 text-center">
                <p className="text-lg font-bold text-primary">{e.ext}</p>
                <p className="text-sm text-muted-foreground mt-1">{e.price}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
