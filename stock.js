// stock.js - Modern Version
window.robuxPackages = [
    { amount: "100 Robux", price: 15000, image: "robux.png" },
    { amount: "200 Robux", price: 30000, image: "robux.png" },
    { amount: "300 Robux", price: 44000, image: "robux.png" },
    { amount: "500 Robux", price: 75000, image: "robux.png" },
    { amount: "600 Robux", price: 88000, image: "robux.png" },
    { amount: "700 Robux", price: 102000, image: "robux.png" },
    { amount: "800 Robux", price: 116000, image: "robux.png" },
    { amount: "900 Robux", price: 132000, image: "robux.png" },
    { amount: "1000 Robux", price: 150000, image: "robux.png" }
];

function loadRobuxPackagesToUI() {
    const robuxGrid = document.getElementById('packagesContainer');
    if (!robuxGrid) return;

    robuxGrid.innerHTML = '';

    window.robuxPackages.forEach((pkg, index) => {
        const card = document.createElement('div');
        card.className = `product-card ${index === 0 ? 'selected' : ''}`;
        card.onclick = () => selectRobuxPackage(pkg, card);

        card.innerHTML = `
            <img src="${pkg.image}" alt="Robux" class="product-icon">
            <div class="product-amount">${pkg.amount}</div>
            <div class="product-price">Rp ${pkg.price.toLocaleString()}</div>
            <div style="font-size: 0.75rem; color: #a0a0c0; margin-top: 10px; display: flex; align-items: center; justify-content: center; gap: 4px;">
                <i class="fas fa-bolt" style="color: #4facfe;"></i> Instant Delivery
            </div>
        `;
        robuxGrid.appendChild(card);

        if (index === 0) window.selectedRobuxPackage = pkg;
    });
}

function selectRobuxPackage(pkg, element) {
    document.querySelectorAll('.product-card').forEach(card => card.classList.remove('selected'));
    element.classList.add('selected');
    window.selectedRobuxPackage = pkg;
}

window.loadRobuxPackagesToUI = loadRobuxPackagesToUI;
window.selectRobuxPackage = selectRobuxPackage;