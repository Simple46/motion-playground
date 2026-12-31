import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import GameFrame from "../arcade/GameFrame";
import { arcade } from "../data/arcade";

export default function ArcadeGame() {
  const { id } = useParams();
  const index = arcade.findIndex((g) => g.id === id);

  if (index === -1) return <Navigate to="/arcade" replace />;

  const game = arcade[index];
  const next = arcade[(index + 1) % arcade.length];
  const Game = game.Component;

  return (
    <main className="px-6 pt-28 pb-24 md:px-16">
      <Link
        to="/arcade"
        className="label mb-6 inline-flex items-center gap-2 hover:text-accent"
      >
        <ArrowLeft size={14} /> Arcade
      </Link>

      <GameFrame key={game.id} game={game}>
        {(api) => <Game {...api} />}
      </GameFrame>

      <div className="mx-auto mt-6 flex max-w-xl justify-end">
        <Link
          to={`/arcade/${next.id}`}
          className="label inline-flex items-center gap-2 hover:text-accent"
        >
          Next: {next.title} <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
