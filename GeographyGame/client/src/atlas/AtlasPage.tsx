import { useAtlas } from "./data";
import { AtlasExplorer } from "./explorer/AtlasExplorer";
import "./atlas.css";

/** /atlas?deck=Europe&place=SVK: the explorable map of every deck. No account or game needed. */
export default function AtlasPage() {
  const { atlas, error } = useAtlas();
  if (!atlas) {
    return (
      <main className="atlas-page">
        <div className="atlas loading">
          <div className="atlas-msg">{error ? `Couldn't load the map: ${error}` : "Loading the map…"}</div>
        </div>
      </main>
    );
  }
  return <AtlasExplorer atlas={atlas} />;
}
