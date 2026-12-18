
document.addEventListener("DOMContentLoaded", () => {

    // Mengambil ID dari URL
    const params = new URLSearchParams(window.location.search);
    const plantId = Number(params.get("id"));

    // Mencari data tanaman berdasarkan ID
    const plant = plants.find(item => item.id === plantId);

    const detailContent = document.getElementById("detailContent");
    const notFound = document.getElementById("notFound");

    // Jika tanaman tidak ditemukan
    if (!plant) {
        detailContent.classList.add("hidden");
        notFound.classList.remove("hidden");

        document.title = "Tanaman Tidak Ditemukan - Ruang Flora";
        return;
    }

    // Mengisi informasi tanaman
    document.title = plant.name + " - Ruang Flora";

    document.getElementById("plantImage").src = plant.image;
    document.getElementById("plantImage").alt = plant.name;

    document.getElementById("plantName").textContent = plant.name;

    document.getElementById("plantCategory").textContent =
        "TANAMAN " + plant.category.toUpperCase();

    document.getElementById("infoCategory").textContent =
        plant.category;

    document.getElementById("plantCare").textContent =
        plant.care;

    document.getElementById("careBadge").textContent =
        plant.care;

    document.getElementById("plantPrice").textContent =
        formatRupiah(plant.price);

    document.getElementById("plantDescription").textContent =
        plant.description;

    document.getElementById("plantFullDescription").textContent =
        plant.description + " " +
        plant.name +
        " merupakan salah satu koleksi tanaman hias Ruang Flora. " +
        "Tanaman ini termasuk kategori " +
        plant.category.toLowerCase() +
        " dengan tingkat perawatan " +
        plant.care.toLowerCase() +
        ". Kenali karakteristik tanaman dan berikan perawatan yang sesuai agar tanaman dapat tumbuh dengan baik.";

    // Fallback jika gambar gagal dimuat
    document.getElementById("plantImage").onerror = function () {
        this.src = "https://placehold.co/800x800/FCEBED/8F2638?text=Ruang+Flora";
    };

});
