export function ItemCard({ item }) {
  return (
    <div className={`item-card ${item.rarity}`}>
      <div className="item-emoji">{item.emoji}</div>

      <span className={`rarity ${item.rarity}`}>
        {item.rarity === "common" && "Энгийн"}
        {item.rarity === "rare" && "Ховор"}
        {item.rarity === "epic" && "Epic"}
        {item.rarity === "legendary" && "Домогт"}
      </span>

      <h2>{item.name}</h2>

      <p className="item-type">{item.type}</p>

      <div className="power">
        <span>⚔️</span>
        <strong>{item.power}</strong>
      </div>
    </div>
  );
}
