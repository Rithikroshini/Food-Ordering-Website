
/* =========================================================
   FOODIE - COMPLETE JAVASCRIPT
   Tamil + English | Food API | Cart | Wishlist | Orders
   Rewards | Pantry | Reservations | Analytics | Chatbot
   Professional Sidebar | Privacy Policy | Terms
========================================================= */

const API = "https://www.themealdb.com/api/json/v1/1/";

const STORAGE = {
    cart: "foodie_cart",
    wishlist: "foodie_wishlist",
    orders: "foodie_orders",
    points: "foodie_points",
    members: "foodie_group_members",
    pantry: "foodie_pantry",
    reservations: "foodie_reservations",
    schedules: "foodie_schedules",
    language: "foodie_language",
    theme: "foodie_theme",
    scratchDate: "foodie_scratch_date"
};

function loadData(key, fallback = []) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function $(id) {
    return document.getElementById(id);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

let cart = loadData(STORAGE.cart);
let wishlist = loadData(STORAGE.wishlist);
let orders = loadData(STORAGE.orders);
let groupMembers = loadData(STORAGE.members);
let pantry = loadData(STORAGE.pantry);
let reservations = loadData(STORAGE.reservations);
let schedules = loadData(STORAGE.schedules);

let points = Number(localStorage.getItem(STORAGE.points)) || 0;
let meals = [];
let currentCategory = "All";
let currentSearch = "";
let currentLanguage = localStorage.getItem(STORAGE.language) || "en";


/* =========================================================
   1. TRANSLATIONS
========================================================= */

const translations = {
    "Home": "முகப்பு",
    "Menu": "உணவு பட்டியல்",
    "Wishlist": "விருப்பப்பட்டியல்",
    "Cart": "கூடை",
    "Orders": "ஆர்டர்கள்",
    "AI Recommendation": "உணவு பரிந்துரை",
    "Group Ordering": "குழு ஆர்டர்",
    "Rewards": "வெகுமதிகள்",
    "Nutrition Explorer": "ஊட்டச்சத்து விவரங்கள்",
    "Scratch & Win": "சுரண்டி வெல்லுங்கள்",
    "Smart Pantry": "ஸ்மார்ட் சமையலறை",
    "Table Reservation": "மேசை முன்பதிவு",
    "Scheduled Orders": "திட்டமிட்ட ஆர்டர்கள்",
    "Analytics": "புள்ளிவிவரங்கள்",
    "Chatbot": "உதவி மையம்",
    "Restaurant Locator": "உணவக இருப்பிடம்",
    "Food Comparator": "உணவு ஒப்பீடு",
    "About": "எங்களைப் பற்றி",
    "Contact": "தொடர்பு",
    "Privacy Policy": "தனியுரிமைக் கொள்கை",
    "Terms & Conditions": "விதிமுறைகள் மற்றும் நிபந்தனைகள்",

    "Welcome to FOODIE": "FOODIE-க்கு உங்களை வரவேற்கிறோம்",
    "Explore Delicious Food": "சுவையான உணவுகளை ஆராயுங்கள்",
    "Order Your Favourite Food": "உங்களுக்கு பிடித்த உணவை ஆர்டர் செய்யுங்கள்",
    "Fresh and delicious food.": "புதிய மற்றும் சுவையான உணவு.",
    "Our Restaurant": "எங்கள் உணவகம்",
    "Popular Foods": "பிரபலமான உணவுகள்",
    "Explore Menu": "உணவு பட்டியலைப் பாருங்கள்",
    "View All": "அனைத்தையும் பார்க்க",
    "About FOODIE": "FOODIE பற்றி",
    "Contact Us": "எங்களைத் தொடர்பு கொள்ளுங்கள்",
    "Why Choose Us?": "எங்களை ஏன் தேர்வு செய்ய வேண்டும்?",

    "Search": "தேடு",
    "Search food...": "உணவைத் தேடுங்கள்...",
    "Search your favourite food": "உங்களுக்கு பிடித்த உணவைத் தேடுங்கள்",
    "Add": "சேர்",
    "Remove": "நீக்கு",
    "Add to Cart": "கூடையில் சேர்",
    "View Cart": "கூடையைப் பார்க்க",
    "View Menu": "உணவு பட்டியலைப் பார்க்க",
    "Place Order": "ஆர்டர் செய்யுங்கள்",
    "Continue Shopping": "தொடர்ந்து வாங்குங்கள்",
    "Quantity": "அளவு",

    "Your cart is empty.": "உங்கள் கூடை காலியாக உள்ளது.",
    "Your wishlist is empty.": "உங்கள் விருப்பப்பட்டியல் காலியாக உள்ளது.",
    "No orders yet.": "இன்னும் ஆர்டர்கள் இல்லை.",
    "No foods found.": "உணவுகள் எதுவும் கிடைக்கவில்லை.",

    "Subtotal": "துணை மொத்தம்",
    "Delivery Fee": "விநியோகக் கட்டணம்",
    "Total": "மொத்தம்",
    "Price": "விலை",
    "Date": "தேதி",
    "Time": "நேரம்",
    "Name": "பெயர்",
    "Status": "நிலை",
    "Guests": "விருந்தினர்கள்",
    "Member": "உறுப்பினர்",
    "Expiry": "காலாவதி தேதி",

    "Chicken": "கோழி",
    "Vegetarian": "சைவம்",
    "Dessert": "இனிப்பு",
    "Seafood": "கடல் உணவு",
    "Indian": "இந்திய உணவு",
    "American": "அமெரிக்க உணவு",
    "Chinese": "சீன உணவு",

    "Fresh": "புதியது",
    "Delicious": "சுவையானது",
    "Confirmed": "உறுதிப்படுத்தப்பட்டது",
    "Pending": "நிலுவையில் உள்ளது",
    "Cancelled": "ரத்து செய்யப்பட்டது",
    "Expired": "காலாவதியானது",
    "Expiring soon": "விரைவில் காலாவதியாகும்",

    "Chicken Biryani": "சிக்கன் பிரியாணி",
    "Veg Fried Rice": "காய்கறி ஃப்ரைட் ரைஸ்",
    "Grilled Chicken": "கிரில் சிக்கன்",
    "Chocolate Cake": "சாக்லேட் கேக்",
    "Fish Curry": "மீன் குழம்பு",
    "Paneer Butter Masala": "பன்னீர் பட்டர் மசாலா",
    "Prawn Masala": "இறால் மசாலா",
    "Fresh Fruit Juice": "புதிய பழச்சாறு",
    "Masala Dosa": "மசாலா தோசை",
    "Chicken Noodles": "சிக்கன் நூடுல்ஸ்",
    "Ice Cream": "ஐஸ்கிரீம்",
    "Boiled Egg": "வேகவைத்த முட்டை",

    "Added to cart!": "கூடையில் சேர்க்கப்பட்டது!",
    "Added to wishlist!": "விருப்பப்பட்டியலில் சேர்க்கப்பட்டது!",
    "Removed from wishlist!": "விருப்பப்பட்டியலில் இருந்து நீக்கப்பட்டது!",
    "Food removed from cart.": "உணவு கூடையிலிருந்து நீக்கப்பட்டது.",
    "Order Placed Successfully!": "ஆர்டர் வெற்றிகரமாக பதிவு செய்யப்பட்டது!",
    "Please add food to your cart.": "முதலில் உணவை கூடையில் சேர்க்கவும்.",
    "Food not found.": "உணவு கிடைக்கவில்லை.",
    "Not enough points.": "போதுமான புள்ளிகள் இல்லை.",
    "Reward redeemed!": "வெகுமதி பெறப்பட்டது!",
    "Member added successfully!": "உறுப்பினர் வெற்றிகரமாக சேர்க்கப்பட்டார்!",
    "Pantry item added!": "சமையலறைப் பொருள் சேர்க்கப்பட்டது!",
    "Reservation submitted!": "முன்பதிவு சமர்ப்பிக்கப்பட்டது!",
    "Schedule saved!": "திட்டம் சேமிக்கப்பட்டது!",

    "Enter your name": "உங்கள் பெயரை உள்ளிடவும்",
    "Enter food name": "உணவின் பெயரை உள்ளிடவும்",
    "Select Date": "தேதியைத் தேர்ந்தெடுக்கவும்",
    "Select Time": "நேரத்தைத் தேர்ந்தெடுக்கவும்",
    "Select Food": "உணவைத் தேர்ந்தெடுக்கவும்",
    "Select Category": "வகையைத் தேர்ந்தெடுக்கவும்",

    "Recommended Foods": "பரிந்துரைக்கப்படும் உணவுகள்",
    "Calories": "கலோரிகள்",
    "Protein": "புரதம்",
    "Carbohydrates": "கார்போஹைட்ரேட்",
    "Fat": "கொழுப்பு",

    "Hello! Welcome to FOODIE. How can I help you?":
        "வணக்கம்! FOODIE-க்கு வரவேற்கிறோம். நான் உங்களுக்கு எப்படி உதவலாம்?",

    "You can explore our Menu page to find delicious foods!":
        "சுவையான உணவுகளைக் கண்டறிய எங்கள் உணவு பட்டியலைப் பார்க்கலாம்!",

    "Food prices are displayed on each food card.":
        "ஒவ்வொரு உணவு அட்டையிலும் விலை கொடுக்கப்பட்டுள்ளது.",

    "Open your Cart page to view and manage selected foods.":
        "நீங்கள் தேர்ந்தெடுத்த உணவுகளைப் பார்க்கவும் நிர்வகிக்கவும் கூடைக்குச் செல்லுங்கள்.",

    "This is a student demo project. Real delivery is not connected.":
        "இது மாணவர் செய்முறைத் திட்டமாகும். உண்மையான உணவு விநியோக வசதி இணைக்கப்படவில்லை.",

    "Thanks for your message! Explore our Menu, Cart and other FOODIE features.":
        "உங்கள் செய்திக்கு நன்றி! எங்கள் உணவு பட்டியல், கூடை மற்றும் பிற வசதிகளைப் பயன்படுத்துங்கள்!"
};


/* =========================================================
   2. TRANSLATION HELPERS
========================================================= */

function tr(text) {
    if (currentLanguage === "en") return text;
    return translations[text] || text;
}

function translateFoodName(name) {
    return tr(name);
}

function translateCategory(category) {
    return tr(category || "Food");
}

function formatDate(date) {
    return new Date(date).toLocaleDateString(
        currentLanguage === "ta" ? "ta-IN" : "en-IN"
    );
}

function showToast(message) {
    const toast = $("toast");
    if (!toast) return;

    toast.textContent = tr(message);
    toast.style.display = "block";

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.style.display = "none";
    }, 2500);
}


/* =========================================================
   3. FOOD DATA
========================================================= */

const fallbackMeals = [
    { idMeal: "f001", strMeal: "Chicken Biryani", strCategory: "Chicken", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=700", price: 180 },
    { idMeal: "f002", strMeal: "Veg Fried Rice", strCategory: "Vegetarian", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700", price: 120 },
    { idMeal: "f003", strMeal: "Grilled Chicken", strCategory: "Chicken", strArea: "American", strMealThumb: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700", price: 220 },
    { idMeal: "f004", strMeal: "Chocolate Cake", strCategory: "Dessert", strArea: "American", strMealThumb: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700", price: 90 },
    { idMeal: "f005", strMeal: "Fish Curry", strCategory: "Seafood", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=700", price: 190 },
    { idMeal: "f006", strMeal: "Paneer Butter Masala", strCategory: "Vegetarian", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700", price: 160 },
    { idMeal: "f007", strMeal: "Prawn Masala", strCategory: "Seafood", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=700", price: 230 },
    { idMeal: "f008", strMeal: "Fresh Fruit Juice", strCategory: "Vegetarian", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700", price: 70 },
    { idMeal: "f009", strMeal: "Masala Dosa", strCategory: "Vegetarian", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700", price: 80 },
    { idMeal: "f010", strMeal: "Chicken Noodles", strCategory: "Chicken", strArea: "Chinese", strMealThumb: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700", price: 150 },
    { idMeal: "f011", strMeal: "Ice Cream", strCategory: "Dessert", strArea: "American", strMealThumb: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700", price: 60 },
    { idMeal: "f012", strMeal: "Boiled Egg", strCategory: "Vegetarian", strArea: "Indian", strMealThumb: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700", price: 30 }
];

function getPrice(meal) {
    if (meal.price !== undefined) return Number(meal.price);

    const prices = {
        Chicken: 180,
        Vegetarian: 120,
        Seafood: 210,
        Dessert: 90,
        Beef: 200,
        Pasta: 150,
        Miscellaneous: 130
    };

    return prices[meal.strCategory] || 140;
}

function getMealImage(meal) {
    return meal.strMealThumb ||
        "https://placehold.co/600x400?text=Food";
}

function getMealById(id) {
    return meals.find(meal => meal.idMeal === id) ||
        fallbackMeals.find(meal => meal.idMeal === id) ||
        cart.find(meal => meal.idMeal === id) ||
        wishlist.find(meal => meal.idMeal === id);
}


/* =========================================================
   4. LANGUAGE SWITCHING
========================================================= */

function translateStaticContent() {
    document.documentElement.lang =
        currentLanguage === "ta" ? "ta" : "en";

    document.querySelectorAll("[data-en]").forEach(element => {
        const englishText = element.dataset.en;
        const tamilText = element.dataset.ta;

        element.textContent =
            currentLanguage === "ta"
                ? (tamilText || translations[englishText] || englishText)
                : englishText;
    });

    document.querySelectorAll("[data-en-placeholder]").forEach(element => {
        const englishText = element.dataset.enPlaceholder;
        const tamilText = element.dataset.taPlaceholder;

        element.placeholder =
            currentLanguage === "ta"
                ? (tamilText || translations[englishText] || englishText)
                : englishText;
    });

    const languageButton = $("languageBtn");

    if (languageButton) {
        languageButton.textContent =
            currentLanguage === "ta" ? "English" : "தமிழ்";
    }

    document.body.classList.toggle(
        "tamil-mode",
        currentLanguage === "ta"
    );
}

function applyLanguage() {
    translateStaticContent();

    renderHomeFoods();
    renderMenu();
    renderWishlist();
    renderCart();
    renderOrders();
    renderGroupMembers();
    renderPantry();
    renderReservations();
    renderSchedules();
    renderRewards();
    renderAnalytics();
    populateFoodOptions();
    updateCartCount();
}

function toggleLanguage() {
    currentLanguage =
        currentLanguage === "en" ? "ta" : "en";

    localStorage.setItem(STORAGE.language, currentLanguage);
    applyLanguage();

    showToast(
        currentLanguage === "ta"
            ? "தமிழ் மொழிக்கு மாற்றப்பட்டது"
            : "Language changed to English"
    );
}


/* =========================================================
   5. PROFESSIONAL SIDEBAR AND PAGE NAVIGATION
========================================================= */

function showPage(pageId) {
    const page = $(pageId);

    if (!page || !page.classList.contains("page")) {
        console.warn("FOODIE page not found:", pageId);
        return;
    }

    document.querySelectorAll(".page").forEach(item => {
        item.classList.remove("active");
    });

    page.classList.add("active");

    // Active sidebar item
    document.querySelectorAll(".sidebar-nav button").forEach(button => {
        const target = button.dataset.page ||
            getPageFromButton(button);

        const active = target === pageId;

        button.classList.toggle("active", active);

        if (active) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }
    });

    // Active footer navigation item
    document.querySelectorAll("[data-page-link]").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.pageLink === pageId
        );
    });

    closeSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    const renderFunctions = {
        home: renderHomeFoods,
        menu: renderMenu,
        wishlist: renderWishlist,
        cart: renderCart,
        orders: renderOrders,
        rewards: renderRewards,
        analytics: renderAnalytics,
        pantry: renderPantry,
        reservation: renderReservations,
        schedule: renderSchedules
    };

    if (renderFunctions[pageId]) {
        renderFunctions[pageId]();
    }
}

function getPageFromButton(button) {
    const onclick = button.getAttribute("onclick") || "";
    const match = onclick.match(/showPage\(['"]([^'"]+)['"]\)/);
    return match ? match[1] : "";
}

function toggleSidebar() {
    const sidebar = $("sidebar");
    const overlay = $("sidebarOverlay");

    if (!sidebar || !overlay) return;

    const isOpen = sidebar.classList.contains("active");

    sidebar.classList.toggle("active", !isOpen);
    overlay.classList.toggle("active", !isOpen);

    document.body.classList.toggle("sidebar-open", !isOpen);

    const toggleButton = document.querySelector(".menu-toggle");

    if (toggleButton) {
        toggleButton.setAttribute("aria-expanded", String(!isOpen));
    }
}

function closeSidebar() {
    $("sidebar")?.classList.remove("active");
    $("sidebarOverlay")?.classList.remove("active");

    document.body.classList.remove("sidebar-open");

    const toggleButton = document.querySelector(".menu-toggle");

    if (toggleButton) {
        toggleButton.setAttribute("aria-expanded", "false");
    }
}

function initializeSidebar() {
    const sidebar = $("sidebar");

    if (!sidebar) return;

    document.querySelectorAll(".sidebar-nav button").forEach(button => {
        button.addEventListener("click", () => {
            const pageId = button.dataset.page ||
                getPageFromButton(button);

            if (pageId) showPage(pageId);
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeSidebar();
    });

    const overlay = $("sidebarOverlay");

    overlay?.addEventListener("click", closeSidebar);

    // Highlight the current page
    const activePage = document.querySelector(".page.active");

    if (activePage) {
        showPage(activePage.id);
    }
}


/* =========================================================
   6. DARK MODE
========================================================= */

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const dark = document.body.classList.contains("dark-mode");

    localStorage.setItem(
        STORAGE.theme,
        dark ? "dark" : "light"
    );

    if ($("themeBtn")) {
        $("themeBtn").textContent = dark ? "☀️" : "🌙";
    }
}

function loadTheme() {
    const dark = localStorage.getItem(STORAGE.theme) === "dark";

    document.body.classList.toggle("dark-mode", dark);

    if ($("themeBtn")) {
        $("themeBtn").textContent = dark ? "☀️" : "🌙";
    }
}


/* =========================================================
   7. FOOD API
========================================================= */

async function loadFoods() {
    const status = $("menuStatus");

    if (status) {
        status.textContent = currentLanguage === "ta"
            ? "உணவுகள் ஏற்றப்படுகின்றன..."
            : "Loading delicious foods...";
    }

    try {
        const response = await fetch(API + "search.php?s=");

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();

        meals = (data.meals || []).map(meal => ({
            ...meal,
            price: getPrice(meal)
        }));

        if (!meals.length) meals = [...fallbackMeals];

        if (status) status.textContent = "";

    } catch (error) {
        console.warn("Food API unavailable:", error);

        meals = [...fallbackMeals];

        if (status) {
            status.textContent = currentLanguage === "ta"
                ? "மாதிரி உணவுகள் காட்டப்படுகின்றன."
                : "Showing sample foods because the API is unavailable.";
        }
    }

    applyLanguage();
}


/* =========================================================
   8. FOOD CARD
========================================================= */

function createFoodCard(meal) {
    const id = escapeHTML(meal.idMeal);
    const name = escapeHTML(meal.strMeal);
    const category = escapeHTML(meal.strCategory || "Food");
    const image = escapeHTML(getMealImage(meal));
    const price = getPrice(meal);

    const favourite = wishlist.some(
        item => item.idMeal === meal.idMeal
    );

    return `
        <article class="food-card">
            <img
                src="${image}"
                alt="${name}"
                loading="lazy"
                onerror="this.src='https://placehold.co/600x400?text=Food'"
            >

            <div class="food-card-content">
                <h3>${escapeHTML(translateFoodName(meal.strMeal))}</h3>
                <p>${escapeHTML(translateCategory(category))}</p>
                <p>${tr("Fresh and delicious food.")}</p>

                <div class="food-price">₹${price}</div>

                <div class="food-card-actions">
                    <button onclick="addToCart('${id}')">
                        🛒 ${tr("Add")}
                    </button>

                    <button
                        class="wishlist-btn"
                        onclick="toggleWishlist('${id}')"
                        aria-label="Toggle wishlist"
                    >
                        ${favourite ? "❤️" : "🤍"}
                    </button>
                </div>
            </div>
        </article>
    `;
}


/* =========================================================
   9. HOME AND MENU
========================================================= */

function renderHomeFoods() {
    const container = $("homeFoods");
    if (!container) return;

    container.innerHTML = meals.length
        ? meals.slice(0, 6).map(createFoodCard).join("")
        : `<p>${tr("No foods found.")}</p>`;
}

function renderMenu() {
    const container = $("menuFoods");
    if (!container) return;

    let filtered = [...meals];

    if (currentCategory !== "All") {
        filtered = filtered.filter(meal =>
            (meal.strCategory || "").toLowerCase() ===
            currentCategory.toLowerCase()
        );
    }

    if (currentSearch.trim()) {
        filtered = filtered.filter(meal =>
            meal.strMeal.toLowerCase().includes(
                currentSearch.toLowerCase()
            )
        );
    }

    container.innerHTML = filtered.length
        ? filtered.map(createFoodCard).join("")
        : `<p>${tr("No foods found.")}</p>`;
}

function loadCategory(category) {
    currentCategory = category;
    currentSearch = "";

    if ($("menuSearch2")) $("menuSearch2").value = "";

    renderMenu();
}

function searchFood() {
    currentSearch = $("menuSearch")?.value || "";
    currentCategory = "All";

    if ($("menuSearch2")) {
        $("menuSearch2").value = currentSearch;
    }

    showPage("menu");
    renderMenu();
}

function syncSearch() {
    currentSearch = $("menuSearch2")?.value || "";
    currentCategory = "All";

    if ($("menuSearch")) {
        $("menuSearch").value = currentSearch;
    }

    renderMenu();
}


/* =========================================================
   10. CART
========================================================= */

function updateCartCount() {
    const count = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
    );

    if ($("cartCount")) {
        $("cartCount").textContent = count;
    }
}

function saveCart() {
    saveData(STORAGE.cart, cart);
    updateCartCount();
}

function addToCart(id) {
    const meal = getMealById(id);

    if (!meal) {
        showToast("Food not found.");
        return;
    }

    const existing = cart.find(item => item.idMeal === id);

    if (existing) {
        existing.quantity = Number(existing.quantity || 0) + 1;
    } else {
        cart.push({
            ...meal,
            price: getPrice(meal),
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    showToast("Added to cart!");
}

function updateQuantity(id, change) {
    const item = cart.find(food => food.idMeal === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.idMeal !== id);
    }

    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.idMeal !== id);

    saveCart();
    renderCart();

    showToast("Food removed from cart.");
}

function getCartTotal() {
    return cart.reduce(
        (sum, item) => sum + getPrice(item) * item.quantity,
        0
    );
}

function renderCart() {
    const container = $("cartItems");
    if (!container) return;

    if (!cart.length) {
        container.innerHTML = `<p>${tr("Your cart is empty.")}</p>`;

        if ($("cartTotal")) $("cartTotal").textContent = "₹0";
        if ($("cartTotalDuplicate")) $("cartTotalDuplicate").textContent = "₹0";

        updateCartCount();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${escapeHTML(translateFoodName(item.strMeal))}</strong>
                <p>₹${getPrice(item)} × ${item.quantity}</p>
            </div>

            <div>
                <button onclick="updateQuantity('${escapeHTML(item.idMeal)}', -1)">−</button>
                <strong>${item.quantity}</strong>
                <button onclick="updateQuantity('${escapeHTML(item.idMeal)}', 1)">+</button>
                <button onclick="removeFromCart('${escapeHTML(item.idMeal)}')">🗑</button>
            </div>
        </div>
    `).join("");

    const total = getCartTotal();

    if ($("cartTotal")) $("cartTotal").textContent = `₹${total}`;
    if ($("cartTotalDuplicate")) $("cartTotalDuplicate").textContent = `₹${total}`;

    updateCartCount();
}


/* =========================================================
   11. ORDERS
========================================================= */

function placeOrder() {
    if (!cart.length) {
        showToast("Please add food to your cart.");
        return;
    }

    const confirmed = confirm(
        currentLanguage === "ta"
            ? "உங்கள் மாதிரி ஆர்டரை உறுதிப்படுத்துகிறீர்களா?"
            : "Confirm your demo order?"
    );

    if (!confirmed) return;

    const order = {
        id: "FD" + Date.now(),
        items: cart.map(item => ({ ...item })),
        total: getCartTotal(),
        date: new Date().toISOString(),
        status: "Confirmed"
    };

    orders.unshift(order);
    points += 10;

    saveData(STORAGE.orders, orders);
    localStorage.setItem(STORAGE.points, String(points));

    cart = [];
    saveCart();

    renderOrders();
    renderRewards();
    renderAnalytics();

    showToast("Order Placed Successfully!");
    showPage("orders");
}

function renderOrders() {
    const container = $("orderList");
    if (!container) return;

    if (!orders.length) {
        container.innerHTML = `<p>${tr("No orders yet.")}</p>`;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <h3>Order #${escapeHTML(order.id)}</h3>
            <p>${tr("Date")}: ${formatDate(order.date)}</p>
            <p>${tr("Status")}: <strong>${tr(order.status)}</strong></p>
            <h4>${tr("Menu")}</h4>

            ${order.items.map(item => `
                <p>
                    ${escapeHTML(translateFoodName(item.strMeal))}
                    × ${item.quantity}
                    — ₹${getPrice(item) * item.quantity}
                </p>
            `).join("")}

            <h4>${tr("Total")}: ₹${order.total}</h4>
        </div>
    `).join("");
}


/* =========================================================
   12. WISHLIST
========================================================= */

function toggleWishlist(id) {
    const existing = wishlist.find(item => item.idMeal === id);

    if (existing) {
        wishlist = wishlist.filter(item => item.idMeal !== id);
        showToast("Removed from wishlist!");
    } else {
        const meal = getMealById(id);
        if (!meal) return;

        wishlist.push({
            ...meal,
            price: getPrice(meal)
        });

        showToast("Added to wishlist!");
    }

    saveData(STORAGE.wishlist, wishlist);

    renderWishlist();
    renderMenu();
    renderHomeFoods();
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(item => item.idMeal !== id);

    saveData(STORAGE.wishlist, wishlist);

    renderWishlist();
    renderMenu();
    renderHomeFoods();
}

function renderWishlist() {
    const container = $("wishlistItems");
    if (!container) return;

    container.innerHTML = wishlist.length
        ? wishlist.map(createFoodCard).join("")
        : `<p>${tr("Your wishlist is empty.")}</p>`;
}


/* =========================================================
   13. RECOMMENDATION
========================================================= */

function getRecommendation() {
    const mood = $("moodChoice")?.value;
    const result = $("recommendResult");

    if (!result) return;

    if (!mood) {
        result.textContent = currentLanguage === "ta"
            ? "உணவு விருப்பத்தைத் தேர்ந்தெடுக்கவும்."
            : "Please select your food preference.";
        return;
    }

    const keywords = {
        spicy: ["chicken", "biryani", "curry", "masala"],
        sweet: ["cake", "ice cream", "dessert"],
        healthy: ["fruit", "vegetarian", "salad", "juice"],
        light: ["juice", "egg", "dosa"],
        vegetarian: ["paneer", "veg", "dosa", "fruit"]
    };

    const selectedKeywords = keywords[mood] || [];

    let recommended = meals.filter(meal =>
        selectedKeywords.some(keyword =>
            meal.strMeal.toLowerCase().includes(keyword)
        )
    );

    if (!recommended.length) recommended = meals.slice(0, 3);

    result.innerHTML = `
        <h3>${tr("Recommended Foods")}</h3>
        <div class="food-grid">
            ${recommended.slice(0, 3).map(createFoodCard).join("")}
        </div>
        <p class="demo-note">
            ${currentLanguage === "ta"
                ? "இவை விதிமுறைகளை அடிப்படையாகக் கொண்ட மாதிரி பரிந்துரைகள்."
                : "These are rule-based demo suggestions, not a real AI model."
            }
        </p>
    `;
}


/* =========================================================
   14. GROUP ORDERING
========================================================= */

function addMember() {
    const groupName = $("groupName")?.value.trim();
    const memberName = $("memberName")?.value.trim();

    if (!groupName || !memberName) {
        showToast(
            currentLanguage === "ta"
                ? "குழு மற்றும் உறுப்பினர் பெயரை உள்ளிடவும்."
                : "Enter group name and member name."
        );
        return;
    }

    groupMembers.push({
        group: groupName,
        name: memberName,
        date: new Date().toISOString()
    });

    saveData(STORAGE.members, groupMembers);

    $("memberName").value = "";

    renderGroupMembers();
    showToast("Member added successfully!");
}

function renderGroupMembers() {
    const result = $("groupResult");
    if (!result) return;

    result.innerHTML = groupMembers.length
        ? groupMembers.map(member => `
            <div class="info-card">
                <h3>${escapeHTML(member.group)}</h3>
                <p>${tr("Member")}: ${escapeHTML(member.name)}</p>
            </div>
        `).join("")
        : `<p>${currentLanguage === "ta"
            ? "உறுப்பினர்கள் இன்னும் சேர்க்கப்படவில்லை."
            : "No group members yet."
        }</p>`;
}


/* =========================================================
   15. REWARDS
========================================================= */

function renderRewards() {
    if ($("pointsBalance")) {
        $("pointsBalance").textContent = points;
    }
}

function redeemReward() {
    const rewardCost = 50;

    if (points < rewardCost) {
        if ($("rewardMessage")) {
            $("rewardMessage").textContent =
                currentLanguage === "ta"
                    ? "இந்த வெகுமதியைப் பெற 50 புள்ளிகள் தேவை."
                    : "You need 50 points to redeem this reward.";
        }

        showToast("Not enough points.");
        return;
    }

    points -= rewardCost;
    localStorage.setItem(STORAGE.points, String(points));

    renderRewards();
    renderAnalytics();

    if ($("rewardMessage")) {
        $("rewardMessage").textContent =
            currentLanguage === "ta"
                ? "வெகுமதி வெற்றிகரமாகப் பெறப்பட்டது! (மாதிரி)"
                : "Reward redeemed successfully! (Demo)";
    }

    showToast("Reward redeemed!");
}


/* =========================================================
   16. NUTRITION
========================================================= */

const nutritionData = {
    "Chicken Biryani": { calories: 450, protein: 24, carbs: 55, fat: 14 },
    "Veg Fried Rice": { calories: 320, protein: 8, carbs: 52, fat: 9 },
    "Grilled Chicken": { calories: 280, protein: 35, carbs: 2, fat: 13 },
    "Chocolate Cake": { calories: 390, protein: 5, carbs: 48, fat: 20 },
    "Masala Dosa": { calories: 250, protein: 6, carbs: 38, fat: 8 }
};

function showNutrition() {
    const selected = $("nutritionFood")?.value;
    const result = $("nutritionResult");

    if (!result) return;

    if (!selected) {
        result.textContent = currentLanguage === "ta"
            ? "உணவைத் தேர்ந்தெடுக்கவும்."
            : "Please select a food.";
        return;
    }

    const data = nutritionData[selected] || {
        calories: 300,
        protein: 12,
        carbs: 40,
        fat: 10
    };

    result.innerHTML = `
        <h3>${escapeHTML(translateFoodName(selected))}</h3>
        <div class="analytics-grid">
            <div class="stat-card">
                <p>${tr("Calories")}</p>
                <h2>${data.calories}</h2>
                <small>kcal</small>
            </div>
            <div class="stat-card">
                <p>${tr("Protein")}</p>
                <h2>${data.protein}g</h2>
            </div>
            <div class="stat-card">
                <p>${tr("Carbohydrates")}</p>
                <h2>${data.carbs}g</h2>
            </div>
            <div class="stat-card">
                <p>${tr("Fat")}</p>
                <h2>${data.fat}g</h2>
            </div>
        </div>
        <p class="demo-note">
            ${currentLanguage === "ta"
                ? "இவை மாதிரி ஊட்டச்சத்து மதிப்புகள் மட்டுமே. உண்மையான மதிப்புகள் மாறுபடலாம்."
                : "Approximate sample values only. Actual nutrition varies."
            }
        </p>
    `;
}


/* =========================================================
   17. SCRATCH & WIN
========================================================= */

function scratchWin() {
    const today = new Date().toDateString();
    const previousDate = localStorage.getItem(STORAGE.scratchDate);

    if (previousDate === today) {
        if ($("scratchMessage")) {
            $("scratchMessage").textContent =
                currentLanguage === "ta"
                    ? "இன்றைய விளையாட்டை ஏற்கனவே விளையாடிவிட்டீர்கள். நாளை மீண்டும் முயற்சிக்கவும்!"
                    : "You have already played today. Try again tomorrow!";
        }

        showToast(
            currentLanguage === "ta"
                ? "இன்றைய வாய்ப்பு முடிந்தது."
                : "Daily play limit reached."
        );
        return;
    }

    const rewards = [
        { text: "5 points", points: 5 },
        { text: "10 points", points: 10 },
        { text: "15 points", points: 15 },
        { text: "Better luck next time!", points: 0 }
    ];

    const selected = rewards[Math.floor(Math.random() * rewards.length)];

    points += selected.points;

    localStorage.setItem(STORAGE.points, String(points));
    localStorage.setItem(STORAGE.scratchDate, today);

    if ($("scratchPrize")) {
        $("scratchPrize").textContent =
            currentLanguage === "ta"
                ? selected.points > 0
                    ? `${selected.points} புள்ளிகள் வென்றீர்கள்!`
                    : "அடுத்த முறை முயற்சிக்கவும்!"
                : selected.text;
    }

    if ($("scratchMessage")) {
        $("scratchMessage").textContent =
            currentLanguage === "ta"
                ? "விளையாடியதற்கு நன்றி! நாளை மீண்டும் வாருங்கள்."
                : "Thanks for playing! Come back tomorrow.";
    }

    renderRewards();
    renderAnalytics();

    showToast(
        currentLanguage === "ta"
            ? "விளையாட்டு முடிந்தது!"
            : "Thanks for playing!"
    );
}


/* =========================================================
   18. SMART PANTRY
========================================================= */

function addPantry() {
    const name = $("pantryName")?.value.trim();
    const expiry = $("pantryExpiry")?.value;

    if (!name || !expiry) {
        showToast(
            currentLanguage === "ta"
                ? "உணவுப் பெயர் மற்றும் காலாவதி தேதியை உள்ளிடவும்."
                : "Enter food name and expiry date."
        );
        return;
    }

    const expiryDate = new Date(expiry + "T23:59:59");

    if (Number.isNaN(expiryDate.getTime())) {
        showToast("Enter a valid expiry date.");
        return;
    }

    pantry.push({
        id: Date.now(),
        name,
        expiry
    });

    saveData(STORAGE.pantry, pantry);

    $("pantryName").value = "";
    $("pantryExpiry").value = "";

    renderPantry();
    showToast("Pantry item added!");
}

function deletePantry(id) {
    pantry = pantry.filter(item => item.id !== id);
    saveData(STORAGE.pantry, pantry);
    renderPantry();
}

function renderPantry() {
    const container = $("pantryList");
    if (!container) return;

    if (!pantry.length) {
        container.innerHTML = `<p>${currentLanguage === "ta"
            ? "சமையலறைப் பட்டியல் காலியாக உள்ளது."
            : "Your pantry is empty."
        }</p>`;
        return;
    }

    container.innerHTML = pantry.map(item => {
        const daysLeft = Math.ceil(
            (new Date(item.expiry + "T23:59:59") - new Date()) /
            (1000 * 60 * 60 * 24)
        );

        let status = "Fresh";

        if (daysLeft < 0) status = "Expired";
        else if (daysLeft <= 3) status = "Expiring soon";

        return `
            <div class="pantry-item">
                <strong>${escapeHTML(item.name)}</strong>
                <p>${tr("Expiry")}: ${escapeHTML(item.expiry)}</p>
                <p>${tr("Status")}: ${tr(status)}</p>
                <button onclick="deletePantry(${Number(item.id)})">
                    ${tr("Remove")}
                </button>
            </div>
        `;
    }).join("");
}


/* =========================================================
   19. TABLE RESERVATION
========================================================= */

function reserveTable() {
    const name = $("guestName")?.value.trim();
    const guests = Number($("guestCount")?.value);
    const date = $("bookingDate")?.value;
    const time = $("bookingTime")?.value;
    const result = $("bookingResult");

    if (!name || !date || !time || !guests) {
        showToast(
            currentLanguage === "ta"
                ? "அனைத்து விவரங்களையும் நிரப்பவும்."
                : "Please complete all reservation details."
        );
        return;
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
        showToast(
            currentLanguage === "ta"
                ? "விருந்தினர்களின் எண்ணிக்கை 1 முதல் 20 வரை இருக்க வேண்டும்."
                : "Guest count must be between 1 and 20."
        );
        return;
    }

    const bookingDateTime = new Date(`${date}T${time}`);

    if (
        Number.isNaN(bookingDateTime.getTime()) ||
        bookingDateTime <= new Date()
    ) {
        showToast(
            currentLanguage === "ta"
                ? "எதிர்கால தேதியையும் நேரத்தையும் தேர்ந்தெடுக்கவும்."
                : "Choose a valid future date and time."
        );
        return;
    }

    const [hours, minutes] = time.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes < 600 || totalMinutes > 1320) {
        showToast(
            currentLanguage === "ta"
                ? "காலை 10 மணி முதல் இரவு 10 மணி வரை மட்டுமே முன்பதிவு செய்யலாம்."
                : "Reservation time must be between 10 AM and 10 PM."
        );
        return;
    }

    reservations.push({
        id: Date.now(),
        name,
        guests,
        date,
        time,
        status: "Pending"
    });

    saveData(STORAGE.reservations, reservations);

    if (result) {
        result.textContent = currentLanguage === "ta"
            ? "மாதிரி முன்பதிவு வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!"
            : "Demo reservation submitted successfully!";
    }

    renderReservations();
    showToast("Reservation submitted!");
}

function deleteReservation(id) {
    reservations = reservations.filter(item => item.id !== id);
    saveData(STORAGE.reservations, reservations);
    renderReservations();
}

function renderReservations() {
    const container = $("bookingList");
    if (!container) return;

    if (!reservations.length) {
        container.innerHTML = `<p>${currentLanguage === "ta"
            ? "முன்பதிவுகள் எதுவும் இல்லை."
            : "No reservations yet."
        }</p>`;
        return;
    }

    container.innerHTML = reservations.map(item => `
        <div class="booking-item">
            <h3>${escapeHTML(item.name)}</h3>
            <p>${tr("Guests")}: ${item.guests}</p>
            <p>${tr("Date")}: ${escapeHTML(item.date)}</p>
            <p>${tr("Time")}: ${escapeHTML(item.time)}</p>
            <p>${tr("Status")}: ${tr(item.status)}</p>
            <button onclick="deleteReservation(${Number(item.id)})">
                ${currentLanguage === "ta" ? "ரத்து செய்" : "Cancel"}
            </button>
        </div>
    `).join("");
}


/* =========================================================
   20. SCHEDULED ORDERS
========================================================= */

function addSchedule() {
    const food = $("scheduledFood")?.value.trim();
    const date = $("scheduledDate")?.value;
    const time = $("scheduledTime")?.value;

    if (!food || !date || !time) {
        showToast(
            currentLanguage === "ta"
                ? "உணவு, தேதி மற்றும் நேரத்தை உள்ளிடவும்."
                : "Enter food, date and time."
        );
        return;
    }

    const scheduledDate = new Date(`${date}T${time}`);

    if (
        Number.isNaN(scheduledDate.getTime()) ||
        scheduledDate <= new Date()
    ) {
        showToast(
            currentLanguage === "ta"
                ? "சரியான எதிர்கால நேரத்தைத் தேர்ந்தெடுக்கவும்."
                : "Choose a valid future schedule."
        );
        return;
    }

    schedules.push({
        id: Date.now(),
        food,
        date,
        time
    });

    saveData(STORAGE.schedules, schedules);

    $("scheduledFood").value = "";
    $("scheduledDate").value = "";
    $("scheduledTime").value = "";

    renderSchedules();
    showToast("Schedule saved!");
}

function deleteSchedule(id) {
    schedules = schedules.filter(item => item.id !== id);
    saveData(STORAGE.schedules, schedules);
    renderSchedules();
}

function renderSchedules() {
    const container = $("scheduleList");
    if (!container) return;

    if (!schedules.length) {
        container.innerHTML = `<p>${currentLanguage === "ta"
            ? "திட்டமிட்ட ஆர்டர்கள் எதுவும் இல்லை."
            : "No scheduled orders yet."
        }</p>`;
        return;
    }

    container.innerHTML = schedules.map(item => `
        <div class="schedule-item">
            <h3>${escapeHTML(item.food)}</h3>
            <p>${tr("Date")}: ${escapeHTML(item.date)}</p>
            <p>${tr("Time")}: ${escapeHTML(item.time)}</p>
            <p>
                ${currentLanguage === "ta"
                    ? "நினைவூட்டல் உள்ளூரில் சேமிக்கப்பட்டுள்ளது."
                    : "Reminder saved locally."
                }
            </p>
            <button onclick="deleteSchedule(${Number(item.id)})">
                ${tr("Remove")}
            </button>
        </div>
    `).join("");
}


/* =========================================================
   21. ANALYTICS
========================================================= */

function renderAnalytics() {
    const totalOrders = orders.length;

    const totalSpend = orders.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
    );

    const totalItems = orders.reduce(
        (sum, order) => sum + order.items.reduce(
            (count, item) => count + Number(item.quantity || 0),
            0
        ),
        0
    );

    if ($("statOrders")) $("statOrders").textContent = totalOrders;
    if ($("statSpend")) $("statSpend").textContent = `₹${totalSpend}`;
    if ($("statItems")) $("statItems").textContent = totalItems;
    if ($("statPoints")) $("statPoints").textContent = points;
}


/* =========================================================
   22. CHATBOT
========================================================= */

function sendChat() {
    const input = $("chatInput");
    const messages = $("chatMessages");

    if (!input || !messages) return;

    const message = input.value.trim();
    if (!message) return;

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;
    messages.appendChild(userMessage);

    input.value = "";

    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";
    botMessage.textContent = getBotReply(message);
    messages.appendChild(botMessage);

    messages.scrollTop = messages.scrollHeight;
}

function getBotReply(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return tr("Hello! Welcome to FOODIE. How can I help you?");
    }

    if (text.includes("menu") || text.includes("food")) {
        return tr("You can explore our Menu page to find delicious foods!");
    }

    if (text.includes("price")) {
        return tr("Food prices are displayed on each food card.");
    }

    if (text.includes("order")) {
        return currentLanguage === "ta"
            ? "உணவுகளை கூடையில் சேர்த்து மாதிரி ஆர்டரைச் செய்யலாம்."
            : "Add your favourite foods to the cart and place your demo order.";
    }

    if (text.includes("cart")) {
        return tr("Open your Cart page to view and manage selected foods.");
    }

    if (text.includes("delivery")) {
        return tr("This is a student demo project. Real delivery is not connected.");
    }

    if (text.includes("thank")) {
        return currentLanguage === "ta"
            ? "நன்றி! FOODIE-ஐ பயன்படுத்தியதற்கு மகிழ்ச்சி."
            : "You're welcome! Thank you for using FOODIE.";
    }

    return tr("Thanks for your message! Explore our Menu, Cart and other FOODIE features.");
}


/* =========================================================
   23. RESTAURANT LOCATOR
========================================================= */

function searchMap() {
    const place = $("mapPlace")?.value.trim();
    const status = $("mapStatus");
    const frame = $("mapFrame");

    if (!place) {
        showToast(
            currentLanguage === "ta"
                ? "இடத்தின் பெயரை உள்ளிடவும்."
                : "Enter a location."
        );
        return;
    }

    if (frame) {
        frame.src =
            "https://www.openstreetmap.org/export/embed.html?search=" +
            encodeURIComponent(place);
    }

    if (status) {
        status.textContent = currentLanguage === "ta"
            ? `தேடப்படும் இடம்: ${place}`
            : `Showing map search for: ${place}`;
    }
}

function getDirections() {
    const place = $("mapPlace")?.value.trim();

    if (!place) {
        showToast(
            currentLanguage === "ta"
                ? "முதலில் செல்ல வேண்டிய இடத்தை உள்ளிடவும்."
                : "Enter a destination first."
        );
        return;
    }

    const url =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(place);

    window.open(url, "_blank", "noopener,noreferrer");
}


/* =========================================================
   24. FOOD COMPARATOR
========================================================= */

function populateFoodOptions() {
    ["foodA", "foodB"].forEach(id => {
        const select = $(id);
        if (!select) return;

        const previousValue = select.value;

        select.innerHTML = `
            <option value="">
                ${currentLanguage === "ta"
                    ? "உணவைத் தேர்ந்தெடுக்கவும்"
                    : "Select food"
                }
            </option>

            ${meals.map(meal => `
                <option value="${escapeHTML(meal.idMeal)}">
                    ${escapeHTML(translateFoodName(meal.strMeal))}
                </option>
            `).join("")}
        `;

        if (meals.some(meal => meal.idMeal === previousValue)) {
            select.value = previousValue;
        }
    });
}

function compareFood() {
    const foodA = $("foodA")?.value;
    const foodB = $("foodB")?.value;
    const result = $("compareResult");

    if (!result) return;

    if (!foodA || !foodB) {
        result.textContent = currentLanguage === "ta"
            ? "ஒப்பிட இரண்டு உணவுகளைத் தேர்ந்தெடுக்கவும்."
            : "Select two foods to compare.";
        return;
    }

    if (foodA === foodB) {
        result.textContent = currentLanguage === "ta"
            ? "இரண்டு வெவ்வேறு உணவுகளைத் தேர்ந்தெடுக்கவும்."
            : "Please select two different foods.";
        return;
    }

    const first = getMealById(foodA);
    const second = getMealById(foodB);

    if (!first || !second) {
        result.textContent = currentLanguage === "ta"
            ? "உணவு விவரங்கள் கிடைக்கவில்லை."
            : "Food information not available.";
        return;
    }

    const firstPrice = getPrice(first);
    const secondPrice = getPrice(second);

    result.innerHTML = `
        <div class="info-grid">
            <div class="info-card">
                <h3>${escapeHTML(translateFoodName(first.strMeal))}</h3>
                <p>${escapeHTML(translateCategory(first.strCategory))}</p>
                <h3>₹${firstPrice}</h3>
            </div>

            <div class="info-card">
                <h3>${escapeHTML(translateFoodName(second.strMeal))}</h3>
                <p>${escapeHTML(translateCategory(second.strCategory))}</p>
                <h3>₹${secondPrice}</h3>
            </div>
        </div>

        <h3 style="margin-top:20px;">
            ${
                firstPrice < secondPrice
                    ? currentLanguage === "ta"
                        ? `${escapeHTML(translateFoodName(first.strMeal))} குறைந்த விலையில் உள்ளது.`
                        : `${escapeHTML(first.strMeal)} is less expensive.`
                    : secondPrice < firstPrice
                        ? currentLanguage === "ta"
                            ? `${escapeHTML(translateFoodName(second.strMeal))} குறைந்த விலையில் உள்ளது.`
                            : `${escapeHTML(second.strMeal)} is less expensive.`
                        : currentLanguage === "ta"
                            ? "இரண்டு உணவுகளும் ஒரே விலையில் உள்ளன."
                            : "Both foods have the same price."
            }
        </h3>

        <p class="demo-note">
            ${currentLanguage === "ta"
                ? "இவை மாதிரி விலைகள் மட்டுமே."
                : "Prices are illustrative demo prices."
            }
        </p>
    `;
}


/* =========================================================
   25. PRIVACY POLICY AND TERMS PAGE SUPPORT
========================================================= */

function initializePolicyPages() {
    // These pages are static informational pages.
    // Navigation is handled by showPage("privacy") and showPage("terms").

    const privacyPage = $("privacy");
    const termsPage = $("terms");

    if (privacyPage) {
        privacyPage.setAttribute("aria-label", "Privacy Policy");
    }

    if (termsPage) {
        termsPage.setAttribute("aria-label", "Terms and Conditions");
    }
}


/* =========================================================
   26. FOOTER NAVIGATION
========================================================= */

function initializeFooterNavigation() {
    document.querySelectorAll("[data-page-link]").forEach(link => {
        link.addEventListener("click", () => {
            const pageId = link.dataset.pageLink;
            if (pageId) showPage(pageId);
        });
    });
}


/* =========================================================
   27. INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    currentLanguage =
        localStorage.getItem(STORAGE.language) || "en";

    loadTheme();

    updateCartCount();

    renderCart();
    renderWishlist();
    renderOrders();
    renderRewards();
    renderAnalytics();
    renderGroupMembers();
    renderPantry();
    renderReservations();
    renderSchedules();

    applyLanguage();

    initializeSidebar();
    initializeFooterNavigation();
    initializePolicyPages();

    loadFoods();

    $("menuSearch")?.addEventListener("keydown", event => {
        if (event.key === "Enter") searchFood();
    });

    $("menuSearch2")?.addEventListener("input", syncSearch);

    $("chatInput")?.addEventListener("keydown", event => {
        if (event.key === "Enter") sendChat();
    });

    const today = new Date().toLocaleDateString("en-CA");

    ["bookingDate", "scheduledDate"].forEach(id => {
        if ($(id)) $(id).min = today;
    });

    console.log("FOODIE initialized successfully!");
});


/* =========================================================
   END OF FOODIE JAVASCRIPT
========================================================= */
