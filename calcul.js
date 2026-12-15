// Calculateur de la page "Pistes économiques"
// économie = consommation x prix x pourcentage économisé

function calculer() {
  const conso = Number(document.getElementById("conso").value); // en MWh par an
  const prix = Number(document.getElementById("prix").value);   // en euros par MWh
  const taux = Number(document.getElementById("taux").value);   // en %

  const facture = conso * prix;
  const economie = facture * taux / 100;

  document.getElementById("resultat").textContent =
    "Facture : " + Math.round(facture).toLocaleString("fr-FR") + " € par an. " +
    "Économie : " + Math.round(economie).toLocaleString("fr-FR") + " € par an.";
}

// On recalcule à chaque fois qu'une case change
document.getElementById("conso").addEventListener("input", calculer);
document.getElementById("prix").addEventListener("input", calculer);
document.getElementById("taux").addEventListener("input", calculer);

// Premier calcul au chargement de la page
calculer();
