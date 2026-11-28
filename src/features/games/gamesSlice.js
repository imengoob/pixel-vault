import { createSlice, nanoid } from "@reduxjs/toolkit";

// Données de départ (images dans /public/images)
const initialState = [
  {
    id: "g1",
    title: "Neon Drifter",
    genre: "Course",
    platform: "PC",
    price: 29.99,
    image: "/images/neon-drifter.svg",
  },
  {
    id: "g2",
    title: "Dungeon of Echoes",
    genre: "RPG",
    platform: "PlayStation 5",
    price: 49.9,
    image: "/images/dungeon-echoes.svg",
  },
  {
    id: "g3",
    title: "Sky Harbor",
    genre: "Aventure",
    platform: "Nintendo Switch",
    price: 39.5,
    image: "/images/sky-harbor.svg",
  },
  {
    id: "g4",
    title: "Pixel Brawlers",
    genre: "Combat",
    platform: "Xbox Series X",
    price: 24.0,
    image: "/images/pixel-brawlers.svg",
  },
  {
    id: "g5",
    title: "Quantum Farm",
    genre: "Simulation",
    platform: "PC",
    price: 19.99,
    image: "/images/quantum-farm.svg",
  },
  {
    id: "g6",
    title: "Last Signal",
    genre: "Horreur",
    platform: "PlayStation 5",
    price: 44.0,
    image: "/images/last-signal.svg",
  },
];

const gamesSlice = createSlice({
  name: "games",
  initialState,
  reducers: {
    // Ajouter un nouveau jeu (l'id est généré automatiquement)
    addGame: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(game) {
        return {
          payload: {
            id: nanoid(),
            title: game.title,
            genre: game.genre,
            platform: game.platform,
            price: Number(game.price),
            image: game.image || "/images/placeholder.svg",
          },
        };
      },
    },

    // Supprimer un jeu à partir de son id
    deleteGame: (state, action) => {
      return state.filter((game) => game.id !== action.payload);
    },

    // Modifier un jeu existant (payload = jeu complet avec son id)
    updateGame: (state, action) => {
      const { id, title, genre, platform, price, image } = action.payload;
      const game = state.find((g) => g.id === id);
      if (game) {
        game.title = title;
        game.genre = genre;
        game.platform = platform;
        game.price = Number(price);
        game.image = image || game.image;
      }
    },
  },
});

export const { addGame, deleteGame, updateGame } = gamesSlice.actions;
export default gamesSlice.reducer;
