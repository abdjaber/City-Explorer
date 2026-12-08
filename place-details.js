const detailsSection = document.querySelector(".place-details");

if (!document.querySelector(".favorite-btn")) {
  const favoriteDiv = document.createElement("div");
  favoriteDiv.style.marginTop = "20px";
  favoriteDiv.style.textAlign = "center";
  
  const favoriteBtn = document.createElement("button");
  favoriteBtn.textContent = "⭐ Add to Favorites";
  favoriteBtn.className = "favorite-btn";
  favoriteBtn.style.padding = "12px 24px";
  favoriteBtn.style.backgroundColor = "#ff7a00";
  favoriteBtn.style.color = "white";
  favoriteBtn.style.border = "none";
  favoriteBtn.style.borderRadius = "8px";
  favoriteBtn.style.cursor = "pointer";
  favoriteBtn.style.fontSize = "16px";
  favoriteBtn.style.marginRight = "10px";
  
  const placeName = document.querySelector(".place-details h2").textContent;
  const placeCategory = document.querySelector(".meta").textContent.split("|")[0].replace("Category:", "").trim();
  const placeRating = document.querySelector(".meta").textContent.split("⭐")[1].trim();
  
  favoriteBtn.onclick = function() {
    let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    const alreadyExists = favorites.some(place => place.name === placeName);
    
    if (alreadyExists) {
      alert(placeName + " is already in your favorites!");
      return;
    }
    
    const newFavorite = {
      name: placeName,
      category: placeCategory,
      rating: placeRating,
      dateAdded: new Date().toLocaleDateString()
    };
    
    favorites.push(newFavorite);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    
    favoriteBtn.textContent = "✅ Added to Favorites";
    favoriteBtn.style.backgroundColor = "#28a745";
    
    alert(placeName + " has been added to your favorites!");
    
    setTimeout(function() {
      favoriteBtn.textContent = "⭐ Add to Favorites";
      favoriteBtn.style.backgroundColor = "#ff7a00";
    }, 2000);
  };
  
  const viewFavoritesBtn = document.createElement("button");
  viewFavoritesBtn.textContent = "📋 View My Favorites";
  viewFavoritesBtn.style.padding = "12px 24px";
  viewFavoritesBtn.style.backgroundColor = "#007BFF";
  viewFavoritesBtn.style.color = "white";
  viewFavoritesBtn.style.border = "none";
  viewFavoritesBtn.style.borderRadius = "8px";
  viewFavoritesBtn.style.cursor = "pointer";
  viewFavoritesBtn.style.fontSize = "16px";
  
  viewFavoritesBtn.onclick = function() {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    if (favorites.length === 0) {
      alert("You haven't added any favorites yet!");
    } else {
      let message = "Your Favorites:\n\n";
      for (let i = 0; i < favorites.length; i++) {
        message += (i + 1) + ". " + favorites[i].name + " (" + favorites[i].category + ") - ⭐" + favorites[i].rating + "\n";
      }
      alert(message);
    }
  };
  
  favoriteDiv.appendChild(favoriteBtn);
  favoriteDiv.appendChild(viewFavoritesBtn);
  
  const backButton = document.querySelector(".back");
  if (backButton) {
    detailsSection.insertBefore(favoriteDiv, backButton);
  } else {
    detailsSection.appendChild(favoriteDiv);
  }
}