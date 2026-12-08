const container = document.getElementById("activities");
const btn = document.getElementById("refreshBtn");

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function loadActivities() {
  container.innerHTML = "<p>Loading events...</p>";

  fetch("https://api.tvmaze.com/search/shows?q=travel")
    .then(res => res.json())
    .then(data => {

      const shuffled = shuffleArray(data); 

      let content = "";

      shuffled.slice(0, 6).forEach(item => {
        const show = item.show;

        content += `
          <div class="card">
            <h3>🎉 ${show.name}</h3>
            <p><strong>📍 Location:</strong> Amman, Jordan</p>
            <p><strong>📝 Description:</strong> ${show.summary ? show.summary.replace(/<[^>]*>/g, "") : "No description available"}</p>
            <p><strong>📅 Date:</strong> ${show.premiered || "Upcoming Event"}</p>
            <p><strong>🏷️ Category:</strong> ${show.genres.join(", ") || "General"}</p>
          </div>
        `;
      });

      container.innerHTML = content;
    })
    .catch(() => {
      container.innerHTML = `
        <div class="card">
          <h3>⚠️ Failed to load events</h3>
          <p>Please try again later.</p>
        </div>
      `;
    });
}

btn.addEventListener("click", loadActivities);
loadActivities();