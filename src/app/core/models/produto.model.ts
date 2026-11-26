export interface Produto {
  id: string;
  sku: string;
  nome: string;
  categoria: 'Brindes Corporativos' | 'Kits Onboarding' | 'Papelaria Executiva' | 'Tecnologia';
  descricaoCurta: string;
  descricaoCompleta: string;
  quantidadeMinima: number;
  prazoEntregaDias: number;
  especificacoes: string[];
  imagemUrl: string;
}

export interface ItemOrcamento {
  produto: Produto;
  quantidade: number;
  observacao?: string;
}
