import React, { useState } from "react";
import {Routes, Route } from "react-router-dom";
import MainPage from "./Components/MainPage";
import RecipeForm from "./Components/RecipeForm";
import FilterPage from "./Components/FilterPage";
 import SaladeImg from "./Components/Images/Salade.jpg";
  import PouletImg from "./Components/Images/Poulet_au_citron.jpg";
  import TiramisuImg from "./Components/Images/Tiramisu.jpg";
  import SmoothieImg from "./Components/Images/Banane_Fraise.jpg";
  import PizzaImg from "./Components/Images/Pizza.jpg";
  import CrepesImg from "./Components/Images/crepes.jpg";
import "./App.css"

function App() {
  const [recettes, setRecettes] = useState( [
    {
      id: 1,
      nom: "Salade Méditerranéenne",
      categorie: "Entrée",
      ingredients: ["Tomates", "Concombres", "Olives noires", "Feta", "Huile d'olive", "Origan"],
      difficulte: 2,
      description: "Une salade fraîche et légère inspirée des saveurs méditerranéennes.",
      image: SaladeImg
    },
    {
      id: 2,
      nom: "Poulet au Citron",
      categorie: "Plat",
      ingredients: ["Poulet", "Citron", "Ail", "Persil", "Beurre", "Sel et poivre"],
      difficulte: 3,
      description: "Un plat savoureux et parfumé au citron pour un repas équilibré.",
      image: PouletImg
    },
    {
      id: 3,
      nom: "Tiramisu Classique",
      categorie: "Dessert",
      ingredients: ["Biscuits boudoirs", "Mascarpone", "Café", "Cacao en poudre", "Oeufs", "Sucre"],
      difficulte: 4,
      description: "Le fameux tiramisu italien, onctueux et irrésistible.",
      image: TiramisuImg
    },
    {
      id: 4,
      nom: "Smoothie Fraise Banane",
      categorie: "Boisson",
      ingredients: ["Fraises", "Banane", "Lait", "Miel"],
      difficulte: 1,
      description: "Un smoothie doux et fruité parfait pour commencer la journée.",
      image: SmoothieImg
    },
    {
      id: 5,
      nom: "Pizza Maison",
      categorie: "Plat",
      ingredients: ["Pâte à pizza", "Sauce tomate", "Mozzarella", "Basilic", "Champignons", "Olives"],
      difficulte: 3,
      description: "La pizza parfaite pour une soirée en famille.",
      image: PizzaImg
    },
    {
      id: 6,
      nom: "Crêpes Sucrées",
      categorie: "Dessert",
      ingredients: ["Farine", "Lait", "Oeufs", "Sucre", "Beurre"],
      difficulte: 1,
      description: "Des crêpes légères et parfaites avec du miel ou du Nutella.",
      image: CrepesImg
    }
  ]);

  const ajouterRecette = (r) => setRecettes([...recettes, { ...r, id: Date.now() }]);
  const modifierRecette = (r) => setRecettes(recettes.map(rec => rec.id === r.id ? r : rec));

  return (
 
      <Routes>
        <Route path="/" element={<MainPage recettes={recettes} setRecettes={setRecettes} />} />
        <Route path="/ajouter" element={<RecipeForm onAjouter={ajouterRecette} onFermer={() => {}} />} />
        <Route path="/modifier/:id" element={<RecipeForm recettes={recettes} onModifier={modifierRecette} onFermer={() => {}} />} />
        <Route path="/filter" element={<FilterPage recettes={recettes} setRecettes={setRecettes} />} />
      </Routes>
  
  );
}

export default App;
