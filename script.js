function openModal(title, content, price, image) {
    document.getElementById('modal').style.display = 'block';
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalContent').innerText = content;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalImage').src = image;
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function toggleMenu() {
    document.getElementById("nav-menu").classList.toggle("show");
}
