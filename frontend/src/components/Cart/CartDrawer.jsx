import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/cartContext";
import "./CartDrawer.css";

function CartDrawer() {
  const navigate = useNavigate();
  const {
    cartItems,
    isCartOpen,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    closeCart,
  } = useCart();

  const [checkoutMessage, setCheckoutMessage] = useState("");

  useEffect(() => {
    if (!isCartOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeCart();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      closeCart();
      navigate("/login");
      return;
    }

    clearCart();
    setCheckoutMessage("Order placed! Thank you for shopping with DUCH.");
    setTimeout(() => {
      setCheckoutMessage("");
      closeCart();
    }, 2200);
  };

  return (
    <>
      <div
        className={`cart-backdrop ${isCartOpen ? "open" : ""}`}
        onClick={closeCart}
      />

      <aside
        className={`cart-drawer ${isCartOpen ? "open" : ""}`}
        aria-hidden={!isCartOpen}
        aria-label="Shopping cart"
      >
        <div className="cart-header">
          <div>
            <h3>Your Cart</h3>
            <span className="cart-subtitle">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </span>
          </div>

          <button
            type="button"
            className="cart-close"
            onClick={closeCart}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className="cart-body">
          {checkoutMessage && (
            <div className="cart-success">{checkoutMessage}</div>
          )}

          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <span>Add products from the collection to get started.</span>
            </div>
          ) : (
            <ul className="cart-items">
              {cartItems.map((item) => (
                <li className="cart-item" key={item.key}>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-img"
                    />
                  )}

                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <h4>{item.name}</h4>
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>

                    <p className="cart-item-meta">
                      {item.category}
                      {item.size ? ` · Size ${item.size}` : ""}
                      {item.color ? ` · ${item.color}` : ""}
                    </p>

                    <div className="cart-item-bottom">
                      <span className="cart-item-price">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>

                      <div className="cart-qty">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="cart-footer-actions">
              <button
                type="button"
                className="cart-clear-btn"
                onClick={clearCart}
              >
                Clear
              </button>
              <button
                type="button"
                className="cart-checkout-btn"
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

export default CartDrawer;
