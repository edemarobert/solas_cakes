import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './ProductDetail.css'

export default function ProductDetail({ products, addToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)

  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="product-not-found">
        <div className="container">
          <h1>Product not found</h1>
          <p>This cake seems to have been sold out or doesn't exist</p>
          <button
            onClick={() => navigate('/shop')}
            className="btn btn-primary"
          >
            Return to Shop
          </button>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="product-detail">
      <div className="container">
        <button
          onClick={() => navigate(-1)}
          className="back-button"
        >
          ← Back
        </button>

        <div className="product-grid">
          {/* Product Image */}
          <div className="product-image-section">
            <div className="product-image-large">
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          {/* Product Details */}
          <div className="product-details-section">
            <h1 className="product-title">{product.name}</h1>

            <div className="rating-section">
              <div className="stars">
                {'★'.repeat(Math.floor(product.rating))}<span className="star-light">★</span>
              </div>
              <span className="rating-count">{product.rating} · {product.reviews} reviews</span>
            </div>

            <div className="price-section">
              <span className="price">${product.price.toFixed(2)}</span>
              {product.inStock && (
                <span className="in-stock">✓ In Stock</span>
              )}
            </div>

            <p className="product-long-description">
              {product.description}
            </p>

            <div className="ingredients-section">
              <h3>Premium Ingredients</h3>
              <div className="ingredients-list">
                {product.ingredients.map((ingredient, idx) => (
                  <span key={idx} className="ingredient-tag">{ingredient}</span>
                ))}
              </div>
            </div>

            <div className="purchase-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="qty-btn"
                  >
                    −
                  </button>
                  <span className="qty-display">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`btn-add-to-cart ${isAdded ? 'added' : ''}`}
              >
                {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
