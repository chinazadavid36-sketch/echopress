let newsContainer = document.getElementById('newsContainer');
let newsDetailContainer = document.getElementById('newsDetailContainer');
let newsArticle = [];

// ===== Randomize (shuffle helper) =====
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ===== Display News =====
function newsContents(newsStatement) {
    newsContainer.innerHTML = '';
    newsDetailContainer.style.display = 'none';
    newsContainer.style.display = 'grid';

    // shuffle before displaying
    let randomizedNews = shuffleArray([...newsStatement]);

    randomizedNews.forEach((newsContent, index) => {
        let authorName = newsContent.source.name ? newsContent.source.name : "Unknown";

        let container = document.createElement('div');
        container.classList.add('news-content');
        container.dataset.newsId = index;

        container.innerHTML = `
            <img src="${newsContent.image}" alt="News Image">
            <div class="details">
                <h2> TITLE: ${newsContent.title}</h2>
                <p> Author: ${newsContent.source.name}</p>
                <p> Published: ${newsContent.publishedAt}</p>
            </div>
        `;
        newsContainer.appendChild(container);
    });
}

// ===== Default Load (top headlines on start) =====
document.addEventListener('DOMContentLoaded', function () {
    fetch('https://gnews.io/api/v4/top-headlines?country=us&token=2ada8955183833dfd248f4e4556354a8')
        .then(response => response.json())
        .then(data => {
            newsArticle = data.articles;
            newsContents(newsArticle);
        })
        .catch(error => {
            console.error('Error loading page:', error);
        });
});

// ===== Show News Details =====
function newsDetails(details) {
    newsContainer.style.display = "none";
    newsDetailContainer.style.display = "";

    let authorName = details.source.name ? details.source.name : "Unknown";

    newsDetailContainer.innerHTML = `
    <div class="btn-wrapper">
        <button id="backBtn"> <i class='bxr bx-arrow-left-stroke'></i>Back to Menu </button>
    </div>
        <img src ="${details.image}" alt="News Image">
        <h3>TITLE: ${details.title}</h3>
        <p>AUTHOR: ${details.source.name}</p>
        <p>Published on: ${details.publishedAt}</p>
        <p>The News in Full: ${details.description}</p>
        <div class ="link">
            <a href="${details.url}" target="_blank">Read More<i class='bxr bx-arrow-right'></i> </a>
        </div>
    `;

    document.getElementById("backBtn").addEventListener("click", function () {
        newsContents(newsArticle);
    });
}

// ===== Handle click on news card =====
newsContainer.addEventListener('click', (event) => {
    const locate = event.target.closest(".news-content");
    if (locate) {
        const newsId = locate.dataset.newsId;
        const selectedNews = newsArticle[parseInt(newsId)];
        if (selectedNews) {
            newsDetails(selectedNews);
        }
    }
});

// ===== LIVE SEARCH WHILE TYPING =====
const searchInput = document.querySelector(".inputDiv input");

let typingTimer;
searchInput.addEventListener("input", function () {
    clearTimeout(typingTimer);
    const query = searchInput.value.trim();

    if (!query) {
        return;
    }

    typingTimer = setTimeout(() => {
        // ✅ Correct API: use search endpoint instead of top-headlines
        fetch(`https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&lang=en&token=2ada8955183833dfd248f4e4556354a8`)
            .then(response => response.json())
            .then(data => {
                newsArticle = data.articles;
                newsContents(newsArticle); 
            })
            .catch(error => console.error("Error fetching search results:", error));
    }, 500);
});

// ===== Footer year + scroll up =====
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelector('.brand').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
