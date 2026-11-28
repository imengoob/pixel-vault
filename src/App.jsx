import { useState } from "react";
import { useSelector } from "react-redux";
import GameList from "./components/GameList";
import AddGame from "./components/AddGame";
import EditGame from "./components/EditGame";

export default function App() {
  const games = useSelector((state) => state.games);
  // Le jeu en cours de modification (null = aucun)
  const [gameToEdit, setGameToEdit] = useState(null);

  const total = games.reduce((sum, g) => sum + g.price, 0);

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">// INSERT COIN</p>
        <h1>
          PIXEL <span>VAULT</span>
        </h1>
        <p className="tagline">Ta collection de jeux vidéo, sous clé et sous contrôle.</p>
        <div className="stats">
          <div className="stat">
            <b>{games.length}</b>
            <span>jeux</span>
          </div>
          <div className="stat">
            <b>{total.toFixed(2)} TND</b>
            <span>valeur totale</span>
          </div>
        </div>
      </header>

      <main className="layout">
        <aside className="panel">
          {gameToEdit ? (
            <EditGame game={gameToEdit} onClose={() => setGameToEdit(null)} />
          ) : (
            <AddGame />
          )}
        </aside>

        <section className="content">
          <GameList onEdit={setGameToEdit} editingId={gameToEdit?.id} />
        </section>
      </main>

      <footer className="footer">TP N°6 — Redux Toolkit · ISIMG</footer>
    </div>
  );
}
