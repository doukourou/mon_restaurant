async function chargerMenu() {
  try {
    const response = await fetch('../data/db.json'); // adapte le chemin
    const data = await response.json();

    // Section présentation
    document.getElementById('logo-resto').src = data.Restaurant.logo;
    document.getElementById('nom-resto').textContent = data.Restaurant.nom;
    document.getElementById('presentation_restaurant').textContent =
      "Découvrez notre carte de plats faits maison.";

    document.getElementById('footer-logo').src = data.Restaurant.logo;
    document.getElementById('footer-nom-resto').textContent = data.Restaurant.nom;
    document.getElementById('footer-whatsapp').href = `https://wa.me/${data.Restaurant.wattsapp}`;
    document.getElementById('footer-horaires').textContent = data.Restaurant.horaires;
    document.getElementById('footer-adresse').textContent = data.Restaurant.adresse;
    document.querySelector('.presentation').style.backgroundImage = `url('${data.Restaurant.image_hero}')`;

    afficherCategorie(data.fast_food, 'fast-food-container', data.Restaurant.wattsapp);
    afficherCategorie(data.plat_africain, 'plat-africain-container', data.Restaurant.wattsapp);
    afficherCategorie(data.salade, 'salade-container', data.Restaurant.wattsapp);

  } catch (error) {
    console.error('Erreur de chargement du menu :', error);
  }
}

function creerCarteHTML(item, whatsapp) {
  const id = item.id_fast_food || item.id_plat_africain || item.id_salade;
  return `
    <div class="plat-card" data-id="${id}">
      <div class="img-wrapper">
        <img src="${item.url}" alt="${item.nom}">
      </div>
      <div class="plat-card-body">
        <h3>${item.nom}</h3>
        <p>${item.description}</p>
        <div class="plat-card-footer">
          <span class="prix">${item.prix} FCFA</span>
          <a class="btn-commander" href="https://wa.me/${whatsapp}?text=Bonjour, je veux commander : ${item.nom}" target="_blank">
            <i class="fa-brands fa-whatsapp icon-whatsapp"></i>
            <span>Commander</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

function afficherCategorie(items, containerId, whatsapp) {
  const container = document.getElementById(containerId);
  container.innerHTML = items.map(item => creerCarteHTML(item, whatsapp)).join('');
}

chargerMenu();