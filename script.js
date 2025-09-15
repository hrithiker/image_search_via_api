let currentPage = 1;
let lastQuery = ""; // keep track of last search

function searchImages() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();

    if (query === '') {
        alert('Please enter a search term.');
        return;
    }

    // 🔥 Reset page & clear old images if it's a new query
    if (query !== lastQuery) {
        currentPage = 1;
        document.getElementById('imageContainer').innerHTML = "";
    }
    lastQuery = query;

    const apiKey = "HTeM1exfi9YoVHppoC0BClxfa1L3Cx2P--K7ZdzGh0g";
    const apiUrl = `https://api.unsplash.com/search/photos?query=${query}&page=${currentPage}`;

    fetch(apiUrl, {
        headers: {
            Authorization: `Client-ID ${apiKey}`
        }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Unsplash API error: " + response.status);
            }
            return response.json();
        })
        .then(data => {
            displayImages(data.results);
            document.querySelector('.button-container').style.display = 'block';
            currentPage++; // only after successful fetch
        })
        .catch(error => console.error("Error fetching images:", error));
}

function displayImages(images) {
    const imageContainer = document.getElementById('imageContainer');

    images.forEach(image => {
        const imgElement = document.createElement('img');
        imgElement.src = image.urls.regular;
        imgElement.alt = image.alt_description || "Unsplash Image";

        const cardElement = document.createElement('div');
        cardElement.classList.add('image-card');
        cardElement.appendChild(imgElement);

        imageContainer.appendChild(cardElement);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const buttonContainer = document.querySelector('.button-container');
    buttonContainer.style.display = 'none';

    // ✅ Add Enter key support
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            searchImages();
        }
    });
});

function showMore() {
    searchImages();
}
