import { Navbar } from "./Navbar";
import { Link } from "react-router-dom";
import Button from '@mui/material/Button'
import '../layouts/Cart.css';

export function Cart({cart, setCart}) {
    const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prevCart) =>
      prevCart.map(item => item.id === id ? { ...item, quantity: newQuantity } : item)
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
        <div>
            <Navbar />
            <div className="cart-container">
                <h2 className="cart-title">Your Shopping Cart</h2>
                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <p>Cart is empty.</p>
                        <Link to="/products" className="btn-shopping">Return to products list</Link>
                    </div>
                ) : (
                    <div className="cart-content">
                        <div className="cart-items-list">
                            {cart.map((item) => (
                                <div className="cart-item" key={item.id}>
                                    <img src={item.image} alt={item.title} className="cart-item-img" />       
                                    <div className="cart-item-details">
                                        <h4 className="cart-item-name" title={item.title}>{item.title}</h4>
                                        <p className="cart-item-price">${item.price}</p>
                                    </div>
                                    <div className="cart-item-quantity">
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="qty-btn"
                                        >
                                            -
                                        </button>
                                        <span className="qty-number">{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="qty-btn"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <div className="cart-item-subtotal">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                    <button 
                                        onClick={() => removeFromCart(item.id)}
                                        className="btn-delete"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="cart-summary">
                            <h3>Order summary</h3>
                            <div className="summary-row">
                                <span>Quantity:</span>
                                <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                            </div>
                            <div className="summary-row total">
                                <span>Grand total:</span>
                                <span className="total-price">${totalPrice.toFixed(2)}</span>
                            </div>
                            <Button variant="contained" style={{backgroundColor:'black', margin:'20px auto auto auto'}} onClick={() => alert("Order purchased successfully!")}>Purchase</Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}