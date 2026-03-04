"use client"

import {
  Sparkles,
  Database,
  Package,
  DollarSign,
  ChevronRight,
  Building2,
  Users,
  Ruler,
  Handshake,
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowLeftRight,
  Repeat2,
  Receipt,
  CreditCard,
  BookOpen,
  Scale,
  TrendingUp,
  FileText,
  BarChart3,
  Settings,
  Warehouse,
  ShoppingCart,
  Wheat,
  LayoutGrid,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export type ScreenId =
  | "chat"
  | "crm"
  | "insights"
  | "settings"
  | "empresas"
  | "usuarios"
  | "produtos"
  | "unidades"
  | "parceiros"
  | "contas"
  | "estoque-entrada"
  | "estoque-saida"
  | "movimentacoes"
  | "barganhas"
  | "contas-pagar"
  | "contas-receber"
  | "lancamentos"
  | "orcamentos"
  | "patrimonio"
  | "contabilidade"
  | "documentos"
  | "relatorios"
  // Sub-menu screens
  | "menu-cadastros"
  | "menu-estoque"
  | "menu-financeiro"
  | "menu-mais"

interface HomeScreenProps {
  userName?: string
  onNavigate: (screen: ScreenId) => void
}

const summaryCards = [
  { label: "Receita mensal", value: "R$ 508K", change: "+14%", positive: true },
  { label: "A pagar", value: "R$ 72K", change: "5 vencendo", positive: false },
  { label: "Estoque", value: "1.248", change: "+38 hoje", positive: true },
]

export function HomeScreen({ userName = "John Doe", onNavigate }: HomeScreenProps) {
  const firstName = userName.split(" ")[0]
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pb-6 pt-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-primary-foreground/70">Bem-vindo,</p>
            <h1 className="text-lg font-bold text-primary-foreground">{firstName}</h1>
          </div>
          <Avatar className="size-10 border-2 border-primary-foreground/20">
            <AvatarFallback className="bg-primary-foreground/15 text-sm font-semibold text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 px-4 pb-8 pt-4">

        {/* AI Assistant Banner - highlighted */}
        <button
          onClick={() => onNavigate("chat")}
          className="group relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/8 via-primary/4 to-transparent p-4 text-left transition-all hover:border-primary/40 hover:from-primary/12 active:scale-[0.99]"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/15 ring-1 ring-primary/10">
              <Sparkles className="size-6 text-primary" strokeWidth={1.8} />
            </div>
            <div className="flex-1">
              <span className="text-sm font-bold text-foreground">Assistente AgroTech</span>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                Cadastre, consulte e gerencie usando linguagem natural com IA.
              </p>
            </div>
            <ChevronRight className="size-5 shrink-0 text-primary/60" />
          </div>
        </button>

        {/* Summary strip */}
        <div className="flex gap-2">
          {summaryCards.map((card) => (
            <button
              key={card.label}
              onClick={() => onNavigate("relatorios")}
              className="flex flex-1 flex-col rounded-xl border border-border bg-card p-2.5 text-left transition-colors hover:border-primary/20 active:scale-[0.98]"
            >
              <span className="text-[9px] font-medium uppercase tracking-wider text-muted-foreground">
                {card.label}
              </span>
              <span className="mt-0.5 text-sm font-bold text-card-foreground">{card.value}</span>
              <span
                className={`text-[10px] font-semibold ${card.positive ? "text-primary" : "text-destructive"}`}
              >
                {card.change}
              </span>
            </button>
          ))}
        </div>

        {/* Main 2x2 Grid - Big cards */}
        <div>
          <h2 className="mb-2.5 px-0.5 text-sm font-bold text-foreground">Principal</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {/* CRM / Registros */}
            <button
              onClick={() => onNavigate("crm")}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card p-5 text-center transition-colors hover:border-primary/30 hover:bg-primary/5 active:scale-[0.98]"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10">
                <Database className="size-6 text-primary" strokeWidth={1.7} />
              </div>
              <div>
                <p className="text-xs font-bold text-card-foreground">Meus Registros</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Produtos, compras, vendas</p>
              </div>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                48 itens
              </span>
            </button>

            {/* Cadastros */}
            <button
              onClick={() => onNavigate("menu-cadastros")}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card p-5 text-center transition-colors hover:border-primary/30 hover:bg-primary/5 active:scale-[0.98]"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10">
                <Users className="size-6 text-primary" strokeWidth={1.7} />
              </div>
              <div>
                <p className="text-xs font-bold text-card-foreground">Cadastros</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Empresas, parceiros, contas</p>
              </div>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                6 modulos
              </span>
            </button>

            {/* Estoque e Operacoes */}
            <button
              onClick={() => onNavigate("menu-estoque")}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card p-5 text-center transition-colors hover:border-primary/30 hover:bg-primary/5 active:scale-[0.98]"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10">
                <Warehouse className="size-6 text-primary" strokeWidth={1.7} />
              </div>
              <div>
                <p className="text-xs font-bold text-card-foreground">Estoque</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Entradas, saidas, trocas</p>
              </div>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                4 modulos
              </span>
            </button>

            {/* Financeiro */}
            <button
              onClick={() => onNavigate("menu-financeiro")}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card p-5 text-center transition-colors hover:border-primary/30 hover:bg-primary/5 active:scale-[0.98]"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10">
                <DollarSign className="size-6 text-primary" strokeWidth={1.7} />
              </div>
              <div>
                <p className="text-xs font-bold text-card-foreground">Financeiro</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Pagar, receber, orcamentos</p>
              </div>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                5 modulos
              </span>
            </button>
          </div>
        </div>

        {/* Quick access row */}
        <div>
          <h2 className="mb-2.5 px-0.5 text-sm font-bold text-foreground">Acesso Rapido</h2>
          <div className="flex gap-2">
            {[
              { id: "estoque-entrada" as ScreenId, label: "Entrada", icon: ArrowDownToLine },
              { id: "estoque-saida" as ScreenId, label: "Venda", icon: ShoppingCart },
              { id: "crm" as ScreenId, label: "Colheita", icon: Wheat },
              { id: "documentos" as ScreenId, label: "Docs", icon: FileText },
            ].map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.id)}
                  className="flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-border bg-card py-3 transition-colors hover:border-primary/30 active:scale-[0.98]"
                >
                  <div className="flex size-8 items-center justify-center rounded-lg bg-secondary">
                    <Icon className="size-4 text-secondary-foreground" strokeWidth={2} />
                  </div>
                  <span className="text-[10px] font-semibold text-card-foreground">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Mais section */}
        <div>
          <h2 className="mb-2.5 px-0.5 text-sm font-bold text-foreground">Mais</h2>
          <div className="flex flex-col gap-1.5">
            {[
              { id: "relatorios" as ScreenId, label: "Relatorios", desc: "Metricas e analises", icon: BarChart3 },
              { id: "insights" as ScreenId, label: "Insights", desc: "Resumo e tendencias", icon: TrendingUp },
              { id: "menu-mais" as ScreenId, label: "Contabilidade e Outros", desc: "Patrimonio, docs, config", icon: LayoutGrid },
              { id: "settings" as ScreenId, label: "Configuracoes", desc: "Preferencias e perfil", icon: Settings },
            ].map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-primary/30 active:scale-[0.99]"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg bg-secondary">
                    <Icon className="size-4 text-secondary-foreground" strokeWidth={1.8} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-card-foreground">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
