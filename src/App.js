import React, { useState } from "react";
import { Route,Routes } from "react-router-dom";
import Contact from "./Components/Contact";
import Home from "./Components/Home";
import NavBar from "./Components/NavBar";
import Profile from "./Components/Profile";
import  "./App.css";

// import MainPage from "./Components/MainPage";
// import "./App.css";

// import SaladeImg from "./Components/Images/Salade.jpg";
// import PouletImg from "./Components/Images/Poulet_au_citron.jpg";
// import TiramisuImg from "./Components/Images/Tiramisu.jpg";
// import SmoothieImg from "./Components/Images/Banane_Fraise.jpg";
// import PizzaImg from "./Components/Images/Pizza.jpg";
// import CrepesImg from "./Components/Images/crepes.jpg";

// const recettesInitiales = [
//   {
//     id: 1,
//     nom: "Salade Méditerranéenne",
//     categorie: "Entrée",
//     ingredients: ["Tomates", "Concombres", "Olives noires", "Feta", "Huile d'olive", "Origan"],
//     difficulte: 2,
//     description: "Une salade fraîche et légère inspirée des saveurs méditerranéennes.",
//     image: SaladeImg
//   },
//   {
//     id: 2,
//     nom: "Poulet au Citron",
//     categorie: "Plat",
//     ingredients: ["Poulet", "Citron", "Ail", "Persil", "Beurre", "Sel et poivre"],
//     difficulte: 3,
//     description: "Un plat savoureux et parfumé au citron pour un repas équilibré.",
//     image: PouletImg
//   },
//   {
//     id: 3,
//     nom: "Tiramisu Classique",
//     categorie: "Dessert",
//     ingredients: ["Biscuits boudoirs", "Mascarpone", "Café", "Cacao en poudre", "Oeufs", "Sucre"],
//     difficulte: 4,
//     description: "Le fameux tiramisu italien, onctueux et irrésistible.",
//     image: TiramisuImg
//   },
//   {
//     id: 4,
//     nom: "Smoothie Fraise Banane",
//     categorie: "Boisson",
//     ingredients: ["Fraises", "Banane", "Lait", "Miel"],
//     difficulte: 1,
//     description: "Un smoothie doux et fruité parfait pour commencer la journée.",
//     image: SmoothieImg
//   },
//   {
//     id: 5,
//     nom: "Pizza Maison",
//     categorie: "Plat",
//     ingredients: ["Pâte à pizza", "Sauce tomate", "Mozzarella", "Basilic", "Champignons", "Olives"],
//     difficulte: 3,
//     description: "La pizza parfaite pour une soirée en famille.",
//     image: PizzaImg
//   },
//   {
//     id: 6,
//     nom: "Crêpes Sucrées",
//     categorie: "Dessert",
//     ingredients: ["Farine", "Lait", "Oeufs", "Sucre", "Beurre"],
//     difficulte: 1,
//     description: "Des crêpes légères et parfaites avec du miel ou du Nutella.",
//     image: CrepesImg
//   }
// ];

function App() {
//   const [recettes, setRecettes] = useState(recettesInitiales);

//   const ajouterRecette = (nouvelleRecette) => {
//     setRecettes([...recettes, { ...nouvelleRecette, id: Date.now() }]);
//   };

 return (
//     <div>
//       <MainPage recettes={recettes} ajouterRecette={ajouterRecette} />
//     </div>
   

    <div>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/profile/:userId/:nom" element={<Profile/>}/>
      </Routes>
      developement
    </div>
    );
   }


export default App;
