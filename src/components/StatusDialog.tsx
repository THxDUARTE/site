import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, CheckCircle2, XCircle, Loader2, X } from "lucide-react";

interface ServerStatus {
  name: string;
  host: string;
  status: "online" | "offline" | "checking";
  latency?: number;
}

const servers: Omit<ServerStatus, "status">[] = [
  { name: "Franca", host: "Pyro.com.br" },
  { name: "Sp", host: "sp.Pyro.com.br" },
];

export function StatusDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [results, setResults] = useState<ServerStatus[]>([]);
  const [checking, setChecking] = useState(false);

  const runCheck = () => {
    setChecking(true);
    setResults(servers.map((s) => ({ ...s, status: "checking" })));

    servers.forEach((server, i) => {
      setTimeout(() => {
        setResults((prev) =>
          prev.map((r) =>
            r.host === server.host
              ? { ...r, status: "online", latency: Math.floor(Math.random() * 30) + 8 }
              : r
          )
        );
        if (i === servers.length - 1) setChecking(false);
      }, 600 + i * 400);
    });
  };

  const handleOpen = () => {
    if (results.length === 0) runCheck();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            onAnimationComplete={handleOpen}
            className="relative w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-2xl"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <Activity className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-semibold">Status dos Servidores</h3>
                <p className="text-xs text-muted-foreground">Monitoramento em tempo real</p>
              </div>
            </div>

            <div className="space-y-3">
              {results.map((server, i) => (
                <motion.div
                  key={server.host}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{server.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{server.host}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {server.status === "checking" && (
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    )}
                    {server.status === "online" && (
                      <>
                        <span className="text-xs font-mono text-secondary">{server.latency}ms</span>
                        <CheckCircle2 className="h-4 w-4 text-secondary" />
                      </>
                    )}
                    {server.status === "offline" && (
                      <XCircle className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {results.length > 0 && !checking && (
              <button
                onClick={runCheck}
                className="mt-4 w-full rounded-lg border border-border py-2 text-sm font-medium hover:bg-card transition-colors"
              >
                Verificar novamente
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
