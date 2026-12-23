
"use strict";

// ==========================================
// TEACHING TOOLS
// ==========================================

const teachingTools = [
    {
        id: "namepicker4",
        name: "Name Picker 4",
        description: "Classroom student selection and activities.",
        category: "classroom",
        icon: "🎯",
        url: "https://namepicker4.onrender.com/"
    },
    {
        id: "namepicker42",
        name: "Name Picker 42",
        description: "Classroom student selection and activities.",
        category: "classroom",
        icon: "👨‍🎓",
        url: "https://namepicker42.onrender.com/"
    },
    {
        id: "namepicker5",
        name: "Name Picker 5",
        description: "Random student picker and vocabulary games.",
        category: "classroom",
        icon: "🎲",
        url: "https://namepicker5.onrender.com/"
    },
    {
        id: "namepicker52",
        name: "Name Picker 52",
        description: "Classroom student selection and activities.",
        category: "classroom",
        icon: "🎮",
        url: "https://namepicker52.onrender.com/"
    },
    {
        id: "englishquiz4",
        name: "English Quiz",
        description: "Practice English questions and review answers.",
        category: "quiz",
        icon: "📝",
        url: "https://englishquiz4.onrender.com/"
    },
    {
        id: "readingcomprehension45",
        name: "Reading Comprehension",
        description: "Read English articles and practice comprehension.",
        category: "reading",
        icon: "📖",
        url: "https://readingcomprehension45.onrender.com/"
    },
    {
        id: "readingtranslation5",
        name: "Reading Translation",
        description: "Read English texts with Chinese translations.",
        category: "reading",
        icon: "🌐",
        url: "https://readingtranslation5.onrender.com/"
    },
    {
        id: "vocabularylist5",
        name: "Vocabulary List",
        description: "Search and review English vocabulary.",
        category: "resources",
        icon: "📚",
        url: "https://vocabularylist5.onrender.com/"
    },
    {
        id: "passive voice",
        name: "passive voice",
        description: "passive voice.",
        category: "resources",
        icon: "📄",
        url: "https://passivevoiceteaching4.onrender.com/"
    },
    {
        id: " ",
        name: "m-vocabulary",
        description: " ",
        category: "resources",
        icon: "📄",
        url: "https://m-vocabulary4.onrender.com"
    },
     {
        id: " ",
        name: "moral-vocabulary",
        description: " ",
        category: "resources",
        icon: "📄",
        url: "https://moral-vocabulary5.onrender.com"
    }, 
    {
        id: " ",
        name: "non-infi",
        description: " ",
        category: "resources",
        icon: "📄",
        url: "https://unit11non-finite.onrender.com"
    },
    {
        id: " ",
        name: "quiz-5",
        description: " ",
        category: "resources",
        icon: "📄",
        url: "https://englishquiz5.onrender.com"
    },
    {
        id: " ",
        name: "english dictation",
        description: " ",
        category: "resources",
        icon: "📄",
        url: "https://english-dictation4.onrender.com"
    },
    {
        id: " ",
        name: "word by word",
        description: " ",
        category: "resources",
        icon: "📄",
        url: "https://wordbywordtranslation.onrender.com"
    }
    
    /*,
    {
        id: "filereader45",
        name: "File Reader",
        description: "Access and read teaching materials.",
        category: "resources",
        icon: "📄",
        url: "https://filereader45.onrender.com/"
    }*/
];

// ==========================================
// SETTINGS AND STATE
// ==========================================

const categoryNames = {
    classroom: "Classroom Tools",
    quiz: "English Quiz",
    reading: "Reading",
    resources: "Learning Resources"
};

let currentCategory = "all";
let searchText = "";

// Safely read browser storage.

function readStorage(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function getFavorites() {
    return readStorage("teachingFavorites");
}

function getRecent() {
    return readStorage("teachingRecent");
}

// ==========================================
// RENDER TOOL CARDS
// ==========================================

function renderTools() {
    const sectionsContainer = document.getElementById("toolSections");
    const emptyMessage = document.getElementById("emptyMessage");

    sectionsContainer.innerHTML = "";

    const favorites = getFavorites();

    const filteredTools = teachingTools.filter(tool => {
        const matchesSearch =
            tool.name.toLowerCase().includes(searchText) ||
            tool.description.toLowerCase().includes(searchText) ||
            tool.id.toLowerCase().includes(searchText);

        const matchesCategory =
            currentCategory === "all" ||
            currentCategory === tool.category ||
            (
                currentCategory === "favorites" &&
                favorites.includes(tool.id)
            );

        return matchesSearch && matchesCategory;
    });

    if (filteredTools.length === 0) {
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;

    const categories = [
        "classroom",
        "quiz",
        "reading",
        "resources"
    ];

    categories.forEach(category => {
        const categoryTools = filteredTools.filter(
            tool => tool.category === category
        );

        if (categoryTools.length === 0) return;

        const section = document.createElement("section");
        section.className = "section";

        const title = document.createElement("h2");
        title.className = "section-title";
        title.textContent = categoryNames[category];

        const grid = document.createElement("div");
        grid.className = "tool-grid";

        categoryTools.forEach(tool => {
            grid.appendChild(createToolCard(tool, favorites));
        });

        section.appendChild(title);
        section.appendChild(grid);

        sectionsContainer.appendChild(section);
    });
}

function createToolCard(tool, favorites) {
    const card = document.createElement("article");
    card.className = "tool-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const icon = document.createElement("div");
    icon.className = "tool-icon";
    icon.textContent = tool.icon;

    const favoriteButton = document.createElement("button");
    const isFavorite = favorites.includes(tool.id);

    favoriteButton.className = "favorite-button";
    favoriteButton.classList.toggle("favorited", isFavorite);
    favoriteButton.textContent = isFavorite ? "★" : "☆";
    favoriteButton.title = isFavorite
        ? "Remove from favorites"
        : "Add to favorites";
    favoriteButton.setAttribute("aria-label", favoriteButton.title);

    favoriteButton.addEventListener("click", () => {
        toggleFavorite(tool.id);
    });

    top.appendChild(icon);
    top.appendChild(favoriteButton);

    const title = document.createElement("h3");
    title.textContent = tool.name;

    const description = document.createElement("p");
    description.textContent = tool.description;

    const link = document.createElement("a");
    link.className = "open-button";
    link.href = tool.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Open Website ↗";

    link.addEventListener("click", () => {
        recordRecent(tool.id);
    });

    card.appendChild(top);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(link);

    return card;
}

// ==========================================
// FAVORITES
// ==========================================

function toggleFavorite(id) {
    let favorites = getFavorites();

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "teachingFavorites",
        JSON.stringify(favorites)
    );

    renderTools();
}

// ==========================================
// RECENTLY USED
// ==========================================

function recordRecent(id) {
    let recent = getRecent();

    recent = recent.filter(item => item !== id);
    recent.unshift(id);
    recent = recent.slice(0, 5);

    localStorage.setItem(
        "teachingRecent",
        JSON.stringify(recent)
    );

    renderRecent();
}

function renderRecent() {
    const recentList = document.getElementById("recentList");
    const recentSection = document.getElementById("recentSection");

    recentList.innerHTML = "";

    const recentTools = getRecent()
        .map(id => teachingTools.find(tool => tool.id === id))
        .filter(Boolean);

    recentSection.hidden = recentTools.length === 0;

    recentTools.forEach(tool => {
        const link = document.createElement("a");

        link.className = "recent-item";
        link.href = tool.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = tool.icon + " " + tool.name;

        link.addEventListener("click", () => {
            recordRecent(tool.id);
        });

        recentList.appendChild(link);
    });
}

// ==========================================
// SEARCH
// ==========================================

document.getElementById("searchInput")
    .addEventListener("input", function () {
        searchText = this.value.trim().toLowerCase();
        renderTools();
    });

// ==========================================
// CATEGORY FILTERS
// ==========================================

document.querySelectorAll(".filter-button")
    .forEach(button => {
        button.addEventListener("click", () => {
            currentCategory = button.dataset.category;

            document.querySelectorAll(".filter-button")
                .forEach(item => {
                    item.classList.remove("active");
                });

            button.classList.add("active");

            renderTools();
        });
    });

// ==========================================
// SHOW ALL TOOLS
// ==========================================

document.getElementById("showAllButton")
    .addEventListener("click", showAllTools);

function showAllTools() {
    currentCategory = "all";
    searchText = "";

    document.getElementById("searchInput").value = "";

    document.querySelectorAll(".filter-button")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === "all"
            );
        });

    renderTools();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ==========================================
// INITIALIZE
// ==========================================

renderTools();
renderRecent();
