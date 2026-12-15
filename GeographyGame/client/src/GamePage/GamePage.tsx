import { Link, useParams } from "react-router-dom";

/** Placeholder until the game page is rebuilt. */
export default function GamePage() {
  const { gameId } = useParams();

  return (
    <main style={{ padding: "36px 40px" }}>
      <h1 style={{ marginTop: 0 }}>Game {gameId}</h1>
      <p style={{ color: "var(--muted)" }}>The game page hasn't been rebuilt yet.</p>
      <Link to="/" style={{ color: "var(--accent)" }}>
        Back to the lobby
      </Link>
    </main>
  );
}
