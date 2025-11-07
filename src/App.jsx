import React, { useState } from "react";
import { useSelector } from "react-redux";
import LandingPage from "./components/LandingPage";
import ProductList from "./components/ProductList";
import CartItems from "./components/CartItems";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("landing");
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const renderPage = () => {
    switch (currentPage) {
      case "products":
        return <ProductList />;
      case "cart":
        return (
          <CartItems onContinueShopping={() => setCurrentPage("products")} />
        );
      default:
        return <LandingPage onGetStarted={() => setCurrentPage("products")} />;
    }
  };

  return (
    <div className="App">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartItemCount={totalQuantity}
      />
      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default App;
