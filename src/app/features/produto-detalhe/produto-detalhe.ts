import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogoService } from '../../core/services/catalogo.service';
import { OrcamentoService } from '../../core/services/orcamento.service';

@Component({
  selector: 'app-produto-detalhe',
  imports: [RouterLink],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css',
})
export class ProdutoDetalhe {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly catalogoService = inject(CatalogoService);
  private readonly orcamentoService = inject(OrcamentoService);

  readonly produto = computed(() => {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    return this.catalogoService.buscarPorId(id);
  });

  readonly quantidade = signal<number>(1);
  readonly observacao = signal<string>('');
  readonly adicionado = signal<boolean>(false);

  constructor() {
    const prod = this.produto();
    if (prod) {
      this.quantidade.set(prod.quantidadeMinima);
    }
  }

  adicionarAoOrcamento(): void {
    const prod = this.produto();
    if (!prod) return;

    this.orcamentoService.adicionarItem(prod, this.quantidade(), this.observacao().trim());
    this.adicionado.set(true);
  }

  irParaOrcamento(): void {
    this.router.navigate(['/orcamento']);
  }
}
