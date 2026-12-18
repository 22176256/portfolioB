// ── Helpers (provided — do not modify) ──────────────────────────────────────
//
// These four functions manage the loading indicator and error panel in index.html.
// Read them now so you know what they do — you will call them in Tasks 3–5.

function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showError(message) {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'block';
  messageEl.textContent  = message;
}

function hideError() {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'none';
  messageEl.textContent  = '';
}


// ── Task 1 – fetchProducts ──────────────────────────────────────────────────────

async function fetchProducts() {
  const response = await fetch('https://dummyjson.com/products');

  if (!response.ok) {
    throw new Error('Server returned ' + response.status);
  }

  const data = await response.json();

  return data.products;
}


// ── Task 2 – displayProducts ────────────────────────────────────────────────────

function displayProducts(products) {
  const container = document.getElementById('product-list');

  container.innerHTML = '';

  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const title = document.createElement('h2');
    title.textContent = product.title;

    const category = document.createElement('p');
    category.textContent = product.category;

    card.appendChild(title);
    card.appendChild(category);
    container.appendChild(card);
  });
}


// ── Tasks 3–5 – loadProducts ────────────────────────────────────────────────────

async function loadProducts() {
  // TODO Task 3: call fetchProducts() and pass the result to displayProducts()
  //
  // TODO Task 4: wrap everything in a try/catch block.
  //              In the catch block, call showError() with a friendly message —
  //              do not show the raw error object to the product.
  //
  // TODO Task 5: call showLoading() before the try block.
  //              Add a finally block that calls hideLoading().
}


// ── Initialisation ───────────────────────────────────────────────────────────

// TODO Task 3: call loadProducts() here so it runs when the page loads.


