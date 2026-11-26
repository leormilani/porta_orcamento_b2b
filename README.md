# Portal de Orçamentos B2B — Angular

Aplicação web B2B desenvolvida em **Angular** para consulta de catálogo corporativo, visualização de detalhes técnicos com regras de quantidade mínima e prazo, composição de lista de cotação com estado reativo e envio de solicitação de orçamento via formulário reativo.

> **Deploy ao vivo: https://portaorcamentob2b.vercel.app 
> **Repositório** https://github.com/leormilani/portal-orcamento-b2b

---

## Destaques Técnicos

* **Estado Reativo com Angular Signals:** Gerenciamento centralizado dos itens selecionados, quantidades mínimas, totais computados (`computed`) e contador reativo no cabeçalho (`OrcamentoService`).
* **Formulários Reativos com Validação:** Coleta de dados corporativos (`ReactiveFormsModule`, `FormBuilder` e `Validators`) com feedback visual de erros e geração de protocolo ao concluir a solicitação.
* **Arquitetura Modular por Feature & Core:** Organização clara separando modelos e serviços de domínio (`core/`) das telas da aplicação (`features/catalogo`, `features/produto-detalhe` e `features/orcamento`).
* **Roteamento Dinâmico & Renderização:** Navegação entre catálogo, página de detalhe por parâmetro (`produto/:id`) e solicitação de orçamento, com configuração de renderização configurada em `app.routes.server.ts`.
* **Layout Responsivo:** Interface limpa construída com CSS moderno (Flexbox e Grid), busca instantânea e filtros por categoria.

---

## Funcionalidades

1. **Catálogo Corporativo (`/catalogo`)**
   * Busca por nome, SKU ou descrição.
   * Filtro rápido por categoria.
   * Exibição de quantidade mínima, prazo de entrega, acesso aos detalhes e adição rápida à cotação.
2. **Detalhe do Produto (`/produto/:id`)**
   * Especificações técnicas, descrição completa, regras de pedido mínimo e prazo médio.
   * Definição de quantidade e observações de personalização antes de adicionar ao orçamento.
3. **Solicitação de Orçamento (`/orcamento`)**
   * Revisão dos itens selecionados, ajuste de quantidades, remoção individual ou limpeza da lista.
   * Formulário B2B com validação dos campos obrigatórios e confirmação com número de protocolo.

---

## Stack Utilizada

* **Framework:** Angular (Standalone Components)
* **Linguagem:** TypeScript
* **Reatividade & Estado:** Angular Signals & Reactive Forms
* **Roteamento:** Angular Router
* **Estilização:** CSS3 (Grid, Flexbox e design responsivo)

---

## Como Executar Localmente

```bash
# 1. Clone o repositório
git clone [URL_DO_REPOSITORIO]

# 2. Entre na pasta do projeto
cd portal-orcamento-b2b

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm start
```

Acesse `http://localhost:4200` no navegador. Para gerar o *build* de produção:

```bash
npx ng build
```

---

## Próximos Passos / Melhorias Futuras

* Persistência da lista de orçamento no `localStorage` com proteção para execução em SSR.
* Exportação ou resumo detalhado da cotação em formato estruturado.
* Catálogo conectado a API externa.
