import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import RecipeFilter from "./RecipeFilter";
import RecipeList from "./RecipeList";

export default function FilterPage({ recettes, setRecettes }) {
  const navigate = useNavigate();
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("all");

  const recettesFiltrees = recettes.filter(
    r => r.nom.toLowerCase().includes(recherche.toLowerCase()) &&
         (categorie === "all" || r.categorie === categorie)
  );

  const supprimerRecette = (id) => setRecettes(recettes.filter(r => r.id !== id));

  return (
    <div>
      <h1>Filtrage des recettes</h1>
      <button onClick={() => navigate("/")}>Retour</button>

      <RecipeFilter
        recherche={recherche}
        categorie={categorie}
        setRecherche={setRecherche}
        setCategorie={setCategorie}
      />

      <RecipeList
        recettes={recettesFiltrees}
        onSupprimer={supprimerRecette}
        onModifier={() => {}}
        onDupliquer={() => {}}
      />
    </div>
  );
}
