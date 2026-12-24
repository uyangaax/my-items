import { items } from "./itemsData";
import { ItemCard } from "./ItemCard";

export function ItemList() {
  return (
    <div className="items-container">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
