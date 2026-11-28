import { useDispatch } from "react-redux";
import { deleteGame } from "../features/games/gamesSlice";

export default function GameCard({ game, onEdit, isEditing }) {
  const dispatch = useDispatch();

  return (
    <article className={`card ${isEditing ? "card--editing" : ""}`}>
      <div className="card__cover">
        <img
          src={game.image}
          alt={game.title}
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.svg";
          }}
        />
        <span className="badge">{game.platform}</span>
      </div>

      <div className="card__body">
        <h3>{game.title}</h3>
        <p className="genre">{game.genre}</p>
        <p className="price">{Number(game.price).toFixed(2)} TND</p>
      </div>

      <div className="card__actions">
        <button className="btn btn--edit" onClick={() => onEdit(game)}>
          Edit
        </button>
        <button
          className="btn btn--delete"
          onClick={() => dispatch(deleteGame(game.id))}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
