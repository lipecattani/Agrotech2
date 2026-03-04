"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { PhoneFrame } from "@/components/phone-frame"
import { HomeScreen, type ScreenId } from "@/components/screens/home-screen"
import { SubMenuScreen } from "@/components/screens/sub-menu-screen"
import { ChatScreen } from "@/components/screens/chat-screen"
import { CrmScreen } from "@/components/screens/crm-screen"
import { InsightsScreen } from "@/components/screens/insights-screen"
import { SettingsScreen } from "@/components/screens/settings-screen"
import { PlaceholderScreen } from "@/components/screens/placeholder-screen"

const screenTitles: Record<ScreenId, string> = {
  chat: "Assistente",
  crm: "Meus Registros",
  insights: "Insights",
  settings: "Ajustes",
  empresas: "Empresas",
  usuarios: "Usuarios",
  produtos: "Produtos",
  unidades: "Unidades de Medida",
  parceiros: "Parceiros",
  contas: "Contas Financeiras",
  "estoque-entrada": "Entradas de Estoque",
  "estoque-saida": "Saidas de Estoque",
  movimentacoes: "Transferencias",
  barganhas: "Barganhas",
  "contas-pagar": "Contas a Pagar",
  "contas-receber": "Contas a Receber",
  lancamentos: "Lancamentos",
  orcamentos: "Orcamentos",
  patrimonio: "Patrimonio",
  contabilidade: "Contabilidade",
  documentos: "Documentos",
  relatorios: "Relatorios",
  "menu-cadastros": "Cadastros",
  "menu-estoque": "Estoque e Operacoes",
  "menu-financeiro": "Financeiro",
  "menu-mais": "Mais Opcoes",
}

const builtScreens = new Set<ScreenId>(["chat", "crm", "insights", "settings"])
const subMenuScreens = new Set<ScreenId>(["menu-cadastros", "menu-estoque", "menu-financeiro", "menu-mais"])

// Map sub-items back to which sub-menu they came from for proper back nav
const childToParent: Partial<Record<ScreenId, ScreenId>> = {
  empresas: "menu-cadastros",
  usuarios: "menu-cadastros",
  produtos: "menu-cadastros",
  unidades: "menu-cadastros",
  parceiros: "menu-cadastros",
  contas: "menu-cadastros",
  "estoque-entrada": "menu-estoque",
  "estoque-saida": "menu-estoque",
  movimentacoes: "menu-estoque",
  barganhas: "menu-estoque",
  "contas-pagar": "menu-financeiro",
  "contas-receber": "menu-financeiro",
  lancamentos: "menu-financeiro",
  orcamentos: "menu-financeiro",
  patrimonio: "menu-financeiro",
  contabilidade: "menu-mais",
  documentos: "menu-mais",
  relatorios: "menu-mais",
}

export function MobileApp() {
  const [history, setHistory] = useState<(ScreenId | "home")[]>(["home"])

  const activeScreen = history[history.length - 1]

  function navigateTo(screen: ScreenId) {
    setHistory((prev) => [...prev, screen])
  }

  function goBack() {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev))
  }

  if (activeScreen === "home") {
    return (
      <PhoneFrame>
        <HomeScreen userName="John Doe" onNavigate={navigateTo} />
      </PhoneFrame>
    )
  }

  return (
    <PhoneFrame>
      {/* Inner screen header with back button */}
      <header className="flex items-center gap-2 border-b border-border bg-card px-3 pb-3 pt-10">
        <button
          onClick={goBack}
          className="flex size-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground active:scale-95"
          aria-label="Voltar"
        >
          <ArrowLeft className="size-5" strokeWidth={2} />
        </button>
        <h1 className="flex-1 truncate text-base font-bold text-card-foreground">
          {screenTitles[activeScreen] || activeScreen}
        </h1>
      </header>

      <main className="flex flex-1 flex-col overflow-hidden bg-background">
        {subMenuScreens.has(activeScreen) && (
          <SubMenuScreen menuId={activeScreen} onNavigate={navigateTo} />
        )}
        {activeScreen === "chat" && <ChatScreen />}
        {activeScreen === "crm" && <CrmScreen />}
        {activeScreen === "insights" && <InsightsScreen />}
        {activeScreen === "settings" && <SettingsScreen />}
        {!builtScreens.has(activeScreen) && !subMenuScreens.has(activeScreen) && (
          <PlaceholderScreen screenId={activeScreen} />
        )}
      </main>
    </PhoneFrame>
  )
}
