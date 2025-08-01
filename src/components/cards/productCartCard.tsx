import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import type { TProductCart } from "../schemas/productType";
import { CartContext } from "../../context/cart/cartContext";
import { useContext } from "react";

export const ProductCartCard = (props: { product: TProductCart }) => {
  const cartContext = useContext(CartContext);

  const addCant = () => {
    const newProduct: TProductCart = {
      ...props.product,
      cant: props.product.cant + 1,
    };
    const newProds = cartContext.cart.map((item) =>
      item.id === props.product.id ? newProduct : item
    );
    cartContext.setCart(newProds);
  };

  const removeCant = () => {
    if (props.product.cant > 1) {
      const newProduct: TProductCart = {
        ...props.product,
        cant: props.product.cant - 1,
      };
      const newProds = cartContext.cart.map((item) =>
        item.id === props.product.id ? newProduct : item
      );
      cartContext.setCart(newProds);
    } else {
      cartContext.removeProduct(props.product.id);
    }
  };

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{props.product.name}</Card.Title>
        <Card.Footer>
          <Button onClick={addCant}>+</Button>
          <Button onClick={removeCant}>-</Button>
          {props.product.cant}
        </Card.Footer>
      </Card.Body>
    </Card>
  );
};
