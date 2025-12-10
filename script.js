
const button = document.getElementById("search-btn");
const artistInput = document.getElementById("artist-input");
const container = document.getElementById("results-container");
const audioPlay = document.getElementById("audio-player");


button.addEventListener('click', function () {
    searchArtist()
})

button.addEventListener("keydown", function (e) {
    if (e.key === "Entrée") {
        searchArtist()
    }
})

function searchArtist() {
    container.innerHTML = "";

    let artistName = artistInput.value;

    if (artistName === "") {
        container.textContent = "Ntm";
        return;
    }

    const API_URL = `https://corsproxy.io/?https://api.deezer.com/search?q=${artistName}`;

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            data.data.forEach(track => {
                afficherTrack(track);
                console.log(track.preview);
                
            });
        })
        .catch(error => console.error("Erreur lors de la récupération des données :", error));
}


function afficherTrack(track) {

    if (!track.preview) return;

    let previewCard = document.createElement("div");
    previewCard.classList.add("track-card");

    previewCard.innerHTML = `
        <div class="cover-container">
            <img src="${track.album.cover_medium}" class="cover-image">
            <div class="play-overlay">
                <span class="play-icon">▶️</span>
            </div>
        </div>
        <h3>${track.title}</h3>
        <p>${track.artist.name}</p>
    `;

    container.appendChild(previewCard);

    previewCard.addEventListener("click", function () {
        audioPlay.src = track.preview;
        audioPlay.play();
    });
}


//* ===== BONUS : AJOUTER DES AMÉLIORATIONS (OPTIONNEL) =====
// - Mettre en surbrillance (classe CSS) la carte en cours de lecture
// - Permettre de lancer une recherche en appuyant sur la touche "Entrée" dans l'input
// - POssibilté de mettre pause sur la preview de la musique.
