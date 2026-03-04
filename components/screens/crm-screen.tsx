"use client"

import { useState, useMemo } from "react"
import {
  Package, ShoppingCart, Wheat, DollarSign,
  Search, ChevronLeft, ChevronRight, Pencil, ArrowLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  type CrmCategory, type CrmRecord,
  categoryMeta, getRecords,
} from "@/lib/crm-data"
import { CrmEditChat } from "@/components/screens/crm-edit-chat"

const categoryIcons: Record<CrmCategory, typeof Package> = {
  produtos: Package,
  colheitas: Wheat,
  compras: ShoppingCart,
  vendas: DollarSign,
}

const ITEMS_PER_PAGE = 5

type CrmView = "menu" | "list" | "edit"

export function CrmScreen() {
  const [view, setView] = useState<CrmView>("menu")
  const [activeCategory, setActiveCategory] = useState<CrmCategory | null>(null)
  const [editingRecord, setEditingRecord] = useState<CrmRecord | null>(null)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const records = useMemo(() => {
    if (!activeCategory) return []
    return getRecords(activeCategory)
  }, [activeCategory])

  const filtered = useMemo(() => {
    if (!search.trim()) return records
    const q = search.toLowerCase()
    return records.filter(
      (r) =>
        r.id.toLowerCase().includes(q) ||
        r.fields.some((f) => f.value.toLowerCase().includes(q))
    )
  }, [records, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  function openCategory(cat: CrmCategory) {
    setActiveCategory(cat)
    setSearch("")
    setPage(1)
    setView("list")
  }

  function openEdit(record: CrmRecord) {
    setEditingRecord(record)
    setView("edit")
  }

  function goBack() {
    if (view === "edit") {
      setEditingRecord(null)
      setView("list")
    } else if (view === "list") {
      setActiveCategory(null)
      setView("menu")
    }
  }

  // Category menu
  if (view === "menu") {
    return (
      <div className="flex flex-1 flex-col overflow-y-auto px-4 py-5">
        <div className="mb-5 space-y-1">
          <h2 className="text-base font-semibold text-foreground">Seus dados</h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Consulte e gerencie seus registros por categoria.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          {(Object.keys(categoryMeta) as CrmCategory[]).map((cat) => {
            const meta = categoryMeta[cat]
            const Icon = categoryIcons[cat]
            const count = getRecords(cat).length
            return (
              <button
                key={cat}
                onClick={() => openCategory(cat)}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-left transition-colors hover:border-primary/30 hover:bg-primary/5 active:scale-[0.99]"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="size-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-card-foreground">{meta.label}</p>
                  <p className="text-xs text-muted-foreground">{meta.description}</p>
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  // Chat-based edit
  if (view === "edit" && editingRecord) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Back header */}
        <div className="flex items-center gap-2 border-b border-border bg-card px-3 py-2.5">
          <button
            onClick={goBack}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Voltar"
          >
            <ArrowLeft className="size-4" />
          </button>
          <div className="flex-1">
            <p className="text-xs font-semibold text-card-foreground">Editar registro</p>
            <p className="text-[10px] text-muted-foreground">{editingRecord.id}</p>
          </div>
        </div>

        <CrmEditChat record={editingRecord} />
      </div>
    )
  }

  // List view
  const catMeta = activeCategory ? categoryMeta[activeCategory] : null

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Back + title */}
      <div className="flex items-center gap-2 border-b border-border bg-card px-3 py-2.5">
        <button
          onClick={goBack}
          className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Voltar"
        >
          <ArrowLeft className="size-4" />
        </button>
        <div className="flex-1">
          <p className="text-xs font-semibold text-card-foreground">{catMeta?.label}</p>
          <p className="text-[10px] text-muted-foreground">{filtered.length} registros</p>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            placeholder="Buscar por nome, código..."
            className="flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
            aria-label="Buscar registros"
          />
        </div>
      </div>

      {/* Records */}
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-2">
        {paginated.length === 0 && (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-xs text-muted-foreground">Nenhum registro encontrado.</p>
          </div>
        )}
        {paginated.map((record) => (
          <div
            key={record.id}
            className="rounded-xl border border-border bg-card"
          >
            {/* Card header */}
            <div className="flex items-center justify-between px-3.5 pt-3 pb-2">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  {record.id}
                </span>
                <span className="text-[10px] text-muted-foreground">{record.date}</span>
              </div>
              <button
                onClick={() => openEdit(record)}
                className="flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                aria-label={`Editar ${record.id}`}
              >
                <Pencil className="size-3.5" />
              </button>
            </div>

            {/* Card fields */}
            <div className="divide-y divide-border px-3.5 pb-1">
              {record.fields.map((f, i) => (
                <div key={i} className="flex items-center justify-between py-2">
                  <span className="text-[11px] text-muted-foreground">{f.label}</span>
                  <span
                    className={cn(
                      "text-[11px] font-medium text-card-foreground",
                      f.label === "Status" && f.value === "Pago" && "text-primary",
                      f.label === "Status" && f.value === "Recebido" && "text-primary",
                      f.label === "Status" && f.value === "Pendente" && "text-orange-500",
                      f.label === "Status" && f.value === "A Receber" && "text-orange-500",
                    )}
                  >
                    {f.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border bg-card px-4 py-2.5">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary disabled:opacity-30"
            aria-label="Página anterior"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="text-xs text-muted-foreground">
            Página <span className="font-semibold text-foreground">{page}</span> de{" "}
            <span className="font-semibold text-foreground">{totalPages}</span>
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary disabled:opacity-30"
            aria-label="Próxima página"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}
