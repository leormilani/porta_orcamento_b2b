import { Injectable } from '@angular/core';
import { Produto } from '../models/produto.model';

@Injectable({
  providedIn: 'root',
})
export class CatalogoService {
  private readonly produtos: Produto[] = [
    {
      id: 'kit-boas-vindas-executivo',
      sku: 'B2B-KIT-001',
      nome: 'Kit Boas-Vindas Executivo',
      categoria: 'Kits Onboarding',
      descricaoCurta: 'Conjunto completo com caderno capa dura, garrafa térmica inox e caneta metálica personalizada.',
      descricaoCompleta:
        'Ideal para integração de novos colaboradores e eventos corporativos. Inclui caixa rígida personalizada com gravação a laser da marca da empresa.',
      quantidadeMinima: 20,
      prazoEntregaDias: 10,
      especificacoes: [
        'Garrafa térmica 500ml em aço inox parede dupla',
        'Caderno A5 capa dura com 160 páginas pautadas',
        'Caneta metálica esferográfica com gravação a laser',
        'Caixa de apresentação personalizada em papel cartão rígido',
      ],
      imagemUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'mochila-executiva-notebook',
      sku: 'B2B-TEC-002',
      nome: 'Mochila Executiva Anti-Furto para Notebook 15.6"',
      categoria: 'Tecnologia',
      descricaoCurta: 'Mochila impermeável com compartimento acolchoado para notebook e placa metálica para logo.',
      descricaoCompleta:
        'Desenvolvida para equipes corporativas e brindes de alto padrão. Possui entrada USB externa, alça carona para mala e tecido resistente à água.',
      quantidadeMinima: 15,
      prazoEntregaDias: 12,
      especificacoes: [
        'Compatível com notebooks de até 15.6 polegadas',
        'Placa frontal metálica para gravação de logotipo',
        'Tecido poliéster 900D repelente à água',
        'Costado ergonômico respirável',
      ],
      imagemUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'bloco-notas-ecologico-caneta',
      sku: 'B2B-PAP-003',
      nome: 'Bloco de Notas Ecológico com Caneta Kraft',
      categoria: 'Papelaria Executiva',
      descricaoCurta: 'Bloco espiral reciclado com folhas autoadesivas coloridas e caneta ecológica.',
      descricaoCompleta:
        'Excelente opção para convenções, treinamentos e feiras empresariais com ótimo custo-benefício e apelo sustentável.',
      quantidadeMinima: 50,
      prazoEntregaDias: 7,
      especificacoes: [
        'Capa em papel kraft 300g com impressão em silk-screen',
        '70 folhas pautadas recicladas',
        '5 blocos de marcadores autoadesivos',
        'Acompanha caneta em papelão reciclado',
      ],
      imagemUrl: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'copo-termico-corporativo-450ml',
      sku: 'B2B-BRI-004',
      nome: 'Copo Térmico Inox 450ml com Tampa',
      categoria: 'Brindes Corporativos',
      descricaoCurta: 'Copo térmico em aço inoxidável com vedação em silicone e gravação a laser.',
      descricaoCompleta:
        'Mantém bebidas quentes ou frias por horas. Acabamento fosco sofisticado e alta durabilidade da marca gravada.',
      quantidadeMinima: 30,
      prazoEntregaDias: 8,
      especificacoes: [
        'Capacidade de 450ml em aço inox 304',
        'Tampa acrílica com vedação em silicone',
        'Gravação a laser permanente de alta precisão',
        'Disponível nas cores preto fosco, azul marinho e cinza',
      ],
      imagemUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'hub-usb-c-multifuncional',
      sku: 'B2B-TEC-005',
      nome: 'Hub USB-C 5 em 1 em Alumínio',
      categoria: 'Tecnologia',
      descricaoCurta: 'Adaptador compacto em alumínio com saídas HDMI 4K, USB 3.0 e leitor de cartões.',
      descricaoCompleta:
        'Brinde tecnológico funcional para equipes híbridas e eventos de TI. Corpo em alumínio anodizado ideal para personalização.',
      quantidadeMinima: 25,
      prazoEntregaDias: 10,
      especificacoes: [
        '1 porta HDMI 4K + 2 portas USB 3.0 + SD/MicroSD',
        'Carcaça em liga de alumínio escovado',
        'Personalização via impressão UV ou laser',
        'Embalagem individual personalizada',
      ],
      imagemUrl: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'agenda-executiva-datada',
      sku: 'B2B-PAP-006',
      nome: 'Agenda Executiva Capa Sintética Premium',
      categoria: 'Papelaria Executiva',
      descricaoCurta: 'Agenda diária com acabamento em couro sintético, fita marcadora e gravação em baixo relevo.',
      descricaoCompleta:
        'Clássico corporativo para ações de relacionamento com clientes e parceiros comerciais.',
      quantidadeMinima: 40,
      prazoEntregaDias: 9,
      especificacoes: [
        'Miolo em papel off-white 70g',
        'Capa em material sintético texturizado',
        'Gravação em baixo relevo ou hot-stamping',
        'Fechamento com elástico reforçado',
      ],
      imagemUrl: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=800&q=80',
    },
  ];

  listarTodos(): Produto[] {
    return this.produtos;
  }

  buscarPorId(id: string): Produto | undefined {
    return this.produtos.find((produto) => produto.id === id);
  }

  listarCategorias(): string[] {
    return ['Todas', ...new Set(this.produtos.map((p) => p.categoria))];
  }
}
