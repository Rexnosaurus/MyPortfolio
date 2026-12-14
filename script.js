let modalPages = [];
let modalIndex = 0;
let modalTitle = "";

function isModalOpen() {
    return document.getElementById("imgModal").style.display === "flex";
}

function renderModal() {
    const modalImg = document.getElementById("expandedImg");
    const captionText = document.getElementById("imgModalCaption");
    const prevBtn = document.getElementById("modalPrev");
    const nextBtn = document.getElementById("modalNext");
    const total = modalPages.length;

    modalImg.src = modalPages[modalIndex];
    modalImg.alt = modalTitle;
    captionText.textContent = total > 1
        ? `${modalTitle} - Page ${modalIndex + 1}/${total}`
        : modalTitle;

    prevBtn.classList.toggle("modal__nav--hidden", total < 2);
    nextBtn.classList.toggle("modal__nav--hidden", total < 2);
}

function openModal(img) {
    const extraPages = img.dataset.pages
        ? img.dataset.pages.split(",").map(page => page.trim()).filter(Boolean)
        : [];

    modalPages = [img.getAttribute("src"), ...extraPages];
    modalIndex = 0;
    modalTitle = img.alt;

    document.getElementById("imgModal").style.display = "flex";
    renderModal();
}

function prevImage() {
    if (modalPages.length < 2) return;
    modalIndex = (modalIndex - 1 + modalPages.length) % modalPages.length;
    renderModal();
}

function nextImage() {
    if (modalPages.length < 2) return;
    modalIndex = (modalIndex + 1) % modalPages.length;
    renderModal();
}

function closeModal() {
    document.getElementById("imgModal").style.display = "none";
}

document.addEventListener("keydown", (event) => {
    if (!isModalOpen()) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") prevImage();
    if (event.key === "ArrowRight") nextImage();
});

document.addEventListener("DOMContentLoaded", () => {
    const usernameElement = document.getElementById("usernames");
    const nicknames = ["Rex", "RexTCM", "Rexnosaurus", "Dino", "Jun-Jun"];
    let currentIndex = 0;

    if (usernameElement) {
        usernameElement.textContent = nicknames[currentIndex];

        setInterval(() => {
            usernameElement.classList.add("about__username--fade-out");

            setTimeout(() => {
                currentIndex = (currentIndex + 1) % nicknames.length;
                usernameElement.textContent = nicknames[currentIndex];
                usernameElement.classList.remove("about__username--fade-out");
            }, 500);
        }, 1000);
    }

    const muteBtn = document.getElementById("muteBtn");
    const myMedia = document.getElementById("bgMusic");
    const muteIcon = document.getElementById("muteIcon");

    if (muteBtn && myMedia && muteIcon) {
        muteBtn.addEventListener("click", () => {
            myMedia.muted = !myMedia.muted;
            if (!myMedia.muted && myMedia.paused) {
                myMedia.play().catch(err => console.warn("Play blocked:", err));
            }
            muteIcon.setAttribute("name", myMedia.muted ? "volume-mute-outline" : "volume-high-outline");
        });
    }
});