const MENU = [
  {
    category: "Signature Biryani",
    items: [
      { name: "Bawarchi Special Chicken Biryani", desc: "Dum-cooked, served with chicken 65 & egg", price: 320, signature: true, spicy: true },
      { name: "Bawarchi Special Mutton Biryani", desc: "Slow-cooked mutton, chicken 65 & egg on the side", price: 420, signature: true, spicy: true },
      { name: "Chicken Dum Biryani", price: 240, spicy: true },
      { name: "Mutton Dum Biryani", price: 360, spicy: true },
      { name: "Boneless Chicken Biryani", price: 280 },
      { name: "Paneer Biryani", price: 220, veg: true },
      { name: "Veg Biryani", price: 180, veg: true },
    ],
  },
  {
    category: "Kebabs & Starters",
    items: [
      { name: "Chicken Tandoori", desc: "Half / Full available", price: 280, signature: true },
      { name: "Tangdi Kabab", price: 240 },
      { name: "Chicken Tikka", price: 260 },
      { name: "Chicken Majestic", price: 240, spicy: true },
      { name: "Apollo Chicken", price: 240, spicy: true },
      { name: "Mutton Haleem", desc: "Seasonal — slow simmered overnight", price: 220, signature: true },
      { name: "Spicy Wings", price: 200, spicy: true },
      { name: "Paneer 65", price: 180, veg: true, spicy: true },
      { name: "Veg 65 Dry", price: 160, veg: true },
    ],
  },
  {
    category: "Mughlai Main Course",
    items: [
      { name: "Chicken Butter Masala", price: 280 },
      { name: "Boneless Butter Chicken", price: 300, signature: true },
      { name: "Chicken Afghani", price: 290 },
      { name: "Mughlai Chicken", price: 290 },
      { name: "Mutton Kadhai", price: 360 },
      { name: "Mutton Afghani", price: 380 },
      { name: "Paneer Butter Masala", price: 220, veg: true },
      { name: "Kadhai Paneer", price: 220, veg: true },
      { name: "Dal Tadka", price: 150, veg: true },
    ],
  },
  {
    category: "Breads & Rice",
    items: [
      { name: "Butter Naan", price: 50, veg: true },
      { name: "Plain Naan", price: 40, veg: true },
      { name: "Tandoori Butter Roti", price: 30, veg: true },
      { name: "Jeera Rice", price: 140, veg: true },
      { name: "Curd Rice", price: 120, veg: true },
    ],
  },
  {
    category: "Indo-Chinese",
    items: [
      { name: "Chicken 65 Gravy", price: 240, spicy: true },
      { name: "Chicken Manchurian", price: 230 },
      { name: "Ginger Chicken", price: 240 },
      { name: "Paneer Chilli", price: 200, veg: true, spicy: true },
      { name: "Veg Manchurian Gravy", price: 180, veg: true },
      { name: "Chicken Fried Rice", price: 180 },
      { name: "Veg Noodles", price: 140, veg: true },
    ],
  },
];

const tabsEl = document.getElementById("menu-tabs");
const gridEl = document.getElementById("menu-grid");
const emptyEl = document.getElementById("menu-empty");
const searchEl = document.getElementById("menu-search");

let activeCategory = MENU[0].category;
let query = "";

function renderTabs() {
  tabsEl.innerHTML = "";
  MENU.forEach((section) => {
    const btn = document.createElement("button");
    btn.className = "tab" + (section.category === activeCategory ? " active" : "");
    btn.textContent = section.category;
    btn.addEventListener("click", () => {
      activeCategory = section.category;
      renderTabs();
      renderGrid();
    });
    tabsEl.appendChild(btn);
  });
}

function renderGrid() {
  const section = MENU.find((s) => s.category === activeCategory);
  const items = section.items.filter((i) =>
    !query.trim() || i.name.toLowerCase().includes(query.toLowerCase())
  );
  gridEl.innerHTML = "";
  emptyEl.hidden = items.length > 0;

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "dish";
    card.innerHTML = `
      <div>
        <div class="dish-tags">
          <span class="veg-mark ${item.veg ? "veg" : ""}"></span>
          ${item.signature ? '<span class="signature">Signature</span>' : ""}
          ${item.spicy ? '<span class="spicy">🌶</span>' : ""}
        </div>
        <h3 class="dish-name">${item.name}</h3>
        ${item.desc ? `<p class="dish-desc">${item.desc}</p>` : ""}
      </div>
      <div class="dish-price">₹${item.price}</div>
    `;
    gridEl.appendChild(card);
  });
}

searchEl.addEventListener("input", (e) => {
  query = e.target.value;
  renderGrid();
});

document.getElementById("copyright").textContent =
  `© ${new Date().getFullYear()} VIQAR Bawarchi Hotel · Medak`;

renderTabs();
renderGrid();
