/* ==========================================================
   Mid-Bloom: app.js
   Loads data/cards.json, builds one slide per card,
   and wires up the buttons.
   ========================================================== */

// ---- 1. Find the parts of the page we need -----------------
const feed = document.getElementById("feed");

// One blueprint per card type. Blooms start working as soon as
// <template id="bloomTemplate"> exists in index.html (until then it is null).
const templates = {
  seed: document.getElementById("seedTemplate"),
  bloom: document.getElementById("bloomTemplate"),
};

// ---- 2. Data and state --------------------------------------
let cards = [];                 // every card from cards.json
const slidesById = new Map();   // card id -> that card's slide on the page
let activeSlide = null;         // the slide currently centered on screen

// ---- 3. Small helpers ---------------------------------------
// Picks one random item from a list (or null if the list is empty)
function pickRandom(list) {
  if (list.length === 0) return null;
  return list[Math.floor(Math.random() * list.length)];
}

// Smooth scrolling, unless the visitor asked their device for less motion
function scrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

// Replaces the feed with a short message (used for errors)
function showMessage(text) {
  const message = document.createElement("p");
  message.className = "feed-message";
  message.textContent = text;
  feed.replaceChildren(message);
}

// ---- 4. Filling a card with its text ------------------------
// textContent shows plain text only, so a "<" in a prompt can never break the page.
// "|| ''" shows nothing (instead of the word "undefined") if a field is missing.
function fillSeed(slide, card) {
  slide.querySelector(".card__prompt").textContent = card.prompt || "";
  slide.querySelector(".card__alt-text").textContent = card.orTry || "";
}

// Ready for later. It only runs once bloomTemplate exists.
function fillBloom(slide, card) {
  slide.querySelector(".card__title").textContent = card.technique || "";
  slide.querySelector(".card__definition").textContent = card.definition || "";
  slide.querySelector(".card__excerpt-text").textContent = card.excerpt || "";
  slide.querySelector(".card__source").textContent = card.source || "";
  slide.querySelector(".card__breakdown").textContent = card.breakdown || "";
  slide.querySelector(".card__try-text").textContent = card.tryIt || "";
}

const fillers = { seed: fillSeed, bloom: fillBloom };

// ---- 5. Building one slide ----------------------------------
function buildSlide(card) {
  const template = templates[card.type];
  if (!template) {
    console.warn("Skipping card " + card.id + ": no template for type '" + card.type + "'.");
    return null;
  }
  const fragment = template.content.cloneNode(true);   // copy of the blueprint
  const slide = fragment.querySelector(".slide");
  fillers[card.type](slide, card);
  slide.dataset.cardId = card.id;                      // remember which card this is
  return slide;
}

// ---- 6. Knowing which card is on screen ---------------------
// The observer watches every slide and marks the centered one "is-active".
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // "Active" = at least 60% of the slide, or 60% of the screen height, is visible.
      // The second check keeps tall cards working on small phones.
      const visibleEnough =
        entry.intersectionRatio >= 0.6 ||
        entry.intersectionRect.height >= window.innerHeight * 0.6;

      entry.target.classList.toggle("is-active", visibleEnough);
      if (visibleEnough) activeSlide = entry.target;
    });
  },
  { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }   // 0, 0.05, ... 1
);

function currentCard() {
  if (!activeSlide) return null;
  const id = Number(activeSlide.dataset.cardId);
  return cards.find((card) => card.id === id) || null;
}

// ---- 7. Moving around the feed ------------------------------
function goToCard(card) {
  if (!card) return;
  const slide = slidesById.get(card.id);
  if (slide) slide.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

// Every card that is on the page, except the one we're on
function otherCards(current) {
  return cards.filter((card) => card !== current && slidesById.has(card.id)); 
}

function sharesATag(card, tags) {
  return (card.tags || []).some((tag) => tags.includes(tag));
}

function surprise() {
  goToCard(pickRandom(otherCards(currentCard())));
}

function moreLikeThis() {
  const current = currentCard();
  const others = otherCards(current);
  const tags = current ? current.tags || [] : [];
  const sameTag = others.filter((card) => sharesATag(card, tags));
  goToCard(pickRandom(sameTag) || pickRandom(others));
}

function differentStyle() {
  const current = currentCard();
  const others = otherCards(current);
  const tags = current ? current.tags || [] : [];
  const different = others.filter((card) => !sharesATag(card, tags));
  goToCard(pickRandom(different) || pickRandom(others));
}

// One click listener for the whole feed handles every button on every card
feed.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.classList.contains("js-surprise")) surprise();
  else if (button.classList.contains("js-more")) moreLikeThis();
  else if (button.classList.contains("js-different")) differentStyle();
  // "Write about this" (js-write) gets connected in week 6
});

// Hide the "Swipe up" hint after the first scroll
window.addEventListener(
  "scroll",
  () => document.getElementById("swipeHint").classList.add("is-hidden"),
  { once: true, passive: true }
);

// ---- 8. Start everything ------------------------------------
async function init() {
  try {
    const response = await fetch("data/cards.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("cards.json should be a list of cards");
    cards = data;
  } catch (error) {
    console.error("Could not load cards:", error);
    showMessage(
      "The garden could not load its cards. If you opened this file by double-clicking, open it with Live Server instead."
    );
    return;
  }

  const fragment = document.createDocumentFragment();
  cards.forEach((card) => {
    if (slidesById.has(card.id)) {
      console.warn("Skipping card with a duplicate id: " + card.id);
      return;
    }
    const slide = buildSlide(card);
    if (!slide) return;
    slidesById.set(card.id, slide);
    fragment.append(slide);
  });

  if (slidesById.size === 0) {
    showMessage("The garden has no cards yet.");
    return;
  }

  feed.append(fragment);
  slidesById.forEach((slide) => observer.observe(slide));
}

init();