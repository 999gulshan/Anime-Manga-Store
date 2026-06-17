// navbar
(() => {
  const links = document.querySelectorAll(".nav-link");

  const path = location.pathname.split("/").pop();

  links.forEach((link) => {
    const href = link.getAttribute("href");

    if (!href) return;

    const linkPage = href.split("/").pop();

    if (linkPage === path) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
})();

// end

// pdf link
const pdfLinks = {
  "A Silent Voice":
    "https://drive.google.com/file/d/1MNH3R6F7dXcwhb_ecWTqOM3sBEDCpHCu/view",
  "Attack on Titan":
    "https://drive.google.com/file/d/1iTLQUXok-NFTVL0tk6vtJD3GwLdo2kQi/view",
  "Black Clover":
    "https://drive.google.com/file/d/1otml4vpesE21kkr3AL50PYAKehAlqzZ/view",
  Bleach:
    "https://drive.google.com/file/d/1H35GFJeEAWuRlpAWcr2BuIEbT7mgY98c/view",
  "Blue Lock":
    "https://drive.google.com/file/d/1UWdTHCprwvurBcjCBjxegEUldFP2XECG/view",
  "Chainsaw Man":
    "https://drive.google.com/file/d/14Z7iWSF6OLS8Q-Jb30XfI1ey7XokZVCs/view",
  "Death Note":
    "https://drive.google.com/file/d/1M0kUAgd9maJsRr46Jix1LB1wQ3OyIOqb/view",
  "Demons Slayer":
    "https://drive.google.com/file/d/17N5CWxYwwNX1CLnT8_DutPbmENekNkW9/view",
  Doraemon:
    "https://drive.google.com/file/d/1VYl9wCVFxRn5ZT68BtMTloZMgi_xcJUS/view",
  "dragon ball super":
    "https://drive.google.com/file/d/1icNtGuPOf9Mc2wqh293shY97V_f8N5Kx/view",
  Gintama:
    "https://drive.google.com/file/d/1bdMUt41Zyj_AoS2xVb9kSNNueKetkOrd/view",
  "Hell's Paradise":
    "https://drive.google.com/file/d/1dErYkCaAfjPiSmTL30ufG7R35CUbwu3J/view",
  "Hunter × Hunter":
    "https://drive.google.com/file/d/1VI1Akxudyk9K98Kx1g2e7oox35oDWMQJ/view",
  "Jujutsu Kaisen":
    "https://drive.google.com/file/d/1ttRyb36HyxBTrI3tzScEo6v6TLdCcCKJ/view",
  "Kaiju No. 8":
    "https://drive.google.com/file/d/1WjIAxpTdeQO2HhEvfJF2SoBUF7vLVbsX/view",
  Naruto:
    "https://drive.google.com/file/d/1X5UIxFJxuBa9gMdMir70A73xiFMd9Rvb/view",
  "one piece":
    "https://drive.google.com/file/d/1MdNHe6Of2jxOzUkH0lndBKGZqFVlqRkB/view",
  "One-Punch Man":
    "https://drive.google.com/file/d/1_hdJTFVlvflfGdip6hbFx4CQMZNRqKIr/view",
  Pokémon:
    "https://drive.google.com/file/d/1TjDJHo2LlClMSnkCPZp0ZoL999KG8zpS/view",
  "Solo Leveling":
    "https://drive.google.com/file/d/12SsZwHrAldd0-F0CG5StChs-_m-Qu7gg/view",
  "SATORU GOJO":
    "https://drive.google.com/file/d/1ttRyb36HyxBTrI3tzScEo6v6TLdCcCKJ/view",
  NARUTO:
    "https://drive.google.com/file/d/1X5UIxFJxuBa9gMdMir70A73xiFMd9Rvb/view",
  TANJIRO:
    "https://drive.google.com/file/d/17N5CWxYwwNX1CLnT8_DutPbmENekNkW9/view",
  "SUNG JIN WOO":
    "https://drive.google.com/file/d/12SsZwHrAldd0-F0CG5StChs-_m-Qu7gg/view",
  ISAGI:
    "https://drive.google.com/file/d/1UWdTHCprwvurBcjCBjxegEUldFP2XECG/view",
  "HELL PARADISE":
    "https://drive.google.com/file/d/1dErYkCaAfjPiSmTL30ufG7R35CUbwu3J/view",
};

// helpers
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function isCouponValid() {
  return localStorage.getItem("couponApplied") === "true";
}

function setCoupon(value) {
  localStorage.setItem("couponApplied", value ? "true" : "false");
}

function invalidateCoupon() {
  setCoupon(false);
}

// roast
function showToast(message) {
  let toast = document.getElementById("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "black";
    toast.style.color = "white";
    toast.style.padding = "10px 16px";
    toast.style.borderRadius = "8px";
    toast.style.zIndex = "9999";
    toast.style.opacity = "0";
    toast.style.transition = "0.3s";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  requestAnimationFrame(() => (toast.style.opacity = "1"));

  setTimeout(() => (toast.style.opacity = "0"), 1500);
}

// price
function getPrice(card) {
  const el = card.querySelector(".product-price");
  return el ? parseInt(el.textContent.replace(/[^\d]/g, "")) || 0 : 0;
}

// update UI
function updateCartUI() {
  requestAnimationFrame(() => renderCart());
}

// add to cart
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart");
  if (!btn) return;

  const card = btn.closest(".card, .anime-card");
  if (!card) return;

  const name =
    card
      .querySelector(".text-purple-100, .font-semibold, .text-lg")
      ?.textContent.trim() || "Item";

  const subtitle =
    card
      .querySelector(".text-xs.text-purple-400, .text-sm.text-gray-300")
      ?.textContent.trim() || "";

  const product = {
    name,
    subtitle,
    price: getPrice(card),
    image: card.querySelector("img")?.src || "",
    qty: 1,
    pdf: pdfLinks[name] || null,
  };

  let cart = getCart();

  const existing = cart.find((i) => i.name === product.name);
  if (existing) existing.qty++;
  else cart.push(product);

  saveCart(cart);
  invalidateCoupon();

  showToast(`${product.name} added 🛒`);
  updateCartUI();
});

// coupon
function applyCoupon() {
  const input = document.getElementById("couponInput");
  const msg = document.getElementById("couponMsg");

  if (!input || !msg) return;

  const code = input.value.trim();

  if (code === "GULSHAN999") {
    setCoupon(true);

    msg.textContent = "🎉 Coupon applied! You get FREE checkout";
    msg.className = "text-green-400 text-xs mt-1";

    input.value = "";

    showToast("Coupon applied 🎉");
  } else {
    setCoupon(false);

    msg.textContent = "❌ Invalid coupon code";
    msg.className = "text-red-400 text-xs mt-1";

    showToast("Invalid coupon ❌");
  }

  updateCartUI();
}

// change quantity
function changeQty(index, change) {
  let cart = getCart();

  if (!cart[index]) return;

  cart[index].qty += change;

  if (cart[index].qty <= 0) cart.splice(index, 1);

  saveCart(cart);
  invalidateCoupon();

  updateCartUI();
}

// render cart
function renderCart() {
  const cart = getCart();
  const container = document.getElementById("cart-container");

  if (!container) return;

  container.innerHTML = "";

  let subtotal = 0;
  let count = 0;

  cart.forEach((item, i) => {
    subtotal += item.price * item.qty;
    count += item.qty;

    container.innerHTML += `
      <div class="flex gap-4 bg-black/40 p-3 rounded-xl items-center border border-white/10">
        <img src="${item.image}" class="w-20 h-20 object-cover rounded-lg">

        <div class="flex-1">
          <h2 class="font-bold">${item.name}</h2>
          <p class="text-xs text-gray-400">${item.subtitle}</p>

          <p class="text-yellow-400 font-semibold mt-1">
            ₹${item.price * item.qty}
          </p>

          <div class="flex gap-3 mt-2">
            <button onclick="changeQty(${i}, -1)" class="px-2 bg-gray-700 rounded">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${i}, 1)" class="px-2 bg-gray-700 rounded">+</button>
          </div>
        </div>
      </div>
    `;
  });

  const total = isCouponValid() ? 0 : subtotal;

  document.getElementById("itemCount").textContent = count;
  document.getElementById("subtotal").textContent = `₹${subtotal}`;
  document.getElementById("total").textContent = `₹${total}`;
}

// Buy
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("buyBtn");

  if (!btn) return;

  btn.addEventListener("click", () => {
    const cart = getCart();

    if (cart.length === 0) return showToast("Cart empty");

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const total = isCouponValid() ? 0 : subtotal;

    if (total === 0) {
      completeOrder();
      showToast("🎉 Free download unlocked!");
      return;
    }

    const options = {
      key: "rzp_test_xxxxxxx",
      amount: total * 100,
      currency: "INR",
      name: "Gulshan Library",

      handler: function () {
        showToast("Payment success 🎉");
        completeOrder();
      },
    };

    new Razorpay(options).open();
  });

  renderCart();
});

// complete order
function completeOrder() {
  const cart = getCart();

  localStorage.setItem("purchasedItems", JSON.stringify(cart));

  localStorage.removeItem("cart");
  localStorage.removeItem("couponApplied");

  const input = document.getElementById("couponInput");
  if (input) input.value = "";

  updateCartUI();
  window.location.href = "downloads.html";
}
