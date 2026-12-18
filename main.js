import { cardss } from "./cards.js";

const searchInput = document.querySelector("#search-input");
const categorySelect = document.querySelector("#categor");
const favoritesFilter = document.querySelector("#only-favorites");
const container = document.querySelector("#main");

const STORAGE_KEY = "favorite_cards_ids";

function getFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return new Set(Array.isArray(saved) ? saved : []);
    } catch {
        return new Set();
    }
}

function saveFavorites(favoritesSet) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...favoritesSet]));
}

function renderCards() {
    const searchQuery = searchInput.value.trim().toLowerCase();
    const selectedCategory = categorySelect.value;
    const onlyFavorites = favoritesFilter.checked;
    const favorites = getFavorites();

    const filteredCards = cardss.filter((item) => {
        const matchesName = item.name.toLowerCase().includes(searchQuery);
        const matchesCategory =
            selectedCategory === "Все" || item.category === selectedCategory;
        const matchesFavorites = !onlyFavorites || favorites.has(item.id);
        return matchesName && matchesCategory && matchesFavorites;
    });

    container.replaceChildren();

    if (filteredCards.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Товары не найдены.";
        container.append(empty);
        return;
    }

    const fragment = document.createDocumentFragment();

    for (const item of filteredCards) {
        const card = document.createElement("div");
        card.classList.add("card");

        const h2 = document.createElement("h2");
        h2.textContent = item.name;

        const opis = document.createElement("p");
        opis.textContent = item.opis;

        const brand = document.createElement("p");
        brand.textContent = `Бренд: ${item.brand}`;

        const category = document.createElement("p");
        category.textContent = `Категория: ${item.category}`;

        const price = document.createElement("p");
        price.textContent = `Цена: ${item.price}`;

        const rating = document.createElement("p");
        rating.textContent = `Рейтинг: ${item.rating}`;

        const favLabel = document.createElement("label");
        const input = document.createElement("input");
        input.type = "checkbox";
        input.name = "izbran";
        input.className = "izbran";
        input.checked = favorites.has(item.id);

        input.addEventListener("change", () => {
            const currentFavorites = getFavorites();
            if (input.checked) {
                currentFavorites.add(item.id);
            } else {
                currentFavorites.delete(item.id);
            }
            saveFavorites(currentFavorites);

            if (favoritesFilter.checked) {
                renderCards();
            }
        });

        favLabel.append(input, " Избранное");
        card.append(h2, opis, brand, category, price, rating, favLabel);
        fragment.append(card);
    }

    container.append(fragment);
}

searchInput.addEventListener("input", renderCards);
categorySelect.addEventListener("change", renderCards);
favoritesFilter.addEventListener("change", renderCards);

renderCards();