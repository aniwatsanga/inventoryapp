import { createContext, useContext } from "react";
import { useInventory } from "../hooks/useInventory";

const InventoryContext = createContext<any>(null);

export const InventoryProvider = ({ children }: any) => {
  const inventory = useInventory();

  return (
    <InventoryContext.Provider value={inventory}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventoryContext = () => {
  return useContext(InventoryContext);
};