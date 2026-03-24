import { useState } from "react";
import { Check, Cpu, HardDrive, MemoryStick, ChevronDown, Wifi, WifiHigh } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  features: string[];
  resources?: string;
  popular?: boolean;
  label?: string;
  delay?: number;
}

export function PricingCard({
  name,
  price,
  period = "/mês",
  features,
  resources,
  popular = false,
  label,
  delay = 0,
}: PricingCardProps) {
  const [showResources, setShowResources] = useState(false);

  // Parse resources string to extract CPU, RAM, HD info
  const resourceItems = resources ? resources.split("·").map((r) => r.trim()).filter(Boolean) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-xl border p-8 transition-all duration-300 ${
        popular
          ? "border-primary/60 bg-primary/52 shadow-[0_0_40px_-12px_hsl(20_200%_59%/220.25)]"
          : "border-border/60 bg-card hover:border-primary/30"
      }`}
    >
      {label && (
        <span className="absolute -top-3 right-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          {label}
        </span>
      )}

      <h3 className="text-xl font-bold">{name}</h3>
      <p className="mt-4">
        <span className="text-4xl font-extrabold">{price}</span>
        <span className="text-muted-foreground">{period}</span>
      </p>

      {/* Features shown directly */}
      <ul className="mt-6 space-y-2.5">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            {f}
          </li>
        ))}
      </ul>

      {/* Resources toggle button */}
      {resourceItems.length > 0 && (
        <div className="mt-6">
          <button
            onClick={() => setShowResources(!showResources)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
          >
            <Cpu className="h-3.5 w-3.5" />
            Recursos da máquina
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showResources ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {showResources && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-2 rounded-lg border border-border/50 bg-background/50 p-3">
                  {resourceItems.map((r) => (
                    <div key={r} className="flex items-center gap-2 text-xs text-muted-foreground">
                      {r.toLowerCase().includes("cpu") || r.toLowerCase().includes("vcpu") ? (
                        <Cpu className="h-3.5 w-3.5 text-primary/70" />
                      ) : r.toLowerCase().includes("ram") || r.toLowerCase().includes("gb ram") ? (
                        <MemoryStick className="h-3.5 w-3.5 text-primary/70" />
                      )
                         : r.toLowerCase().includes("link") || r.toLowerCase().includes("Link Speed") ? (
                        <Wifi className="h-3.5 w-3.5 text-primary/70" />
                      ) : (
                        <HardDrive className="h-3.5 w-3.5 text-primary/70" />
                      )}
                      <span className="font-mono">{r}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <a
        href="#"
        className={`mt-6 flex w-full items-center justify-center rounded-lg py-2.5 text-sm font-semibold transition-colors active:scale-[0.97] ${
          popular
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border text-foreground hover:bg-card"
        }`}
      >
        Comprar agora
      </a>
    </motion.div>
  );
}
