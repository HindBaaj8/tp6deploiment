import React from "react";

export default function RecipeItem({ recette, onSupprimer, onModifier, onDupliquer }) {
  return (
    <div className="carte-recette">
      {recette.image && <img src={recette.image} alt={recette.nom} className="image-recette" />}
      <h3>{recette.nom}</h3>
      <span className="categorie">{recette.categorie}</span>
      <p>{recette.description}</p>
      <div className="ingredients">{recette.ingredients.map((i, idx) => <span key={idx} className="etiquette">{i}</span>)}</div>
      <p>Difficulté : {"🔥".repeat(recette.difficulte)}</p>
      <div className="actions">
        <button onClick={() => onModifier(recette)}>Modifier</button>
        <button onClick={() => onDupliquer(recette)}>Dupliquer</button>
        <button onClick={() => onSupprimer(recette.id)}>Supprimer</button>
      </div>
    </div>
  );
}
