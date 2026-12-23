# FakeStore Frontend

Aplicação web de e-commerce desenvolvida em **React**, utilizando **PrimeReact** e **PrimeFlex** para construção de interfaces responsivas, padronizadas e modulares. O projeto consome dados da Fake Store API integrados à persistência local (`localStorage`) para gerenciamento de catálogo de produtos.


## Tecnologias Utilizadas

- **React** (Hooks, Context API) + **Vite** 
- **React Router DOM** (Navegação e rotas dinâmicas)
- **PrimeReact** (`Card`, `Carousel`, `DataView`, `Rating`, `Button`, `Tag`)
- **PrimeFlex** & **PrimeIcons** (Sistema de grid, utilitários CSS e ícones)
- **Axios / Fetch API** (Integração com serviços externos)
- **LocalStorage** (Persistência de produtos cadastrados localmente)


# 2 - Estrutura do Projeto

```text
src/
├── components/
│   ├── home/
│   │   ├── CarouselBanner.jsx       # Banner rotativo principal com controle de estado
│   │   ├── FeaturedCollections.jsx  # Cards de coleções em destaque
│   │   ├── CategoryIcons.jsx        # Atalhos visuais por categoria
│   │   ├── TrendingProducts.jsx     # Vitrine de produtos em alta
│   │   └── SpecialOffer.jsx         # Seção de oferta especial
│   ├── ProductCard.jsx              # Card de produto (imagem, nome, avaliação e preço/desconto)
│   └── ProductListing.jsx           # Grid responsivo com paginação via DataView
├── contexts/
│   └── ProductContext.jsx           # Gerenciamento global de estado (API + localStorage)
├── pages/
│   └── Home.jsx                     # Página inicial orquestrando as seções modulares
└── services/
    └── index.js                     # Configuração do cliente HTTP (API)
```

---

## 3 - Funcionalidades Implementadas

- **Página Inicial Modular (`Home`):** Organização por seções independentes alimentadas dinamicamente pelo contexto global de produtos.
- **Carrossel Dinâmico (`CarouselBanner`):** Exibição automática dos destaques da loja com navegação controlada por estado.
- **Vitrine de Produtos (`ProductListing` & `ProductCard`):** Listagem responsiva em grid com exibição limpa de imagem, título, avaliação por estrelas (`Rating`), cálculo automático de preço promocional e redirecionamento para detalhes (`/produto/:id`).
- **Gerenciamento de Estado Global (`ProductContext`):** Sincronização automática entre produtos obtidos via API e novos itens cadastrados e persistidos no `localStorage`.

## 4 - Arquitetura e Eficiência de Layout

O projeto foi estruturado priorizando a manutenibilidade e a experiência do usuário:

* **Reaproveitamento de Layout (`PageLayout`):** Utiliza o padrão de layout compartilhado com `<Outlet />` do React Router, mantendo o `Header` e o `Footer` fixos e evitando re-renderizações desnecessárias durante a navegação entre páginas.
* **Componentização Reutilizável:** Criação de componentes modulares e configuráveis via props, como `<Gallery />` (usado tanto para o banner principal quanto para a vitrine de coleções em destaque), `<ProductCard />`, `<ProductListing />` e `<FooterInfo />`.
* **Sistema de Roteamento e Tratamento de Erros:**
  * Rotas principais configuradas (`/`, `/produtos`, `/produto/:id/:nome`).
  * **Tratamento de Rotas Inexistentes (`*`):** Redirecionamento automático para uma página amigável de *Not Found* (`404`) com opção de retorno rápido à página inicial.
  * **Tratamento de Funcionalidades Futuras (`/em-construcao`):** Ações como busca, cadastro, login e links institucionais redirecionam para uma tela informativa de *Serviço em Construção*, garantindo que o usuário nunca encontre links quebrados durante a navegação.

## 5 - Como Executar o Projeto Localmente

1. **Baixe e salve repositório:**
   ```bash
   git clone
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd projeto_Loja_digital
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. Acesse no navegador o endereço : `http://localhost:5173`.



---


## 6 - Próximos Passos (Roadmap)

As seguintes funcionalidades estão planejadas para implementação nas próximas etapas do desenvolvimento:

* [ ] Implementação funcional do **Filtro de Busca** na barra superior e filtros por categoria/preço na listagem de produtos.
* [ ] Desenvolvimento das telas e fluxos de **Cadastro e Autenticação (Login)**.
* [ ] Implementação da página completa de **Detalhes do Produto** com galeria interativa e seleção de variações.
* [ ] Funcionalidade de **Carrinho de Compras** (adicionar, remover e calcular subtotal).

---

## Documentação Detalhada

Para um entendimento completos da interação, acesse a documentação específicos do projeto:

* [Documentação do frontend](./documentacao-frontend-digital-store.pdf) — Guia passo a passo da organização e arquitetura da aplicação.
