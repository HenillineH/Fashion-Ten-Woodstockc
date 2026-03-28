const STORE = {
  name: "Fashion Ten Woodstock",
  address: "2990 Eagle Dr #107-109, Woodstock, GA 30189",
  phoneDisplay: "(770) 693-1634",
  phoneE164: "+17706931634",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=2990%20Eagle%20Dr%20%23107-109%2C%20Woodstock%2C%20GA%2030189"
};

const looks = [
  { title: "Weekend Denim", tag: "Jeans + tee", mood: "casual" },
  { title: "Soft & Sleek", tag: "Leggings", mood: "everyday" },
  { title: "Pop of Shine", tag: "Accessories", mood: "bold" },
  { title: "Simple Staples", tag: "Basics", mood: "minimal" },
];

const products = [
  { id: 1, name: "High-Rise Denim", category: "jeans", price: "$", note: "Everyday stretch fit" },
  { id: 2, name: "Classic Leggings", category: "leggings", price: "$", note: "Soft + supportive" },
  { id: 3, name: "Layering Tank", category: "tops", price: "$", note: "A closet staple" },
  { id: 4, name: "Statement Earrings", category: "accessories", price: "$", note: "Instant upgrade" },
  { id: 5, name: "Distressed Denim", category: "jeans", price: "$", note: "Weekend-ready" },
  { id: 6, name: "Ribbed Long Sleeve", category: "tops", price: "$", note: "Dress up or down" },
  { id: 7, name: "Belt Bag", category: "accessories", price: "$", note: "Hands-free style" },
  { id: 8, name: "Seamless Leggings", category: "leggings", price: "$", note: "Smooth finish" },
];

const reviewItems = [
  { who: "Melissa Z.", stars: 5, text: "Prices can't be beat and always get service with a smile." },
  { who: "Ivey W.", stars: 5, text: "Great staff, wonderful customer service, great clothing for cheap." },
  { who: "Terri D.", stars: 5, text: "Great place for accessories and basic pikos and piko dresses." },
  { who: "Local Shopper", stars: 5, text: "Fast, friendly help finding sizes and easy everyday outfits." },
];

// Your 4 provided images (place them in /assets)
const gallerySources = [
  { src: "assets/img1.jpg", title: "Spring Dresses", desc: "Fresh florals + soft color." },
  { src: "assets/img2.jpg", title: "Denim Shorts", desc: "Everyday classics with edge." },
  { src: "assets/img3.jpg", title: "Color Shorts", desc: "Bright picks, easy styling." },
  { src: "assets/img4.jpg", title: "Blue Set", desc: "Boutique-ready statement look." },
];

let galleryFeed = [];
let currentSpotlightIndex = -1;

function $(sel, root=document){ return root.querySelector(sel); }
function $all(sel, root=document){ return [...root.querySelectorAll(sel)]; }

function initYear(){ $("#year").textContent = new Date().getFullYear(); }

function initMobileNav(){
  const btn = $(".nav-toggle");
  const panel = $("#mobileNav");

  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    panel.hidden = open;
  });

  $all("#mobileNav a").forEach(a => a.addEventListener("click", () => {
    btn.setAttribute("aria-expanded", "false");
    panel.hidden = true;
  }));
}

function initDirections(){ $("#directionsBtn").href = STORE.mapsLink; }

/* HERO LOOK STACK */
function renderLooks(){
  const stack = $("#lookStack");
  stack.innerHTML = "";

  const cards = looks.map((l, i) => {
    const card = document.createElement("div");
    card.className = "look-card";
    card.style.transform = `translateY(${i * 8}px) rotate(${(i - 1) * -2}deg) scale(${1 - i*0.03})`;
    card.style.zIndex = String(100 - i);
    card.setAttribute("data-index", String(i));

    card.innerHTML = `
      <div class="pattern" aria-hidden="true"></div>
      <div class="shine" aria-hidden="true"></div>
      <div class="meta">
        <div>
          <div class="title">${l.title}</div>
          <div class="muted small">${l.mood}</div>
        </div>
        <div class="pill-tag">${l.tag}</div>
      </div>
    `;

    attachCardInteractions(card);
    return card;
  });

  cards.reverse().forEach(c => stack.appendChild(c));
}

function attachCardInteractions(card){
  const shine = card.querySelector(".shine");

  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    shine.style.setProperty("--x", `${x}%`);
    shine.style.setProperty("--y", `${y}%`);
  });

  let startX = 0;
  let dragging = false;

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener("pointerup", (e) => {
    if(!dragging) return;
    dragging = false;

    const dx = e.clientX - startX;
    if (Math.abs(dx) > 90) rotateLooks(dx > 0 ? "next" : "prev");
    else renderLooks();
  });

  card.addEventListener("pointermove", (e) => {
    if(!dragging) return;
    const dx = e.clientX - startX;
    card.style.transform = `translateX(${dx}px) rotate(${dx * 0.06}deg)`;
  });
}

function rotateLooks(direction){
  if(direction === "next"){
    const first = looks.shift();
    looks.push(first);
  }else{
    const last = looks.pop();
    looks.unshift(last);
  }
  renderLooks();
}
function shuffleLooks(){
  for(let i = looks.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [looks[i], looks[j]] = [looks[j], looks[i]];
  }
  renderLooks();
}
function initLookControls(){
  $("#prevLook").addEventListener("click", () => rotateLooks("prev"));
  $("#nextLook").addEventListener("click", () => rotateLooks("next"));
  $("#shuffleLooks").addEventListener("click", () => shuffleLooks());
}

/* PRODUCTS */
function renderProducts(filter="all"){
  const grid = $("#productGrid");
  const items = filter === "all" ? products : products.filter(p => p.category === filter);

  grid.innerHTML = items.map(p => `
    <article class="product" data-category="${p.category}">
      <div class="thumb" aria-hidden="true"></div>
      <div class="body">
        <p class="name">${p.name}</p>
        <p class="muted small" style="margin:0 0 10px">${p.note}</p>
        <div class="row">
          <span class="price">${p.price}</span>
          <span class="kbd">${p.category}</span>
        </div>
      </div>
    </article>
  `).join("");
}
function initFilters(){
  const chips = $all(".chip");
  chips.forEach(ch => ch.addEventListener("click", () => {
    chips.forEach(c => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
    ch.classList.add("is-active");
    ch.setAttribute("aria-selected", "true");
    renderProducts(ch.dataset.filter);
  }));
}

/* GALLERY (4 originals + editorial variants) */
function buildGalleryFeed(){
  const variants = [
    { label: "Original",    transform: "none",                          filter: "none" },
    { label: "Clean",       transform: "scale(1.08)",                   filter: "contrast(1.04) saturate(1.03)" },
    { label: "Detail Left", transform: "scale(1.20) translateX(-5%)",    filter: "contrast(1.05) saturate(1.02)" },
    { label: "Detail Right",transform: "scale(1.20) translateX(5%)",     filter: "contrast(1.05) saturate(1.02)" },
    { label: "Detail Up",   transform: "scale(1.20) translateY(-4%)",    filter: "contrast(1.05) saturate(1.02)" },
    { label: "Matte",       transform: "scale(1.10)",                   filter: "contrast(.98) saturate(.98) brightness(1.02)" },
    { label: "Mono",        transform: "scale(1.10)",                   filter: "grayscale(.75) contrast(1.02) brightness(1.03)" },
    { label: "Mirror",      transform: "scaleX(-1) scale(1.08)",        filter: "contrast(1.04) saturate(1.03)" },
  ];

  const heights = [220, 280, 240, 300, 210, 260, 230, 290];
  const feed = [];
  let h = 0;

  // Always show the 4 originals once
  for (const base of gallerySources){
    feed.push({
      ...base,
      variant: variants[0],
      h: heights[h++ % heights.length],
      alt: `${base.title} (Original)`
    });
  }

  // Fill space with editorial variants (subtle)
  const variantSet = [variants[1], variants[2], variants[3], variants[5]];
  for (const base of gallerySources){
    for (const v of variantSet){
      feed.push({
        ...base,
        variant: v,
        h: heights[h++ % heights.length],
        alt: `${base.title} (${v.label})`
      });
    }
  }

  return feed;
}

function renderMasonry(){
  const root = $("#masonry");
  galleryFeed = buildGalleryFeed();

  root.innerHTML = galleryFeed.map((it, idx) => `
    <button class="tile" data-idx="${idx}" style="width:100%; text-align:left;">
      <div class="photo" style="--h:${it.h}px">
        <img
          src="${it.src}"
          alt="${it.alt}"
          loading="lazy"
          style="transform:${it.variant.transform}; filter:${it.variant.filter};"
        />
      </div>
      <div class="cap">
        <strong>${it.title}</strong>
        <span>${it.desc}</span>
      </div>
    </button>
  `).join("");

  $all(".tile").forEach(btn => btn.addEventListener("click", () => openSpotlight(Number(btn.dataset.idx))));
}

/* REVIEWS */
function renderReviews(){
  const track = $("#reviewTrack");
  track.innerHTML = reviewItems.map(r => `
    <article class="review">
      <div class="top">
        <div class="who">${r.who}</div>
        <div class="stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}</div>
      </div>
      <p>${r.text}</p>
    </article>
  `).join("");
}
function scrollCarousel(dir){
  const track = $("#reviewTrack");
  const card = track.querySelector(".review");
  if(!card) return;
  const step = card.getBoundingClientRect().width + 14;
  track.scrollBy({ left: dir * step, behavior: "smooth" });
}
function initReviewControls(){
  $("#prevReview").addEventListener("click", () => scrollCarousel(-1));
  $("#nextReview").addEventListener("click", () => scrollCarousel(1));
  $("#reviewTrack").addEventListener("keydown", (e) => {
    if(e.key === "ArrowLeft") scrollCarousel(-1);
    if(e.key === "ArrowRight") scrollCarousel(1);
  });
}

/* SPOTLIGHT MODAL + NAV */
function openSpotlight(idx){
  const dlg = $("#spotlight");
  const it = galleryFeed[idx];
  if(!it) return;

  currentSpotlightIndex = idx;

  $("#spotlightTitle").textContent = it.title;
  $("#spotlightDesc").textContent = it.desc;

  const isCrop = /Detail|Crop|Zoom/i.test(it.variant?.label || "");
  const label = it.variant?.label || "Original";

  $("#spotlightMeta").innerHTML = `
    <span class="spot-tag">${STORE.name}</span>
    <span class="spot-tag">${isCrop ? "Editorial crop" : "Editorial grade"} • ${label}</span>
  `;

  $("#spotlightMedia").innerHTML = `
    <div class="spotlight-photo">
      <img
        src="${it.src}"
        alt="${it.alt}"
        style="transform:${it.variant.transform}; filter:${it.variant.filter};"
      />
    </div>
  `;

  if(typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open","true");
}

function spotlightNext(){
  if(!galleryFeed.length) return;
  const next = (currentSpotlightIndex + 1) % galleryFeed.length;
  openSpotlight(next);
}
function spotlightPrev(){
  if(!galleryFeed.length) return;
  const prev = (currentSpotlightIndex - 1 + galleryFeed.length) % galleryFeed.length;
  openSpotlight(prev);
}

function initSpotlight(){
  const dlg = $("#spotlight");

  $("#closeSpotlight").addEventListener("click", () => dlg.close());
  $("#spotlightPrev").addEventListener("click", spotlightPrev);
  $("#spotlightNext").addEventListener("click", spotlightNext);

  dlg.addEventListener("click", (e) => {
    const inner = dlg.querySelector(".modal-inner");
    if(!inner.contains(e.target)) dlg.close();
  });

  window.addEventListener("keydown", (e) => {
    if(!dlg.open) return;

    if(e.key === "Escape") dlg.close();
    if(e.key === "ArrowLeft"){ e.preventDefault(); spotlightPrev(); }
    if(e.key === "ArrowRight"){ e.preventDefault(); spotlightNext(); }
  });
}

/* CONTACT FORM -> mailto */
function initContactForm(){
  const form = $("#contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const topic = String(fd.get("topic") || "General");
    const message = String(fd.get("message") || "");

    const subject = encodeURIComponent(`[Website] ${topic} - ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}\n\n— Sent from ${STORE.name} website`
    );

    const to = "fashiontenwoodstock@gmail.com";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    $("#formNote").textContent = "Opening your email app…";
  });
}

function init(){
  initYear();
  initMobileNav();
  initDirections();

  renderLooks();
  initLookControls();

  renderProducts("all");
  initFilters();

  renderMasonry();
  initSpotlight();

  renderReviews();
  initReviewControls();

  initContactForm();
}

document.addEventListener("DOMContentLoaded", init);