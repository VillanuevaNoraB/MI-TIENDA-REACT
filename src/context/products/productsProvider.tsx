import { useState, type ReactNode } from "react";
import type { TProduct } from "../../components/schemas/productType";
import { ProductsContext } from "./productsContext";

export const ProductProvider = (props: { children?: ReactNode }) => {
  const [products, setProducts] = useState<Array<TProduct>>([]);

  const removeProduct = (id: string) => {
    setProducts(products.filter((prod) => prod.id !== id));
  };

  const editProduct = (newProd: TProduct) => {
    setProducts(
      products.map((item) => (item.id === newProd.id ? newProd : item))
    );
  };

  return (
    <>
      <ProductsContext.Provider
        value={{
          products,
          setProducts,
          removeProduct,
          editProduct,
        }}
      >
        {props.children}
      </ProductsContext.Provider>
    </>
  );
};
