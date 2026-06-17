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

// search

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".anime-card");
const error = document.getElementById("notFound");
const heroImage = document.getElementById("heroImage");
const sideIcons = document.getElementById("sideIcons");
const animeBtn = document.getElementById("animeBtn");
const hr1 = document.getElementById("hr1");
const hr2 = document.getElementById("hr2");
const downloadText = document.getElementById("downloadText");

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase().trim();

  if (searchValue !== "") {
    heroImage.style.display = "none";
    sideIcons.style.display = "none";
    animeBtn.style.display = "none";
    hr1.style.display = "none";
    hr2.style.display = "none";
    downloadText.style.display = "none";
  } else {
    heroImage.style.display = "";
    sideIcons.style.display = "";
    animeBtn.style.display = "";
    hr1.style.display = "";
    hr2.style.display = "";
    downloadText.style.display = "";
  }

  let found = false;
  let firstMatch = null;

  cards.forEach((card) => {
    const animeName = card
      .querySelector(".font-bold")
      .textContent.toLowerCase();

    if (animeName.includes(searchValue)) {
      card.style.display = "flex";

      if (!firstMatch) firstMatch = card;

      found = true;
    } else {
      card.style.display = "none";
    }
  });

  if (!found && searchValue !== "") {
    error.textContent = `"${searchValue}" not found. Soon it'll be added 🚀`;
    error.classList.remove("hidden");
  } else {
    error.classList.add("hidden");
  }

  if (firstMatch && searchValue !== "") {
    window.scrollTo({
      top: document.getElementById("animeSection").offsetTop - 50,
      behavior: "smooth",
    });
  }
});

// scroll button

const seeAnimeBtn = document.getElementById("seeAnimeBtn");
const animeSection = document.getElementById("animeSection");

if (seeAnimeBtn && animeSection) {
  seeAnimeBtn.addEventListener("click", () => {
    window.scrollTo({
      top: animeSection.offsetTop - 100,
      behavior: "smooth",
    });
  });
}
