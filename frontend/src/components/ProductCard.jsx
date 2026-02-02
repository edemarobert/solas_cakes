import { Link } from 'react-router-dom'
import './ProductCard.css'

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
        />
        <div className="product-overlay">
          <Link to={`/product/${product.id}`} className="btn-view">
            View Details
          </Link>
        </div>
        <div className="price-badge">${product.price.toFixed(2)}</div>
        {product.inStock && <div className="stock-badge">In Stock</div>}
      </div>
      
      <div className="product-info">
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        
        <p className="product-description">
          {product.description}
        </p>
        
        <div className="product-rating">
          <div className="stars">
            {'★'.repeat(Math.floor(product.rating))}<span className="star-light">★</span>
          </div>
          <span className="rating-text">{product.rating} ({product.reviews})</span>
        </div>
        
        <button
          onClick={() => addToCart(product)}
          className="btn btn-primary w-full"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
