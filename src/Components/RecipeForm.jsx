import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function RecipeForm({ recettes, onAjouter, onModifier }) {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const recetteAModifier = id ? recettes.find(r => r.id === parseInt(id)) : null;

  const initial = recetteAModifier || {
    nom: "",
    categorie: "Plat",
    ingredients: [""],
    difficulte: 1,
    description: "",
    image: ""
  };

  const [formulaire, setFormulaire] = useState(initial);

  useEffect(() => {
    if (recetteAModifier) setFormulaire(recetteAModifier);
  }, [recetteAModifier]);

  const changerValeur = (e) => setFormulaire({ ...formulaire, [e.target.name]: e.target.value });

  const changerIngredient = (idx, val) => {
    const copie = [...formulaire.ingredients];
    copie[idx] = val;
    setFormulaire({ ...formulaire, ingredients: copie });
  };

  const ajouterIngredient = () => setFormulaire({ ...formulaire, ingredients: [...formulaire.ingredients, ""] });

  const supprimerIngredient = (idx) =>
    setFormulaire({ ...formulaire, ingredients: formulaire.ingredients.filter((_, i) => i !== idx) });

  const changerImage = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormulaire({ ...formulaire, image: URL.createObjectURL(e.target.files[0]) });
    }
  };

  const envoyer = (e) => {
    e.preventDefault();
    if (recetteAModifier) onModifier(formulaire);
    else onAjouter({ ...formulaire, id: Date.now() });
    navigate("/"); 
  };

  const annuler = () => navigate("/");

  return (
    <div className="modal">
      <form onSubmit={envoyer} className="modal-content">
        <h2>{recetteAModifier ? "Modifier la recette" : "Nouvelle recette"}</h2>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={formulaire.nom}
          onChange={changerValeur}
          required
        />

        <select name="categorie" value={formulaire.categorie} onChange={changerValeur}>
          <option>Entrée</option>
          <option>Plat</option>
          <option>Dessert</option>
          <option>Boisson</option>
        </select>

        <h4>Ingrédients :</h4>
        {formulaire.ingredients.map((i, idx) => (
          <div key={idx}>
            <input value={i} onChange={(e) => changerIngredient(idx, e.target.value)} />
            <button type="button" onClick={() => supprimerIngredient(idx)}>Suppr</button>
          </div>
        ))}
        <button type="button" onClick={ajouterIngredient}>+ Ajouter ingrédient</button>

        <label>Difficulté : {formulaire.difficulte}</label>
        <input type="range" min="1" max="5" name="difficulte" value={formulaire.difficulte} onChange={changerValeur} />

        <textarea
          name="description"
          placeholder="Description"
          value={formulaire.description}
          onChange={changerValeur}
        />

        <label>Image :</label>
        <input type="file" accept="image/*" onChange={changerImage} />

        <div className="modal-actions">
          <button type="submit">Enregistrer</button>
          <button type="button" onClick={annuler}>Annuler</button>
        </div>
      </form>
    </div>
  );
}
