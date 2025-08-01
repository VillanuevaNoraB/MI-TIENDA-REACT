import { createContext } from "react";
import type { TProductCart } from "../../components/schemas/productType";

export type TCartContext = {
  cart: Array<TProductCart>;
  setCart: (newCart: Array<TProductCart>) => void;
  addProduct: (product: TProductCart) => void;
  removeProduct: (productId: string) => void;
  resetCart: () => void;
};

export const CartContext = createContext<TCartContext>({
  cart: [],
  setCart: () => console.log("setCart not implemented!"),
  addProduct: () => console.log("addProduct not implemented!"),
  removeProduct: () => console.log("removeProduct not implemented!"),
  resetCart: () => console.log("resetCart not implemented!"),
});
