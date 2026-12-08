const form = document.getElementById("form-cotisation");
const tbody = document.getElementById("liste-contributeurs");
const totalEl = document.getElementById("total-collecte");
const nbEl = document.getElementById("nb-contributeurs");

const STORAGE_KEY = "tossou_cotisations";
let contributions = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function formaterMontant(valeur) {
  return Number(valeur).toLocaleString("fr-FR") + " FCFA";
}

function afficherContributions() {
  tbody.innerHTML = "";
  let total = 0;

  contributions.forEach((item) => {
    const montantNum = Number(item.montant) || 0;
    total += montantNum;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.nom}</strong></td>
      <td>${item.ville}</td>
      <td>${item.moyen}</td>
      <td>${formaterMontant(montantNum)}</td>
    `;
    tbody.appendChild(tr);
  });

  totalEl.textContent = formaterMontant(total);
  nbEl.textContent = contributions.length;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const ville = document.getElementById("ville").value.trim();
  const montant = Number(document.getElementById("montant").value);
  const moyen = document.getElementById("moyen").value;

  if (!nom || !ville || !montant || montant <= 0 || !moyen) return;

  const nouvelleContribution = { nom, ville, montant, moyen };
  contributions.unshift(nouvelleContribution);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contributions));

  form.reset();
  afficherContributions();
});

afficherContributions();