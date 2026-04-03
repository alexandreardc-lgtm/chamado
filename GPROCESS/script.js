function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    
    grid.innerHTML = items.map(p => `
        <article class="product-card">
            <div class="product-card__image-container">
                <img src="${p.image}" alt="${p.title}" class="product-card__image">
            </div>
            <div class="product-card__info">
                <span class="text-[10px] text-blue-600 font-bold uppercase">${p.category}</span>
                <h3 class="font-bold text-gray-800 text-sm mt-1 mb-2 h-10 overflow-hidden">${p.title}</h3>
                <p class="product-card__price">${p.price}</p>
            </div>
            <a href="${p.link}" target="_blank" class="product-card__button">
                Ver Oferta
            </a>
        </article>
    `).join('');
}

const products = [
    { title: "Samsung Galaxy S24 Ultra", price: "R$ 6.899,00", image: "https://via.placeholder.com/300?text=S24", link: "#", category: "Eletrônicos", tag: "Destaque" },
    { title: "Air Fryer Mondial 4L", price: "R$ 349,90", image: "https://via.placeholder.com/300?text=AirFryer", link: "#", category: "Casa", tag: "Oferta" },
    { title: "Tênis Nike Revolution", price: "R$ 299,00", image: "https://via.placeholder.com/300?text=Nike", link: "#", category: "Moda", tag: "Novo" }
];

const cities = ["Osasco", "São Paulo", "Barueri", "Carapicuíba", "Rio de Janeiro"];

// Renderização dos cards
function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(p => `
        <article class="product-card">
            <div style="padding: 1.5rem; background: #f9fafb;">
                <img src="${p.image}" alt="${p.title}" class="w-full h-48 object-contain">
            </div>
            <div style="padding: 1.5rem; flex-grow: 1;">
                <span style="font-size: 10px; font-weight: 800; color: #2563eb; text-transform: uppercase;">${p.category}</span>
                <h3 style="font-weight: 700; font-size: 1rem; margin-top: 4px;">${p.title}</h3>
                <p class="product-card__price">${p.price}</p>
            </div>
            <a href="${p.link}" class="product-card__button">VER OFERTA</a>
        </article>
    `).join('');
}

// Lógica de Autocomplete
const searchInput = document.getElementById('searchInput');
const autocompleteList = document.getElementById('autocompleteList');

searchInput.addEventListener('input', function() {
    const val = this.value.toLowerCase();
    autocompleteList.innerHTML = '';
    if (!val) { autocompleteList.style.display = 'none'; return; }

    const matches = products.filter(p => p.title.toLowerCase().includes(val));
    if (matches.length > 0) {
        autocompleteList.style.display = 'block';
        matches.forEach(m => {
            const div = document.createElement('div');
            div.className = 'autocomplete-item';
            div.innerText = m.title;
            div.onclick = () => { searchInput.value = m.title; autocompleteList.style.display = 'none'; searchProducts(); };
            autocompleteList.appendChild(div);
        });
    } else { autocompleteList.style.display = 'none'; }
});

// Funções de Busca e Filtro
function searchProducts() {
    const term = searchInput.value.toLowerCase();
    renderProducts(products.filter(p => p.title.toLowerCase().includes(term)));
}

function filterCategory(cat) {
    renderProducts(cat === 'Todos' ? products : products.filter(p => p.category === cat));
}

// Notificação de Venda
function showNotification() {
    const prod = products[Math.floor(Math.random() * products.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    
    document.getElementById('notificationImage').src = prod.image;
    document.getElementById('notificationCity').innerText = city;
    document.getElementById('notificationProduct').innerText = prod.title;
    
    const el = document.getElementById('saleNotification');
    el.classList.remove('notification--hidden');
    setTimeout(() => el.classList.add('notification--hidden'), 5000);
}

setInterval(showNotification, 15000);
renderProducts(products);