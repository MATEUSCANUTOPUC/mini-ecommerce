// ── B.1. Base de dados (JSON) ──────────────────────────────────────────────
const data = {
  produtos: [
    {
      id: 1,
      nome: "iPhone 15 Pro",
      preco: 8999.90,
      categoria: "Celulares",
      imagem: "https://picsum.photos/seed/iphone/400/300",
      descricao: "Smartphone Apple com chip A17 Pro, câmera de 48 MP e tela Super Retina XDR de 6,1\".",
      emEstoque: true
    },
    {
      id: 2,
      nome: "Samsung Galaxy S24",
      preco: 5499.00,
      categoria: "Celulares",
      imagem: "https://picsum.photos/seed/samsung/400/300",
      descricao: "Android com processador Snapdragon 8 Gen 3, bateria de 4000 mAh e câmera tripla.",
      emEstoque: true
    },
    {
      id: 3,
      nome: "MacBook Air M3",
      preco: 12499.90,
      categoria: "Notebooks",
      imagem: "https://picsum.photos/seed/macbook/400/300",
      descricao: "Notebook ultrafino com chip Apple M3, 16 GB RAM, SSD de 512 GB e até 18h de bateria.",
      emEstoque: true
    },
    {
      id: 4,
      nome: "Dell XPS 15",
      preco: 9799.00,
      categoria: "Notebooks",
      imagem: "https://picsum.photos/seed/dell/400/300",
      descricao: "Notebook premium com Intel Core i7, tela OLED 4K, 32 GB RAM e placa NVIDIA RTX 4060.",
      emEstoque: false
    },
    {
      id: 5,
      nome: "AirPods Pro 2",
      preco: 2199.00,
      categoria: "Acessórios",
      imagem: "https://picsum.photos/seed/airpods/400/300",
      descricao: "Fone sem fio com cancelamento ativo de ruído, chip H2 e até 30h de bateria com o estojo.",
      emEstoque: true
    },
    {
      id: 6,
      nome: "Teclado Mecânico Keychron K2",
      preco: 649.90,
      categoria: "Acessórios",
      imagem: "https://picsum.photos/seed/keyboard/400/300",
      descricao: "Teclado mecânico compacto 75%, switches Gateron Red, retroiluminação RGB e modo sem fio.",
      emEstoque: true
    },
    {
      id: 7,
      nome: "PlayStation 5",
      preco: 3999.00,
      categoria: "Games",
      imagem: "https://picsum.photos/seed/ps5/400/300",
      descricao: "Console Sony com SSD ultrarrápido, suporte a 4K/120fps, ray tracing e controle DualSense.",
      emEstoque: false
    },
    {
      id: 8,
      nome: "Xbox Series X",
      preco: 3799.00,
      categoria: "Games",
      imagem: "https://picsum.photos/seed/xbox/400/300",
      descricao: "Console Microsoft com 1 TB SSD, 4K nativo, Quick Resume e acesso ao Game Pass.",
      emEstoque: true
    },
    {
      id: 9,
      nome: "Monitor LG UltraWide 34\"",
      preco: 3299.00,
      categoria: "Acessórios",
      imagem: "https://picsum.photos/seed/monitor/400/300",
      descricao: "Monitor curvo ultrawide 34\", resolução WQHD, 144 Hz, painel IPS com HDR10.",
      emEstoque: true
    }
  ]
};

// ── B.2. Seleção de elementos (DOM) ───────────────────────────────────────
const productList    = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const searchInput    = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender      = document.getElementById("btnRender");

// ── B.3. Funções obrigatórias ─────────────────────────────────────────────

function formatPrice(preco) {
  return "R$ " + preco.toFixed(2).replace(".", ",");
}

function createProductCard(produto) {
  const card = document.createElement("div");
  card.setAttribute("data-id", produto.id);
  card.setAttribute("data-categoria", produto.categoria);
  card.classList.add("card");

  // Estilo mínimo via style (obrigatório)
  card.style.padding = "0";

  const img = document.createElement("img");
  img.setAttribute("src", produto.imagem);
  img.setAttribute("alt", produto.nome);

  const body = document.createElement("div");
  body.classList.add("card-body");

  const categoria = document.createElement("span");
  categoria.classList.add("card-category");
  categoria.innerHTML = produto.categoria;

  const titulo = document.createElement("h2");
  titulo.classList.add("card-title");
  titulo.innerHTML = produto.nome;

  const preco = document.createElement("div");
  preco.classList.add("card-price");
  preco.innerHTML = formatPrice(produto.preco);

  const estoque = document.createElement("div");
  estoque.classList.add("card-stock");
  if (produto.emEstoque) {
    estoque.classList.add("in");
    estoque.innerHTML = "● Em estoque";
  } else {
    estoque.classList.add("out");
    estoque.innerHTML = "● Fora de estoque";
  }

  body.appendChild(categoria);
  body.appendChild(titulo);
  body.appendChild(preco);
  body.appendChild(estoque);

  const actions = document.createElement("div");
  actions.classList.add("card-actions");

  const btnDetalhe = document.createElement("button");
  btnDetalhe.classList.add("btn-detail");
  btnDetalhe.innerHTML = "Ver detalhes";
  btnDetalhe.addEventListener("click", function () {
    showProductDetails(produto);
  });

  const btnDestaque = document.createElement("button");
  btnDestaque.classList.add("btn-highlight");
  btnDestaque.innerHTML = "Destacar";
  btnDestaque.addEventListener("click", function () {
    card.classList.toggle("highlight");
  });

  actions.appendChild(btnDetalhe);
  actions.appendChild(btnDestaque);

  card.appendChild(img);
  card.appendChild(body);
  card.appendChild(actions);

  return card;
}

function renderProducts(produtos) {
  productList.innerHTML = "";

  if (produtos.length === 0) {
    const empty = document.createElement("div");
    empty.classList.add("empty-state");
    empty.innerHTML = "Nenhum produto encontrado.";
    productList.appendChild(empty);
    return;
  }

  produtos.forEach(function (produto) {
    const card = createProductCard(produto);
    productList.appendChild(card);
  });

  // B.5. Uso obrigatório de querySelectorAll após renderizar
  const allCards = document.querySelectorAll(".card");
  allCards.forEach(function (card) {
    console.log("Card renderizado — data-id:", card.getAttribute("data-id"));
  });
}

function renderCategories() {
  const categorias = ["Todas"];

  data.produtos.forEach(function (produto) {
    if (!categorias.includes(produto.categoria)) {
      categorias.push(produto.categoria);
    }
  });

  categorySelect.innerHTML = "";

  categorias.forEach(function (cat) {
    const option = document.createElement("option");
    option.setAttribute("value", cat);
    option.innerHTML = cat;
    categorySelect.appendChild(option);
  });
}

function showProductDetails(produto) {
  productDetails.innerHTML =
    '<img class="detail-img" src="' + produto.imagem + '" alt="' + produto.nome + '" />' +
    '<p class="detail-label">Produto</p>' +
    '<h2 class="detail-name">' + produto.nome + '</h2>' +
    '<p class="detail-price">' + formatPrice(produto.preco) + '</p>' +
    '<p class="detail-label">Categoria</p>' +
    '<p>' + produto.categoria + '</p>' +
    '<p class="detail-label">Estoque</p>' +
    '<p class="card-stock ' + (produto.emEstoque ? 'in">● Em estoque' : 'out">● Fora de estoque') + '</p>' +
    '<p class="detail-label">Descrição</p>' +
    '<p class="detail-desc">' + produto.descricao + '</p>';
}

function filterProducts() {
  const texto = searchInput.value.toLowerCase().trim();
  const categoriaSelecionada = categorySelect.value;

  return data.produtos.filter(function (produto) {
    const nomeMatch = produto.nome.toLowerCase().includes(texto);
    const catMatch = categoriaSelecionada === "Todas" || produto.categoria === categoriaSelecionada;
    return nomeMatch && catMatch;
  });
}

// ── B.4. Eventos ──────────────────────────────────────────────────────────

searchInput.addEventListener("input", function () {
  renderProducts(filterProducts());
});

categorySelect.addEventListener("change", function () {
  renderProducts(filterProducts());
});

btnRender.addEventListener("click", function () {
  renderProducts(filterProducts());
});

// ── Inicialização ─────────────────────────────────────────────────────────
renderCategories();
renderProducts(data.produtos);
