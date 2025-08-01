import Button from "react-bootstrap/Button";
import { useContext, useEffect, useState } from "react";
import { ProductsContext } from "../../context/products/productsContext";
import { getProductsApi } from "../../services/apiService";
import ListGroup from "react-bootstrap/ListGroup";
import { EditProductCard } from "../cards/editProductCard";
import type { TProduct } from "../schemas/productType";
import { Modal } from "react-bootstrap";

export const AdminPage = () => {
  const productsContext = useContext(ProductsContext);

  const [prodToEdit, setProdToEdit] = useState<TProduct | null>(null);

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
    <>
      {productsContext.products.map((p) => (
        <ListGroup key={p.id} horizontal className="my-2">
          <ListGroup.Item>
            {p.id} {p.name}
          </ListGroup.Item>
          <ListGroup.Item>{p.description}</ListGroup.Item>
          <ListGroup.Item>{p.img}</ListGroup.Item>
          <ListGroup.Item>{p.price}</ListGroup.Item>
          <Button
            onClick={() => {
              setProdToEdit(p);
            }}
            variant="warning"
          >
            Editar
          </Button>
          <Button
            onClick={() => {
              productsContext.removeProduct(p.id);
            }}
            variant="danger"
          >
            Eliminar
          </Button>
        </ListGroup>
      ))}

      {prodToEdit ? (
        <Modal show={true} onHide={() => setProdToEdit(null)}>
          <Modal.Dialog>
            <Modal.Header closeButton>
              <Modal.Title>Editar Producto: {prodToEdit.id}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              <EditProductCard product={prodToEdit}></EditProductCard>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary">Cancelar</Button>
              <Button variant="primary">Guardar Cambios</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal>
      ) : null}
    </>
  );
};
