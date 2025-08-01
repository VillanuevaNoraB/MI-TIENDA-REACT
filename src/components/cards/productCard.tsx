import { useContext } from "react";
import { CartContext } from "../../context/cart/cartContext";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import type { TProduct } from "../schemas/productType";

export const ProductCard = (props: { product: TProduct }) => {
  const cartContext = useContext(CartContext);

  const isInCart = cartContext.cart.some((p) => p.id === props.product.id);

  const handleClick = () => {
    if (!isInCart) {
      cartContext.addProduct({ ...props.product, cant: 1 });
    } else {
      cartContext.removeProduct(props.product.id);
    }
  };
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        variant="top"
        src={props.product.img}
        height={"200"}
        width={"200"}
        style={{ objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title
          style={{
            height: "3rem",
            msTextOverflow: "ellipsis",
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
        >
          {props.product.name}
        </Card.Title>
        <Card.Text
          style={{
            height: "5rem",
            msTextOverflow: "ellipsis",
            whiteSpace: "wrap",
            overflow: "hidden",
          }}
        >
          {props.product.description}
        </Card.Text>
        <Card.Text>$ {props.product.price}</Card.Text>
        <Button onClick={handleClick} variant={isInCart ? "danger" : "primary"}>
          {isInCart ? "Quitar del carrito " : "Agregar al carrito"}
        </Button>
      </Card.Body>
    </Card>
  );
};
