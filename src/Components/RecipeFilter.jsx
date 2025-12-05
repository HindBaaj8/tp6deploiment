import React from "react";

export default function RecipeFilter({ recherche, categorie, setRecherche, setCategorie }) {
  return (
    <div className="filtre">
      <input type="text" placeholder="Rechercher..." value={recherche} onChange={e => setRecherche(e.target.value)} />
      <select value={categorie} onChange={e => setCategorie(e.target.value)}>
        <option value="all">Toutes catégories</option>
        <option value="Entrée">Entrée</option>
        <option value="Plat">Plat</option>
        <option value="Dessert">Dessert</option>
        <option value="Boisson">Boisson</option>
      </select>
    </div>
  );
}
