import { useState } from "react";
import { useInventory } from "../hooks/useInventory";

export default function Products() {
  const {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
    clearProducts,
  } = useInventory();

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [search, setSearch] = useState("");

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!name) return;
    addProduct(name, price, quantity);
    setName("");
    setPrice(0);
    setQuantity(0);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* Search */}
      <input
        className="border p-2 mb-4 w-full"
        placeholder="ค้นหาสินค้า..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Form */}
      <div className="flex gap-2 mb-4">
        <input
          placeholder="ชื่อสินค้า"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border p-2"
        />
        <input
            type="number"
            min="0"
            placeholder="ราคา"
            value={price}
            onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
            className="border p-2"
        />

        <input
            type="number"
            min="0"
            placeholder="จำนวน"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(0, Number(e.target.value)))}
            className="border p-2"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4"
        >
          เพิ่ม
        </button>
      </div>

      {/* Clear */}
      <button
        onClick={clearProducts}
        className="bg-red-500 text-white px-3 py-1 mb-4"
      >
        ล้างข้อมูลทั้งหมด
      </button>

      {/* List */}
      <div className="space-y-2">
        {filtered.map(p => (
          <div
            key={p.id}
            className={`p-4 border flex justify-between ${
              p.quantity === 0 ? "bg-red-50" : ""
            }`}
          >
            <div>
              <p className="font-bold">{p.name}</p>
              <p>{p.price} บาท</p>
              <p>คงเหลือ: {p.quantity}</p>
              {p.quantity === 0 && (
                <span className="text-red-500">สินค้าหมด</span>
              )}
            </div>

            <div className="flex gap-2 items-center">
              <button onClick={() => updateQuantity(p.id, 1)}>+</button>
              <button onClick={() => updateQuantity(p.id, -1)}>-</button>
              <button onClick={() => deleteProduct(p.id)}>ลบ</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}