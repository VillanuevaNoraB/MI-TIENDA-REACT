import { useState, type ReactNode } from "react";
import type { TProductCart } from "../../components/schemas/productType";
import { CartContext } from "./cartContext";

/** CartProvider crea un provider con los estados del carrito de compras del usuario, recibe solamente el contenido a proyectar */
export const CartProvider = (props: { children?: ReactNode }) => {
  // estado para el carrito de compras del usuario
  const [cart, setCart] = useState<Array<TProductCart>>([]);

  // agrega un producto al carrito de compras
  const addProduct = (product: TProductCart) => {
    setCart([product, ...cart]);
  };

  // quita un producto by id del carrito de compras
  const removeProduct = (id: string) => {
    setCart(cart.filter((prod) => prod.id !== id));
  };

  // vacia el carrito de compras
  const resetCart = () => {
    setCart([]);
  };

  return (
    <>
      <CartContext.Provider
        value={{
          cart,
          setCart,
          addProduct,
          removeProduct,
          resetCart,
        }}
      >
        {props.children}
      </CartContext.Provider>
    </>
  );
};
