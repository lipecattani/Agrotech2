export interface CrmRecord {
  id: string
  category: string
  fields: { label: string; value: string }[]
  date: string
}

export type CrmCategory = "produtos" | "colheitas" | "compras" | "vendas"

export const categoryMeta: Record<CrmCategory, { label: string; icon: string; description: string }> = {
  produtos: { label: "Produtos", icon: "package", description: "Produtos cadastrados no sistema" },
  colheitas: { label: "Colheitas", icon: "wheat", description: "Registros de colheitas realizadas" },
  compras: { label: "Compras", icon: "cart", description: "Compras de insumos e materiais" },
  vendas: { label: "Vendas", icon: "dollar", description: "Vendas realizadas" },
}

function generateProducts(): CrmRecord[] {
  const names = [
    "Soja Orgânica Premium", "Milho Safrinha", "Café Arábica Tipo 1",
    "Adubo NPK 20-10-10", "Semente de Trigo BRS 264", "Herbicida Glifosato",
    "Feijão Carioca", "Arroz Agulhinha", "Calcário Dolomítico",
    "Ureia Granulada", "Algodão Fibra Longa", "Sorgo Granífero",
    "Ração Bovina Engorda", "Sal Mineral Bovino", "Vacina Aftosa",
  ]
  const types = ["Grão", "Insumo", "Semente", "Defensivo", "Fertilizante", "Animal", "Ração"]
  const units = ["Tonelada (t)", "Saca (60kg)", "Litro (L)", "Quilograma (kg)", "Unidade"]
  const categories = ["Estoque - Produtos Agrícolas", "Insumos - Defensivos", "Insumos - Fertilizantes", "Estoque - Sementes", "Estoque - Pecuária"]

  return names.map((name, i) => ({
    id: `PRD-2024-${String(800 + i).padStart(5, "0")}`,
    category: "produtos",
    fields: [
      { label: "Nome", value: name },
      { label: "Tipo", value: types[i % types.length] },
      { label: "Unidade", value: units[i % units.length] },
      { label: "Categoria", value: categories[i % categories.length] },
    ],
    date: `${String(((i * 3) % 28) + 1).padStart(2, "0")}/02/2024`,
  }))
}

function generateColheitas(): CrmRecord[] {
  const crops = [
    "Soja - Talhão A1", "Milho - Talhão B3", "Café - Lote 7",
    "Trigo - Campo Norte", "Feijão - Área C2", "Arroz - Várzea Sul",
    "Algodão - Talhão D1", "Soja - Talhão A5", "Milho - Talhão B1",
    "Café - Lote 12", "Soja - Talhão A3", "Trigo - Campo Leste",
  ]
  const yields = ["58 sacas/ha", "120 sacas/ha", "35 sacas/ha", "45 sacas/ha", "32 sacas/ha", "80 sacas/ha"]
  const areas = ["120 ha", "85 ha", "40 ha", "200 ha", "60 ha", "150 ha"]

  return crops.map((crop, i) => ({
    id: `CLH-2024-${String(100 + i).padStart(5, "0")}`,
    category: "colheitas",
    fields: [
      { label: "Cultura/Talhão", value: crop },
      { label: "Produtividade", value: yields[i % yields.length] },
      { label: "Área", value: areas[i % areas.length] },
      { label: "Qualidade", value: i % 3 === 0 ? "Tipo 1" : i % 3 === 1 ? "Tipo 2" : "Padrão" },
    ],
    date: `${String(((i * 5) % 28) + 1).padStart(2, "0")}/03/2024`,
  }))
}

function generateCompras(): CrmRecord[] {
  const items = [
    "Adubo NPK 20-10-10 - 50t", "Herbicida Glifosato - 200L",
    "Semente Soja TMG 2385 - 100sc", "Calcário Dolomítico - 80t",
    "Diesel S10 - 5000L", "Ureia Granulada - 30t",
    "Fungicida Opera Ultra - 100L", "Semente Milho AG 9045 - 50sc",
    "Óleo Lubrificante - 200L", "Peças Colheitadeira - Kit",
  ]
  const suppliers = ["AgroSupply Ltda", "Fertiliza Brasil SA", "SementesTop", "MineralCo", "Petrobras", "NutriFert"]
  const values = ["R$ 45.000,00", "R$ 12.800,00", "R$ 78.500,00", "R$ 22.400,00", "R$ 35.600,00", "R$ 18.900,00"]

  return items.map((item, i) => ({
    id: `CMP-2024-${String(200 + i).padStart(5, "0")}`,
    category: "compras",
    fields: [
      { label: "Item", value: item },
      { label: "Fornecedor", value: suppliers[i % suppliers.length] },
      { label: "Valor", value: values[i % values.length] },
      { label: "Status", value: i % 4 === 0 ? "Pendente" : "Pago" },
    ],
    date: `${String(((i * 4) % 28) + 1).padStart(2, "0")}/01/2024`,
  }))
}

function generateVendas(): CrmRecord[] {
  const items = [
    "Soja Grão - 500 sacas", "Milho Grão - 800 sacas",
    "Café Beneficiado - 200 sacas", "Feijão Carioca - 150 sacas",
    "Algodão Pluma - 50 fardos", "Trigo Grão - 300 sacas",
    "Arroz Beneficiado - 400 sacas", "Soja Grão - 1000 sacas",
    "Milho Grão - 600 sacas", "Café Cereja - 100 sacas",
    "Soja Grão - 750 sacas",
  ]
  const buyers = ["Cargill Brasil", "Bunge Alimentos", "ADM do Brasil", "Louis Dreyfus", "Coamo Cooperativa", "Cocamar"]
  const values = ["R$ 87.500,00", "R$ 52.800,00", "R$ 168.000,00", "R$ 43.500,00", "R$ 95.000,00", "R$ 61.200,00"]

  return items.map((item, i) => ({
    id: `VND-2024-${String(300 + i).padStart(5, "0")}`,
    category: "vendas",
    fields: [
      { label: "Item", value: item },
      { label: "Comprador", value: buyers[i % buyers.length] },
      { label: "Valor", value: values[i % values.length] },
      { label: "Status", value: i % 3 === 0 ? "A Receber" : "Recebido" },
    ],
    date: `${String(((i * 3) % 28) + 1).padStart(2, "0")}/02/2024`,
  }))
}

export function getRecords(category: CrmCategory): CrmRecord[] {
  switch (category) {
    case "produtos": return generateProducts()
    case "colheitas": return generateColheitas()
    case "compras": return generateCompras()
    case "vendas": return generateVendas()
  }
}
