// Load cart from localStorage: 
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// My products Array:
const products = [
  { id: 1, 
    name: "Amazon Basics Office Chair", 
    price: 61.99, 
    image: "https://m.media-amazon.com/images/I/611XtvJE87L.__AC_SX300_SY300_QL70_ML2_.jpg" 
},
 { id: 2, 
    name: "Amazon Basics Square Upholstere ", 
    price: 65.99, 
    image: "https://m.media-amazon.com/images/I/81SJOGfpk-L._AC_UL320_.jpg" 
},
  { id: 3, 
    name: "Nalui - Manual Lounge Relaxing", 
    price: 319.59, 
    image: "https://m.media-amazon.com/images/I/41cyEhx2JcL._AC_UL320_.jpg" 
},
  { id: 4, 
    name: "Bookcase", 
    price: 132.06, 
    image: "https://m.media-amazon.com/images/I/814lX3tLRdL._AC_UL320_.jpg" 
},
  { id: 5, 
    name: "Habitdesign Adapta Reversible Desk,", 
    price: 201.79, 
    image: "https://m.media-amazon.com/images/I/516HpHvyrWL._AC_UL320_.jpg" 
},
  { id: 6, 
    name: "Wall Shelves", 
    price: 89.99, 
    image: "https://m.media-amazon.com/images/I/71KlMLWdEqL._AC_UL320_.jpg" 
},  
  { id: 7, 
    name: "DIGITUS Network Cabinet", 
    price: 71.25, 
    image: "https://m.media-amazon.com/images/I/61Y040JLGNL._AC_UL320_.jpg" 
},
  { id: 8, 
    name: "YITAHOME Mobile Filing Cabinet", 
    price: 139.99, 
    image: "https://m.media-amazon.com/images/I/71C2AtVaidL._AC_UL320_.jpg" 
}
];

// product cards:
const renderProducts = (filter = "") => {
    const container = document.getElementById("productList");
    const filtered = products.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
    container.innerHTML = filtered.map(product => `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text">$${product.price.toFixed(2)}</p>
            <button class="btn btn-primary mt-auto" onclick="addToCart(${product.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `).join("");
  };

 //The search bar is filtered now:
document.getElementById("searchBar").addEventListener("input", (e) => {
    renderProducts(e.target.value);
  });
   

// show success message:
const showMessage = (text) => {
    const message = document.getElementById("message");
    message.textContent = text;
    message.classList.remove("d-none");
  
    setTimeout(() => {
      message.classList.add("d-none");
    }, 2000);
  };
// Add product to cart:  
const addToCart = (id) => {
    const product = products.find(p => p.id === id);
    const item = cart.find(i => i.id === id);
    if (item) {
      item.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
  
    saveCart();
    updateCartUI();
    showMessage("Product added to cart!");
  };
  
 
  
// Save cart to localStorage:
const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// Update cart UI:
const updateCartUI = () => {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartCount.textContent = "0";
    cartTotal.textContent = "0.00";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
  <div class="cart-item">
    <div>
      <strong>${item.name}</strong><br>
      <button class="btn btn-sm btn-outline-secondary" onclick="changeQuantity( ${item.id}, -1 )">−</button>
      <span class="mx-2">${item.quantity}</span>
      <button class="btn btn-sm btn-outline-secondary" onclick="changeQuantity( ${item.id}, 1 )">+</button>
    </div>
    <div>
      $${(item.price * item.quantity).toFixed(2)}
      <button class="btn btn-sm btn-danger ms-2" onclick="removeItem( ${item.id} )">Remove</button>
    </div>
  </div>
`).join("");


  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
};

// making the + option :
const changeQuantity = (id, delta) => {
    const item = cart.find(p => p.id === id);
    if (!item) return;
  
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(p => p.id !== id);
    }
  
    saveCart();
    updateCartUI();
  };
// clear button:
  const clearCart = () => {
    if (confirm("Are you sure you want to clear the cart?")) {
      cart = [];
      saveCart();
      updateCartUI();
      showMessage("Cart cleared.");
    }
  };
  
// Remove item:
const removeItem = (id) => {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
};

// Initialize Finally:
renderProducts();
updateCartUI();
