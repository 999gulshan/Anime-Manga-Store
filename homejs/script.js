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

const track = document.getElementById("slider");
const viewport = document.getElementById("sliderViewport");
const cards = track.querySelectorAll(".card");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index = 0;

function perView() {
  const w = viewport.offsetWidth;
  if (w >= 1024) return 5;
  if (w >= 768) return 3;
  return 2;
}

function setCardWidths() {
  const pv = perView();
  const gap = 16;
  const totalGap = gap * (pv - 1);
  const cardW = (viewport.offsetWidth - totalGap) / pv;
  cards.forEach((c) => (c.style.width = cardW + "px"));
}

function clampIndex() {
  const max = Math.max(0, cards.length - perView());
  if (index > max) index = max;
  if (index < 0) index = 0;
}

function update() {
  setCardWidths();
  clampIndex();
  const gap = 16;
  const cardW = parseFloat(cards[0].style.width) || 0;
  const offset = index * (cardW + gap);
  track.style.transform = `translateX(-${offset}px)`;
  prevBtn.style.opacity = index === 0 ? "0.4" : "1";
  nextBtn.style.opacity = index >= cards.length - perView() ? "0.4" : "1";
}

nextBtn.onclick = () => {
  if (index < cards.length - perView()) {
    index++;
    update();
  }
};
prevBtn.onclick = () => {
  if (index > 0) {
    index--;
    update();
  }
};

window.addEventListener("resize", () => {
  index = 0;
  update();
});
update();

// Mobile swip

track.style.willChange = "transform";

let startX = 0;
let startY = 0;
let isSwiping = false;
let lockedAxis = null;
let rafPending = false;
let lastDiffX = 0;

track.addEventListener(
  "touchstart",
  (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isSwiping = true;
    lockedAxis = null;
    lastDiffX = 0;
  },
  { passive: true },
);

track.addEventListener(
  "touchmove",
  (e) => {
    if (!isSwiping) return;

    const diffX = e.touches[0].clientX - startX;
    const diffY = e.touches[0].clientY - startY;

    if (!lockedAxis) {
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 5) {
        lockedAxis = "horizontal";
      } else if (Math.abs(diffY) > 5) {
        lockedAxis = "vertical";
        isSwiping = false;
        return;
      } else {
        return;
      }
    }

    if (lockedAxis === "horizontal") {
      e.preventDefault();
      lastDiffX = diffX;

      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          // live drag feedback — card follows your finger
          const gap = 16;
          const cardW = parseFloat(cards[0].style.width) || 0;
          const baseOffset = index * (cardW + gap);
          track.style.transform = `translateX(${-baseOffset + lastDiffX}px)`;
          rafPending = false;
        });
      }
    }
  },
  { passive: false },
);

track.addEventListener("touchend", (e) => {
  if (!isSwiping) return;
  isSwiping = false;
  lockedAxis = null;
  rafPending = false;

  const diff = e.changedTouches[0].clientX - startX;
  const threshold = 40;

  if (diff < -threshold && index < cards.length - perView()) {
    index++;
  } else if (diff > threshold && index > 0) {
    index--;
  }

  // snap back with the CSS transition
  update();
});

// clear input

document.querySelector(".join button").addEventListener("click", () => {
  const input = document.getElementById("emailInput");

  if (!input.value) return;

  // ✅ clear input after click
  input.value = "";
});
