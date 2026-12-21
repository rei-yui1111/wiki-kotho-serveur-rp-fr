(() => {
  const PAGES = [
    { title: "Accueil", cat: "Accueil", url: "index.html", tags: "kotho sommaire accueil" },
    { title: "Règlement RP", cat: "Règles", url: "kotho_reglement.html", tags: "rp coherence oc ecriture regle type OC PNJ canon bulle" },
    { title: "Histoire", cat: "Histoire", url: "kotho_histoire.html", tags: "histoire creation descente venu gouffre meteorite guerre" },
    { title: "La Création de Kotho", cat: "Histoire", url: "histoire.html#creation", tags: "origine debut genese" },
	  { title: "La descente des Dieux", cat: "Histoire", url: "histoire.html#descente", tags: "venu descente dieux" },
	  { title: "La Météorite", cat: "Histoire", url: "histoire.html#meteorite", tags: "trou ciel monstre" },
	  { title: "Le Gouffre", cat: "Histoire", url: "histoire.html#gouffre", tags: "etage exploration piege enigme" },
	  { title: "Divinités", cat: "Divinités", url: "kotho_divinite.html", tags: "dieu deesse" },
    { title: "Ziya", cat: "Divinités", url: "kotho_divinite.html#ziya", tags: "dieu deesse creation" },
    { title: "Xylia", cat: "Divinités", url: "kotho_divinite.html#xylia", tags: "deesse recolte vie agama" },
	  { title: "Zaiddah", cat: "Divinités", url: "kotho_divinite.html#zaiddah", tags: "dieu guerre mort rumajira" },
	  { title: "Eirun", cat: "Divinités", url: "kotho_divinite.html#eirun", tags: "deesse justice savoir connaissance valdyr" },
	  { title: "Alwan", cat: "Divinités", url: "kotho_divinite.html#alwan", tags: "deesse joie amour art ikhlasnoor" },
	  { title: "Dieu 5", cat: "Divinités", url: "kotho_divinite.html#dieu-5", tags: "dieu protection preservation region-5" },
	  { title: "Dieu 6", cat: "Divinités", url: "kotho_divinite.html#dieu-6", tags: "dieu voyageur commerce region-6" },
    { title: "Magies", cat: "Magies", url: "kotho_magie.html", tags: "magie pouvoir" },
    { title: "Incantation", cat: "Magies", url: "kotho_magie.html#incantation", tags: "mot voix magie" },
    { title: "Magie 2", cat: "Magies", url: "kotho_magie.html#magie-2", tags: "magie" },
    { title: "Artéfact", cat: "Magies", url: "kotho_magie.html#artefact", tags: "magie objet fabrication forgerie artisanat" },
    { title: "Dessin", cat: "Magies", url: "kotho_magie.html#dessin", tags: "magie papier crayon stylo encre peinture" },
    { title: "Magie 5", cat: "Magies", url: "kotho_magie.html#magie-5", tags: "magie" },
    { title: "Magie 6", cat: "Magies", url: "kotho_magie.html#magie-6", tags: "magie" },
    { title: "Régions", cat: "Régions", url: "regions.html", tags: "region carte ville" },
	  { title: "Agama", cat: "Régions", url: "regions.html#agama", tags: "xylia grece champs" },
    { title: "Rumajira", cat: "Régions", url: "regions.html#rumajira", tags: "zaiddah orient desert" },
    { title: "Valdyr", cat: "Régions", url: "regions.html#valdyr", tags: "eirun nord montagne" },
    { title: "Ikhlasnoor", cat: "Régions", url: "regions.html#ikhlasnoor", tags: "alwan egypte desert" },
    { title: "Region 5", cat: "Régions", url: "regions.html#region-5", tags: "" },
    { title: "Region 6", cat: "Régions", url: "regions.html#region-6", tags: "" },
    { title: "Bestiaire — Agama (Faune)", cat: "Bestiaire", url: "kotho_bestiaire.html#agama-faune", tags: "agama animaux creatures monstres" },
    { title: "Bestiaire — Agama (Flore)", cat: "Bestiaire", url: "kotho_bestiaire.html#agama-flore", tags: "agama plantes herbes arbres" },
    { title: "Bestiaire — Rumajira (Faune)", cat: "Bestiaire", url: "kotho_bestiaire.html#rumajira-faune", tags: "rumajira animaux creatures monstres" },
    { title: "Bestiaire — Rumajira (Flore)", cat: "Bestiaire", url: "kotho_bestiaire.html#rumajira-flore", tags: "rumajira plantes herbes arbres" },
    { title: "Bestiaire — Valdyr (Faune)", cat: "Bestiaire", url: "kotho_bestiaire.html#valdyr-faune", tags: "valdyr animaux creatures monstres" },
    { title: "Bestiaire — Valdyr (Flore)", cat: "Bestiaire", url: "kotho_bestiaire.html#valdyr-flore", tags: "valdyr plantes herbes arbres" },
    { title: "Bestiaire — Ikhlasnoor (Faune)", cat: "Bestiaire", url: "kotho_bestiaire.html#ikhlasnoor-faune", tags: "ikhlasnoor animaux creatures monstres" },
    { title: "Bestiaire — Ikhlasnoor (Flore)", cat: "Bestiaire", url: "kotho_bestiaire.html#ikhlasnoor-flore", tags: "ikhlasnoor plantes herbes arbres" },
    { title: "Bestiaire — Region 5 (Faune)", cat: "Bestiaire", url: "kotho_bestiaire.html#region-5-faune", tags: "region 5 animaux creatures monstres" },
    { title: "Bestiaire — Region 5 (Flore)", cat: "Bestiaire", url: "kotho_bestiaire.html#region-5-flore", tags: "region 5 plantes herbes arbres" },
    { title: "Bestiaire — Region 6 (Faune)", cat: "Bestiaire", url: "kotho_bestiaire.html#region-6-faune", tags: "region 6 animaux creatures monstres" },
    { title: "Bestiaire — Region 6 (Flore)", cat: "Bestiaire", url: "kotho_bestiaire.html#region-6-flore", tags: "region 6 plantes herbes arbres" },
  ];

  const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const searchPill = document.getElementById("searchPill");

let box = document.getElementById("search-results");
if (form && !box) {
  box = document.createElement("div");
  box.id = "search-results";
  box.className = "search-results";
  box.hidden = true;
  form.appendChild(box);
}
  if (!input || !form) return;
  let currentMatches = [];
let activeIndex = 0;

function updateActiveClass() {
  const items = box.querySelectorAll(".search-result-item");
  items.forEach((el, i) => {
    const isSelected = i === activeIndex;
    el.classList.toggle("is-active", isSelected);
    if (isSelected) el.scrollIntoView({ block: "nearest" });
  });
}

  const normalize = (str) =>
    str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function syncPill() {
    if (searchPill) {
      searchPill.classList.toggle("has-value", input.value.trim().length > 0);
    }
  }

  function setActive(index) {
    const items = box.querySelectorAll(".search-result-item");
    if (!items.length) return;
    activeIndex = (index + items.length) % items.length;
    items.forEach((el, i) => {
      const selected = i === activeIndex;
      el.classList.toggle("is-active", selected);
      if (selected) el.scrollIntoView({ block: "nearest" });
    });
  }

  function render(query) {
    if (!box) return;
    const q = normalize(query.trim());
    if (!q) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }

    const currentMatches = PAGES.filter((item) =>
  normalize(`${item.title} ${item.cat} ${item.tags}`).includes(q)
).slice(0, 7);
activeIndex = 0;

    if (!currentMatches.length) {
      box.innerHTML = `<div class="search-empty">Aucun résultat pour « ${query} »</div>`;
      box.hidden = false;
      return;
    }

    box.innerHTML = currentMatches
      .map(
        (m, i) => `
        <a class="search-result-item ${i === 0 ? "is-active" : ""}" href="${m.url}">
          <span class="search-result-title">${m.title}</span>
          <span class="search-result-cat">${m.cat}</span>
        </a>`
      )
      .join("");
    box.hidden = false;
  }

  input.addEventListener("input", () => {
    syncPill();
    render(input.value);
  });

  input.addEventListener("focus", () => {
    syncPill();
    if (input.value.trim()) render(input.value);
  });

  form.addEventListener("submit", (e) => {
  e.preventDefault();
  const target = currentMatches[activeIndex] || currentMatches[0];
  if (target) {
    window.location.href = target.url;
    return;
  }
  const q = normalize(input.value.trim());
  if (!q) return;
  const match = PAGES.find((item) =>
    normalize(`${item.title} ${item.cat} ${item.tags}`).includes(q)
  );
  if (match) window.location.href = match.url;
});

  box.addEventListener("mousemove", (e) => {
  const item = e.target.closest(".search-result-item");
  if (!item) return;
  const idx = Array.from(box.querySelectorAll(".search-result-item")).indexOf(item);
  if (idx !== -1 && idx !== activeIndex) {
    activeIndex = idx;
    updateActiveClass();
  }
});

  input.addEventListener("keydown", (e) => {
    const items = box.querySelectorAll(".search-result-item");
    if (box.hidden || !items.length) {
      if (e.key === "Escape") box.hidden = true;
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(activeIndex + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(activeIndex - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const current = items[activeIndex] || items[0];
      if (current) window.location.href = current.getAttribute("href");
    } else if (e.key === "Escape") {
      e.preventDefault();
      box.hidden = true;
    }
  });

  document.addEventListener("click", (e) => {
    if (box && !e.target.closest(".search-wrap")) box.hidden = true;
  });
})();