import { Route, Routes } from "react-router";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { AdminPage } from "./components/pages/adminPage";
import { ProductProvider } from "./context/products/productsProvider";
import { AuthProvider } from "./context/auth/authProvider";
import { CartPage } from "./components/pages/cartPage";
import { HomePage } from "./components/pages/homePage";
import { LoginPage } from "./components/pages/loginPage";
import { ProductsPage } from "./components/pages/productPage";
import { CartProvider } from "./context/cart/cartProvider";

function App() {
  return (
    <>
      <ProductProvider>
        <AuthProvider>
          <CartProvider>
            <header>
              <Header></Header>
            </header>

            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="login" element={<LoginPage />} />

                <Route path="products" element={<ProductsPage />} />

                <Route path="cart" element={<CartPage />} />

                <Route path="admin" element={<AdminPage />} />
              </Routes>
            </main>

            <footer>
              <Footer></Footer>
            </footer>
          </CartProvider>
        </AuthProvider>
      </ProductProvider>
    </>
  );
}

export default App;
