import { MATERIALS, mountHeroScene } from "./yantra3d.js";

const PRODUCTS = [
  {
    id: "brass-home",
    name: "Brass Meru Shree Yantra",
    material: "brass",
    uses: ["home", "gift"],
    badge: "Most chosen for home",
    blurb: "Solid brass Meru with clear tiers. A steady daily seat for Lakshmi pooja in a family mandir.",
    tone: ["#f3d48a", "#b8862d"],
    metal: ["#f0d48a", "#a87420"],
    sizes: [
      { label: "1.5 inch", price: 1499, mrp: 1899 },
      { label: "3 inch", price: 2799, mrp: 3499 },
      { label: "4 inch", price: 4499, mrp: 5299 },
      { label: "6 inch", price: 7999, mrp: 9499 },
    ],
  },
  {
    id: "copper-home",
    name: "Copper Meru Shree Yantra",
    material: "copper",
    uses: ["home", "office"],
    badge: "Traditional copper",
    blurb: "Warm copper Meru, loved for Goddess worship. The metal deepens with time and lamp light.",
    tone: ["#f0b089", "#b85a32"],
    metal: ["#e8a070", "#9a4524"],
    sizes: [
      { label: "1.5 inch", price: 1899, mrp: 2299 },
      { label: "3 inch", price: 3499, mrp: 4199 },
      { label: "5 inch", price: 8999, mrp: 10499 },
    ],
  },
  {
    id: "gold-panch",
    name: "Gold-plated Panchdhatu Meru",
    material: "panchdhatu",
    uses: ["home", "gift", "office"],
    badge: "Festive gold glow",
    blurb: "Panchdhatu Meru finished in gold plate. Bright on the altar for Diwali, Friday pooja and gifting.",
    tone: ["#ffe7a3", "#d4a017"],
    metal: ["#ffe9a8", "#c9962a"],
    sizes: [
      { label: "1.5 inch", price: 2199, mrp: 2699 },
      { label: "3 inch", price: 4299, mrp: 5199 },
      { label: "5 inch", price: 9499, mrp: 11299 },
    ],
  },
  {
    id: "sphatik",
    name: "Sphatik Meru Shree Yantra",
    material: "sphatik",
    uses: ["home", "gift"],
    badge: "Crystal clarity",
    blurb: "Clear quartz Meru that holds lamp light. Chosen for meditation and a quiet Goddess corner.",
    tone: ["#e8f4ff", "#9bb8d4"],
    metal: ["#f4fbff", "#b7cce0"],
    sizes: [
      { label: "2 inch", price: 6999, mrp: 8299 },
      { label: "3 inch", price: 12199, mrp: 13999 },
    ],
  },
  {
    id: "silver",
    name: "Silver Meru Shree Yantra",
    material: "silver",
    uses: ["gift", "temple"],
    badge: "Heirloom silver",
    blurb: "Cool silver Meru for a special altar or a wedding gift. Soft shine beside a silver diya.",
    tone: ["#eef2f8", "#9aa6b8"],
    metal: ["#f4f7fb", "#8e9aab"],
    sizes: [
      { label: "2 inch", price: 14999, mrp: 16999 },
      { label: "3 inch", price: 24999, mrp: 27999 },
    ],
  },
  {
    id: "chandan",
    name: "Red Chandan Meru",
    material: "chandan",
    uses: ["home", "gift"],
    badge: "Fragrant wood",
    blurb: "Hand-finished red sandalwood Meru. Light, warm and suited to a wooden home mandir.",
    tone: ["#d47862", "#7a241c"],
    metal: ["#c45a48", "#6e1c16"],
    sizes: [
      { label: "3 inch", price: 2499, mrp: 2999 },
      { label: "4 inch", price: 3799, mrp: 4499 },
    ],
  },
  {
    id: "office-brass",
    name: "Office Brass Meru",
    material: "brass",
    uses: ["office"],
    badge: "For shop & desk",
    blurb: "Compact brass Meru for a cash counter, cabin or study. Stable base, easy daily wipe.",
    tone: ["#f3d48a", "#b8862d"],
    metal: ["#f0d48a", "#a87420"],
    sizes: [
      { label: "2 inch", price: 1999, mrp: 2499 },
      { label: "3 inch", price: 2999, mrp: 3599 },
    ],
  },
  {
    id: "temple-maha",
    name: "Temple Maha Meru",
    material: "brass",
    uses: ["temple"],
    badge: "Large altar piece",
    blurb: "A tall brass Maha Meru for a temple sanctum or a spacious home hall. Nine tiers, wide bhupura.",
    tone: ["#f6e2a8", "#8a5a18"],
    metal: ["#f0d48a", "#a87420"],
    sizes: [
      { label: "8 inch", price: 14999, mrp: 17499 },
      { label: "9 inch", price: 18999, mrp: 21999 },
    ],
  },
  {
    id: "copper-temple",
    name: "Handmade Copper Maha Meru",
    material: "copper",
    uses: ["temple", "home"],
    badge: "Handmade copper",
    blurb: "Heavier handmade copper Meru for families who keep a dedicated Goddess room.",
    tone: ["#f0b089", "#b85a32"],
    metal: ["#e8a070", "#9a4524"],
    sizes: [
      { label: "4 inch", price: 12499, mrp: 14499 },
      { label: "6 inch", price: 21999, mrp: 24999 },
    ],
  },
];

const REVIEWS = [
  { name: "Meera K., Pune", text: "The 3 inch brass Meru sits perfectly in our Friday Lakshmi pooja. The price was clear before we ordered, and the tiers catch the diya light." },
  { name: "Arjun S., Jaipur", text: "We gifted the gold-plated Meru to my parents. They liked that we could choose the size and see the cost without calling anyone." },
  { name: "Lakshmi R., Chennai", text: "The sphatik Meru is quiet and beautiful. I keep it on a red cloth and sit with the bindu after evening lamp." },
];

const FAQS = [
  { q: "What is the difference between a flat Shree Yantra and a Meru?", a: "The geometry is the same. A Meru raises that diagram into a stepped pyramid, with the bindu at the peak. It needs a dedicated altar seat, which is why many families choose it for Goddess pooja." },
  { q: "Which size is right for a home mandir?", a: "For most homes, 3 to 4 inches is comfortable. Smaller 1.5 inch pieces suit a compact shelf. Larger 8 to 9 inch Merus are for temples and halls." },
  { q: "Are the prices final?", a: "Yes. Every card shows the starting cost, and the product window shows the exact price for the size you pick. GST is included. Shipping is free above ₹1,999." },
  { q: "Can the Meru be energised before dispatch?", a: "Yes. At checkout you can add energisation for ₹251. The piece is then prepared with mantra before it is packed." },
  { q: "How should I care for metal and sphatik?", a: "Dust softly. Clean brass, copper and silver with lemon or tamarind when they darken. Wipe sphatik with a dry cloth and keep wood away from water." },
];

const RECS = {
  home: "brass-home",
  office: "office-brass",
  temple: "temple-maha",
  gift: "gold-panch",
};

const state = {
  material: "all",
  use: "all",
  cart: JSON.parse(localStorage.getItem("msy-cart") || "[]"),
  hero: null,
};

const rupee = (n) => `₹${n.toLocaleString("en-IN")}`;
const $ = (id) => document.getElementById(id);

function saveCart() {
  localStorage.setItem("msy-cart", JSON.stringify(state.cart));
  renderCart();
}

function miniMeru(product) {
  const tiers = [12, 18, 26, 34, 42, 52, 62, 74, 86];
  return `
    <div class="mini-meru" style="--metal-a:${product.metal[0]};--metal-b:${product.metal[1]}">
      <i class="bindu"></i>
      ${tiers
        .map((w, i) => `<i style="width:${w}px;height:10px;top:${14 + i * 12}px;margin-left:${-w / 2}px"></i>`)
        .join("")}
    </div>
  `;
}

function startingPrice(product) {
  return Math.min(...product.sizes.map((s) => s.price));
}

function filteredProducts() {
  return PRODUCTS.filter((p) => {
    const materialOk = state.material === "all" || p.material === state.material;
    const useOk = state.use === "all" || p.uses.includes(state.use);
    return materialOk && useOk;
  });
}

function renderProducts() {
  const grid = $("productGrid");
  const list = filteredProducts();
  if (!list.length) {
    grid.innerHTML = `<p class="empty-note">No Meru matches these filters. Try another metal or altar.</p>`;
    return;
  }
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-visual" style="--tone-a:${p.tone[0]};--tone-b:${p.tone[1]}">
          <span class="badge">${p.badge}</span>
          ${miniMeru(p)}
        </div>
        <div class="product-body">
          <div class="meta"><span>${MATERIALS[p.material].label.replace(" Meru", "")}</span><span>from ${p.sizes[0].label}</span></div>
          <h3>${p.name}</h3>
          <p>${p.blurb}</p>
          <div class="price-row"><strong>${rupee(startingPrice(p))}</strong><s>${rupee(p.sizes[0].mrp)}</s></div>
          <div class="card-actions">
            <button class="btn btn-outline" data-open="${p.id}">View sizes</button>
            <button class="btn btn-wine" data-add="${p.id}">Add</button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function openProduct(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  let sizeIndex = 0;
  const dialog = $("productDialog");
  const paint = () => {
    const size = product.sizes[sizeIndex];
    $("dialogBody").innerHTML = `
      <div class="dialog-visual" style="--tone-a:${product.tone[0]};--tone-b:${product.tone[1]}">${miniMeru(product)}</div>
      <div class="dialog-copy">
        <p class="eyebrow">${MATERIALS[product.material].label}</p>
        <h2>${product.name}</h2>
        <p>${product.blurb}</p>
        <p>Choose size. The cost updates with your choice.</p>
        <div class="size-row">
          ${product.sizes
            .map((s, i) => `<button class="${i === sizeIndex ? "active" : ""}" data-size="${i}">${s.label} · ${rupee(s.price)}</button>`)
            .join("")}
        </div>
        <div class="price-row"><strong>${rupee(size.price)}</strong><s>${rupee(size.mrp)}</s></div>
        <button class="btn btn-gold" id="dialogAdd">Add ${size.label} to cart</button>
      </div>
    `;
    $("dialogBody").querySelectorAll("[data-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sizeIndex = Number(btn.dataset.size);
        paint();
      });
    });
    $("dialogAdd").addEventListener("click", () => {
      addToCart(product.id, sizeIndex);
      dialog.close();
    });
  };
  paint();
  dialog.showModal();
}

function addToCart(id, sizeIndex = 0) {
  const product = PRODUCTS.find((p) => p.id === id);
  const size = product.sizes[sizeIndex];
  const key = `${id}-${size.label}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) existing.qty += 1;
  else state.cart.push({ key, id, name: product.name, size: size.label, price: size.price, qty: 1 });
  saveCart();
  openCart();
}

function cartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  $("cartCount").textContent = String(count);
  const box = $("cartItems");
  if (!state.cart.length) {
    box.innerHTML = `<p class="empty-note">Your altar bag is empty. Choose a Meru and its size.</p>`;
  } else {
    box.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-line">
          <div>
            <strong>${item.name}</strong><br />
            <small>${item.size} · ${rupee(item.price)}</small>
          </div>
          <div class="qty">
            <button data-qty="${item.key}" data-dir="-1">−</button>
            <span>${item.qty}</span>
            <button data-qty="${item.key}" data-dir="1">+</button>
          </div>
        </div>`
      )
      .join("");
  }
  const total = cartTotal();
  $("cartSubtotal").textContent = rupee(total);
  $("cartShipNote").textContent = total >= 1999 || total === 0 ? "Free shipping on this order" : "Add more to reach free shipping at ₹1,999";
}

function openCart() {
  $("cartDrawer").classList.add("open");
  $("cartDrawer").setAttribute("aria-hidden", "false");
  $("backdrop").hidden = false;
}
function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("cartDrawer").setAttribute("aria-hidden", "true");
  $("backdrop").hidden = true;
}

function renderHeroMaterials() {
  const wrap = $("heroMaterials");
  wrap.innerHTML = Object.entries(MATERIALS)
    .map(
      ([key, spec], i) =>
        `<button class="${i === 2 ? "active" : ""}" data-mat="${key}">${spec.label.replace(" Meru", "").replace(" Shree Yantra", "")}</button>`
    )
    .join("");
}

function renderReviews() {
  $("reviewGrid").innerHTML = REVIEWS.map(
    (r) => `<article class="review-card"><div class="stars">★★★★★</div><p>${r.text}</p><h3>${r.name}</h3></article>`
  ).join("");
}

function renderFaq() {
  $("faqList").innerHTML = FAQS.map(
    (f, i) => `<article class="faq-item"><button data-faq="${i}">${f.q}</button><p>${f.a}</p></article>`
  ).join("");
}

function bind() {
  $("filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    const group = btn.parentElement;
    group.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    state[group.dataset.filter] = btn.dataset.value;
    renderProducts();
  });

  $("productGrid").addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    const add = e.target.closest("[data-add]");
    if (open) openProduct(open.dataset.open);
    if (add) addToCart(add.dataset.add, 0);
  });

  $("heroMaterials").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mat]");
    if (!btn || !state.hero) return;
    $("heroMaterials").querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.hero.setMaterial(btn.dataset.mat);
    $("heroMaterialLabel").textContent = MATERIALS[btn.dataset.mat].label;
  });

  $("chooserSteps").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-value]");
    if (!btn) return;
    $("chooserSteps").querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const product = PRODUCTS.find((p) => p.id === RECS[btn.dataset.value]);
    const size = product.sizes[Math.min(1, product.sizes.length - 1)];
    $("chooserResult").innerHTML = `
      <p class="eyebrow">Recommended for you</p>
      <h3>${product.name}</h3>
      <p>${product.blurb}</p>
      <p><strong>${size.label}</strong> · ${rupee(size.price)}</p>
      <button class="btn btn-gold" id="chooseOpen">See this Meru</button>
    `;
    $("chooseOpen").addEventListener("click", () => openProduct(product.id));
  });

  $("faqList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-faq]");
    if (!btn) return;
    btn.parentElement.classList.toggle("open");
  });

  $("cartToggle").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("backdrop").addEventListener("click", closeCart);
  $("dialogClose").addEventListener("click", () => $("productDialog").close());
  $("checkoutClose").addEventListener("click", () => $("checkoutDialog").close());
  $("menuBtn").addEventListener("click", () => $("nav").classList.toggle("open"));

  $("cartItems").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty]");
    if (!btn) return;
    const item = state.cart.find((c) => c.key === btn.dataset.qty);
    item.qty += Number(btn.dataset.dir);
    state.cart = state.cart.filter((c) => c.qty > 0);
    saveCart();
  });

  $("checkoutBtn").addEventListener("click", () => {
    if (!state.cart.length) return;
    closeCart();
    $("orderSuccess").hidden = true;
    $("checkoutDialog").showModal();
  });

  $("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const extra = data.get("energise") ? 251 : 0;
    const total = cartTotal() + extra;
    $("orderSuccess").hidden = false;
    $("orderSuccess").textContent = `Thank you, ${data.get("name")}. Your Meru order of ${rupee(total)} is reserved. We will call ${data.get("phone")} to confirm delivery.`;
    state.cart = [];
    saveCart();
    e.target.reset();
  });
}

function init() {
  renderHeroMaterials();
  renderProducts();
  renderReviews();
  renderFaq();
  renderCart();
  bind();
  try {
    state.hero = mountHeroScene($("heroCanvas"), "panchdhatu");
  } catch (err) {
    $("heroMaterialLabel").textContent = "3D preview needs a modern browser";
    console.error(err);
  }
}

init();
