import { Injectable, computed, signal } from '@angular/core';
import { ItemOrcamento, Produto } from '../models/produto.model';

@Injectable({
  providedIn: 'root',
})
export class OrcamentoService {
  // Signal privado que guarda a lista reativa de itens selecionados
  private readonly itensSignal = signal<ItemOrcamento[]>([]);

  // Exposição apenas de leitura para os componentes
  readonly itens = this.itensSignal.asReadonly();

  // Signals computados que atualizam automaticamente quando a lista muda
  readonly totalTiposProdutos = computed(() => this.itensSignal().length);
  readonly totalUnidades = computed(() =>
    this.itensSignal().reduce((acumulador, item) => acumulador + item.quantidade, 0)
  );

  adicionarItem(produto: Produto, quantidade?: number, observacao = ''): void {
    const qtdInicial = quantidade && quantidade >= produto.quantidadeMinima
      ? quantidade
      : produto.quantidadeMinima;

    this.itensSignal.update((listaAtual) => {
      const indiceExistente = listaAtual.findIndex((i) => i.produto.id === produto.id);

      if (indiceExistente > -1) {
        const novaLista = [...listaAtual];
        novaLista[indiceExistente] = {
          ...novaLista[indiceExistente],
          quantidade: novaLista[indiceExistente].quantidade + qtdInicial,
          observacao: observacao || novaLista[indiceExistente].observacao,
        };
        return novaLista;
      }

      return [...listaAtual, { produto, quantidade: qtdInicial, observacao }];
    });
  }

  atualizarQuantidade(produtoId: string, novaQuantidade: number): void {
    this.itensSignal.update((listaAtual) =>
      listaAtual.map((item) => {
        if (item.produto.id !== produtoId) return item;
        const quantidadeValida = Math.max(item.produto.quantidadeMinima, novaQuantidade);
        return { ...item, quantidade: quantidadeValida };
      })
    );
  }

  removerItem(produtoId: string): void {
    this.itensSignal.update((listaAtual) =>
      listaAtual.filter((item) => item.produto.id !== produtoId)
    );
  }

  limparOrcamento(): void {
    this.itensSignal.set([]);
  }
}
