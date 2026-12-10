"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Search,
  Layers,
  Image as ImageIcon,
} from "lucide-react";
import type { Category, Niche, Product } from "@/types";

interface FamilyFormState {
  id?: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  color: string;
  order: string;
  technicalSheet: string;
  niches: Niche[];
  subcategoriesText: string;
}

const ALL_NICHES: { id: Niche; label: string }[] = [
  { id: "agua", label: "Agua" },
  { id: "saneamiento", label: "Saneamiento" },
  { id: "riego", label: "Riego" },
  { id: "gas", label: "Gas" },
];

const EMPTY_FORM: FamilyFormState = {
  name: "",
  slug: "",
  description: "",
  image: "",
  color: "#1a65b5",
  order: "",
  technicalSheet: "",
  niches: ["agua"],
  subcategoriesText: "",
};

function categoryLabel(c: Category): string {
  return c.nameI18n?.es || c.name;
}

function categoryDescription(c: Category): string {
  return c.descriptionI18n?.es || c.description || "";
}

function categorySubcategories(c: Category): string[] {
  return c.subcategoriesI18n?.es || c.subcategories || [];
}

export default function AdminFamiliasPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FamilyFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const load = () => {
    fetch("/api/admin/categories")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          setCategories(d.categories ?? []);
          setProducts(d.products ?? []);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const productCountByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of products) {
      map[p.categoryId] = (map[p.categoryId] ?? 0) + 1;
    }
    return map;
  }, [products]);

  const filtered = useMemo(() => {
    const sorted = [...categories].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (c) =>
        categoryLabel(c).toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [categories, search]);

  const notify = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2500);
  };

  const openCreate = () => {
    setForm({
      ...EMPTY_FORM,
      order: String(categories.length + 1),
    });
    setShowForm(true);
  };

  const openEdit = (c: Category) => {
    setForm({
      id: c.id,
      name: categoryLabel(c),
      slug: c.slug,
      description: categoryDescription(c),
      image: c.image ?? "",
      color: c.color ?? "#1a65b5",
      order: c.order != null ? String(c.order) : "",
      technicalSheet: c.technicalSheet ?? "",
      niches: c.niches ?? [],
      subcategoriesText: categorySubcategories(c).join("\n"),
    });
    setShowForm(true);
  };

  const toggleNiche = (niche: Niche) => {
    setForm((prev) => {
      const exists = prev.niches.includes(niche);
      return {
        ...prev,
        niches: exists ? prev.niches.filter((n) => n !== niche) : [...prev.niches, niche],
      };
    });
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      notify("El nombre de la familia es obligatorio");
      return;
    }
    setSaving(true);
    const subcategories = form.subcategoriesText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || undefined,
      description: form.description,
      image: form.image.trim(),
      color: form.color.trim() || undefined,
      order: form.order.trim() ? Number(form.order) : undefined,
      technicalSheet: form.technicalSheet.trim(),
      niches: form.niches,
      subcategories,
    };

    const url = form.id ? `/api/admin/categories/${form.id}` : "/api/admin/categories";
    const method = form.id ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (res.ok) {
      setShowForm(false);
      notify(form.id ? "Familia actualizada" : "Familia creada");
      load();
    } else {
      const err = await res.json().catch(() => null);
      notify(err?.error || "No se pudo guardar la familia");
    }
  };

  const handleDelete = async (c: Category) => {
    const count = productCountByCategory[c.id] ?? 0;
    const warn =
      count > 0
        ? `La familia "${categoryLabel(c)}" tiene ${count} producto(s) asociado(s). ¿Eliminar igualmente?`
        : `¿Eliminar la familia "${categoryLabel(c)}"?`;
    if (!confirm(warn)) return;
    await fetch(`/api/admin/categories/${c.id}`, { method: "DELETE" });
    notify("Familia eliminada");
    load();
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-black text-navy-950 uppercase tracking-tight">
            Familias de Productos
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {categories.length} familias · editá nombre, imagen de portada, descripción, color y nichos
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-950 hover:bg-primary-600 text-white text-xs font-bold transition-all shadow-md"
        >
          <Plus className="h-4 w-4" /> Agregar familia
        </button>
      </div>

      {message && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold">
          {message}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200">
          <div className="relative max-w-sm">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre o slug..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-12 flex items-center justify-center text-slate-400 gap-2">
            <Loader2 className="h-5 w-5 animate-spin" /> Cargando familias...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200 text-[10px]">
                <tr>
                  <th className="py-3 px-4">Portada</th>
                  <th className="py-3 px-4">Familia</th>
                  <th className="py-3 px-4">Nichos</th>
                  <th className="py-3 px-4 text-center">Orden</th>
                  <th className="py-3 px-4 text-center">Productos</th>
                  <th className="py-3 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="w-12 h-12 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center shrink-0">
                        {c.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={c.image}
                            alt={categoryLabel(c)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-4 w-4 text-slate-300" />
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {c.color && (
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/10"
                            style={{ backgroundColor: c.color }}
                            title={c.color}
                          />
                        )}
                        <span className="font-bold text-navy-950">{categoryLabel(c)}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-mono block mt-0.5">
                        {c.slug}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {(c.niches ?? []).map((n) => (
                          <span
                            key={n}
                            className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center font-mono text-slate-600">
                      {c.order ?? "—"}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-slate-700">
                      {productCountByCategory[c.id] ?? 0}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEdit(c)}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                        title="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(c)}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-red-50 text-slate-600 hover:text-red-600 ml-1"
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400">
                      <Layers className="h-8 w-8 mx-auto mb-2 opacity-40" />
                      No se encontraron familias
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-heading font-black text-navy-950">
                {form.id ? "Editar familia" : "Nueva familia"}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Nombre *</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Slug</label>
                <input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="se-genera-automaticamente"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Orden</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">
                  Imagen de portada (URL o ruta en /public)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="/productos/categorias/..."
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
                  />
                  {form.image && (
                    <div className="w-11 h-11 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={form.image} alt="Vista previa" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Color de acento</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={form.color || "#1a65b5"}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="h-9 w-12 rounded border border-slate-200 cursor-pointer p-0.5"
                  />
                  <input
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Ficha técnica general (opcional)
                </label>
                <input
                  value={form.technicalSheet}
                  onChange={(e) => setForm({ ...form, technicalSheet: e.target.value })}
                  placeholder="/fichas/..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1.5">Nichos de aplicación</label>
                <div className="flex flex-wrap gap-2">
                  {ALL_NICHES.map((n) => {
                    const active = form.niches.includes(n.id);
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => toggleNiche(n.id)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
                          active
                            ? "bg-navy-950 text-white border-navy-950"
                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {n.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Descripción</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">
                  Subcategorías / Líneas (una por línea)
                </label>
                <textarea
                  rows={3}
                  value={form.subcategoriesText}
                  onChange={(e) => setForm({ ...form, subcategoriesText: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-4 py-2 rounded-xl bg-navy-950 hover:bg-primary-600 text-white text-xs font-bold disabled:opacity-50"
              >
                {saving ? "Guardando..." : "Guardar cambios"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
