import { Navbar } from "react-bootstrap";

export const Footer = () => {
  return (
    <Navbar
      fixed="bottom"
      style={{
        maxHeight: "100px",
        backgroundColor: "#c7b4ac",
        padding: "10px",
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      <p  className="me-auto my-2 my-lg-1 mx-auto inLineHorizontality ">&copy; noravillanueva2025 - Mi Tienda de Alfajores React</p>
    </Navbar>
  );
};
