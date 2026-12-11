
// ===================================
// MOVIEVERSE - MOVIE COLLECTIONS
// ===================================

const movieCollections = {

    "Marvel": [
        ["Iron Man", 2008],
        ["The Incredible Hulk", 2008],
        ["Iron Man 2", 2010],
        ["Thor", 2011],
        ["Captain America: The First Avenger", 2011],
        ["The Avengers", 2012],
        ["Iron Man 3", 2013],
        ["Thor: The Dark World", 2013],
        ["Captain America: The Winter Soldier", 2014],
        ["Guardians of the Galaxy", 2014],
        ["Avengers: Age of Ultron", 2015],
        ["Ant-Man", 2015],
        ["Captain America: Civil War", 2016],
        ["Doctor Strange", 2016],
        ["Guardians of the Galaxy Vol. 2", 2017],
        ["Spider-Man: Homecoming", 2017],
        ["Thor: Ragnarok", 2017],
        ["Black Panther", 2018],
        ["Avengers: Infinity War", 2018],
        ["Ant-Man and the Wasp", 2018],
        ["Captain Marvel", 2019],
        ["Avengers: Endgame", 2019],
        ["Spider-Man: Far From Home", 2019],
        ["Black Widow", 2021],
        ["Shang-Chi and the Legend of the Ten Rings", 2021],
        ["Eternals", 2021],
        ["Spider-Man: No Way Home", 2021],
        ["Doctor Strange in the Multiverse of Madness", 2022],
        ["Thor: Love and Thunder", 2022],
        ["Black Panther: Wakanda Forever", 2022],
        ["Ant-Man and the Wasp: Quantumania", 2023],
        ["Guardians of the Galaxy Vol. 3", 2023],
        ["The Marvels", 2023],
        ["Deadpool & Wolverine", 2024],
        ["Captain America: Brave New World", 2025],
        ["Thunderbolts*", 2025],
        ["The Fantastic Four: First Steps", 2025]
    ],

    "DC": [
        ["Man of Steel", 2013],
        ["Batman v Superman: Dawn of Justice", 2016],
        ["Suicide Squad", 2016],
        ["Wonder Woman", 2017],
        ["Justice League", 2017],
        ["Aquaman", 2018],
        ["Shazam!", 2019],
        ["Joker", 2019],
        ["Birds of Prey", 2020],
        ["Wonder Woman 1984", 2020],
        ["The Suicide Squad", 2021],
        ["The Batman", 2022],
        ["Black Adam", 2022],
        ["Shazam! Fury of the Gods", 2023],
        ["The Flash", 2023],
        ["Blue Beetle", 2023],
        ["Aquaman and the Lost Kingdom", 2023],
        ["Joker: Folie à Deux", 2024],
        ["Superman", 2025]
    ],

    "Harry Potter": [
        ["Harry Potter and the Philosopher's Stone", 2001],
        ["Harry Potter and the Chamber of Secrets", 2002],
        ["Harry Potter and the Prisoner of Azkaban", 2004],
        ["Harry Potter and the Goblet of Fire", 2005],
        ["Harry Potter and the Order of the Phoenix", 2007],
        ["Harry Potter and the Half-Blood Prince", 2009],
        ["Harry Potter and the Deathly Hallows: Part 1", 2010],
        ["Harry Potter and the Deathly Hallows: Part 2", 2011]
    ],

    "Pirates of the Caribbean": [
        ["The Curse of the Black Pearl", 2003],
        ["Dead Man's Chest", 2006],
        ["At World's End", 2007],
        ["On Stranger Tides", 2011],
        ["Dead Men Tell No Tales", 2017]
    ],

    "Mission Impossible": [
        ["Mission: Impossible", 1996],
        ["Mission: Impossible 2", 2000],
        ["Mission: Impossible III", 2006],
        ["Mission: Impossible - Ghost Protocol", 2011],
        ["Mission: Impossible - Rogue Nation", 2015],
        ["Mission: Impossible - Fallout", 2018],
        ["Mission: Impossible - Dead Reckoning", 2023],
        ["Mission: Impossible - The Final Reckoning", 2025]
    ],

    "Fast and Furious": [
        ["The Fast and the Furious", 2001],
        ["2 Fast 2 Furious", 2003],
        ["The Fast and the Furious: Tokyo Drift", 2006],
        ["Fast & Furious", 2009],
        ["Fast Five", 2011],
        ["Fast & Furious 6", 2013],
        ["Furious 7", 2015],
        ["The Fate of the Furious", 2017],
        ["Fast & Furious Presents: Hobbs & Shaw", 2019],
        ["F9", 2021],
        ["Fast X", 2023]
    ],

    "Terminator": [
        ["The Terminator", 1984],
        ["Terminator 2: Judgment Day", 1991],
        ["Terminator 3: Rise of the Machines", 2003],
        ["Terminator Salvation", 2009],
        ["Terminator Genisys", 2015],
        ["Terminator: Dark Fate", 2019]
    ]
};


const movieImages = {
    // --------------------marvel-------------------------
    "Iron Man": "image/iron-man.jpg",
    "The Incredible Hulk": "image/incredible-hulk.jpg",
    "Iron Man 2": "image/iron-man-2.jpg",
    "Thor": "image/thor.jpg",
    "Captain America: The First Avenger": "image/captain-america-the-first-avenger.jpg",
    "The Avengers": "image/the-avengers.jpg",
    "Iron Man 3": "image/iron-man-3.jpg",
    "Thor: The Dark World": "image/thor-the-dark-world.jpg",
    "Captain America: The Winter Soldier": "image/captain-america-the-winter-soldier.jpg",
    "Guardians of the Galaxy": "image/guardians-of-the-galaxy.jpg",
    "Avengers: Age of Ultron": "image/avengers-age-of-ultron.jpg",
    "Ant-Man": "image/ant-man.jpg",
    "Captain America: Civil War": "image/captain-america-civil-war.jpg",
    "Doctor Strange": "image/doctor-strange.jpg",
    "Guardians of the Galaxy Vol. 2": "image/guardians-of-the-galaxy-vol-2.jpg",
    "Spider-Man: Homecoming": "image/spider-man-homecoming.jpg",
    "Thor: Ragnarok": "image/thor-ragnarok.jpg",
    "Black Panther": "image/black-panther.jpg",
    "Avengers: Infinity War": "image/avengers-infinity-war.jpg",
    "Ant-Man and the Wasp": "image/ant-man-and-the-wasp.jpg",
    "Captain Marvel": "image/captain-marvel.jpg",
    "Avengers: Endgame": "image/avengers-endgame.jpg",
    "Spider-Man: Far From Home": "image/spider-man-far-from-home.jpg",
    "Black Widow": "image/black-widow.jpg",
    "Shang-Chi and the Legend of the Ten Rings": "image/shang-chi.jpg",
    "Eternals": "image/eternals.jpg",
    "Spider-Man: No Way Home": "image/spider-man-no-way-home.jpg",
    "Doctor Strange in the Multiverse of Madness": "image/doctor-strange-multiverse-of-madness.jpg",
    "Thor: Love and Thunder": "image/thor-love-and-thunder.jpg",
    "Black Panther: Wakanda Forever": "image/black-panther-wakanda-forever.jpg",
    "Ant-Man and the Wasp: Quantumania": "image/ant-man-and-the-wasp-quantumania.jpg",
    "Guardians of the Galaxy Vol. 3": "image/guardians-of-the-galaxy-vol-3.jpg",
    "The Marvels": "image/the-marvels.jpg",
    "Deadpool & Wolverine": "image/deadpool-and-wolverine.jpg",
    "Captain America: Brave New World": "image/captain-america-brave-new-world.jpg",
    "Thunderbolts*": "image/thunderbolts.jpg",
    "The Fantastic Four: First Steps": "image/the-fantastic-four-first-steps.jpg",
    // --------------------dc-------------------------
    "Man of Steel": "image/man-of-steel.jpg",
    "Batman v Superman: Dawn of Justice": "image/batman-v-superman-dawn-of-justice.jpg",
    "Suicide Squad": "image/suicide-squad.jpg",
    "Wonder Woman": "image/wonder-woman.jpg",
    "Justice League": "image/justice-league.jpg",
    "Aquaman": "image/aquaman.jpg",
    "Shazam!": "image/shazam.jpg",
    "Joker": "image/joker.jpg",
    "Birds of Prey": "image/birds-of-prey.jpg",
    "Wonder Woman 1984": "image/wonder-woman-1984.jpg",
    "The Suicide Squad": "image/the-suicide-squad.jpg",
    "The Batman": "image/the-batman.jpg",
    "Black Adam": "image/black-adam.jpg",
    "Shazam! Fury of the Gods": "image/shazam-fury-of-the-gods.jpg",
    "The Flash": "image/the-flash.jpg",
    "Blue Beetle": "image/blue-beetle.jpg",
    "Aquaman and the Lost Kingdom": "image/aquaman-and-the-lost-kingdom.jpg",
    "Joker: Folie à Deux": "image/joker-folie-a-deux.jpg",
    "Superman": "image/superman.jpg",

    // --------------------- Harry potter ------------------------


    "Harry Potter and the Philosopher's Stone": "image/harry-potter-and-the-philosophers-stone.jpg",
    "Harry Potter and the Chamber of Secrets": "image/harry-potter-and-the-chamber-of-secrets.jpg",
    "Harry Potter and the Prisoner of Azkaban": "image/harry-potter-and-the-prisoner-of-azkaban.jpg",
    "Harry Potter and the Goblet of Fire": "image/harry-potter-and-the-goblet-of-fire.jpg",
    "Harry Potter and the Order of the Phoenix": "image/harry-potter-and-the-order-of-the-phoenix.jpg",
    "Harry Potter and the Half-Blood Prince": "image/harry-potter-and-the-half-blood-prince.jpg",
    "Harry Potter and the Deathly Hallows: Part 1": "image/harry-potter-and-the-deathly-hallows-part-1.jpg",
    "Harry Potter and the Deathly Hallows: Part 2": "image/harry-potter-and-the-deathly-hallows-part-2.jpg",

    // ---------------------Pireates of careabien ------------------------


    "The Curse of the Black Pearl": "image/the-curse-of-the-black-pearl.jpg",
    "Dead Man's Chest": "image/dead-mans-chest.jpg",
    "At World's End": "image/at-worlds-end.jpg",
    "On Stranger Tides": "image/on-stranger-tides.jpg",
    "Dead Men Tell No Tales": "image/dead-men-tell-no-tales.jpg",

 // --------------------  mission imposible  ------------------------
 
    "Mission: Impossible": "image/mission-impossible.jpg",
    "Mission: Impossible 2": "image/mission-impossible-2.jpg",
    "Mission: Impossible III": "image/mission-impossible-3.jpg",
    "Mission: Impossible - Ghost Protocol": "image/mission-impossible-ghost-protocol.jpg",
    "Mission: Impossible - Rogue Nation": "image/mission-impossible-rogue-nation.jpg",
    "Mission: Impossible - Fallout": "image/mission-impossible-fallout.jpg",
    "Mission: Impossible - Dead Reckoning": "image/mission-impossible-dead-reckoning.jpg",
    "Mission: Impossible - The Final Reckoning": "image/mission-impossible-the-final-reckoning.jpg",

    "The Fast and the Furious": "image/the-fast-and-the-furious.jpg",
    "2 Fast 2 Furious": "image/2-fast-2-furious.jpg",
    "The Fast and the Furious: Tokyo Drift": "image/the-fast-and-the-furious-tokyo-drift.jpg",
    "Fast & Furious": "image/fast-and-furious.jpg",
    "Fast Five": "image/fast-five.jpg",
    "Fast & Furious 6": "image/fast-and-furious-6.jpg",
    "Furious 7": "image/furious-7.jpg",
    "The Fate of the Furious": "image/the-fate-of-the-furious.jpg",
    "Fast & Furious Presents: Hobbs & Shaw": "image/hobbs-and-shaw.jpg",
    "F9": "image/f9.jpg",
    "Fast X": "image/fast-x.jpg",

    "The Terminator": "image/the-terminator.jpg",
    "Terminator 2: Judgment Day": "image/terminator-2-judgment-day.jpg",
    "Terminator 3: Rise of the Machines": "image/terminator-3-rise-of-the-machines.jpg",
    "Terminator Salvation": "image/terminator-salvation.jpg",
    "Terminator Genisys": "image/terminator-genisys.jpg",
    "Terminator: Dark Fate": "image/terminator-dark-fate.jpg"
};


// ===================================
// CREATE MOVIE ARRAY
// ===================================

const movies = Object.entries(movieCollections).flatMap(
    ([category, movieList]) =>
        movieList.map(([name, year], index) => ({
            id: `${category}-${index}`,
            name,
            year,
            category
        }))
);


// ===================================
// LOCAL STORAGE
// ===================================

let watchedMovies = [];
let favoriteMovies = [];

try {
    const savedMovies = JSON.parse(
        localStorage.getItem("watchedMovies") || "[]"
    );

    if (Array.isArray(savedMovies)) {
        watchedMovies = savedMovies;
    }

    const savedFavorites = JSON.parse(
        localStorage.getItem("favoriteMovies") || "[]"
    );

    if (Array.isArray(savedFavorites)) {
        favoriteMovies = savedFavorites;
    }
} catch (error) {
    console.error("Unable to load watch history:", error);
}

let currentCategory = "";

const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const globalSearchInput = document.getElementById("globalSearchInput");
const globalSearchBtn = document.getElementById("globalSearchBtn");


// ===================================
// SAVE PROGRESS
// ===================================

function saveProgress() {
    localStorage.setItem(
        "watchedMovies",
        JSON.stringify(watchedMovies)
    );
    localStorage.setItem(
        "favoriteMovies",
        JSON.stringify(favoriteMovies)
    );
}


// ===================================
// UPDATE DASHBOARD
// ===================================

function updateStats() {

    const total = movies.length;
    const watched = watchedMovies.length;
    const remaining = total - watched;

    const percentage = total === 0
        ? 0
        : Math.round((watched / total) * 100);

    document.getElementById("totalMovies").textContent = total;

    document.getElementById("watchedMovies").textContent = watched;

    document.getElementById("remainingMovies").textContent = remaining;

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
}


// ===================================
// SELECT CATEGORY
// ===================================

function selectCategory(category) {

    currentCategory = category;

    document.getElementById("categorySection").style.display = "none";

    document.getElementById("movieSection").style.display = "block";

    document.getElementById("selectedCategory").textContent =
        category + " Movies 🎬";

    searchInput.value = "";

    sortSelect.value = "default";

    renderMovies();
}


// ===================================
// BACK TO UNIVERSES
// ===================================

function showCategories() {

    document.getElementById("categorySection").style.display = "block";

    document.getElementById("movieSection").style.display = "none";

    currentCategory = "";

    searchInput.value = "";
}


// ===================================
// DISPLAY MOVIES
// ===================================

function renderMovies() {

    let filteredMovies;
    if (currentCategory === "ALL") {
        filteredMovies = [...movies];
    } else if (currentCategory === "WATCHED") {
        filteredMovies = movies.filter(movie => watchedMovies.includes(movie.id));
    } else if (currentCategory === "FAVORITES") {
        filteredMovies = movies.filter(movie => favoriteMovies.includes(movie.id));
    } else {
        filteredMovies = movies.filter(movie => movie.category === currentCategory);
    }

    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    filteredMovies = filteredMovies.filter(movie =>
        movie.name.toLowerCase().includes(searchValue) ||
        movie.year.toString().includes(searchValue)
    );

    // Sorting
    if (sortSelect.value === "az") {
        filteredMovies.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (sortSelect.value === "za") {
        filteredMovies.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    if (sortSelect.value === "oldest") {
        filteredMovies.sort((a, b) => a.year - b.year);
    }

    if (sortSelect.value === "newest") {
        filteredMovies.sort((a, b) => b.year - a.year);
    }

    movieContainer.innerHTML = "";

    if (filteredMovies.length === 0) {
        movieContainer.innerHTML =
            '<p class="empty-message">No movies found! 🔍</p>';
        return;
    }

    filteredMovies.forEach(movie => {

        const isWatched = watchedMovies.includes(movie.id);

        const card = document.createElement("div");
        card.className = "movie-card";

        let topElement;
        if (movieImages[movie.name]) {
            topElement = document.createElement("img");
            topElement.className = "movie-poster";
            topElement.src = movieImages[movie.name];
            topElement.alt = movie.name;
            topElement.width = 150;
            topElement.height = 200;
        } else {
            topElement = document.createElement("div");
            topElement.className = "movie-icon";
            topElement.textContent = "🎬";
        }

        const isFavorite = favoriteMovies.includes(movie.id);
        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.className = "favorite-btn" + (isFavorite ? " active" : "");
        favBtn.textContent = isFavorite ? "♥" : "♡";
        favBtn.title = isFavorite ? "Remove from Favorites" : "Add to Favorites";
        favBtn.addEventListener("click", () => {
            toggleFavorite(movie);
        });

        const title = document.createElement("h3");
        title.textContent = movie.name;

        const year = document.createElement("p");
        year.textContent = "Release Year: " + movie.year;

        const category = document.createElement("p");
        category.textContent = movie.category;

        const button = document.createElement("button");

        button.textContent = isWatched
            ? "✓ Watched | Undo"
            : "Mark as Watched";

        button.classList.toggle("watched", isWatched);

        button.addEventListener("click", () => {
            toggleWatched(movie);
        });

        card.append(
            topElement,
            favBtn,
            title,
            year,
            category,
            button
        );

        movieContainer.appendChild(card);
    });
}


// ===================================
// WATCHED / UNWATCHED
// ===================================

function toggleFavorite(movie) {
    if (favoriteMovies.includes(movie.id)) {
        favoriteMovies = favoriteMovies.filter(id => id !== movie.id);
    } else {
        favoriteMovies.push(movie.id);
    }
    saveProgress();
    renderMovies();
}

function toggleWatched(movie) {

    const isWatched = watchedMovies.includes(movie.id);

    if (isWatched) {

        watchedMovies = watchedMovies.filter(
            id => id !== movie.id
        );

    } else {

        watchedMovies.push(movie.id);

        const trailerUrl =
            "https://www.youtube.com/results?search_query=" +
            encodeURIComponent(
                movie.name + " " + movie.year + " official trailer"
            );

        window.open(trailerUrl, "_blank");
    }

    saveProgress();

    document.getElementById("navHomeBtn").addEventListener("click", showCategories);

document.getElementById("navWatchlistBtn").addEventListener("click", () => {
    currentCategory = "WATCHED";
    document.getElementById("categorySection").style.display = "none";
    document.getElementById("movieSection").style.display = "block";
    document.getElementById("selectedCategory").textContent = "My Watch List 🎬";
    searchInput.value = "";
    sortSelect.value = "default";
    renderMovies();
});

document.getElementById("navFavoritesBtn").addEventListener("click", () => {
    currentCategory = "FAVORITES";
    document.getElementById("categorySection").style.display = "none";
    document.getElementById("movieSection").style.display = "block";
    document.getElementById("selectedCategory").textContent = "Favorites ♥";
    searchInput.value = "";
    sortSelect.value = "default";
    renderMovies();
});

updateStats();

    renderMovies();
}


// ===================================
// SEARCH
// ===================================

searchInput.addEventListener("input", renderMovies);

function handleGlobalSearch() {
    const query = globalSearchInput.value.trim();
    currentCategory = "ALL";
    document.getElementById("categorySection").style.display = "none";
    document.getElementById("movieSection").style.display = "block";
    document.getElementById("selectedCategory").textContent = query
        ? `Search Results for "${query}" 🔍`
        : "All Movies 🎬";
    searchInput.value = query;
    sortSelect.value = "default";
    renderMovies();
}

globalSearchBtn.addEventListener("click", handleGlobalSearch);
globalSearchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        handleGlobalSearch();
    }
});


// ===================================
// SORT
// ===================================

sortSelect.addEventListener("change", renderMovies);


// ===================================
// RESET WATCH PROGRESS
// ===================================

document.getElementById("resetBtn").addEventListener("click", () => {

    const confirmReset = confirm(
        "Are you sure you want to reset all watch progress?"
    );

    if (confirmReset) {

        watchedMovies = [];

        saveProgress();

        document.getElementById("navHomeBtn").addEventListener("click", showCategories);

document.getElementById("navWatchlistBtn").addEventListener("click", () => {
    currentCategory = "WATCHED";
    document.getElementById("categorySection").style.display = "none";
    document.getElementById("movieSection").style.display = "block";
    document.getElementById("selectedCategory").textContent = "My Watch List 🎬";
    searchInput.value = "";
    sortSelect.value = "default";
    renderMovies();
});

document.getElementById("navFavoritesBtn").addEventListener("click", () => {
    currentCategory = "FAVORITES";
    document.getElementById("categorySection").style.display = "none";
    document.getElementById("movieSection").style.display = "block";
    document.getElementById("selectedCategory").textContent = "Favorites ♥";
    searchInput.value = "";
    sortSelect.value = "default";
    renderMovies();
});

updateStats();

        renderMovies();

        alert("Watch progress reset successfully!");
    }
});


// ===================================
// EXPORT WATCH HISTORY
// ===================================

document.getElementById("exportBtn").addEventListener("click", () => {

    const history = movies
        .filter(movie => watchedMovies.includes(movie.id))
        .map(movie => ({
            name: movie.name,
            year: movie.year,
            category: movie.category,
            status: "Watched"
        }));

    const file = new Blob(
        [JSON.stringify(history, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = "MovieVerse-History.json";

    link.click();

    URL.revokeObjectURL(url);
});


// ===================================
// INITIAL LOAD
// ===================================

document.getElementById("navHomeBtn").addEventListener("click", showCategories);

document.getElementById("navWatchlistBtn").addEventListener("click", () => {
    currentCategory = "WATCHED";
    document.getElementById("categorySection").style.display = "none";
    document.getElementById("movieSection").style.display = "block";
    document.getElementById("selectedCategory").textContent = "My Watch List 🎬";
    searchInput.value = "";
    sortSelect.value = "default";
    renderMovies();
});

document.getElementById("navFavoritesBtn").addEventListener("click", () => {
    currentCategory = "FAVORITES";
    document.getElementById("categorySection").style.display = "none";
    document.getElementById("movieSection").style.display = "block";
    document.getElementById("selectedCategory").textContent = "Favorites ♥";
    searchInput.value = "";
    sortSelect.value = "default";
    renderMovies();
});

updateStats();
