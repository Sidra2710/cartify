import React, { useState } from "react";

const Cart = ({ cart, setCart }) => {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [address, setAddress] = useState("");
  const [paymentOption, setPaymentOption] = useState("COD"); // Default: COD
  const [creditCardNumber, setCreditCardNumber] = useState("");
  const [debitCardNumber, setDebitCardNumber] = useState("");
  const [orderId, setOrderId] = useState(""); // Store Order ID

  // Function to validate card number (16 digits, basic validation)
  const validateCardNumber = (number) => /^\d{16}$/.test(number);

  // Function to place the order
  const handlePlaceOrder = () => {
    if (!address.trim()) {
      alert("Please provide your delivery address.");
      return;
    }

    // Validate Credit Card if selected
    if (paymentOption === "CreditCard" && !validateCardNumber(creditCardNumber)) {
      alert("Please provide a valid 16-digit credit card number.");
      return;
    }

    // Validate Debit Card if selected
    if (paymentOption === "DebitCard" && !validateCardNumber(debitCardNumber)) {
      alert("Please provide a valid 16-digit debit card number.");
      return;
    }

    // Generate random Order ID
    const generatedOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedOrderId);
    setOrderPlaced(true);
    setCart([]); // Clear the cart after placing the order
    alert(`Order placed successfully! Your Order ID: ${generatedOrderId}`);
  };

  // Remove item from the cart
  const handleRemoveFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {/* Cart Items */}
          <ul>
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-product-image" />
                <span>{item.name}</span>
                <span style={{ marginLeft: "10px" }}>{item.price} Rs</span>
                <button onClick={() => handleRemoveFromCart(index)}>Remove</button>
              </li>
            ))}
          </ul>

          {/* Cart Summary */}
          <div className="cart-summary">
            <p>Total Items: {cart.length}</p>
            <p>Total Price: {totalPrice.toFixed(2)} Rs</p>

            {/* Order Placement Section */}
            {!orderPlaced ? (
              <div>
                {/* Address Input */}
                <div>
                  <h3>Delivery Address</h3>
                  <textarea
                    placeholder="Enter your delivery address here"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows="4"
                    cols="50"
                  />
                </div>

                {/* Payment Options */}
                <div>
                  <h3>Payment Options</h3>
                  <label>
                    <input
                      type="radio"
                      name="payment"
                      value="COD"
                      checked={paymentOption === "COD"}
                      onChange={() => setPaymentOption("COD")}
                    />
                    Cash on Delivery (COD)
                  </label>
                  <br />
                  <label>
                    <input
                      type="radio"
                      name="payment"
                      value="CreditCard"
                      checked={paymentOption === "CreditCard"}
                      onChange={() => setPaymentOption("CreditCard")}
                    />
                    Credit Card
                  </label>
                  {paymentOption === "CreditCard" && (
                    <div>
                      <input
                        type="text"
                        placeholder="Enter 16-digit Credit Card Number"
                        value={creditCardNumber}
                        onChange={(e) => setCreditCardNumber(e.target.value)}
                        maxLength="16"
                      />
                    </div>
                  )}
                  <br />
                  <label>
                    <input
                      type="radio"
                      name="payment"
                      value="DebitCard"
                      checked={paymentOption === "DebitCard"}
                      onChange={() => setPaymentOption("DebitCard")}
                    />
                    Debit Card
                  </label>
                  {paymentOption === "DebitCard" && (
                    <div>
                      <input
                        type="text"
                        placeholder="Enter 16-digit Debit Card Number"
                        value={debitCardNumber}
                        onChange={(e) => setDebitCardNumber(e.target.value)}
                        maxLength="16"
                      />
                    </div>
                  )}
                </div>

                {/* Place Order Button */}
                <button onClick={handlePlaceOrder} style={{ marginTop: "20px" }}>
                  Place Order
                </button>
              </div>
            ) : (
              <div>
                <h3>Your order has been placed successfully!</h3>
                <p>
                  <strong>Order ID:</strong> {orderId}
                </p>
                <p>Thank you for shopping with us!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
