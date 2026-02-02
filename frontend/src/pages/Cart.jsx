import { Link } from 'react-router-dom'
import './Cart.css'

export default function Cart({ items, removeFromCart, updateCartItem }) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 0 ? 10 : 0
  const total = subtotal + shipping

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Discover our delicious collection of artisan cakes</p>
            <Link to="/shop" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-grid">
            {/* Cart Items */}
            <div className="cart-items">
              <div className="items-header">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
                <span></span>
              </div>
              
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-product">
                    <img src={item.image} alt={item.name} />
                    <div className="item-info">
                      <h3>{item.name}</h3>
                      <p>{item.description.substring(0, 50)}...</p>
                    </div>
                  </div>
                  
                  <div className="item-price">${item.price.toFixed(2)}</div>
                  
                  <div className="item-quantity">
                    <div className="qty-controls-small">
                      <button onClick={() => updateCartItem(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateCartItem(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  
                  <div className="item-subtotal">${(item.price * item.quantity).toFixed(2)}</div>
                  
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="item-remove"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="cart-summary">
              <h2>Order Summary</h2>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="summary-row taxes">
                  <span>Tax (10%)</span>
                  <span>${(subtotal * 0.1).toFixed(2)}</span>
                </div>
              </div>
              
              <div className="summary-total">
                <span>Total</span>
                <span>${(total + subtotal * 0.1).toFixed(2)}</span>
              </div>

              <Link to="/checkout" className="btn btn-primary">
                Proceed to Checkout
              </Link>

              <Link to="/shop" className="btn btn-outline">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
