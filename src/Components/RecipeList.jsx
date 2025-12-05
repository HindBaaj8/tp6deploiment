import React from "react";
import RecipeItem from "./RecipeItem";

export default function RecipeList({ recettes, onSupprimer, onModifier, onDupliquer }) {
  if (recettes.length === 0) return <p style={{ textAlign: "center" }}>Aucune recette trouvée</p>;

  return (
    <div className="recipe-list">
      {recettes.map(r => (
        <RecipeItem key={r.id} recette={r} onSupprimer={onSupprimer}
         onModifier={onModifier}
          onDupliquer={onDupliquer} />
      ))}
    </div>
  );
}
