import { useSelector } from "react-redux";
import GameCard from "./GameCard";

export default function GameList({ onEdit, editingId }) {
  // Récupérer les jeux depuis le store
  const games = useSelector((state) => state.games);

  if (games.length === 0) {
    return (
      <div className="empty">
        <p>GAME OVER</p>
        <span>Aucun jeu dans la bibliothèque. Ajoutes-en un !</span>
      </div>
    );
  }

  return (
    <div className="grid">
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          onEdit={onEdit}
          isEditing={game.id === editingId}
        />
      ))}
    </div>
  );
}
