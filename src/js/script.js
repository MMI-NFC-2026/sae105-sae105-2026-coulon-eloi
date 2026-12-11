// Code proposé par Claude Opus 5.5 (Anthropic), prompt : « allez on passe à la partie qu'il y a à faire aujourd'hui » puis « fais le ticket n° 3 avec les mêmes consignes que d'habitude » (menu du CM 6 R111, carrousel du TP 3 et lightbox du TP 5 de R112)

// *** MENU ***
// Visible sur : toutes les pages, par exemple https://TON-DOMAINE/index.html (bouton en haut à droite)
// Cours R111 CM 6 : bouton avec aria-expanded + menu caché avec hidden.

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


// *** CARROUSEL ***
// Visible sur : https://marque-page.ecoulon.fr/ (section « Les prochaines rencontres »)
// D'après le TP 3 de R112 : on fait défiler la liste de la largeur d'une carte.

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


// *** LIGHTBOX : PHOTOS EN GRAND (ticket n° 3) ***
// Visible sur : https://marque-page.ecoulon.fr/rencontre-helene-varenne
//          et : https://marque-page.ecoulon.fr/club-premiers-romans
// D'après le TP 5 de R112 (dialog + showModal + data-full-img), avec en plus
// les boutons Précédent / Suivant / Fermer et la légende (attribut data-legende)
const lightbox = document.querySelector("#lightbox");
if (lightbox) {
    const lightboxImg = document.querySelector(".lightbox__image");
    const lightboxLegende = document.querySelector(".lightbox__legende");
    const photos = document.querySelectorAll("[data-full-img]");
    let numero = 0; // la photo affichée

  
    function afficherPhoto() {
        const photo = photos[numero];
        lightboxImg.src = photo.dataset.fullImg;
        lightboxImg.alt = photo.alt;

        if (photo.dataset.legende) {
            lightboxLegende.textContent = photo.dataset.legende;
            lightboxLegende.hidden = false;
        } else {
            lightboxLegende.hidden = true;
        }
    }


    photos.forEach((photo, index) => {
        photo.addEventListener("click", () => {
            numero = index;
            afficherPhoto();
            lightbox.showModal();
        });
    });


    document.querySelector(".lightbox__precedent").addEventListener("click", () => {
        numero = numero - 1;
        if (numero < 0) {
            numero = photos.length - 1;
        }
        afficherPhoto();
    });

    document.querySelector(".lightbox__suivant").addEventListener("click", () => {
        numero = numero + 1;
        if (numero >= photos.length) {
            numero = 0;
        }
        afficherPhoto();
    });

    document.querySelector(".lightbox__fermer").addEventListener("click", () => {
        lightbox.close();
    });
}