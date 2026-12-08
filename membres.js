const formMembre = document.getElementById("form-membre");
const tbodyMembres = document.getElementById("liste-membres");
const nbMembresEl = document.getElementById("nb-membres");

const MEMBRES_KEY = "tossou_membres";
let membres = JSON.parse(localStorage.getItem(MEMBRES_KEY) || "[]");

function afficherMembres() {
  tbodyMembres.innerHTML = "";

  membres.forEach((m) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${m.nom}</strong></td>
      <td>${m.localite}</td>
      <td>${m.reseau}</td>
      <td>${m.telephone || "—"}</td>
    `;
    tbodyMembres.appendChild(tr);
  });

  nbMembresEl.textContent = membres.length;
}

formMembre.addEventListener("submit", (e) => {
  e.preventDefault();

  const nom = document.getElementById("membre-nom").value.trim();
  const localite = document.getElementById("membre-localite").value.trim();
  const telephone = document.getElementById("membre-telephone").value.trim();
  const reseau = document.getElementById("membre-reseau").value;

  if (!nom || !localite || !reseau) return;

  membres.unshift({ nom, localite, telephone, reseau });
  localStorage.setItem(MEMBRES_KEY, JSON.stringify(membres));

  formMembre.reset();
  afficherMembres();
});

afficherMembres();