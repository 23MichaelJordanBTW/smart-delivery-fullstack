document.addEventListener("DOMContentLoaded", () => {
  const btnBuscar = document.getElementById("btn-buscar");
  const campoBusca = document.getElementById("campo-busca");
  const campoNumero = document.getElementById("campo-numero");
  const statusDiv = document.getElementById("status");
  const areaResultado = document.getElementById("area-resultado");

  btnBuscar.addEventListener("click", async () => {
    const termoBusca = campoBusca.value.trim();
    const numeroCasa = campoNumero.value.trim();

    if (!termoBusca) {
      statusDiv.innerHTML = "<span style='color:red;'>Digite algo para buscar!</span>";
      return;
    }

    statusDiv.innerHTML = "Calculando taxas malucas... 🚀";
    areaResultado.style.display = "none";

    try {
      // 🌐 Enviamos a comida E o número da casa para a API
      const url = `http://localhost:3000/buscar?item=${termoBusca}&numero=${numeroCasa}`;
      const resposta = await fetch(url);
      const dados = await resposta.json();

      statusDiv.innerHTML = ""; 

      if (dados.length === 0) {
        statusDiv.innerHTML = "<span>Nenhum prato encontrado!</span>";
        return;
      }

      let maisBarato = dados[0];
      let htmlResultados = "";

      dados.forEach(item => {
        let classeCor = "item-lista";
        if (item.plataforma === "iFood") classeCor += " destaque-ifood";
        if (item.plataforma === "Rappi") classeCor += " destaque-rappi";
        if (item.plataforma === "Keeta") classeCor += " destaque-keeta";

        htmlResultados += `
          <div class="${classeCor}">
            <strong>${item.restaurante}</strong> no ${item.plataforma}<br>
            ${item.prato} <br>
            <strong>Total: R$ ${item.precoFinal.toFixed(2).replace('.', ',')}</strong>
            <div class="detalhe-taxa">
              (Comida: R$ ${item.preco.toFixed(2).replace('.', ',')} + Frete: R$ ${item.taxa.toFixed(2).replace('.', ',')})
            </div>
          </div>
        `;
        
        if (item.precoFinal < maisBarato.precoFinal) {
          maisBarato = item;
        }
      });

      htmlResultados += `
        <div class="vencedor">
          🏆 <strong>Melhor Opção: ${maisBarato.plataforma}</strong><br> 
          Total a pagar: R$ ${maisBarato.precoFinal.toFixed(2).replace('.', ',')}
        </div>
      `;

      areaResultado.innerHTML = htmlResultados;
      areaResultado.style.display = "block";

    } catch (erro) {
      statusDiv.innerHTML = "<span style='color:red;'>Erro ao conectar com o Servidor.</span>";
      console.error(erro);
    }
  });
});