# 🍔 Smart Delivery Checker (Full-Stack MVP)

Este projeto é a evolução arquitetural de uma ferramenta de comparação de preços para delivery. Após esbarrar na falta de APIs públicas (Open APIs) dos grandes players do mercado, escalei a aplicação de uma simples prova de conceito no Frontend para uma arquitetura Client-Server completa (Full-Stack), construindo minha própria infraestrutura de dados.

## 🧠 Sobre o Desenvolvimento e Stack
Minha base acadêmica e de desenvolvimento é mais voltada para **Java** e **Python**. No entanto, para construir este ecossistema web de forma ágil e coesa, optei por utilizar o **Node.js**. 

Para acelerar minha curva de aprendizado com o framework Express e a sintaxe do JavaScript moderno no backend, utilizei **Inteligência Artificial como ferramenta de Pair Programming**. Essa abordagem me permitiu adaptar minha lógica de programação orientada a objetos para o paradigma assíncrono do JS em tempo recorde, entregando uma solução funcional, limpa e otimizada.

## 🚀 Arquitetura do Sistema e Funcionalidades

O sistema foi dividido em dois microsserviços principais que se comunicam via requisições HTTP assíncronas:

1. **Backend (API REST com Node.js):** - Servidor construído com Express.js rodando localmente. 
   - Atua como motor de busca, filtrando um banco de dados em memória (Mock) baseado nos parâmetros de busca (Query Params).
   - **Engenharia de Dados (Normalização):** Implementação de higienização de strings via Regex e `normalize("NFD")` para tolerância a erros de digitação (ignora acentos e apóstrofos em buscas como "sodie" ou "mcdonalds").
   - **Easter Egg Matemático:** Um algoritmo dinâmico de precificação (a taxa de entrega é calculada com base no número da residência informado pelo usuário).

2. **Frontend (Extensão de Navegador):** - Interface limpa e responsiva desenvolvida em HTML/CSS/JS. 
   - Captura os inputs do usuário e consome a API através do método `fetch()`.
   - Renderiza os dados dinamicamente, calculando e destacando visualmente a plataforma mais barata para o usuário.

## 🛠️ Tecnologias Utilizadas
* **Backend:** Node.js, Express.js, CORS, Expressões Regulares (Regex).
* **Frontend:** JavaScript Vanilla, Chrome Extensions API (Manifest V3), HTML5, CSS3.
* **Comunicação e Padrões:** REST API, JSON, Promises/Async Await.

## ⚙️ Como testar localmente

**1. Rodando a API (Backend):**
- Pelo terminal, acesse a pasta `api-delivery`.
- **Importante:** A pasta `node_modules` não é versionada no repositório por boas práticas. Para baixar as dependências do projeto (como o Express e o CORS), execute o comando:
  ```bash
  npm install
