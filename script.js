function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

const track = document.getElementById("track");
let cards = document.querySelectorAll(".service-card");

let index = 0;
let isMoving = false;

function getCardsPerView() {
  if (window.innerWidth <= 700) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 4;
}

// 🔥 КЛОНУЄМО КАРТОЧКИ
function setupInfiniteSlider() {
  const cardsPerView = getCardsPerView();

  const firstClones = [];
  const lastClones = [];

  cards = document.querySelectorAll(".service-card");

  for (let i = 0; i < cardsPerView; i++) {
    firstClones.push(cards[i].cloneNode(true));
    lastClones.push(cards[cards.length - 1 - i].cloneNode(true));
  }

  lastClones.reverse().forEach(el => track.prepend(el));
  firstClones.forEach(el => track.append(el));

  cards = document.querySelectorAll(".service-card");

  index = cardsPerView;
  updatePosition(false);
}

function updatePosition(animate = true) {
  const gap = 20;
  const cardWidth = cards[0].offsetWidth + gap;

  track.style.transition = animate ? "0.4s ease" : "none";
  track.style.transform = `translateX(-${index * cardWidth}px)`;
}

function moveSlide(direction) {
  if (isMoving) return;
  isMoving = true;

  const cardsPerView = getCardsPerView();
  const total = cards.length;

  index += direction;
  updatePosition(true);

  setTimeout(() => {
    // якщо дійшли до кінця (право)
    if (index >= total - cardsPerView) {
      index = cardsPerView;
      updatePosition(false);
    }

    // якщо дійшли до початку (ліво)
    if (index < cardsPerView) {
      index = total - cardsPerView * 2;
      updatePosition(false);
    }

    isMoving = false;
  }, 400);
}

// INIT
window.addEventListener("load", () => {
  setupInfiniteSlider();
});

// RESET при resize
window.addEventListener("resize", () => {
  track.innerHTML = track.innerHTML; // перезбір
  setupInfiniteSlider();
});