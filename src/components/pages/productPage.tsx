import { useContext, useEffect } from "react";
import { ProductsContext } from "../../context/products/productsContext";
import { getProductsApi } from "../../services/apiService";
import { ProductCard } from "../cards/productCard";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export const ProductsPage = () => {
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

  return (
    <Container className="mb-4">
      <Row xs={2} md={4} className="g-4">
        {productsContext.products.map((p) => (
          <Col sm key={p.id}>
            <ProductCard key={p.id} product={p}></ProductCard>
          </Col>
        ))}
      </Row>
    </Container>
  );
};
