import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateGame } from "../features/games/gamesSlice";

export default function EditGame({ game, onClose }) {
  const dispatch = useDispatch();
  // Le formulaire est pré-rempli avec les infos du jeu sélectionné
  const [form, setForm] = useState({ ...game });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateGame(form));
    onClose();
  };

  return (
    // key = id => le formulaire se réinitialise quand on change de jeu
    <form className="form form--edit" onSubmit={handleSubmit} key={game.id}>
      <h2>✎ Modifier le jeu</h2>

      <label>
        Titre
        <input name="title" value={form.title} onChange={handleChange} required />
      </label>
      <label>
        Genre
        <input name="genre" value={form.genre} onChange={handleChange} required />
      </label>
      <label>
        Plateforme
        <input name="platform" value={form.platform} onChange={handleChange} required />
      </label>
      <label>
        Prix (TND)
        <input
          name="price"
          type="number"
          step="0.01"
          min="0"
          value={form.price}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Image (chemin)
        <input name="image" value={form.image} onChange={handleChange} />
      </label>

      <div className="form__row">
        <button type="submit" className="btn btn--primary">
          Enregistrer
        </button>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Annuler
        </button>
      </div>
    </form>
  );
}
