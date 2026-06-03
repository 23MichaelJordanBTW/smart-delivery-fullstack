# 🍔 Smart Delivery Checker (Extensão para Chrome)

Uma extensão de navegador desenvolvida para resolver o problema da fragmentação de preços em aplicativos de delivery. O projeto permite que o usuário salve o estado de um carrinho em uma plataforma (ex: iFood) e compare o valor total com outra plataforma (ex: Rappi ou Keeta) de forma fluida.

## 🚀 O Desafio Técnico e a Solução

Inicialmente, a ideia do projeto era integrar via API diretamente com os aplicativos de delivery para buscar e montar carrinhos de forma automatizada. 

Porém, durante a fase de pesquisa e arquitetura, identifiquei que plataformas de delivery não disponibilizam APIs públicas (Open APIs) por questões de segurança e proteção de dados, além de utilizarem firewalls rigorosos contra *Web Scraping* automatizado via servidores.

**A Solução Alternativa (Frontend Architecture):**
Para contornar essa limitação sem ferir as políticas das plataformas, pivotei a arquitetura para uma abordagem de **Automação de Interface (Injeção de Content Scripts)**. 

A extensão atua como um "espião" passivo: ela roda no navegador do usuário (aproveitando a sessão já autenticada dele), faz a leitura do DOM (Document Object Model) no momento do checkout e utiliza o `chrome.storage.local` para transitar os dados do carrinho entre diferentes abas e domínios.

## 🛠️ Tecnologias Utilizadas
* **JavaScript (Vanilla):** Lógica de injeção e comunicação assíncrona (`chrome.runtime.sendMessage`).
* **Chrome Extensions API (Manifest V3):** Gerenciamento de permissões, `storage` e `activeTab`.
* **HTML5 & CSS3:** Interface do popup e feedback visual dinâmico.
* **Regex & DOM Manipulation:** Extração de valores financeiros diretamente das classes dinâmicas geradas pelos frameworks (React/Next.js) dos aplicativos.

## ⚙️ Como rodar o projeto localmente
1. Clone este repositório.
2. Abra o Google Chrome e acesse `chrome://extensions/`.
3. Ative o "Modo do desenvolvedor" no canto superior direito.
4. Clique em "Carregar sem compactação" e selecione a pasta do projeto.
5. Acesse seu app de delivery favorito web, monte um carrinho e clique na extensão!

---
*Desenvolvido com foco em resolução de problemas reais e arquitetura de extensões web.*