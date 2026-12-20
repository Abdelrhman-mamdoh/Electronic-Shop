let loggedin = localStorage.getItem("isloggedin");
let user = document.querySelector("#User");
let registandlogibtn = document.querySelector("#Register_page");
let user_name = document.querySelector("#User_Name");
let shopping_cart = document.querySelector("#Shopping_Cart");
let cart_menu = document.querySelector("#Cart_Menu");
let cart_overlay = document.querySelector("#Cart_Overlay");
let cart_draw = document.querySelector("#Cart_Draw");
let all_products = document.querySelector("#products_cards");
let log_out = document.querySelector("#LogOut");
let carstmenu_product = document.querySelector("#cartsMenu_products");
let cart_length = document.querySelector("#cart_lenght");
let embty_text = document.querySelector("#Embty-text");

carstmenu_product.classList.add(
  "overflow-y-auto",
  "overscroll-contain",
  "min-h-0",
);

log_out.addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.removeItem("isloggedin");
  location.reload();
});

if (loggedin) {
  registandlogibtn.remove();
  user.classList.remove("hidden");
  user.classList.add("flex");
  user_name.innerHTML = "Hi, " + localStorage.getItem("username");
}
shopping_cart.addEventListener("click", function (e) {
  e.preventDefault();
  cart_menu.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
});
cart_menu.addEventListener("click", function (e) {
  if (e.target === cart_menu) {
    cart_menu.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }
});
cart_draw.addEventListener("click", function (e) {
  e.stopPropagation();
});

let products = [
  {
    id: 1,
    img: "images/pexels-computer-1839080_1920.jpg",
    title: "Mother board (S)",
    price: 899,
  },
  {
    id: 2,
    img: "images/502designs-ram-921458_1920.jpg",
    title: "Ram",
    price: 76,
  },
  {
    id: 3,
    img: "images/dlohner-sever-3100049_1920.jpg",
    title: "Dlohner-sever",
    price: 1050,
  },
  {
    id: 4,
    img: "images/az.jpg",
    title: "Mother board (A)",
    price: 610,
  },
  {
    id: 5,
    img: "images/monoar_cgi_artist-processor-4987614_1920.jpg",
    title: "processor",
    price: 151,
  },
  {
    id: 6,
    img: "images/pagefact-data-storage-319844_1920.jpg",
    title: "Data Storage",
    price: 299,
  },
  {
    id: 7,
    img: "images/pexels-tstudio-34805588-9871956.jpg",
    title: "Tstudio",
    price: 99,
  },
  {
    id: 8,
    img: "images/thedigitalartist-ai-generated-8198759_1920.jpg",
    title: "Digital artist",
    price: 399,
  },
  {
    id: 9,
    img: "images/tomasz_mikolajczyk-integrated-circuit-441289_1920.jpg",
    title: "Arduino",
    price: 49,
  },
  {
    id: 10,
    img: "images/tonywuphotography-hard-drive-5161898_1920.jpg",
    title: "Hard drive",
    price: 599,
  },
  {
    id: 11,
    img: "images/zhuangwei500-eic-5907538_1920.jpg",
    title: "E-ic",
    price: 2,
  },
];

function DrawItem() {
  let y = products.map((item) => {
    return `<div
          class="overflow-hidden flex flex-col border border-[#0680a5] rounded-[19px] group relative items-center justify-between before:content-[''] before:absolute before:inset-y-0 before:-left-[60%] before:w-[60%] before:h-full before:bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.2),transparent)] before:-skew-x-[20deg] before:transition-transform before:duration-[1200ms] before:ease-in-out before:pointer-events-none hover:before:translate-x-[380%] gap-y-6 pb-5 hover:-translate-y-3 transition-all
          "
        >
          <div class="overflow-hidden w-full h-3/4 ">
            <img
              src="${item.img}"
              alt=""
              loading="lazy"
              decoding="async"
              class="object-cover w-full h-72"
            />
          </div>
          <h2
            class="text-4xl text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text drop-shadow-[0_0_18px_rgba(168,85,247,0.75)]"
          >
            ${item.title}
          </h2>
          <h2
            class="text-xl text-blue-600 [text-shadow:0_0_10px_rgba(68,85,247)]"
          >
            Price: <span class="text-purple-100 text-2xl">$${item.price}</span>
          </h2>
          <div class="flex w-full justify-center gap-6 items-center">
            <i
              id="Heart-${item.id}"
              onClick="Heart(this, ${item.id})"
              class="text-4xl text-red-600 rounded-lg animate-pulse fa-regular fa-heart absolute top-6 right-7 [text-shadow:0px_0px_10px_red] cursor-pointer"
            ></i>
            <input
              id="Buy-${item.id}"
              onClick="Effect1(this,${item.id})"
              type="submit"
              value="BUY NOW!"
              class="BUY p-4 px-10 text-xl text-black bg-blue-600 rounded-2xl transition-all ml hover:scale-110 hover:shadow-[1px_1px_10px_5px_blue] absolute duration-500"
            />
            <input
              onClick="Effect2(this,${item.id})"
              type="submit"
              value="Remove"
              class="Remove p-4 px-10 text-xl text-black bg-red-600 rounded-2xl transition-all ml hover:scale-110 hover:shadow-[1px_1px_10px_5px_red]"
            />
          </div>
        </div>`;
  });
  all_products.innerHTML = y.join("");
}
function Embty() {
  let emptyText = document.getElementById("Embty-text");

  if (!emptyText) {
    carstmenu_product.insertAdjacentHTML(
      "afterbegin",
      '<h2 id="Embty-text" class="flex h-full min-h-64 items-center justify-center px-4 text-2xl text-blue-300 opacity-40">Your Cart is Empty !</h2>',
    );
    emptyText = document.getElementById("Embty-text");
  }

  if (carstmenu_product.querySelector("div")) {
    emptyText.classList.add("hidden");
  } else {
    emptyText.classList.remove("hidden");
  }
}
DrawItem();

let favorites = localStorage.getItem("favorite_products")
  ? JSON.parse(localStorage.getItem("favorite_products"))
  : [];

function syncFavoriteIcons() {
  favorites.forEach((item) => {
    const icon = document.getElementById(`Heart-${item.id}`);
    if (icon) {
      icon.classList.remove("fa-regular");
      icon.classList.add("fa-solid");
    }
  });
}

syncFavoriteIcons();

let arrayOfproduct = localStorage.getItem("cartsproduct_page")
  ? JSON.parse(localStorage.getItem("cartsproduct_page")).map((item) => ({
      ...item,
      qty: item.qty || 1,
    }))
  : [];

function getCartItemHTML(item) {
  const qty = item.qty || 1;
  return `
    <div id="cart-item-${item.id}" class="w-[92%] min-h-[120px] shrink-0 m-auto border border-blue-400 rounded-2xl p-4 [box-shadow:0px_0px_8px_2px_blue] flex flex-row items-center mt-5 gap-3">
      <div class="overflow-hidden w-1/3 h-5/6 rounded-md flex-1">
        <img src="${item.img}" class="object-center w-full" />
      </div>
      <div class="flex-2">
        <h2 class="text-xl md:text-2xl text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text drop-shadow-[0_0_18px_rgba(168,85,247,0.75)]">${item.title}</h2>
        <h2 id="price-${item.id}" class="text-md md:text-xl text-green-300">$ ${item.price * qty}</h2>
      </div>
      <div class="flex-1 flex flex-col justify-center items-center gap-1">
        <button type="button" data-cart-action="increase" data-cart-id="${item.id}" aria-label="Increase quantity" class="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg border border-blue-400 bg-slate-950 text-blue-300 hover:bg-blue-400 hover:text-black active:scale-95 transition-all">
          <i class="fa-solid fa-plus pointer-events-none"></i>
        </button>
        <h2 id="numberofpro-${item.id}" class="font-bold text-lg select-none">${qty}</h2>
        <button type="button" data-cart-action="decrease" data-cart-id="${item.id}" aria-label="Decrease quantity" class="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg border border-blue-400 bg-slate-950 text-blue-300 hover:bg-blue-400 hover:text-black active:scale-95 transition-all">
          <i class="fa-solid fa-minus pointer-events-none"></i>
        </button>
      </div>
    </div>
  `;
}

function updateBadgeAndStorage() {
  localStorage.setItem("cartsproduct_page", JSON.stringify(arrayOfproduct));
  cart_length.innerHTML = arrayOfproduct.reduce(
    (sum, p) => sum + (p.qty || 1),
    0,
  );
  Embty();
}

arrayOfproduct.forEach((item) => {
  carstmenu_product.insertAdjacentHTML("beforeend", getCartItemHTML(item));
  const butitem = document.getElementById(`Buy-${item.id}`);
  if (butitem) {
    butitem.classList.add("translate-y-100");
    butitem.nextElementSibling?.classList.remove("-z-10");
  }
});
updateBadgeAndStorage();

function Effect1(btn, id) {
  if (!loggedin) {
    window.location = "Login.html";
    return;
  }

  const product_Data = products.find((item) => item.id === id);
  if (!product_Data) return;

  btn.classList.add("translate-y-100");
  btn.nextElementSibling?.classList.remove("-z-10");

  const existing = arrayOfproduct.find((item) => item.id === id);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
    const qtyEl = document.getElementById(`numberofpro-${id}`);
    const priceEl = document.getElementById(`price-${id}`);
    if (qtyEl) qtyEl.textContent = existing.qty;
    if (priceEl) priceEl.textContent = `$ ${existing.price * existing.qty}`;
  } else {
    const itemWithQty = { ...product_Data, qty: 1 };
    arrayOfproduct.push(itemWithQty);
    carstmenu_product.insertAdjacentHTML("beforeend", getCartItemHTML(itemWithQty));
  }

  updateBadgeAndStorage();
}

function Effect2(btn, id) {
  btn.previousElementSibling?.classList.remove("translate-y-100");
  btn.classList.add("-z-10");
  document.getElementById(`cart-item-${id}`)?.remove();
  arrayOfproduct = arrayOfproduct.filter((item) => item.id !== id);
  updateBadgeAndStorage();
}

carstmenu_product.addEventListener("click", function (event) {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  event.preventDefault();
  event.stopPropagation();

  const id = Number(button.dataset.cartId);
  const change = button.dataset.cartAction === "increase" ? 1 : -1;
  updateQty(id, change);
});

function updateQty(id, change) {
  id = Number(id);
  change = Number(change);

  const item = arrayOfproduct.find((p) => Number(p.id) === id);
  if (!item) return;

  item.qty = Math.max(0, (Number(item.qty) || 1) + change);

  if (item.qty === 0) {
    arrayOfproduct = arrayOfproduct.filter((p) => Number(p.id) !== id);
  }

  carstmenu_product.innerHTML = "";
  arrayOfproduct.forEach((cartItem) => {
    carstmenu_product.insertAdjacentHTML("beforeend", getCartItemHTML(cartItem));
  });

  const buyBtn = document.getElementById(`Buy-${id}`);
  if (buyBtn) {
    if (item.qty === 0 || !arrayOfproduct.some((p) => Number(p.id) === id)) {
      buyBtn.classList.remove("translate-y-100");
      buyBtn.nextElementSibling?.classList.add("-z-10");
    }
  }

  updateBadgeAndStorage();
}

function SearchProducts() {
  const searchInput = document.getElementById("Search_Input");
  const searchButton = document.getElementById("Search_Button");
  if (!searchInput) return;

  const applySearch = () => {
    const query = searchInput.value.trim().toLowerCase();

    document.querySelectorAll("#products_cards > div").forEach((card) => {
      const title = card.querySelector("h2")?.textContent.toLowerCase() || "";
      card.classList.toggle("hidden", query !== "" && !title.includes(query));
    });
  };

  searchInput.addEventListener("input", applySearch);
  searchInput.addEventListener("search", applySearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") applySearch();
  });
  searchButton?.addEventListener("click", applySearch);
}

SearchProducts();

const footerYear = document.getElementById("Footer_Year");
if (footerYear) footerYear.textContent = new Date().getFullYear();

function Heart(icon, id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  const existing = favorites.find((item) => item.id === id);
  if (existing) {
    favorites = favorites.filter((item) => item.id !== id);
  } else {
    favorites.push({ ...product });
  }

  icon.classList.toggle("fa-regular", Boolean(existing));
  icon.classList.toggle("fa-solid", !existing);
  icon.classList.toggle("animate-pulse");
  localStorage.setItem("favorite_products", JSON.stringify(favorites));
}