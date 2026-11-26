import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogoService } from '../../core/services/catalogo.service';
import { OrcamentoService } from '../../core/services/orcamento.service';
import { Produto } from '../../core/models/produto.model';

@Component({
  selector: 'app-catalogo',
  imports: [RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  private readonly catalogoService = inject(CatalogoService);
  private readonly orcamentoService = inject(OrcamentoService);

  readonly produtos = this.catalogoService.listarTodos();
  readonly categorias = this.catalogoService.listarCategorias();

  readonly termoBusca = signal('');
  readonly categoriaSelecionada = signal('Todas');
  readonly feedbackId = signal<string | null>(null);

  readonly produtosFiltrados = computed(() => {
    const termo = this.termoBusca().trim().toLowerCase();
    const categoria = this.categoriaSelecionada();

    return this.produtos.filter((produto) => {
      const bateCategoria = categoria === 'Todas' || produto.categoria === categoria;
      const bateTexto =
        !termo ||
        produto.nome.toLowerCase().includes(termo) ||
        produto.sku.toLowerCase().includes(termo) ||
        produto.descricaoCurta.toLowerCase().includes(termo);

      return bateCategoria && bateTexto;
    });
  });

  adicionarMinimo(produto: Produto): void {
    this.orcamentoService.adicionarItem(produto, produto.quantidadeMinima);
    this.feedbackId.set(produto.id);
    setTimeout(() => {
      if (this.feedbackId() === produto.id) {
        this.feedbackId.set(null);
      }
    }, 1500);
  }
}
