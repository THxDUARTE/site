import { useState } from "react";
import { Link } from "react-router-dom";
import { Server } from "lucide-react";
import { StatusDialog } from "./StatusDialog";

const footerLinks = [
  {
    title: "Produtos",
    links: [
      { label: "Hospedagem", to: "/produtos" },
      { label: "Revenda", to: "/produtos" },
      { label: "VPS", to: "/produtos" },
      { label: "Servidores Dedicados", to: "/produtos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre", to: "/sobre" },
      { label: "Contato", to: "/contato" },
      { label: "Domínios", to: "/dominios" },
    ],
  },
  {
    title: "Suporte",
    links: [
      { label: "Central de Ajuda", to: "/contato" },
      { label: "WhatsApp", to: "/contato" },
    ],
  },
];

export function Footer() {
  const [statusOpen, setStatusOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-border/50 bg-card/50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link to="/" className="flex items-center gap-2 text-lg font-bold">
                <Server className="h-5 w-5 text-primary" />
                <span>Pyro</span>
                <span className="text-primary">Host</span>
              </Link>
              <p className="mt-3 text-sm text-muted-foreground">
                Hospedagem de alta performance com suporte humanizado.
              </p>
              <button
                onClick={() => setStatusOpen(true)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                Status dos servidores
              </button>
            </div>

            {footerLinks.map((group) => (
              <div key={group.title}>
                <h4 className="text-sm font-semibold">{group.title}</h4>
                <ul className="mt-3 space-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-border/50 pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} PyroHost. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      <StatusDialog open={statusOpen} onClose={() => setStatusOpen(false)} />
    </>
  );
}
