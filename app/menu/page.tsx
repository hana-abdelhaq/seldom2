import { MENU } from "@/lib/data";
import MenuCard from "@/components/MenuCard";
export default function Menu() {
  return (
    <div className="wrap">
      <h2>Menu</h2>
      <div className="grid-auto">{MENU.map((m) => <MenuCard key={m.id} m={m} />)}</div>
    </div>
  );
}
