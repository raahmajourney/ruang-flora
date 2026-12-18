function renderCartPage() {
    const cart = window.RuangFloraCart.getItems();
    const cartItems = document.getElementById("cartItems");
    const cartContent = document.getElementById("cartContent");
    const cartEmpty = document.getElementById("cartEmpty");
    const paymentItems = document.getElementById("paymentItems");
    const paymentContent = document.getElementById("paymentContent");
    const paymentEmpty = document.getElementById("paymentEmpty");

    if (cartItems) {
        cartItems.replaceChildren();
        cartContent.classList.toggle("hidden", cart.length === 0);
        cartEmpty.classList.toggle("hidden", cart.length > 0);

        cart.forEach(item => {
            const row = document.createElement("article");
            row.className = "bg-white rounded-2xl p-4 flex gap-4 items-center shadow-sm";

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;
            image.className = "w-20 h-20 rounded-xl object-cover";

            const details = document.createElement("div");
            details.className = "flex-1 min-w-0";
            const name = document.createElement("h2");
            name.className = "font-bold text-forest";
            name.textContent = item.name;
            const price = document.createElement("p");
            price.className = "text-sm text-gray-500 mt-1";
            price.textContent = formatRupiah(item.price);
            details.append(name, price);

            const controls = document.createElement("div");
            controls.className = "flex items-center gap-2";
            const createActionButton = (action, label, text, className) => {
                const button = document.createElement("button");
                button.type = "button";
                button.dataset.cartAction = action;
                button.dataset.cartId = item.id;
                button.setAttribute("aria-label", label);
                button.className = className;
                button.textContent = text;
                return button;
            };
            const quantity = document.createElement("span");
            quantity.className = "min-w-5 text-center";
            quantity.textContent = item.quantity;
            controls.append(
                createActionButton("decrease", `Kurangi jumlah ${item.name}`, "−", "w-8 h-8 rounded-full border border-gray-200 hover:border-forest"),
                quantity,
                createActionButton("increase", `Tambah jumlah ${item.name}`, "+", "w-8 h-8 rounded-full border border-gray-200 hover:border-forest"),
                createActionButton("remove", `Hapus ${item.name} dari keranjang`, "Hapus", "ml-1 text-sm text-red-700 hover:underline")
            );

            row.append(image, details, controls);
            cartItems.appendChild(row);
        });

        const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
        document.getElementById("cartSubtotal").textContent = formatRupiah(subtotal);
    }

    if (paymentItems) {
        paymentContent.classList.toggle("hidden", cart.length === 0);
        paymentEmpty.classList.toggle("hidden", cart.length > 0);
        paymentItems.replaceChildren();

        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "flex justify-between gap-3 text-sm";
            const label = document.createElement("span");
            label.className = "text-gray-600";
            label.textContent = `${item.name} × ${item.quantity}`;
            const price = document.createElement("span");
            price.className = "font-semibold whitespace-nowrap";
            price.textContent = formatRupiah(item.price * item.quantity);
            row.append(label, price);
            paymentItems.appendChild(row);
        });

        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        document.getElementById("paymentTotal").textContent = formatRupiah(total);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderCartPage();

    const cartItems = document.getElementById("cartItems");
    if (cartItems) {
        cartItems.addEventListener("click", event => {
            const button = event.target.closest("[data-cart-action]");
            if (!button) return;

            const id = Number(button.dataset.cartId);
            const cart = window.RuangFloraCart.getItems();
            const item = cart.find(cartItem => cartItem.id === id);
            if (!item) return;

            if (button.dataset.cartAction === "increase") {
                item.quantity += 1;
            } else if (button.dataset.cartAction === "decrease") {
                item.quantity -= 1;
                if (item.quantity <= 0) {
                    window.RuangFloraCart.setItems(cart.filter(cartItem => cartItem.id !== id));
                    renderCartPage();
                    return;
                }
            } else if (button.dataset.cartAction === "remove") {
                window.RuangFloraCart.setItems(cart.filter(cartItem => cartItem.id !== id));
                renderCartPage();
                return;
            }

            window.RuangFloraCart.setItems(cart);
            renderCartPage();
        });
    }

    const paymentForm = document.getElementById("paymentForm");
    if (paymentForm) {
        paymentForm.addEventListener("submit", event => {
            event.preventDefault();
            const formData = new FormData(paymentForm);
            const notice = document.getElementById("paymentNotice");
            const customer = formData.get("customerName");
            const method = formData.get("paymentMethod");

            notice.textContent = `Terima kasih, ${customer}. Pesanan demo berhasil dibuat dengan metode ${method}. Pembayaran belum diproses.`;
            notice.classList.remove("hidden");
            window.RuangFloraCart.setItems([]);
            renderCartPage();
            paymentForm.reset();
        });
    }
});
