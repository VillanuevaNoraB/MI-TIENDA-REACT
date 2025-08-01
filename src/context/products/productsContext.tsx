import { createContext } from "react";
import type { TProduct } from "../../components/schemas/productType";

export type TProductContext = {
  products: Array<TProduct>;
  setProducts: (products: Array<TProduct>) => void;
  removeProduct: (productId: string) => void;
  editProduct: (product: TProduct) => void;
};

export const ProductsContext = createContext<TProductContext>({
  products: [],
  setProducts: () => console.log("Set product not implemented"),
  removeProduct: () => console.log("RemoveProduct product not implemented"),
  editProduct: () => console.log("Editproduct product not implemented"),
});
