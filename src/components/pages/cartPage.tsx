import { useContext } from "react";
import { CartContext } from "../../context/cart/cartContext";
import { ProductCartCard } from "../cards/productCartCard";
import { Card } from "react-bootstrap";

export const CartPage = () => {
  const cartContext = useContext(CartContext);

  return (
    <div>
      <h3>Mi Carrito</h3>
      <Card>
        {cartContext.cart.length ? (
          cartContext.cart.map((p) => {
            return <ProductCartCard key={p.id} product={p}></ProductCartCard>;
          })
        ) : (
          <p>El carrito está vacio</p>
        )}
      </Card>
    </div>
  );
};
