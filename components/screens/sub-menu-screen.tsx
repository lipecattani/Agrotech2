"use client"

import {
  Building2,
  Users,
  Package,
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
  ChevronRight,
} from "lucide-react"
import type { ScreenId } from "@/components/screens/home-screen"

interface SubMenuItem {
  id: ScreenId
  label: string
  desc: string
  icon: typeof Package
  badge?: string
}

interface SubMenuDef {
  title: string
  desc: string
  items: SubMenuItem[]
}

const subMenus: Record<string, SubMenuDef> = {
  "menu-cadastros": {
    title: "Cadastros",
    desc: "Gerencie todos os dados base do seu sistema.",
    items: [
      { id: "empresas", label: "Empresas", desc: "Propriedades rurais e dados fiscais", icon: Building2, badge: "3" },
      { id: "usuarios", label: "Usuarios", desc: "Acessos, perfis e permissoes", icon: Users, badge: "8" },
      { id: "produtos", label: "Produtos", desc: "Insumos, graos, animais", icon: Package, badge: "24" },
      { id: "unidades", label: "Unidades de Medida", desc: "Conversoes e equivalencias", icon: Ruler, badge: "12" },
      { id: "parceiros", label: "Parceiros", desc: "Clientes e fornecedores", icon: Handshake, badge: "15" },
      { id: "contas", label: "Contas Financeiras", desc: "Caixa, bancarias e cooperativas", icon: Wallet, badge: "5" },
    ],
  },
  "menu-estoque": {
    title: "Estoque e Operacoes",
    desc: "Controle entradas, saidas e movimentacoes.",
    items: [
      { id: "estoque-entrada", label: "Entradas", desc: "Compra, colheita, recebimento por troca", icon: ArrowDownToLine, badge: "86" },
      { id: "estoque-saida", label: "Saidas", desc: "Venda, consumo interno, perda", icon: ArrowUpFromLine, badge: "64" },
      { id: "movimentacoes", label: "Transferencias", desc: "Entre fazendas, armazens e talhoes", icon: ArrowLeftRight, badge: "23" },
      { id: "barganhas", label: "Barganhas", desc: "Trocas e escambos entre parceiros", icon: Repeat2, badge: "7" },
    ],
  },
  "menu-financeiro": {
    title: "Financeiro",
    desc: "Gerencie pagamentos, recebimentos e orcamentos.",
    items: [
      { id: "contas-pagar", label: "Contas a Pagar", desc: "Fornecedores e vencimentos", icon: Receipt, badge: "12" },
      { id: "contas-receber", label: "Contas a Receber", desc: "Clientes e origens de receita", icon: CreditCard, badge: "18" },
      { id: "lancamentos", label: "Lancamentos", desc: "Pagamentos e recebimentos realizados", icon: BookOpen, badge: "142" },
      { id: "orcamentos", label: "Orcamentos", desc: "Cotacoes e comparativos", icon: Scale, badge: "5" },
      { id: "patrimonio", label: "Patrimonio", desc: "Bens, vida util e depreciacao", icon: TrendingUp, badge: "9" },
    ],
  },
  "menu-mais": {
    title: "Mais Opcoes",
    desc: "Contabilidade, documentos e configuracoes adicionais.",
    items: [
      { id: "contabilidade", label: "Integracao Contabil", desc: "Exportacao e classificacao de dados", icon: BookOpen },
      { id: "documentos", label: "Documentos", desc: "Notas fiscais, contratos e guias", icon: FileText },
      { id: "relatorios", label: "Relatorios", desc: "Custos, margens e analises", icon: BarChart3 },
      { id: "settings", label: "Configuracoes", desc: "Preferencias, perfil e sistema", icon: Settings },
    ],
  },
}

interface SubMenuScreenProps {
  menuId: string
  onNavigate: (screen: ScreenId) => void
}

export function SubMenuScreen({ menuId, onNavigate }: SubMenuScreenProps) {
  const menu = subMenus[menuId]

  if (!menu) return null

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-background">
      {/* Section header */}
      <div className="px-5 pb-1 pt-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{menu.desc}</p>
      </div>

      {/* Items */}
      <div className="flex flex-col gap-1.5 px-4 pb-8 pt-3">
        {menu.items.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex items-center gap-3.5 rounded-xl border border-border bg-card px-4 py-3.5 text-left transition-colors hover:border-primary/30 hover:bg-primary/5 active:scale-[0.99]"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Icon className="size-5 text-primary" strokeWidth={1.8} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-card-foreground">{item.label}</p>
                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{item.desc}</p>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
