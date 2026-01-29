const products = [
    { name: "Laptop", price: 800 },
    { name: "Headphones", price: 150 },
    { name: "Smartphone", price: 600 },
    { name: "Keyboard", price: 100 },
    { name: "Mouse", price: 50 }
];

const productGrid = document.getElementById("productGrid");
const sortDropdown = document.getElementById("sortDropdown");

function displayProducts(items) {
    productGrid.innerHTML = "";
    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
        `;
        productGrid.appendChild(card);
    });
}

// Sort functionality
sortDropdown.addEventListener("change", () => {
    let sortedProducts = [...products];

    switch (sortDropdown.value) {
        case "priceLow":
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case "priceHigh":
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case "name":
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    displayProducts(sortedProducts);
});

// Initial load
displayProducts(products);
