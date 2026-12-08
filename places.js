const filterButtons = document.querySelectorAll(".filter-btn");
const sortBtns = document.querySelectorAll(".sort-btn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cardsContainer = document.getElementById("placesContainer");
let cards = document.querySelectorAll(".card");
let currentCategory = "all";
let currentSort = null;

function refreshCards() {
  cards = document.querySelectorAll(".card");
}

function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase();
  
  cards.forEach(card => {
    const matchCategory = currentCategory === "all" || card.dataset.category === currentCategory;
    const placeName = card.querySelector("h3").textContent.toLowerCase();
    const matchSearch = placeName.includes(searchTerm);
    
    if (matchCategory && matchSearch) {
      card.style.display = "flex";
      card.style.opacity = "0";
      setTimeout(() => { card.style.opacity = "1"; }, 10);
    } else {
      card.style.display = "none";
    }
  });
}

function sortCards(sortType) {
  const cardsArray = Array.from(cards);
  const visibleCards = cardsArray.filter(card => card.style.display !== "none");
  const hiddenCards = cardsArray.filter(card => card.style.display === "none");
  
  visibleCards.sort((a, b) => {
    if (sortType === "rating") {
      const ratingA = parseFloat(a.querySelector(".rating")?.textContent.match(/\d\.\d/)?.[0] || 0);
      const ratingB = parseFloat(b.querySelector(".rating")?.textContent.match(/\d\.\d/)?.[0] || 0);
      return ratingB - ratingA;
    } else if (sortType === "name") {
      const nameA = a.querySelector("h3").textContent.toLowerCase();
      const nameB = b.querySelector("h3").textContent.toLowerCase();
      return nameA.localeCompare(nameB);
    }
    return 0;
  });
  
  const allSorted = [...visibleCards, ...hiddenCards];
  allSorted.forEach(card => cardsContainer.appendChild(card));
  
  refreshCards();
  applyFilters();
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", function() {
    filterButtons.forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    currentCategory = this.dataset.category;
    applyFilters();
    if (currentSort) {
      sortCards(currentSort);
    }
  });
});

sortBtns.forEach(btn => {
  btn.addEventListener("click", function() {
    const sortType = this.dataset.sort;
    currentSort = sortType;
    sortCards(sortType);
  });
});

function handleSearch() {
  applyFilters();
  if (currentSort) {
    sortCards(currentSort);
  }
}

searchInput.addEventListener("keyup", handleSearch);
searchBtn.addEventListener("click", handleSearch);

applyFilters();
refreshCards();