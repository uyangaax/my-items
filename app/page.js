import { ItemList } from "./ItemList";
import { items } from "./itemsData";
import "./items.css";

export default function Home() {
  return (
    <main className="inventory">
      <header className="page-header">
        <h1>🎒 My backpack</h1>
        <p>12 items</p>
      </header>

      <ItemList />
    </main>
  );
}
