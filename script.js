var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

const cartIcon = document.querySelector(".cartIcon");
const cart = document.querySelector(".cart");
const closeBtn = document.querySelector(".closeBtn");
const menuCards = document.querySelector(".menuCards");
const cartList = document.querySelector(".cartList");
const cartTotalAmount = document.querySelector(".totalAmount");
const cartProductsValue = document.querySelector(".cartValue");
const hamburger = document.querySelector(".bars");
const mobileMenu = document.querySelector(".mobileLinks");
const bars = document.querySelector(".fa-bars");

hamburger.addEventListener("click", (e) => {
  e.preventDefault(); 
  mobileMenu.classList.toggle("mobile-menu-active");
});

hamburger.addEventListener("click", (e) => {
  e.preventDefault(); 
  bars.classList.toggle("fa-xmark");
});

// Show Cart Bar. 
cartIcon.addEventListener("click", () => {
  cart.classList.add("cart-active");
});

// Close Cart Bar.
closeBtn.addEventListener("click", () => {
  cart.classList.remove("cart-active");
});

// Fetching data from Product.json() file.
let productList = [];
let cartProduct = [];

const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;

  document.querySelectorAll(".item").forEach(item => {
    const quantity = parseInt(item.querySelector(".quantityValue").textContent);
    totalQuantity += quantity;

    const priceText = item.querySelector(".itemTotal").textContent.toLowerCase().replace("rs.", "").trim();
    const price = parseFloat(priceText);
    totalPrice += isNaN(price) ? 0 : price; // Safeguard
  });

  cartTotalAmount.textContent = `Rs. ${totalPrice}`;
  cartProductsValue.textContent = totalQuantity;
}

const showCards = () => {
  productList.forEach(product => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("cardsContainer");

    orderCard.innerHTML = `
      <div class="imageContainer">
        <img src="${product.image}">
      </div>

      <div class="cardsText">
        <h2>${product.name}</h2>
        <p>RS. ${product.price}</p>
      </div>

      <a href="#" class="add-to-cart">
        <button>Add to cart</button>
      </a>
    `;

    menuCards.appendChild(orderCard);
    // Add To the Cart.
    const menuCardBtn = orderCard.querySelector(".add-to-cart");

    menuCardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addTocart(product);
    });
  });
}

const addTocart = (product) => {
  const existingProduct = cartProduct.find(item => item.id === product.id);

  if (existingProduct) {
    alert("product already in your cart.");
    return;
  }
  cartProduct.push(product);

  let quantity = 1;
  let price = product.price;

  const cartItem = document.createElement("div");
  cartItem.classList.add("item");

  cartItem.innerHTML = `
    <div class="itemImage">
      <img src="${product.image}">
    </div>

    <div class="itemText">
      <h2>${product.name}</h2>
      <h2 class="itemTotal">RS. ${product.price}</h2>
    </div>

    <div class="flex"> 
      <a href="#" class="quantity minus">
        <i class="fa-solid fa-minus"></i>
      </a>

      <h2 class="quantityValue">${quantity}</h2>

      <a href="#" class="quantity plus">
        <i class="fa-solid fa-plus"></i>
      </a>
    </div>
  `;

  cartList.appendChild(cartItem);
  updateTotals();

  const plusBtn = cartItem.querySelector(".plus");
  const minusBtn = cartItem.querySelector(".minus");
  const quantityValue = cartItem.querySelector(".quantityValue");
  const itemTotal = cartItem.querySelector(".itemTotal");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `Rs. ${price * quantity}`;
    updateTotals();
  });
  minusBtn.addEventListener("click", (e) => {
    e.preventDefault

    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `Rs. ${price * quantity}`;
      updateTotals();
    } else {
      cartItem.classList.add("slide-out");
      setTimeout(() => {
        cartItem.remove();
        cartProduct = cartProduct.filter(item => item.id !== product.id);
        updateTotals();
      }, 500);
    }
  });
}

const initApp = () => {
  fetch("product.json").then
    (response => response.json()).then
    (data => {
      productList = data;
      showCards();
    });
}

initApp();
