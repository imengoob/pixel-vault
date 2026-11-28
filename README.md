# Pixel Vault — Game Library (TP N°6 Redux Toolkit)

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée (généralement http://localhost:5173).

## Structure

```
src/
├── app/store.js                    # configureStore()
├── features/games/gamesSlice.js    # createSlice : addGame, deleteGame, updateGame
├── components/
│   ├── GameList.jsx                # useSelector + map()
│   ├── GameCard.jsx                # carte + boutons Edit / Delete
│   ├── AddGame.jsx                 # formulaire d'ajout (useDispatch)
│   └── EditGame.jsx                # formulaire de modification
├── App.jsx
├── main.jsx                        # <Provider store={store}>
└── index.css
public/images/                      # pochettes des jeux (SVG)
```
