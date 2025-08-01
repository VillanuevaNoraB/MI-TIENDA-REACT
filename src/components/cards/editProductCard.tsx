import { useState } from "react";
import Form from "react-bootstrap/Form";
import type { TProduct } from "../schemas/productType";

export const EditProductCard = (props: { product: TProduct }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [img, setImg] = useState("");

  const handleSave = (formData: FormData) => {
    console.log("Save", formData.values());
  };
console.log(name, description, price, img)
  return (
    <Form action={handleSave}>
      <Form.Group className="mb-2" controlId="formControlProductName">
        <Form.Label>Editar Nombre: {props.product?.name}</Form.Label>
        <Form.Control
          onChange={(e) => setName(e.currentTarget.value)}
          as="textarea"
          rows={1}
          placeholder="Ingrese nuevo nombre"
        />
      </Form.Group>
      <Form.Group className="mb-2" controlId="formControlProducDescription">
        <Form.Label>
          Editar Descripcion: {props.product?.description}
        </Form.Label>
        <Form.Control
          onChange={(e) => setDescription(e.currentTarget.value)}
          as="textarea"
          rows={1}
          placeholder="Ingrese nuevo texto"
        />
      </Form.Group>
      <Form.Group className="mb-2" controlId="formControlProducPrice">
        <Form.Label>Editar Precio: {props.product?.price}</Form.Label>
        <Form.Control
          onChange={(e) => setPrice(Number(e.currentTarget.value))}
          as="textarea"
          rows={1}
          placeholder="Ingrese nuevo precio"
        />
      </Form.Group>
      <Form.Group className="mb-2" controlId="formControlProducImg">
        <Form.Label>Cambiar Imagen: {props.product?.img}</Form.Label>
        <Form.Control
          onChange={(e) => setImg(e.currentTarget.value)}
          as="textarea"
          rows={1}
          placeholder="Ingrese nueva imagen"
          size="sm"
        />
      </Form.Group>
    </Form>
  );
};
