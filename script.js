let products = [
    { name: "Laptop", price: 50000 },
    { name: "Phone", price: 30000 },
    { name: "Headphones", price: 2000 },
    { name: "Keyboard", price: 1500 }
];

const productList = document.getElementById("productList");

function displayProducts(items) {
    productList.innerHTML = "";

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>₹ ${product.price}</p>
        `;
        productList.appendChild(card);
    });
}

function sortProducts() {
    const value = document.getElementById("sort").value;
    let sorted = [...products];

    if (value === "low") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (value === "high") {
        sorted.sort((a, b) => b.price - a.price);
    }

    displayProducts(sorted);
}

/* Initial load */
displayProducts(products);
