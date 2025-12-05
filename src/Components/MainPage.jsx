import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import RecipeList from "./RecipeList";
import Pagination from "./Pagination";
import Aide from "./Aide";

export default function MainPage({ recettes, setRecettes }) {
  const navigate = useNavigate();
  const [pageActuelle, setPageActuelle] = useState(1);
  const elementsParPage = 2;

  const debut = (pageActuelle - 1) * elementsParPage;
  const recettesPaginees = recettes.slice(debut, debut + elementsParPage);
  const totalPages = Math.ceil(recettes.length / elementsParPage);

  const supprimerRecette = (id) => setRecettes(recettes.filter(r => r.id !== id));
  const dupliquerRecette = (recette) => setRecettes([...recettes, { ...recette, id: Date.now() }]);

  return (
    <div>
      <h1>Creative Recipe Builder</h1>
      <div style={{ textAlign: "center" }}>
        <button onClick={() => navigate("/ajouter")}>Ajouter une recette</button>
        <button onClick={() => navigate("/filter")}>Filtrer / Select</button>
      </div>

      <RecipeList
        recettes={recettesPaginees}
        onSupprimer={supprimerRecette}
        onModifier={(recette) => navigate(`/modifier/${recette.id}`)}
        onDupliquer={dupliquerRecette}
      />

      <Pagination
        currentPage={pageActuelle}
        totalPages={totalPages}
        setCurrentPage={setPageActuelle}
      />

      <Aide />
    </div>
  );
}
