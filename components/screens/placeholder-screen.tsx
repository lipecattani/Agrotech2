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
  Construction,
} from "lucide-react"
import type { ScreenId } from "@/components/screens/home-screen"

const screenInfo: Record<
  string,
  { title: string; desc: string; icon: typeof Package; features: string[] }
> = {
  empresas: {
    title: "Empresas",
    desc: "Gerencie suas propriedades rurais, dados fiscais e parametros agronomicos.",
    icon: Building2,
    features: [
      "Cadastro de propriedades",
      "CNPJ e inscricao estadual",
      "Configuracoes fiscais",
      "Parametros por cultura",
    ],
  },
  usuarios: {
    title: "Usuarios e Permissoes",
    desc: "Controle acessos, perfis e associacao multiempresa.",
    icon: Users,
    features: [
      "Cadastro de usuarios",
      "Perfis de acesso",
      "Associacao multiempresa",
      "Niveis de permissao",
    ],
  },
  produtos: {
    title: "Produtos",
    desc: "Cadastre insumos, graos, animais e categorias contabeis.",
    icon: Package,
    features: [
      "Nome e tipo do produto",
      "Unidade de medida padrao",
      "Categoria contabil",
      "Classificacao operacional",
    ],
  },
  unidades: {
    title: "Unidades de Medida",
    desc: "Gerencie unidades e conversoes entre medidas.",
    icon: Ruler,
    features: [
      "Cadastro de unidades (kg, saca, litro)",
      "Conversoes entre unidades",
      "Equivalencias personalizadas",
      "Validacao automatica",
    ],
  },
  parceiros: {
    title: "Parceiros",
    desc: "Clientes, fornecedores e parceiros de troca.",
    icon: Handshake,
    features: [
      "Nome e razao social",
      "CPF/CNPJ",
      "Tipo de relacionamento",
      "Historico de transacoes",
    ],
  },
  contas: {
    title: "Contas Financeiras",
    desc: "Caixa, contas bancarias e outros meios.",
    icon: Wallet,
    features: [
      "Caixa fisico",
      "Contas bancarias",
      "Cooperativas",
      "Saldos em tempo real",
    ],
  },
  "estoque-entrada": {
    title: "Entradas de Estoque",
    desc: "Registre compras, colheitas e recebimentos por troca.",
    icon: ArrowDownToLine,
    features: [
      "Compras de insumos",
      "Registro de colheitas",
      "Recebimento por troca",
      "Documento vinculado",
    ],
  },
  "estoque-saida": {
    title: "Saidas de Estoque",
    desc: "Registre vendas, consumo interno e perdas.",
    icon: ArrowUpFromLine,
    features: [
      "Venda de produtos",
      "Consumo interno",
      "Registro de perdas",
      "Rastreabilidade completa",
    ],
  },
  movimentacoes: {
    title: "Transferencias Internas",
    desc: "Movimentacoes entre fazendas, armazens e talhoes.",
    icon: ArrowLeftRight,
    features: [
      "Transferencia entre locais",
      "Atualizacao automatica de saldos",
      "Historico de rastreabilidade",
      "Bloqueio de estoque negativo",
    ],
  },
  barganhas: {
    title: "Barganhas e Escambos",
    desc: "Registre trocas sem uso de dinheiro entre parceiros.",
    icon: Repeat2,
    features: [
      "Dois produtos envolvidos",
      "Quantidade de cada lado",
      "Valor estimado da operacao",
      "Movimentacoes automaticas",
    ],
  },
  "contas-pagar": {
    title: "Contas a Pagar",
    desc: "Gerencie pagamentos a fornecedores e vencimentos.",
    icon: Receipt,
    features: [
      "Fornecedor e valor",
      "Data de vencimento",
      "Categoria financeira",
      "Vinculo com compras",
    ],
  },
  "contas-receber": {
    title: "Contas a Receber",
    desc: "Acompanhe recebiveis de clientes e origens.",
    icon: CreditCard,
    features: [
      "Cliente e valor",
      "Data de vencimento",
      "Origem (venda, servico)",
      "Vinculo com vendas",
    ],
  },
  lancamentos: {
    title: "Lancamentos Financeiros",
    desc: "Pagamentos, recebimentos e conciliacao.",
    icon: BookOpen,
    features: [
      "Pagamentos realizados",
      "Recebimentos confirmados",
      "Despesas e receitas manuais",
      "Classificacao contabil",
    ],
  },
  orcamentos: {
    title: "Orcamentos e Cotacoes",
    desc: "Crie, compare e converta orcamentos em pedidos.",
    icon: Scale,
    features: [
      "Criacao de orcamentos",
      "Disparo para conveniados",
      "Comparativo de propostas",
      "Conversao em pedido",
    ],
  },
  patrimonio: {
    title: "Patrimonio e Depreciacao",
    desc: "Bens imobilizados, vida util e calculo contabil.",
    icon: TrendingUp,
    features: [
      "Cadastro de bens",
      "Vida util estimada",
      "Depreciacao automatica",
      "Relatorios tributarios",
    ],
  },
  contabilidade: {
    title: "Integracao Contabil",
    desc: "Exporte dados financeiros e classifique lancamentos.",
    icon: BookOpen,
    features: [
      "Exportacao CSV/Excel",
      "Classificacao automatica",
      "Plano de contas",
      "Receita, despesa, investimento",
    ],
  },
  documentos: {
    title: "Documentos",
    desc: "Upload e gestao de notas fiscais, contratos e guias.",
    icon: FileText,
    features: [
      "Upload PDF e imagem",
      "Nota fiscal e contrato",
      "Guia de transporte",
      "Vinculacao a movimentacoes",
    ],
  },
  relatorios: {
    title: "Relatorios e Analytics",
    desc: "Custos, margens, comparacoes e analises preditivas.",
    icon: BarChart3,
    features: [
      "Custo por cultura e safra",
      "Margem por produto",
      "Safra atual vs anterior",
      "Evolucao de custos",
    ],
  },
}

interface PlaceholderScreenProps {
  screenId: ScreenId
}

export function PlaceholderScreen({ screenId }: PlaceholderScreenProps) {
  const info = screenInfo[screenId]

  if (!info) {
    return (
      <div className="flex flex-1 items-center justify-center px-6">
        <p className="text-sm text-muted-foreground">Tela nao encontrada.</p>
      </div>
    )
  }

  const Icon = info.icon

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-5 py-6">
      {/* Icon + Title */}
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
          <Icon className="size-8 text-primary" strokeWidth={1.5} />
        </div>
        <h2 className="mt-4 text-balance text-base font-bold text-foreground">{info.title}</h2>
        <p className="mt-1.5 max-w-[260px] text-balance text-xs leading-relaxed text-muted-foreground">
          {info.desc}
        </p>
      </div>

      {/* Feature list */}
      <div className="rounded-2xl border border-border bg-card">
        <div className="border-b border-border px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Funcionalidades
          </p>
        </div>
        <div className="divide-y divide-border">
          {info.features.map((feature, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                {i + 1}
              </span>
              <span className="text-xs text-card-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Coming soon badge */}
      <div className="mt-6 flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
          <Construction className="size-4 text-muted-foreground" />
          <span className="text-xs font-semibold text-secondary-foreground">
            Em desenvolvimento
          </span>
        </div>
        <p className="max-w-[220px] text-[10px] leading-relaxed text-muted-foreground">
          Este modulo sera implementado em breve. Use o Assistente para operacoes rapidas.
        </p>
      </div>
    </div>
  )
}
