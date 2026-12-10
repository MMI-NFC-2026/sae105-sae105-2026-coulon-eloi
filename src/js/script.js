const header = document.querySelector(".header");
const boutonMenu = document.querySelector(".header__bouton");
const menu = document.querySelector("#menu");

boutonMenu.hidden = false;
menu.hidden = true;
boutonMenu.setAttribute("aria-expanded", "false");
boutonMenu.setAttribute("aria-label", "Ouvrir le menu");

boutonMenu.addEventListener("click", () => {
    if (menu.hidden) {
        // on ouvre
        menu.hidden = false;
        header.classList.add("header--ouvert");
        boutonMenu.setAttribute("aria-expanded", "true");
        boutonMenu.setAttribute("aria-label", "Fermer le menu");
    } else {
        // on ferme
        menu.hidden = true;
        header.classList.remove("header--ouvert");
        boutonMenu.setAttribute("aria-expanded", "false");
        boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    }
});


const carrousel = document.querySelector("#carrousel-rencontres");

if (carrousel) {
    const commandes = document.querySelector(".carrousel__commandes");
    const boutonPrecedent = document.querySelector(".carrousel__precedent");
    const boutonSuivant = document.querySelector(".carrousel__suivant");

    commandes.hidden = false;

    boutonPrecedent.addEventListener("click", () => {
        const scrollAmount = carrousel.querySelector(".carte").clientWidth;
        carrousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });

    boutonSuivant.addEventListener("click", () => {
        const scrollAmount = carrousel.querySelector(".carte").clientWidth;
        carrousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
}



const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox img");

lightbox?.addEventListener("click", () => lightbox.close());

document.body.addEventListener("click", (evt) => {
    if (!evt.target.matches("[data-full-img]")) return;
    lightboxImg.src = evt.target.dataset.fullImg;
    lightboxImg.alt = evt.target.alt;
    lightbox.showModal();
});