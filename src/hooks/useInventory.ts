import { useState, useEffect } from "react";
import type { Product } from "../types";

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const data = localStorage.getItem("products");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateQuantity = (id: number, amount: number) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, quantity: Math.max(0, p.quantity + amount) }
          : p
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const clearProducts = () => {
    setProducts([]);
  };

  return { products, addProduct, updateQuantity, deleteProduct, clearProducts };
};