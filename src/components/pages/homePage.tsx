import { useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import Carousel from "react-bootstrap/Carousel";
import { ProductsContext } from "../../context/products/productsContext";
import { getProductsApi } from "../../services/apiService";
import type { TProduct } from "../schemas/productType";
import { Container } from "react-bootstrap";

export const HomePage = () => {
  const productsContext = useContext(ProductsContext);

  const getProducts = async () => {
    try {
      const data = await getProductsApi();
      productsContext.setProducts(data);
    } catch (err) {
      console.error("getProductsApi error", err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const CarouselWithLimit = (lista: Array<TProduct>) => {
    const [maxItems] = useState(3); // Límite de ítems visibles
    const visibleItems = lista.slice(0, maxItems); // Filtramos los ítems que se mostrarán en el carrusel
    return visibleItems;
  };

  return (
    <Container fluid className="col-5">
      <Carousel className="cover">
        {CarouselWithLimit(productsContext.products).map((i: TProduct) => {
          return (
            <Carousel.Item key={i.id} interval={1500}>
              <img style={{ maxHeight: "30rem" }} src={i.img} alt={i.name} />
              <Carousel.Caption>
                <h3>{i.name}</h3>
                <p>{i.description}</p>
              </Carousel.Caption>
            </Carousel.Item>
          );
        })}
      </Carousel>
    </Container>
  );
};
