"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Mail,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldAlert,
  Trash2,
  Copy,
  Download,
  Send,
  Plus,
  X,
  Search,
  Loader2,
  Building2,
} from "lucide-react";
import type {
  NewsletterSubscriber,
  SubscriberStatus,
} from "@/lib/newsletterStore";

interface Counts {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  flagged: number;
}

const STATUS_TABS: { key: "all" | SubscriberStatus; label: string }[] = [
  { key: "pending", label: "Pendientes" },
  { key: "approved", label: "Aprobados" },
  { key: "rejected", label: "Rechazados" },
  { key: "all", label: "Todos" },
];

export default function AdminSuscriptoresPage() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [blockedDomains, setBlockedDomains] = useState<string[]>([]);
  const [counts, setCounts] = useState<Counts>({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    flagged: 0,
  });
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"all" | SubscriberStatus>("pending");
  const [query, setQuery] = useState("");
  const [newRule, setNewRule] = useState("");
  const [savingRule, setSavingRule] = useState(false);
  const [message, setMessage] = useState("");

  const notify = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const load = () => {
    fetch("/api/admin/subscribers")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        setSubscribers(d.subscribers ?? []);
        setBlockedDomains(d.blockedDomains ?? []);
        if (d.counts) setCounts(d.counts);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subscribers.filter((s) => {
      if (tab !== "all" && s.status !== tab) return false;
      if (!q) return true;
      return (
        s.email.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.company.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q)
      );
    });
  }, [subscribers, tab, query]);

  const approvedEmails = useMemo(
    () => subscribers.filter((s) => s.status === "approved").map((s) => s.email),
    [subscribers]
  );

  const handleStatusChange = async (
    sub: NewsletterSubscriber,
    status: SubscriberStatus
  ) => {
    const res = await fetch(`/api/admin/subscribers/${sub.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify(
        status === "approved"
          ? `${sub.email} aprobado para envíos`
          : status === "rejected"
          ? `${sub.email} rechazado`
          : `${sub.email} movido a pendientes`
      );
      load();
    }
  };

  const handleDelete = async (sub: NewsletterSubscriber) => {
    if (!confirm(`¿Eliminar la solicitud de ${sub.email}?`)) return;
    const res = await fetch(`/api/admin/subscribers/${sub.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      notify("Suscriptor eliminado");
      load();
    }
  };

  const saveRules = async (nextRules: string[]) => {
    setSavingRule(true);
    const res = await fetch("/api/admin/subscribers/filters", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ blockedDomains: nextRules }),
    });
    setSavingRule(false);
    if (res.ok) {
      const d = await res.json();
      setBlockedDomains(d.blockedDomains ?? []);
      setSubscribers(d.subscribers ?? []);
      notify("Filtro anti-competidores actualizado");
    }
  };

  const handleAddRule = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newRule.trim().toLowerCase().replace(/^@+/, "");
    if (!clean) return;
    setNewRule("");
    await saveRules([...blockedDomains, clean]);
  };

  const handleRemoveRule = async (rule: string) => {
    await saveRules(blockedDomains.filter((r) => r !== rule));
  };

  const handleCopyApproved = async () => {
    if (approvedEmails.length === 0) return;
    await navigator.clipboard.writeText(approvedEmails.join(", "));
    notify(`Se copiaron ${approvedEmails.length} correos aprobados`);
  };

  const handleExportCsv = () => {
    const approved = subscribers.filter((s) => s.status === "approved");
    if (approved.length === 0) return;
    const header = ["Nombre", "Empresa", "Rubro", "Email", "Fecha solicitud"];
    const rows = approved.map((s) => [
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.company.replace(/"/g, '""')}"`,
      `"${s.sector.replace(/"/g, '""')}"`,
      `"${s.email}"`,
      `"${s.createdAt.slice(0, 10)}"`,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prodelec-suscriptores-aprobados-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const mailtoApprovedHref =
    approvedEmails.length > 0
      ? `mailto:?bcc=${encodeURIComponent(approvedEmails.join(","))}&subject=${encodeURIComponent(
          "Novedades Técnicas — PRODELEC S.R.L."
        )}`
      : undefined;

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-black text-navy-950 uppercase tracking-tight">
            Suscriptores — Boletín Técnico
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Revisá y aprobá clientes antes de incluirlos en los envíos periódicos de novedades (filtro anti-competidores).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyApproved}
            disabled={approvedEmails.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold disabled:opacity-40"
          >
            <Copy className="h-3.5 w-3.5" /> Copiar aprobados ({approvedEmails.length})
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={approvedEmails.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" /> Exportar CSV
          </button>
          {mailtoApprovedHref && (
            <a
              href={mailtoApprovedHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-950 hover:bg-primary-600 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Send className="h-3.5 w-3.5" /> Redactar envío (CCO)
            </a>
          )}
        </div>
      </div>

      {message && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
          {message}
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Pendientes" value={counts.pending} icon={Clock} tone="amber" />
        <KpiCard label="Aprobados" value={counts.approved} icon={CheckCircle2} tone="emerald" />
        <KpiCard label="Rechazados" value={counts.rejected} icon={XCircle} tone="red" />
        <KpiCard label="Con alertas" value={counts.flagged} icon={ShieldAlert} tone="sky" />
      </div>

      {/* Filtro anti-competidores */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-red-600" />
          <h2 className="text-sm font-heading font-extrabold text-navy-950 uppercase tracking-wider">
            Filtro anti-competidores (dominios o nombres bloqueados)
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Agregá dominios de correo (ej. <code className="font-mono">competidor.com.ar</code>) o palabras clave de empresas competidoras. Cualquier solicitud que coincida quedará marcada con alerta roja para rechazarla rápidamente.
        </p>

        <form onSubmit={handleAddRule} className="flex flex-col sm:flex-row gap-2">
          <input
            value={newRule}
            onChange={(e) => setNewRule(e.target.value)}
            placeholder="Ej: empresa-competidora.com o nombre de competidor..."
            className="flex-1 h-10 px-3.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-primary-500"
          />
          <button
            type="submit"
            disabled={savingRule || !newRule.trim()}
            className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl bg-navy-950 hover:bg-primary-600 text-white text-xs font-bold disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Agregar regla
          </button>
        </form>

        {blockedDomains.length > 0 ? (
          <div className="flex flex-wrap gap-2 pt-1">
            {blockedDomains.map((rule) => (
              <span
                key={rule}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-mono font-semibold"
              >
                {rule}
                <button
                  type="button"
                  onClick={() => handleRemoveRule(rule)}
                  className="hover:text-red-950"
                  aria-label={`Quitar ${rule}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-slate-400">
            Todavía no hay dominios o palabras bloqueadas. Igual podés aprobar o rechazar manualmente cada solicitud.
          </p>
        )}
      </div>

      {/* Tabs y buscador */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {STATUS_TABS.map((t) => {
              const active = tab === t.key;
              const badgeCount =
                t.key === "all" ? counts.total : counts[t.key];
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    active
                      ? "bg-navy-950 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {t.label} ({badgeCount})
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar email, empresa..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-12 flex items-center justify-center text-slate-400 gap-2 text-sm">
            <Loader2 className="h-5 w-5 animate-spin" /> Cargando suscriptores...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-sm">
            <Mail className="h-8 w-8 mx-auto mb-2 opacity-40" />
            No hay solicitudes en esta vista.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((sub) => (
              <div
                key={sub.id}
                className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-navy-950">
                      {sub.name}
                    </span>
                    <span className="text-xs font-mono text-primary-700 bg-primary-50 px-2 py-0.5 rounded-md">
                      {sub.email}
                    </span>
                    {sub.flag === "competitor_match" && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                        <ShieldAlert className="h-3 w-3" /> Posible competidor ({sub.matchedRule})
                      </span>
                    )}
                    {sub.flag === "generic_email" && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                        Correo genérico (verificar)
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      {sub.company}
                    </span>
                    <span>·</span>
                    <span>{sub.sector}</span>
                    <span>·</span>
                    <span className="font-mono text-[11px]">
                      {new Date(sub.createdAt).toLocaleDateString("es-AR")}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {sub.status !== "approved" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(sub, "approved")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Aprobar
                    </button>
                  )}
                  {sub.status !== "rejected" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(sub, "rejected")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-colors"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Rechazar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(sub)}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-red-50 text-slate-500 hover:text-red-600"
                    title="Eliminar"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  tone: "amber" | "emerald" | "red" | "sky";
}) {
  const toneClass = {
    amber: "text-amber-600 bg-amber-50",
    emerald: "text-emerald-600 bg-emerald-50",
    red: "text-red-600 bg-red-50",
    sky: "text-sky-600 bg-sky-50",
  }[tone];

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
      <div>
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
          {label}
        </span>
        <span className="text-2xl font-heading font-black text-navy-950 block mt-0.5">
          {value}
        </span>
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${toneClass}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
}

