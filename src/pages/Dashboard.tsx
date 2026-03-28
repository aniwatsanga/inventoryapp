import { useInventory } from "../hooks/useInventory";

export default function Dashboard() {
  const { products } = useInventory();

  const totalProducts = products.length;

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const outOfStock = products.filter(p => p.quantity === 0).length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="space-y-2">
        <p>จำนวนสินค้า: {totalProducts}</p>
        <p>มูลค่ารวม: {totalValue} บาท</p>
        <p>สินค้าหมด: {outOfStock}</p>
      </div>
    </div>
  );
}