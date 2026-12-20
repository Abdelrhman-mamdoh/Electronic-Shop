let username = document.querySelector("#user");
let username_local = document.querySelector("#username");
let Username_local = localStorage.getItem("username");
let isloggedin = localStorage.getItem("isloggedin");
let Logout = document.querySelector("#logout");
let container = document.querySelector("#products_container");
let empty_text = document.querySelector("#empty_text");
let summary = document.querySelector("#summary");
let selected = document.querySelector("#Selected");
let favorites_container = document.querySelector("#favorites_container");
let favorites_section = document.querySelector("#favorites_section");
let promo_input = document.querySelector("#Promo_Input");
let promo_button = document.querySelector("#Promo_Button");
let promo_message = document.querySelector("#Promo_Message");

const promoCodes = {
  ECLIPSE10: 0.10,
  TECH15: 0.15,
  CYBER20: 0.20,
};

let appliedPromo = localStorage.getItem("applied_promo") || "";

let favorites = localStorage.getItem("favorite_products")
  ? JSON.parse(localStorage.getItem("favorite_products"))
  : [];

let products = localStorage.getItem("cartsproduct_page")
  ? JSON.parse(localStorage.getItem("cartsproduct_page")).map((item) => ({
      ...item,
      qty: item.qty || 1,
    }))
  : [];

if (isloggedin) {
  username.classList.remove("hidden");
  username.classList.add("flex");
  username_local.innerHTML = "Hi, " + Username_local;
}

Logout.addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.removeItem("isloggedin");
  location.reload();
});

function DrawItem() {
  container.innerHTML = products
    .map((item) => {
      const qty = item.qty || 1;
      return `<div id="buy-${item.id}" class="m-auto border-1 border-cyan-300 rounded-xl p-4 [box-shadow:0px_0px_5px_1px_blue] md:h-40 flex flex-row items-center mt-5 gap-4 relative overflow-hidden bg-blue-950/30">
        <div class="overflow-hidden rounded-md flex-2 py-3 md:max-h-30">
          <img src="${item.img}" class="object-cover rounded-md [box-shadow:0px_0px_3px_2px_blue]" />
        </div>
        <div class="flex-2">
          <h2 class="text-2xl md:text-3xl text-center text-transparent bg-gradient-to-b from-purple-100 via-blue-500 to-cyan-100 bg-clip-text [text-shadow:0px_0px_1px_cyan]">${item.title}</h2>
          <h2 id="line-price-${item.id}" class="text-xl md:text-2xl font-mono mt-4 text-center">$${item.price * qty}</h2>
          <h2 class="text-sm text-white/50 text-center">Unit price: $${item.price}</h2>
        </div>
        <div class="flex-1 flex gap-2 justify-center items-center">
          <button type="button" onclick="UpdateQty(${item.id}, -1)" aria-label="Decrease quantity" class="w-9 h-9 flex items-center justify-center rounded-lg border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 transition-all"><i class="fa-solid fa-minus"></i></button>
          <h2 id="qty-${item.id}" class="text-2xl text-cyan-100 md:text-3xl mb-2 select-none">${qty}</h2>
          <button type="button" onclick="UpdateQty(${item.id}, 1)" aria-label="Increase quantity" class="w-9 h-9 flex items-center justify-center rounded-lg border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 transition-all"><i class="fa-solid fa-plus"></i></button>
          <input onclick="Remove(${item.id})" type="submit" value="Remove" class="bg-blue-400 p-1 px-3 rounded-tl-4xl bottom-0 right-0 absolute text-black font-[fantasy] transition-all hover:scale-110 hover:[box-shadow:0px_0px_7px_1px_darkred] hover:bg-red-600">
        </div>
      </div>`;
    })
    .join("");
}

function UpdateSummary() {
  const count = products.reduce((sum, item) => sum + (item.qty || 1), 0);
  const subtotal = products.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const shipping = count > 0 ? 15 : 0;
  const tax = 0;
  const discountRate = promoCodes[appliedPromo] || 0;
  const discount = count > 0 ? Math.round(subtotal * discountRate) : 0;
  const total = subtotal + shipping + tax - discount;

  document.querySelector("#subtotal").textContent = `$${subtotal}`;
  document.querySelector("#shipping").textContent = `$${shipping}`;
  document.querySelector("#tax").textContent = `$${tax}`;
  document.querySelector("#discount").textContent = `-$${discount}`;
  document.querySelector("#grand_total").textContent = `$${total}`;
  selected.textContent = `SELECTED HARDWARE (${count})`;
  localStorage.setItem("cartsproduct_page", JSON.stringify(products));
}

function Embty() {
  if (products.length > 0) {
    empty_text.classList.remove("block");
    empty_text.classList.add("hidden");
    summary.classList.remove("hidden");
    selected.classList.remove("hidden");
  } else {
    empty_text.classList.remove("hidden");
    empty_text.classList.add("block");
    summary.classList.add("hidden");
    selected.classList.add("hidden");
  }
  UpdateSummary();
}

function UpdateQty(id, change) {
  id = Number(id);
  change = Number(change);

  const item = products.find((product) => Number(product.id) === id);
  if (!item) return;

  item.qty = (Number(item.qty) || 1) + change;

  if (item.qty <= 0) {
    Remove(id);
    return;
  }

  const qtyElement = document.getElementById(`qty-${id}`);
  const priceElement = document.getElementById(`line-price-${id}`);

  if (qtyElement) qtyElement.textContent = String(item.qty);
  if (priceElement) priceElement.textContent = `$${item.price * item.qty}`;

  UpdateSummary();
  Embty();
}

function Remove(id) {
  id = Number(id);
  products = products.filter((item) => Number(item.id) !== id);
  document.getElementById(`buy-${id}`)?.remove();
  localStorage.setItem("cartsproduct_page", JSON.stringify(products));
  Embty();
}

function ApplyPromo() {
  const code = promo_input.value.trim().toUpperCase();

  if (!code) {
    promo_message.textContent = "Enter a promo code.";
    promo_message.className = "text-sm text-red-300 min-h-5";
    return;
  }

  if (!promoCodes[code]) {
    promo_message.textContent = "Invalid promo code.";
    promo_message.className = "text-sm text-red-300 min-h-5";
    return;
  }

  appliedPromo = code;
  localStorage.setItem("applied_promo", code);
  promo_input.value = code;
  promo_message.textContent = `${code} applied: ${promoCodes[code] * 100}% discount`;
  promo_message.className = "text-sm text-green-300 min-h-5";
  UpdateSummary();
}

promo_button?.addEventListener("click", ApplyPromo);
promo_input?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") ApplyPromo();
});

if (appliedPromo && promoCodes[appliedPromo]) {
  promo_input.value = appliedPromo;
  promo_message.textContent = `${appliedPromo} applied: ${promoCodes[appliedPromo] * 100}% discount`;
  promo_message.className = "text-sm text-green-300 min-h-5";
}

function DrawFavorites() {
  if (favorites.length === 0) {
    favorites_section.classList.add("hidden");
    return;
  }

  favorites_section.classList.remove("hidden");
  favorites_container.innerHTML = favorites
    .map((item) => `
      <article class="border border-cyan-400/50 rounded-xl p-4 bg-blue-950/30 flex flex-col items-center gap-4">
        <img src="${item.img}" alt="${item.title}" class="w-full h-44 object-cover rounded-lg" />
        <h2 class="text-xl text-center text-transparent bg-gradient-to-r from-purple-300 via-pink-400 to-cyan-300 bg-clip-text">${item.title}</h2>
        <h2 class="text-lg text-cyan-200">$${item.price}</h2>
        <div class="flex gap-3">
          <button type="button" onclick="AddFavoriteToCart(${item.id})" class="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-[fantasy] hover:scale-105 transition-all">Add to Cart</button>
          <button type="button" onclick="RemoveFavorite(${item.id})" aria-label="Remove from favorites" class="w-10 h-10 rounded-lg border border-red-400 text-red-400 hover:bg-red-500 hover:text-white transition-all"><i class="fa-solid fa-heart-crack"></i></button>
        </div>
      </article>
    `)
    .join("");
}

function AddFavoriteToCart(id) {
  const favorite = favorites.find((item) => item.id === id);
  if (!favorite) return;

  const existing = products.find((item) => item.id === id);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    products.push({ ...favorite, qty: 1 });
  }

  localStorage.setItem("cartsproduct_page", JSON.stringify(products));
  DrawItem();
  Embty();
}

function RemoveFavorite(id) {
  favorites = favorites.filter((item) => item.id !== id);
  localStorage.setItem("favorite_products", JSON.stringify(favorites));
  DrawFavorites();
}

DrawItem();
Embty();
DrawFavorites();
UpdateSummary();
