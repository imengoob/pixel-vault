import { useState } from "react";
import { useDispatch } from "react-redux";
import { addGame } from "../features/games/gamesSlice";

const emptyForm = {
  title: "",
  genre: "",
  platform: "",
  price: "",
  image: "",
};

export default function AddGame() {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    dispatch(addGame(form));
    setForm(emptyForm);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>+ Nouveau jeu</h2>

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
        <input
          name="image"
          placeholder="/images/neon-drifter.svg"
          value={form.image}
          onChange={handleChange}
        />
      </label>

      <button type="submit" className="btn btn--primary">
        Ajouter au Vault
      </button>
    </form>
  );
}
