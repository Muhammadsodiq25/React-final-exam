import { Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import FavoritePage from "./pages/favoritePage/FavoritePage";
import CartPage from "./pages/cartPage/CartPage";
import ProductDetails from "./pages/productDetails/ProductDetails";
import Categories from "./pages/categories/Categories";

const App = () => {
  return (
    <div className="container">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<FavoritePage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/shopping_cart" element={<CartPage />} />
        <Route path="/category" element={<Categories />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
