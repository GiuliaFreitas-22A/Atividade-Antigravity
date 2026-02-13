const STORAGE_KEY = "products";

function getProducts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function formatPrice(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function setupForm() {
  const form = document.getElementById("productForm");
  if (!form) return;

  const feedback = document.getElementById("feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const product = {
      nome: String(data.get("nome") || "").trim(),
      preco: Number(data.get("preco")),
      categoria: String(data.get("categoria") || "").trim(),
      descricao: String(data.get("descricao") || "").trim(),
    };

    const products = getProducts();
    products.push(product);
    saveProducts(products);

    form.reset();
    if (feedback) {
      feedback.textContent = "Produto salvo com sucesso.";
    }
  });
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const products = getProducts();
  if (products.length === 0) {
    grid.innerHTML = '<p class="empty-state">Nenhum produto cadastrado ainda.</p>';
    return;
  }

  grid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <h3>${product.nome}</h3>
          <p class="price">${formatPrice(product.preco)}</p>
          <span class="category">${product.categoria}</span>
          <p class="description">${product.descricao}</p>
        </article>
      `
    )
    .join("");
}

setupForm();
renderProducts();
