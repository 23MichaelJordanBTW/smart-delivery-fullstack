const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 🗄️ Banco de Dados
const bancoDeDados = [
  { restaurante: "McDonald's", prato: "Combo Big Mac", preco: 38.90, plataforma: "iFood" },
  { restaurante: "McDonald's", prato: "Combo Big Mac", preco: 35.00, plataforma: "Rappi" },
  { restaurante: "Burger King", prato: "Combo Whopper Duplo", preco: 39.90, plataforma: "iFood" },
  { restaurante: "Burger King", prato: "Combo Whopper Duplo", preco: 37.50, plataforma: "Keeta" },
  { restaurante: "Subway - Itamarati", prato: "Sanduíche Frango Teriyaki 30cm", preco: 32.00, plataforma: "iFood" },
  { restaurante: "Pizzaria Bela Napoli", prato: "Pizza de Calabresa (Grande)", preco: 55.00, plataforma: "iFood" },
  { restaurante: "Pizzaria Bela Napoli", prato: "Pizza de Calabresa (Grande)", preco: 50.00, plataforma: "Rappi" },
  { restaurante: "Sodiê Doces", prato: "Bolo de Morango (Fatia)", preco: 22.50, plataforma: "iFood" },
  { restaurante: "Marmitas & Cia", prato: "Marmita Fitness Frango com Batata Doce", preco: 25.00, plataforma: "iFood" }
];

// 🛠️ Função Ninja: Limpa acentos e caracteres especiais
function formatarTexto(texto) {
  return texto
    .normalize("NFD") // Separa o acento da letra (ex: "ê" vira "e" + "^")
    .replace(/[\u0300-\u036f]/g, "") // Apaga os acentos soltos
    .replace(/[']/g, "") // Apaga o apóstrofo (para o McDonald's)
    .toLowerCase(); // Joga tudo para minúsculo
}

app.get('/buscar', (req, res) => {
  const termoBuscado = req.query.item; 
  const numeroCasa = req.query.numero;
  const taxaEntrega = numeroCasa ? parseFloat(numeroCasa) : 5.00;

  if (!termoBuscado) {
    return res.status(400).json({ erro: "Por favor, envie o item que deseja buscar." });
  }

  // Passamos o texto que o usuário digitou na nossa função limpadora
  const termoLimpo = formatarTexto(termoBuscado);

  const resultadosIniciais = bancoDeDados.filter(comida => {
    // Também limpamos os textos do banco de dados na hora de comparar
    const pratoLimpo = formatarTexto(comida.prato);
    const restauranteLimpo = formatarTexto(comida.restaurante);

    return pratoLimpo.includes(termoLimpo) || restauranteLimpo.includes(termoLimpo);
  });

  const resultadosComTaxa = resultadosIniciais.map(item => {
    return {
      ...item,
      taxa: taxaEntrega,
      precoFinal: item.preco + taxaEntrega
    };
  });

  res.json(resultadosComTaxa);
});

app.listen(3000, () => {
  console.log("✅ Backend no ar! Servidor escutando na porta http://localhost:3000");
});