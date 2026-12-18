
// DATA TANAMAN SEMENTARA
const plants = [
    {
        id: 1,
        name: "Monstera Deliciosa",
        category: "Daun",
        price: 75000,
        care: "Sedang",
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600",
        description: "Tanaman tropis dengan daun besar dan berlubang."
    },
    {
        id: 2,
        name: "Anggrek Bulan",
        category: "Bunga",
        price: 50000,
        care: "Sedang",
        image: "https://images.unsplash.com/photo-1566907225472-514f9c7d5f8b?w=600",
        description: "Bunga cantik dengan kelopak yang elegan."
    },
    {
        id: 3,
        name: "Aglonema",
        category: "Indoor",
        price: 45000,
        care: "Mudah",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600",
        description: "Tanaman hias dengan corak daun menarik."
    },
    {
        id: 4,
        name: "Peace Lily",
        category: "Bunga",
        price: 65000,
        care: "Mudah",
        image: "https://images.unsplash.com/photo-1597055181300-e3633a917c09?w=600",
        description: "Tanaman dengan bunga putih yang anggun."
    },
    {
        id: 5,
        name: "Lidah Mertua",
        category: "Indoor",
        price: 35000,
        care: "Mudah",
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=600",
        description: "Tanaman dengan daun tegak dan perawatan mudah."
    },
    {
        id: 6,
        name: "Sirih Gading",
        category: "Gantung",
        price: 30000,
        care: "Mudah",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600",
        description: "Tanaman merambat yang cocok untuk dekorasi."
    },
    {
        id: 7,
        name: "Calathea",
        category: "Daun",
        price: 85000,
        care: "Sedang",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600",
        description: "Tanaman dengan motif daun yang unik."
    },
    {
        id: 8,
        name: "Anthurium",
        category: "Bunga",
        price: 120000,
        care: "Sulit",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600",
        description: "Tanaman hias dengan tampilan eksotis."
    },
    {
        id: 9,
        name: "Philodendron",
        category: "Daun",
        price: 90000,
        care: "Sedang",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600",
        description: "Tanaman tropis dengan bentuk daun menarik."
    },
    {
        id: 10,
        name: "Petunia",
        category: "Gantung",
        price: 40000,
        care: "Sedang",
        image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600",
        description: "Bunga warna-warni untuk mempercantik taman."
    },
    {
        id: 11,
        name: "Aglaonema Red",
        category: "Indoor",
        price: 95000,
        care: "Sedang",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600",
        description: "Tanaman hias dengan warna daun kemerahan."
    },
    {
        id: 12,
        name: "Lavender",
        category: "Bunga",
        price: 55000,
        care: "Sulit",
        image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600",
        description: "Tanaman berbunga dengan aroma khas."
    }
];


// FORMAT HARGA RUPIAH
function formatRupiah(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(price);
}

const cartStorageKey = "ruangFloraCart";

function getCartItems() {
    return JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
}

function updateCartCount() {
    const count = getCartItems().reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll("[data-cart-count]").forEach(badge => {
        badge.textContent = count;
    });
}

function addToCart(plant) {
    const cart = getCartItems();
    const existingItem = cart.find(item => item.id === plant.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: plant.id,
            name: plant.name,
            price: plant.price,
            image: plant.image,
            quantity: 1
        });
    }

    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    updateCartCount();
}

window.RuangFloraCart = {
    getItems: getCartItems,
    addItem: addToCart,
    setItems(items) {
        localStorage.setItem(cartStorageKey, JSON.stringify(items));
        updateCartCount();
    },
    updateCount: updateCartCount
};

updateCartCount();


// MENAMPILKAN PRODUK
function renderPlants(data) {
    const grid = document.getElementById("productGrid");
    const count = document.getElementById("productCount");
    const empty = document.getElementById("emptyMessage");

    if (!grid) return;

    count.textContent = `${data.length} Tanaman`;
    grid.innerHTML = "";

    if (data.length === 0) {
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");

    data.forEach(plant => {
        const card = document.createElement("div");

        card.className =
            "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group";

        const image = document.createElement("img");
        image.src = plant.image;
        image.alt = plant.name;
        image.loading = "lazy";
        image.className =
            "w-full h-48 object-cover group-hover:scale-105 transition duration-500";

        image.onerror = () => {
            image.src = "https://placehold.co/600x400/EAF0E7/244C3B?text=Ruang+Flora";
        };

        const imageWrapper = document.createElement("div");
        imageWrapper.className = "overflow-hidden";
        imageWrapper.appendChild(image);

        const content = document.createElement("div");
        content.className = "p-4";

        const category = document.createElement("p");
        category.className = "text-xs text-sage font-semibold mb-2";
        category.textContent = plant.category.toUpperCase();

        const name = document.createElement("h3");
        name.className = "font-bold text-forest text-base";
        name.textContent = plant.name;

        const care = document.createElement("p");
        care.className = "text-xs text-gray-500 mt-2";
        care.textContent = `Perawatan: ${plant.care}`;

        const price = document.createElement("p");
        price.className = "text-forest font-bold mt-3";
        price.textContent = formatRupiah(plant.price);

        const actions = document.createElement("div");
        actions.className = "flex gap-2 mt-4";

        const detailButton = document.createElement("button");
        detailButton.className =
            "flex-1 bg-forest text-white rounded-full py-2.5 text-sm hover:bg-red-900 transition";
        detailButton.textContent = "Lihat Informasi";

        detailButton.addEventListener("click", () => {
            showPlantDetail(plant);
        });

        const cartButton = document.createElement("button");
        cartButton.type = "button";
        cartButton.className =
            "flex items-center justify-center w-11 rounded-full border border-forest text-forest hover:bg-forest hover:text-white transition";
        cartButton.setAttribute("aria-label", `Tambahkan ${plant.name} ke keranjang`);
        cartButton.title = "Tambah ke keranjang";
        cartButton.innerHTML =
            '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';
        cartButton.addEventListener("click", () => {
            addToCart(plant);
            cartButton.setAttribute("aria-label", `${plant.name} ditambahkan ke keranjang`);
        });

        actions.append(detailButton, cartButton);
        content.append(category, name, care, price, actions);
        card.append(imageWrapper, content);
        grid.appendChild(card);
    });
}


// PENCARIAN DAN FILTER
function filterPlants() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;
    const care = document.getElementById("careFilter").value;
    const sort = document.getElementById("sortFilter").value;

    let filtered = plants.filter(plant => {
        const matchName = plant.name.toLowerCase().includes(keyword);
        const matchCategory = !category || plant.category === category;
        const matchCare = !care || plant.care === care;

        return matchName && matchCategory && matchCare;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderPlants(filtered);
}



// NAVIGASI KE HALAMAN DETAIL
function showPlantDetail(plant) {
    window.location.href = `detail.html?id=${plant.id}`;
}



// EVENT LISTENER
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();

    const search = document.getElementById("searchInput");
    const category = document.getElementById("categoryFilter");
    const care = document.getElementById("careFilter");
    const sort = document.getElementById("sortFilter");
    const reset = document.getElementById("resetBtn");

    if (!search) return;

    // Baca filter dari URL
    const params = new URLSearchParams(window.location.search);

    const categoryParam = params.get("kategori");

    const categoryMap = {
        "Daun": "Daun",
        "Bunga": "Bunga",
        "Gantung": "Gantung",
        "Indoor": "Indoor"
    };

    if (categoryParam && categoryMap[categoryParam]) {
        category.value = categoryMap[categoryParam];
    }

    search.addEventListener("input", filterPlants);
    category.addEventListener("change", filterPlants);
    care.addEventListener("change", filterPlants);
    sort.addEventListener("change", filterPlants);

    reset.addEventListener("click", () => {
        search.value = "";
        category.value = "";
        care.value = "";
        sort.value = "default";

        window.history.replaceState({}, "", "katalog.html");

        filterPlants();
    });

    renderPlants(plants);
    filterPlants();
});