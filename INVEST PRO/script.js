const urlParams = new URLSearchParams(window.location.search);
const montant = urlParams.get("montant");
const mode = urlParams.get("mode");

if (mode) {
    const div = document.getElementById("instructions");

    if (mode === "orange") {
        div.innerHTML = `
            <h2>Orange Money</h2>
            <p>Étape 1 : Composez *150#</p>
            <p>Étape 2 : selectionner 1(Transfert d'argent)</p>
            <p>Étape 3 : selectionner 1 (Vers un autre abonné Orange)</p>
            <p>Étape 4 : entrer le numero de l'agence: 640408696</p>
            <p>Étape 5 : Entrez le montant : {montant} FCFA</p>
            <p>Étape 6 : Validez avec votre code secret</p>
        `;
    }

    if (mode === "mtn") {
        div.innerHTML = `
            <h2>MTN Money</h2>
            <p>Étape 1 : Composez *126#</p>
            <p>Étape 2 : selectionner 1(Transfert d'argent)</p>
            <p>Étape 3 : Entrez le numéro bénéficiaire</p>
            <p>Étape 4 : entrer le Numéro de l'agence : 659024565</p>
            <p>Étape 5 : Entrez le montant : {montant} FCFA</p>
            <p>Étape 6 : Validez avec votre code secret</p>
        `;
    }
}


// ===== SLIDER AUTOMATIQUE =====
let slides = document.querySelectorAll(".slide");
let current = 500;

if (slides.length > 0) {
    setInterval(() => {
        slides[current].classList.remove("active");
        current = (current + 1) % slides.length;
        slides[current].classList.add("active");
    }, 3000);
}
// ===== WHATSAPP GLOBAL =====
document.addEventListener("DOMContentLoaded", function () {

    const whatsapp = document.createElement("a");
    whatsapp.href = "https://wa.me/237640408696?text=Bonjour%20Tcf%20canada%2C%20je%20veux%20plus%20d'informations";
    whatsapp.target = "_blank";
    whatsapp.className = "whatsapp-btn";

    const icon = document.createElement("img");
    icon.src = "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg";
    icon.className = "whatsapp-icon";

    whatsapp.appendChild(icon);
    document.body.appendChild(whatsapp);

});
