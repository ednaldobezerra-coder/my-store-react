# Minha Loja React

Projeto acadêmico desenvolvido em React para demonstrar controle de estado, renderização com componentes e rotas, tratamento de eventos, validação e autenticação de usuários com API externa.

## Objetivo

Desenvolver uma aplicação React que atenda aos requisitos da disciplina, demonstrando na prática:

- uso de `useState`
- uso de `useEffect`
- renderização com componentes e rotas
- controle de eventos e mudança de dados
- validação de formulário
- autenticação com API externa
- proteção de rotas
- interceptor para autenticação

## Tecnologias utilizadas

- React
- Vite
- TypeScript
- React Router DOM
- Axios
- CSS Modules
- Context API
- DummyJSON API

## Funcionalidades

- tela de login
- autenticação com API externa
- persistência de sessão
- rotas protegidas
- interceptor com Axios
- listagem de produtos
- busca por texto
- filtro por categoria
- visualização de detalhes do produto
- carrinho com armazenamento local
- página 404 personalizada

## Estrutura do projeto

```text
src/
  components/
    layout/
    products/
  context/
  hooks/
  pages/
    login/
    products/
    product-details/
    cart/
    not-found/
  routes/
  services/
  types/
  utils/