const products = [
    {
        id: 1,
        name: "Camiseta Oversize Negra",
        price: 90000,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: "Hoodie Urban Gris",
        price: 150000,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: "Gorra Street",
        price: 60000,
        image: "https://via.placeholder.com/250"
    }
];

const container = document.getElementById("products-container");

if (container) {
    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Agregar al carrito</button>
        `;

        container.appendChild(card);
    });
}

function addToCart(id) {
    alert("Producto agregado al carrito: " + id);
}
