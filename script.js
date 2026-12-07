
/* =========================================
   FOODIE - COMPLETE JAVASCRIPT
   Food Ordering Website
========================================= */

const API = "https://www.themealdb.com/api/json/v1/1/";

let meals = [];

let cart = JSON.parse(localStorage.getItem("foodie_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("foodie_wishlist")) || [];
let orders = JSON.parse(localStorage.getItem("foodie_orders")) || [];
let points = Number(localStorage.getItem("foodie_points")) || 0;
let groupMembers = JSON.parse(localStorage.getItem("foodie_group")) || [];
let pantry = JSON.parse(localStorage.getItem("foodie_pantry")) || [];
let reservations = JSON.parse(localStorage.getItem("foodie_reservations")) || [];
let schedules = JSON.parse(localStorage.getItem("foodie_schedules")) || [];

let currentCategory = "All";
let currentSearch = "";

const fallbackMeals = [
    {
        idMeal: "101",
        strMeal: "Chicken Biryani",
        strMealThumb: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
        strCategory: "Chicken",
        strArea: "Indian",
        price: 180,
        description: "Delicious aromatic chicken biryani."
    },
    {
        idMeal: "102",
        strMeal: "Veg Fried Rice",
        strMealThumb: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
        strCategory: "Vegetarian",
        strArea: "Chinese",
        price: 120,
        description: "Fresh vegetable fried rice."
    },
    {
        idMeal: "103",
        strMeal: "Grilled Chicken",
        strMealThumb: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
        strCategory: "Chicken",
        strArea: "Indian",
        price: 220,
        description: "Juicy grilled chicken."
    },
    {
        idMeal: "104",
        strMeal: "Chocolate Cake",
        strMealThumb: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        strCategory: "Dessert",
        strArea: "American",
        price: 100,
        description: "Rich and delicious chocolate cake."
    },
    {
        idMeal: "105",
        strMeal: "Fish Curry",
        strMealThumb: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?w=600",
        strCategory: "Seafood",
        strArea: "Indian",
        price: 190,
        description: "Traditional spicy fish curry."
    },
    {
        idMeal: "106",
        strMeal: "Paneer Butter Masala",
        strMealThumb: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
        strCategory: "Vegetarian",
        strArea: "Indian",
        price: 160,
        description: "Creamy paneer butter masala."
    },
    {
        idMeal: "107",
        strMeal: "Prawn Masala",
        strMealThumb: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=600",
        strCategory: "Seafood",
        strArea: "Indian",
        price: 240,
        description: "Spicy prawn masala."
    },
    {
        idMeal: "108",
        strMeal: "Fresh Fruit Juice",
        strMealThumb: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
        strCategory: "Drinks",
        strArea: "Indian",
        price: 70,
        description: "Refreshing fresh fruit juice."
    },
    {
        idMeal: "109",
        strMeal: "Masala Dosa",
        strMealThumb: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
        strCategory: "Vegetarian",
        strArea: "Indian",
        price: 80,
        description: "Crispy dosa with potato masala."
    },
    {
        idMeal: "110",
        strMeal: "Chicken Noodles",
        strMealThumb: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600",
        strCategory: "Chicken",
        strArea: "Chinese",
        price: 140,
        description: "Hot and tasty chicken noodles."
    },
    {
        idMeal: "111",
        strMeal: "Ice Cream",
        strMealThumb: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
        strCategory: "Dessert",
        strArea: "International",
        price: 60,
        description: "Creamy ice cream dessert."
    },
    {
        idMeal: "112",
        strMeal: "Boiled Egg",
        strMealThumb: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
        strCategory: "Egg",
        strArea: "Indian",
        price: 20,
        description: "Fresh boiled egg."
    }
];

/* =========================================
   HELPER FUNCTIONS
========================================= */

function saveData() {
    localStorage.setItem("foodie_cart", JSON.stringify(cart));
    localStorage.setItem("foodie_wishlist", JSON.stringify(wishlist));
    localStorage.setItem("foodie_orders", JSON.stringify(orders));
    localStorage.setItem("foodie_points", points);
    localStorage.setItem("foodie_group", JSON.stringify(groupMembers));
    localStorage.setItem("foodie_pantry", JSON.stringify(pantry));
    localStorage.setItem("foodie_reservations", JSON.stringify(reservations));
    localStorage.setItem("foodie_schedules", JSON.stringify(schedules));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getPrice(meal) {
    if (meal.price) return Number(meal.price);

    const id = Number(meal.idMeal) || 100;

    return 80 + (id % 15) * 10;
}

function getMealImage(meal) {
    return meal.strMealThumb ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600";
}

function getMealById(id) {
    return meals.find(meal => String(meal.idMeal) === String(id)) ||
        fallbackMeals.find(meal => String(meal.idMeal) === String(id));
}

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) {
        alert(message);
        return;
    }

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.style.display = "none";
    }, 2500);
}

/* =========================================
   PAGE NAVIGATION
========================================= */

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    closeSidebar();

    if (pageId === "home") renderHome();
    if (pageId === "menu") renderMenu();
    if (pageId === "wishlist") renderWishlist();
    if (pageId === "cart") renderCart();
    if (pageId === "orders") renderOrders();
    if (pageId === "rewards") updateRewards();
    if (pageId === "pantry") renderPantry();
    if (pageId === "reservation") renderReservations();
    if (pageId === "schedule") renderSchedules();
    if (pageId === "analytics") updateAnalytics();
}

/* =========================================
   SIDEBAR
========================================= */

function toggleSidebar() {
    document.getElementById("sidebar")?.classList.toggle("active");
    document.getElementById("sidebarOverlay")?.classList.toggle("active");
}

function closeSidebar() {
    document.getElementById("sidebar")?.classList.remove("active");
    document.getElementById("sidebarOverlay")?.classList.remove("active");
}

/* =========================================
   THEME
========================================= */

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("foodie_theme", isDark ? "dark" : "light");

    showToast(isDark ? "Dark mode enabled 🌙" : "Light mode enabled ☀️");
}

/* =========================================
   LANGUAGE BUTTON
========================================= */

function toggleLanguage() {
    showToast("Language feature is coming soon!");
}

/* =========================================
   LOAD FOOD DATA
========================================= */

async function loadFoods() {
    try {
        const response = await fetch(API + "search.php?s=");

        if (!response.ok) throw new Error("API unavailable");

        const data = await response.json();

        if (data.meals && data.meals.length) {
            meals = data.meals.map(meal => ({
                ...meal,
                price: getPrice(meal)
            }));
        } else {
            meals = [...fallbackMeals];
        }
    } catch (error) {
        console.warn("Using demo food data:", error);
        meals = [...fallbackMeals];
    }

    renderHome();
    renderMenu();
    updateCartCount();
    populateComparator();
}

/* =========================================
   FOOD CARD
========================================= */

function createFoodCard(meal) {
    const id = String(meal.idMeal);
    const price = getPrice(meal);
    const isFavourite = wishlist.some(item =>
        String(item.idMeal) === id
    );

    return `
        <div class="food-card">

            <img
                src="${escapeHTML(getMealImage(meal))}"
                alt="${escapeHTML(meal.strMeal)}"
                loading="lazy"
            >

            <div class="food-card-content">

                <h3>${escapeHTML(meal.strMeal)}</h3>

                <p>
                    ${escapeHTML(meal.strCategory || "Special Food")}
                    • ${escapeHTML(meal.strArea || "FOODIE")}
                </p>

                <p>${escapeHTML(meal.description || "Fresh and delicious food.")}</p>

                <div class="food-price">₹${price}</div>

                <div class="food-card-actions">

                    <button onclick="addToCart('${id}')">
                        🛒 Add
                    </button>

                    <button
                        class="wishlist-btn"
                        onclick="toggleWishlist('${id}')"
                        aria-label="Toggle wishlist"
                    >
                        ${isFavourite ? "❤️" : "🤍"}
                    </button>

                </div>

            </div>
        </div>
    `;
}

/* =========================================
   HOME FOOD DISPLAY
========================================= */

function renderHome() {
    const container = document.getElementById("homeFoods");

    if (!container) return;

    container.innerHTML = meals.slice(0, 6)
        .map(createFoodCard)
        .join("");
}

/* =========================================
   MENU DISPLAY
========================================= */

function renderMenu() {
    const container = document.getElementById("menuFoods");

    if (!container) return;

    const filteredMeals = meals.filter(meal => {
        const category = String(meal.strCategory || "").toLowerCase();
        const name = String(meal.strMeal || "").toLowerCase();

        const matchesCategory =
            currentCategory === "All" ||
            category === currentCategory.toLowerCase();

        const matchesSearch =
            name.includes(currentSearch.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    container.innerHTML = filteredMeals.length
        ? filteredMeals.map(createFoodCard).join("")
        : "<p>No food items found. Try another search.</p>";

    const status = document.getElementById("menuStatus");

    if (status) {
        status.textContent = `${filteredMeals.length} food items`;
    }
}

function loadCategory(category) {
    currentCategory = category;
    renderMenu();
}

function syncSearch(value) {
    currentSearch = value;

    const searchInput = document.getElementById("menuSearch2");

    if (searchInput && searchInput.value !== value) {
        searchInput.value = value;
    }

    const topSearch = document.getElementById("menuSearch");

    if (topSearch && topSearch.value !== value) {
        topSearch.value = value;
    }

    renderMenu();
}

function searchFood() {
    const search = document.getElementById("menuSearch");

    if (!search) return;

    currentSearch = search.value.trim();
    currentCategory = "All";

    const secondSearch = document.getElementById("menuSearch2");

    if (secondSearch) secondSearch.value = currentSearch;

    showPage("menu");
    renderMenu();
}

/* =========================================
   CART SYSTEM
========================================= */

function addToCart(id) {
    const meal = getMealById(id);

    if (!meal) {
        showToast("Food not found!");
        return;
    }

    const existing = cart.find(item =>
        String(item.idMeal) === String(id)
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...meal,
            price: getPrice(meal),
            quantity: 1
        });
    }

    saveData();
    updateCartCount();
    showToast(`${meal.strMeal} added to cart! 🛒`);
}

function updateCartCount() {
    const count = cart.reduce((total, item) =>
        total + item.quantity, 0
    );

    const element = document.getElementById("cartCount");

    if (element) element.textContent = count;
}

function renderCart() {
    const container = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");

    if (!container || !totalElement) return;

    if (!cart.length) {
        container.innerHTML = "<p>Your cart is empty. Explore our menu!</p>";
        totalElement.textContent = "₹0";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">

            <div>
                <strong>${escapeHTML(item.strMeal)}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div>
                <button onclick="changeQuantity('${item.idMeal}', -1)">−</button>

                <strong>${item.quantity}</strong>

                <button onclick="changeQuantity('${item.idMeal}', 1)">+</button>

                <button onclick="removeFromCart('${item.idMeal}')">
                    🗑️ Remove
                </button>
            </div>

        </div>
    `).join("");

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    totalElement.textContent = `₹${total}`;
}

function changeQuantity(id, amount) {
    const item = cart.find(food =>
        String(food.idMeal) === String(id)
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food =>
            String(food.idMeal) !== String(id)
        );
    }

    saveData();
    renderCart();
    updateCartCount();
}

function removeFromCart(id) {
    cart = cart.filter(item =>
        String(item.idMeal) !== String(id)
    );

    saveData();
    renderCart();
    updateCartCount();

    showToast("Item removed from cart!");
}

/* =========================================
   PLACE ORDER
========================================= */

function placeOrder() {
    if (!cart.length) {
        showToast("Your cart is empty!");
        return;
    }

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    const order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: [...cart],
        total,
        status: "Confirmed"
    };

    orders.unshift(order);

    cart = [];

    points += 10;

    saveData();

    updateCartCount();
    renderCart();

    showToast("Order placed successfully! 🎉");

    updateAnalytics();
}

/* =========================================
   ORDER HISTORY
========================================= */

function renderOrders() {
    const container = document.getElementById("orderList");

    if (!container) return;

    if (!orders.length) {
        container.innerHTML = "<p>No orders yet. Place your first order!</p>";
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-card">

            <h3>Order #${order.id}</h3>

            <p>📅 ${escapeHTML(order.date)}</p>

            <p>💰 Total: ₹${order.total}</p>

            <p>📦 Status: ${escapeHTML(order.status)}</p>

            <h4>Items</h4>

            ${order.items.map(item => `
                <p>
                    ${escapeHTML(item.strMeal)}
                    × ${item.quantity}
                </p>
            `).join("")}

        </div>
    `).join("");
}

/* =========================================
   WISHLIST
========================================= */

function toggleWishlist(id) {
    const meal = getMealById(id);

    if (!meal) return;

    const exists = wishlist.some(item =>
        String(item.idMeal) === String(id)
    );

    if (exists) {
        wishlist = wishlist.filter(item =>
            String(item.idMeal) !== String(id)
        );

        showToast("Removed from wishlist!");
    } else {
        wishlist.push({
            ...meal,
            price: getPrice(meal)
        });

        showToast("Added to wishlist! ❤️");
    }

    saveData();

    renderWishlist();
    renderMenu();
    renderHome();
}

function renderWishlist() {
    const container = document.getElementById("wishlistFoods");

    if (!container) return;

    container.innerHTML = wishlist.length
        ? wishlist.map(meal => createFoodCard(meal)).join("")
        : "<p>Your wishlist is empty ❤️</p>";
}

/* =========================================
   AI FOOD RECOMMENDATION
========================================= */

function getRecommendation() {
    const preference = document.getElementById("moodChoice")?.value;
    const container = document.getElementById("recommendResult");

    if (!container) return;

    let filtered = [];

    if (preference === "spicy") {
        filtered = meals.filter(meal =>
            /chicken|curry|masala|biryani/i.test(meal.strMeal)
        );
    } else if (preference === "sweet") {
        filtered = meals.filter(meal =>
            /cake|ice cream|dessert|sweet/i.test(meal.strMeal)
        );
    } else {
        filtered = meals.filter(meal =>
            /vegetarian|veggie|paneer|dosa|salad/i.test(
                `${meal.strCategory} ${meal.strMeal}`
            )
        );
    }

    if (!filtered.length) {
        filtered = meals.slice(0, 3);
    }

    container.innerHTML = filtered.slice(0, 4)
        .map(createFoodCard)
        .join("");
}

/* =========================================
   GROUP ORDERING
========================================= */

function addMember() {
    const groupName = document.getElementById("groupName")?.value.trim();
    const memberName = document.getElementById("memberName")?.value.trim();

    if (!groupName || !memberName) {
        showToast("Enter group name and member name!");
        return;
    }

    groupMembers.push({
        groupName,
        memberName
    });

    saveData();

    document.getElementById("memberName").value = "";

    renderGroupMembers();
    showToast("Member added successfully!");
}

function renderGroupMembers() {
    const container = document.getElementById("groupResult");

    if (!container) return;

    if (!groupMembers.length) {
        container.innerHTML = "<p>No group members added.</p>";
        return;
    }

    container.innerHTML = `
        <h3>Group Members</h3>

        ${groupMembers.map((member, index) => `
            <p>
                👤 ${escapeHTML(member.memberName)}
                — ${escapeHTML(member.groupName)}
                <button onclick="removeMember(${index})">Remove</button>
            </p>
        `).join("")}
    `;
}

function removeMember(index) {
    groupMembers.splice(index, 1);

    saveData();
    renderGroupMembers();
}

/* =========================================
   FOODIE REWARDS
========================================= */

function updateRewards() {
    const balance = document.getElementById("pointsBalance");

    if (balance) balance.textContent = points;
}

function redeemReward() {
    if (points < 50) {
        showToast("You need 50 points to redeem!");
        return;
    }

    points -= 50;

    saveData();
    updateRewards();
    updateAnalytics();

    const message = document.getElementById("rewardMessage");

    if (message) {
        message.textContent = "Congratulations! 50 points redeemed! 🎉";
    }

    showToast("Reward redeemed successfully!");
}

/* =========================================
   NUTRITION EXPLORER
========================================= */

function showNutrition() {
    const input = document.getElementById("nutritionFood");
    const container = document.getElementById("nutritionResult");

    if (!input || !container) return;

    const name = input.value.trim();

    if (!name) {
        showToast("Enter a food name!");
        return;
    }

    const food = meals.find(meal =>
        meal.strMeal.toLowerCase().includes(name.toLowerCase())
    );

    if (!food) {
        container.innerHTML = `
            <h3>${escapeHTML(name)}</h3>
            <p>Nutrition information is not available for this item.</p>
        `;
        return;
    }

    const category = food.strCategory || "";

    let calories = 250;
    let protein = 12;
    let carbs = 30;
    let fat = 10;

    if (/chicken/i.test(food.strMeal)) {
        calories = 320;
        protein = 28;
        carbs = 25;
        fat = 12;
    } else if (/cake|dessert|ice cream/i.test(food.strMeal)) {
        calories = 350;
        protein = 5;
        carbs = 45;
        fat = 17;
    } else if (/vegetarian/i.test(category)) {
        calories = 220;
        protein = 9;
        carbs = 35;
        fat = 7;
    }

    container.innerHTML = `
        <h3>${escapeHTML(food.strMeal)}</h3>

        <p>🔥 Approximate Calories: ${calories} kcal</p>
        <p>💪 Approximate Protein: ${protein} g</p>
        <p>🍚 Approximate Carbohydrates: ${carbs} g</p>
        <p>🥑 Approximate Fat: ${fat} g</p>

        <small>
            These are illustrative estimates, not verified nutritional values.
            Actual nutrition varies by ingredients and serving size.
        </small>
    `;
}

/* =========================================
   SCRATCH AND WIN
========================================= */

function scratchWin() {
    const prizes = [
        "🎉 You won 10 Foodie Points!",
        "🍔 You won a food surprise!",
        "⭐ You won 5 Foodie Points!",
        "🎁 Better luck next time!",
        "🏆 You won 20 Foodie Points!"
    ];

    const prize = prizes[Math.floor(Math.random() * prizes.length)];

    const prizeElement = document.getElementById("scratchPrize");
    const message = document.getElementById("scratchMessage");

    if (prizeElement) prizeElement.textContent = prize;
    if (message) message.textContent = "Thanks for playing FOODIE!";

    const earned = prize.match(/(\d+) Foodie Points/);

    if (earned) {
        points += Number(earned[1]);
        saveData();
        updateAnalytics();
    }

    showToast("Your surprise is ready! 🎁");
}

/* =========================================
   SMART PANTRY
========================================= */

function addPantry() {
    const nameInput = document.getElementById("pantryName");
    const expiryInput = document.getElementById("pantryExpiry");

    const name = nameInput?.value.trim();
    const expiry = expiryInput?.value;

    if (!name || !expiry) {
        showToast("Enter food name and expiry date!");
        return;
    }

    pantry.push({
        id: Date.now(),
        name,
        expiry
    });

    saveData();

    nameInput.value = "";
    expiryInput.value = "";

    renderPantry();
    showToast("Pantry item added!");
}

function renderPantry() {
    const container = document.getElementById("pantryList");

    if (!container) return;

    if (!pantry.length) {
        container.innerHTML = "<p>Your pantry is empty.</p>";
        return;
    }

    container.innerHTML = pantry.map(item => {
        const expiryDate = new Date(item.expiry + "T00:00:00");
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const expired = expiryDate < today;

        return `
            <div class="pantry-item">

                <strong>${escapeHTML(item.name)}</strong>

                <p>Expiry Date: ${escapeHTML(item.expiry)}</p>

                <p>${expired ? "⚠️ Expired" : "✅ Not expired"}</p>

                <button onclick="removePantry(${item.id})">
                    Remove
                </button>

            </div>
        `;
    }).join("");
}

function removePantry(id) {
    pantry = pantry.filter(item => item.id !== id);

    saveData();
    renderPantry();
}

/* =========================================
   TABLE RESERVATION
========================================= */

function reserveTable() {
    const name = document.getElementById("guestName")?.value.trim();
    const guests = Number(document.getElementById("guestCount")?.value);
    const date = document.getElementById("bookingDate")?.value;
    const time = document.getElementById("bookingTime")?.value;

    if (!name || !guests || guests < 1 || !date || !time) {
        showToast("Please fill all reservation details!");
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        showToast("Please select a future date!");
        return;
    }

    if (time < "10:00" || time > "22:00") {
        showToast("Restaurant hours are 10 AM to 10 PM.");
        return;
    }

    const booking = {
        id: Date.now(),
        name,
        guests,
        date,
        time
    };

    reservations.push(booking);

    saveData();

    document.getElementById("guestName").value = "";
    document.getElementById("guestCount").value = "";

    const result = document.getElementById("bookingResult");

    if (result) {
        result.textContent = "Reservation request recorded successfully! 🎉";
    }

    renderReservations();

    showToast("Reservation saved!");
}

function renderReservations() {
    const container = document.getElementById("bookingList");

    if (!container) return;

    if (!reservations.length) {
        container.innerHTML = "<p>No reservations yet.</p>";
        return;
    }

    container.innerHTML = reservations.map(booking => `
        <div class="booking-item">

            <h3>🍴 Table Reservation</h3>

            <p>Name: ${escapeHTML(booking.name)}</p>
            <p>Guests: ${booking.guests}</p>
            <p>Date: ${escapeHTML(booking.date)}</p>
            <p>Time: ${escapeHTML(booking.time)}</p>

            <button onclick="cancelReservation(${booking.id})">
                Cancel
            </button>

        </div>
    `).join("");
}

function cancelReservation(id) {
    reservations = reservations.filter(item => item.id !== id);

    saveData();
    renderReservations();

    showToast("Reservation removed.");
}

/* =========================================
   SCHEDULED ORDERS
========================================= */

function addSchedule() {
    const food = document.getElementById("scheduledFood")?.value.trim();
    const date = document.getElementById("scheduledDate")?.value;
    const time = document.getElementById("scheduledTime")?.value;

    if (!food || !date || !time) {
        showToast("Fill all schedule details!");
        return;
    }

    const selectedDate = new Date(date + "T" + time);
    const now = new Date();

    if (selectedDate <= now) {
        showToast("Choose a future date and time!");
        return;
    }

    schedules.push({
        id: Date.now(),
        food,
        date,
        time
    });

    saveData();

    document.getElementById("scheduledFood").value = "";

    renderSchedules();
    showToast("Order scheduled successfully!");
}

function renderSchedules() {
    const container = document.getElementById("scheduleList");

    if (!container) return;

    if (!schedules.length) {
        container.innerHTML = "<p>No scheduled orders.</p>";
        return;
    }

    container.innerHTML = schedules.map(item => `
        <div class="schedule-item">

            <h3>🕒 ${escapeHTML(item.food)}</h3>

            <p>📅 ${escapeHTML(item.date)}</p>
            <p>⏰ ${escapeHTML(item.time)}</p>

            <button onclick="removeSchedule(${item.id})">
                Cancel Schedule
            </button>

        </div>
    `).join("");
}

function removeSchedule(id) {
    schedules = schedules.filter(item => item.id !== id);

    saveData();
    renderSchedules();

    showToast("Scheduled order removed!");
}

/* =========================================
   ANALYTICS DASHBOARD
========================================= */

function updateAnalytics() {
    const totalOrders = orders.length;

    const totalSpend = orders.reduce((sum, order) =>
        sum + order.total, 0
    );

    const totalItems = orders.reduce((sum, order) =>
        sum + order.items.reduce((itemSum, item) =>
            itemSum + item.quantity, 0
        ), 0
    );

    const orderElement = document.getElementById("statOrders");
    const spendElement = document.getElementById("statSpend");
    const itemsElement = document.getElementById("statItems");
    const pointsElement = document.getElementById("statPoints");

    if (orderElement) orderElement.textContent = totalOrders;
    if (spendElement) spendElement.textContent = `₹${totalSpend}`;
    if (itemsElement) itemsElement.textContent = totalItems;
    if (pointsElement) pointsElement.textContent = points;
}

/* =========================================
   FOODIE CHATBOT
========================================= */

function sendChat() {
    const input = document.getElementById("chatInput");
    const container = document.getElementById("chatMessages");

    if (!input || !container) return;

    const message = input.value.trim();

    if (!message) return;

    container.innerHTML += `
        <div class="user-message">
            ${escapeHTML(message)}
        </div>
    `;

    const reply = getChatbotReply(message);

    container.innerHTML += `
        <div class="bot-message">
            <b>FOODIE:</b> ${escapeHTML(reply)}
        </div>
    `;

    input.value = "";

    container.scrollTop = container.scrollHeight;
}

function getChatbotReply(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to FOODIE. How can I help you?";
    }

    if (text.includes("menu") || text.includes("food")) {
        return "You can explore all our delicious foods in the Explore Foods section!";
    }

    if (text.includes("biryani")) {
        const biryani = meals.find(item =>
            /biryani/i.test(item.strMeal)
        );

        return biryani
            ? `${biryani.strMeal} costs approximately ₹${getPrice(biryani)}.`
            : "Please check our menu for biryani options.";
    }

    if (text.includes("cart")) {
        return `You currently have ${cart.length} different food items in your cart.`;
    }

    if (text.includes("order")) {
        return `You have placed ${orders.length} orders so far.`;
    }

    if (text.includes("reservation") || text.includes("table")) {
        return "You can reserve a table using our Reservation section.";
    }

    if (text.includes("location") || text.includes("address")) {
        return "FOODIE Spice Garden is located in Gandhipuram, Coimbatore.";
    }

    if (text.includes("time") || text.includes("open")) {
        return "Our demo restaurant opening hours are 10 AM to 10 PM.";
    }

    if (text.includes("thank")) {
        return "You're welcome! Happy eating! 😊";
    }

    if (text.includes("price") || text.includes("cost")) {
        return "Select a food from our menu to view its approximate price.";
    }

    return "I can help with menu, food prices, cart, orders, reservations and restaurant location!";
}

/* =========================================
   RESTAURANT LOCATOR
========================================= */

function getDirections() {
    const destination = encodeURIComponent(
        "Gandhipuram, Coimbatore, Tamil Nadu, India"
    );

    window.open(
        `https://www.google.com/maps/search/?api=1&query=${destination}`,
        "_blank"
    );
}

function searchMap() {
    const input = document.getElementById("mapPlace");
    const status = document.getElementById("mapStatus");
    const frame = document.getElementById("mapFrame");

    const place = input?.value.trim();

    if (!place) {
        showToast("Enter a location!");
        return;
    }

    const query = encodeURIComponent(place + ", Coimbatore, India");

    if (frame) {
        frame.src =
            `https://www.openstreetmap.org/export/embed.html?search=${query}`;
    }

    if (status) {
        status.textContent = `Searching map for: ${place}`;
    }
}

/* =========================================
   FOOD COMPARATOR
========================================= */

function populateComparator() {
    const selectA = document.getElementById("foodA");
    const selectB = document.getElementById("foodB");

    if (!selectA || !selectB) return;

    const options = meals.map(meal => `
        <option value="${escapeHTML(meal.idMeal)}">
            ${escapeHTML(meal.strMeal)}
        </option>
    `).join("");

    selectA.innerHTML = options;
    selectB.innerHTML = options;

    if (meals.length > 1) {
        selectB.selectedIndex = 1;
    }
}

function compareFood() {
    const idA = document.getElementById("foodA")?.value;
    const idB = document.getElementById("foodB")?.value;

    const container = document.getElementById("compareResult");

    if (!container) return;

    const foodA = getMealById(idA);
    const foodB = getMealById(idB);

    if (!foodA || !foodB) {
        container.innerHTML = "<p>Select two foods to compare.</p>";
        return;
    }

    container.innerHTML = `
        <div class="info-grid">

            <div class="info-card">
                <h3>${escapeHTML(foodA.strMeal)}</h3>
                <p>Category: ${escapeHTML(foodA.strCategory || "N/A")}</p>
                <p>Area: ${escapeHTML(foodA.strArea || "N/A")}</p>
                <h3>₹${getPrice(foodA)}</h3>
            </div>

            <div class="info-card">
                <h3>${escapeHTML(foodB.strMeal)}</h3>
                <p>Category: ${escapeHTML(foodB.strCategory || "N/A")}</p>
                <p>Area: ${escapeHTML(foodB.strArea || "N/A")}</p>
                <h3>₹${getPrice(foodB)}</h3>
            </div>

        </div>

        <p>
            ${
                getPrice(foodA) < getPrice(foodB)
                    ? `${escapeHTML(foodA.strMeal)} has the lower demo price.`
                    : getPrice(foodA) > getPrice(foodB)
                        ? `${escapeHTML(foodB.strMeal)} has the lower demo price.`
                        : "Both foods have the same demo price."
            }
        </p>
    `;
}

/* =========================================
   INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (localStorage.getItem("foodie_theme") === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateCartCount();
    updateRewards();
    updateAnalytics();

    renderGroupMembers();
    renderPantry();
    renderReservations();
    renderSchedules();
    renderOrders();
    renderCart();
    renderWishlist();

    loadFoods();

    console.log("FOODIE Website Initialized Successfully! 🍽️");

});
