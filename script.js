alert("WELCOME TO SHOPEASY ❤")
let products = [
    {
        id: 1,
        name: "smartphone",
        price: 22999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
        id: 2,
        name: "laptop",
        price: 49999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },
    {
        id: 3,
        name: "headphones",
        price: 1999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 4,
        name: "smartwatch",
        price: 9999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 5,
        name: "camera",
        price: 149999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    },
    {
        id: 6,
        name: "shoes",
        price: 9999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 7,
        name: "T-shirt",
        price: 999,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 8,
        name: "Formal Shirt",
        price: 659,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400"
    },
    {
        id: 9,
        name: "Jeans",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400"
    },
    {
        id: 10,
        name: "casusal pants",
        price: 1999,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400"
    },
    {
        id: 11,
        name: "Jacket",
        price: 2999,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400"
    },
    {
        id:12,
        name:"slippers",
        price:750,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400"
    },
    {
        id:13,
        name:"buds",
        price:4999,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400"
    },
    {
        id:14,
        name:"perfume",
        price:399,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400"
    },
    {
        id:15,
        name:"sun screen",
        price:559,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400"
    }
];

let productList = document.getElementById("product-list");
 
function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(function (product) {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>`;
    });
}

displayProducts(products);

function ScrollToProducts(){
    document.getElementById("product-list").scrollIntoView({ behavior: "smooth" });
}

let cart = [];

function addToCart(productId) {
    let selectedProduct = products.find(p => p.id === productId);
    if (selectedProduct) {
        cart.push(selectedProduct);
    }
    displayCart();
}
function displayCart() {
    let cartItems = document.getElementById("cart-Items");
    let total = 0;
    cartItems.innerHTML = "";
    
    cart.forEach(function (item) {
        cartItems.innerHTML += `
        <p>₹${item.name} - ₹${item.price}</p>`;
        total = total+ Number(item.price);
    });
    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText = cart.length;
         if(cart.length ===0){
            cartItems.innerHTML = "Your cart is empty";
         }
         console.log("Cart:", cart);
         console.log("Total:", total);
}

let searchInput = document.getElementById("search");
searchInput.addEventListener("input", function () {
    let searchValue = searchInput.value.toLowerCase();
    let filteredProducts = products.filter(function (product) {
        return product.name.toLowerCase().includes(searchValue);
    });
    displayProducts(filteredProducts);
});  