console.log("🚀 Economiza Delivery: Script carregado na página com sucesso!");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log("📥 Mensagem recebida do Popup:", request);

  if (request.acao === "capturar_carrinho") {
    console.log("🕵️ Iniciando varredura do carrinho...");
    
    const url = window.location.hostname;
    let nomeLoja = "Restaurante Desconhecido";
    let valorTotal = 0;

    try {
      // Tentando pegar a loja
      const h1 = document.querySelector("h1");
      if (h1) {
        nomeLoja = h1.innerText.trim();
        console.log("🏪 Loja encontrada:", nomeLoja);
      } else {
        console.log("⚠️ H1 da loja não encontrado.");
      }

      // Tentando pegar o preço
      let textoPreco = "";
      const footerFixo = document.querySelector(".restaurant-cart-footer__fixed");
      
      if (footerFixo) {
        console.log("🎯 Rodapé do carrinho encontrado!");
        const match = footerFixo.innerText.match(/R\$\s*(\d+[\.,]\d{2})/);
        if (match) textoPreco = match[1];
      }

      if (!textoPreco) {
        console.log("⚠️ Rodapé não encontrado, buscando por spans com R$...");
        const spansComPreco = Array.from(document.querySelectorAll("span"))
                                   .filter(span => span.innerText.includes("R$"));
        
        if (spansComPreco.length > 0) {
          const ultimoSpan = spansComPreco[spansComPreco.length - 1];
          console.log("🎯 Último span com preço encontrado:", ultimoSpan.innerText);
          const match = ultimoSpan.innerText.match(/R\$\s*(\d+[\.,]\d{2})/);
          if (match) textoPreco = match[1];
        }
      }

      if (textoPreco) {
        valorTotal = parseFloat(textoPreco.replace(".", "").replace(",", "."));
        console.log("💰 Preço final convertido:", valorTotal);
      } else {
        console.log("❌ Nenhum preço pôde ser extraído da tela.");
      }

      const resposta = { 
        sucesso: true, 
        plataforma: url, 
        loja: nomeLoja, 
        total: valorTotal 
      };

      console.log("📤 Enviando resposta de volta para o Popup:", resposta);
      sendResponse(resposta);

    } catch (erro) {
      console.error("❌ Erro fatal ao varrer o HTML:", erro);
      sendResponse({ sucesso: false });
    }
  }
  
  return true; 
});