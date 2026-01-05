// Récupération des éléments du DOM
const nombre1Input = document.getElementById('nombre1');
const nombre2Input = document.getElementById('nombre2');
const calculerBtn = document.getElementById('calculerBtn');
const resultatsDiv = document.getElementById('resultats');

// Écouteur d'événement sur le bouton
calculerBtn.addEventListener('click', function() {
    // Récupération des valeurs
    const nombre1 = parseFloat(nombre1Input.value);
    const nombre2 = parseFloat(nombre2Input.value);
    
    // Vérification que les champs sont remplis
    if (isNaN(nombre1) || isNaN(nombre2)) {
        afficherErreur('Veuillez remplir les deux champs avec des nombres !');
        return;
    }
    
    // Vérification division par zéro
    if (nombre2 === 0) {
        afficherErreur('Impossible de diviser par zéro !');
        return;
    }
    
    // Calculs
    const somme = nombre1 + nombre2;
    const difference = nombre1 - nombre2;
    const produit = nombre1 * nombre2;
    const quotient = nombre1 / nombre2;
    
    // Affichage des résultats
    afficherResultats(somme, difference, produit, quotient);
});

// Fonction pour afficher une erreur
function afficherErreur(message) {
    resultatsDiv.innerHTML = `<div class="resultat-erreur">❌ ${message}</div>`;
}

// Fonction pour afficher les résultats
function afficherResultats(somme, difference, produit, quotient) {
    const resultatsHTML = `
        <div class="resultat-ok">
            <div><strong>Somme :</strong> ${somme}</div>
            <div><strong>Différence :</strong> ${difference}</div>
            <div><strong>Produit :</strong> ${produit}</div>
            <div><strong>Quotient :</strong> ${quotient.toFixed(2)}</div>
        </div>
    `;
    resultatsDiv.innerHTML = resultatsHTML;
}

// Contrôle en temps réel de la saisie (bonus)
nombre1Input.addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9.-]/g, '');
});

nombre2Input.addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9.-]/g, '');
});
