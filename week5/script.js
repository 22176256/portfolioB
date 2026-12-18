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
  showLoading();

  try {
    const products = await fetchProducts();
    displayProducts(products);
  } catch (error) {
    showError('Unable to load products. Please check your connection and try again.');
  } finally {
    hideLoading();
  }
}



// ── Initialisation ───────────────────────────────────────────────────────────

// TODO Task 3: call loadProducts() here so it runs when the page loads.
loadProducts();

// Task 6 - Fetch Dog
async function fetchDog() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random');

  if (!response.ok) {
    throw new Error('Server returned ' + response.status);
  }

  const data = await response.json();

  return data;
}
function displayDog(data) {
  const container = document.getElementById('dog-output');

  container.innerHTML = '';

  const breed = data.message.split('/breeds/')[1].split('/')[0];

  const caption = document.createElement('p');
  caption.className = 'breed-caption';
  caption.textContent = breed;

  const image = document.createElement('img');
  image.src = data.message;
  image.alt = breed;

  container.appendChild(caption);
  container.appendChild(image);
}
async function loadDog() {
  const loading = document.getElementById('dog-loading');
  const error = document.getElementById('dog-error');

  loading.style.display = 'block';
  error.style.display = 'none';

  try {
    const data = await fetchDog();
    displayDog(data);
  } catch (err) {
    error.textContent = 'Unable to load dog picture. Please try again.';
    error.style.display = 'block';
  } finally {
    loading.style.display = 'none';
  }
}
document.getElementById('dog-btn').addEventListener('click', loadDog);
