import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../redux/CartSlice";
import "./CartItems.css";

const CartItems = ({ onContinueShopping }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const calculateTotalCost = (item) => {
    const cost = parseFloat(item.cost.substring(1));
    return (cost * item.quantity).toFixed(2);
  };

  const calculateTotalAmount = () => {
    return cartItems
      .reduce((total, item) => {
        const cost = parseFloat(item.cost.substring(1));
        return total + cost * item.quantity;
      }, 0)
      .toFixed(2);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        amount: item.quantity + 1,
      })
    );
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          amount: item.quantity - 1,
        })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (itemName) => {
    dispatch(removeItem(itemName));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty! Add some plants before checkout.");
      return;
    }
    alert(
      `Thank you for your purchase of $${calculateTotalAmount()}! This functionality will be fully implemented soon.`
    );
  };

  const handleImageError = (e) => {
    e.target.style.display = "none";
    e.target.nextSibling.style.display = "flex";
  };

  return (
    <div className="cart-items">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <div className="cart-summary">
          <p>Total Items: {getTotalItems()}</p>
          <h2>Total Amount: ${calculateTotalAmount()}</h2>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some beautiful plants to your cart!</p>
          <button onClick={onContinueShopping} className="continue-shopping">
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.name} className="cart-item">
                <div className="item-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={handleImageError}
                  />
                  <div
                    className="image-placeholder"
                    style={{ display: "none" }}
                  >
                    <span>🌿</span>
                  </div>
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <p className="item-price">Unit Price: {item.cost}</p>

                  <div className="quantity-section">
                    <div className="quantity-controls">
                      <button onClick={() => handleDecrement(item)}>-</button>
                      <span className="quantity">{item.quantity}</span>
                      <button onClick={() => handleIncrement(item)}>+</button>
                    </div>
                    <p className="item-total">
                      Total: ${calculateTotalCost(item)}
                    </p>
                  </div>

                  <button
                    onClick={() => handleRemove(item.name)}
                    className="delete-btn"
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <button onClick={onContinueShopping} className="continue-shopping">
              ← Continue Shopping
            </button>
            <button onClick={handleCheckout} className="checkout-btn">
              Proceed to Checkout (${calculateTotalAmount()})
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartItems;
