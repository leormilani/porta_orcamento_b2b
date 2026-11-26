import { Routes } from '@angular/router';
import { Catalogo } from './features/catalogo/catalogo';
import { ProdutoDetalhe } from './features/produto-detalhe/produto-detalhe';
import { Orcamento } from './features/orcamento/orcamento';

export const routes: Routes = [
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo B2B | Portal de Orçamentos' },
  { path: 'produto/:id', component: ProdutoDetalhe, title: 'Detalhe do Produto | Portal B2B' },
  { path: 'orcamento', component: Orcamento, title: 'Solicitar Orçamento | Portal B2B' },
  { path: '**', redirectTo: 'catalogo' },
];
