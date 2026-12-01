const pizzas = [
  {
    id: 1,
    nome: "Margherita",
    sabores: "Molho de tomate, muçarela, manjericão fresco e azeite",
    preco: 49.9,
    foto: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    nome: "Calabresa",
    sabores: "Molho de tomate, muçarela, calabresa fatiada e cebola roxa",
    preco: 52.0,
    foto: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    nome: "Quatro Queijos",
    sabores: "Muçarela, provolone, parmesão e gorgonzola",
    preco: 58.5,
    foto: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    nome: "Portuguesa",
    sabores: "Muçarela, presunto, ovo cozido, cebola, ervilha e azeitona",
    preco: 56.0,
    foto: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    nome: "Pepperoni",
    sabores: "Molho de tomate, muçarela e fatias crocantes de pepperoni",
    preco: 59.9,
    foto: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&auto=format&fit=crop"
  }
];

const cardapio = document.getElementById("cardapio");
const itensCarrinhoEl = document.getElementById("itens-carrinho");
const totalCarrinhoEl = document.getElementById("total-carrinho");


const carrinho = [];

const formatarMoeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function adicionarAoCarrinho(pizza) {
  const itemExistente = carrinho.find((item) => item.pizza.id === pizza.id);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({ pizza, quantidade: 1 });
  }

  renderizarCarrinho();
}

function renderizarCarrinho() {
  itensCarrinhoEl.innerHTML = "";

  if (carrinho.length === 0) {
    itensCarrinhoEl.textContent = "Seu carrinho está vazio.";
    totalCarrinhoEl.textContent = formatarMoeda(0);
    return;
  }

  let total = 0;

  carrinho.forEach((item) => {
    const subtotal = item.pizza.preco * item.quantidade;
    total += subtotal;

    const linha = document.createElement("li");
    linha.textContent = `${item.quantidade}x ${item.pizza.nome} — ${formatarMoeda(subtotal)}`;
    itensCarrinhoEl.appendChild(linha);
  });

  totalCarrinhoEl.textContent = formatarMoeda(total);
}

function renderizarPizzas(lista) {
  cardapio.innerHTML = "";

  lista.forEach((pizza) => {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.src = pizza.foto;
    img.alt = `Pizza ${pizza.nome}`;
    img.loading = "lazy";
    img.onerror = () => {
      img.alt = `Imagem indisponível para Pizza ${pizza.nome}`;
    };

    const corpo = document.createElement("div");
    corpo.className = "card-corpo";

    const nome = document.createElement("h2");
    nome.className = "card-nome";
    nome.textContent = pizza.nome;

    const sabores = document.createElement("p");
    sabores.className = "card-sabores";
    sabores.textContent = pizza.sabores;

    const botaoPreco = document.createElement("button");
    botaoPreco.type = "button";
    botaoPreco.className = "btn-preco";
    botaoPreco.textContent = `${formatarMoeda(pizza.preco)} + Carrinho`;
    botaoPreco.addEventListener("click", () => adicionarAoCarrinho(pizza));

    corpo.append(nome, sabores, botaoPreco);
    card.append(img, corpo);
    cardapio.appendChild(card);
  });
}

renderizarPizzas(pizzas);
renderizarCarrinho();