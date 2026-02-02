import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import './Home.css'

export default function Home({ products, addToCart }) {
  const featuredProducts = products.slice(0, 3)

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Solas Artisan Cakes
          </h1>
          <p className="hero-subtitle">
            Where tradition meets elegance. Handcrafted masterpieces that celebrate life's sweetest moments.
          </p>
          <div className="hero-divider"></div>
          <Link to="/shop" className="btn btn-gold">
            Explore Our Collection
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2>The Solas Experience</h2>
              <p>
                For over a decade, we've been crafting exquisite cakes and pastries with passion and precision. 
                Each creation tells a story—your story.
              </p>
              <p>
                Using only the finest ingredients sourced locally and internationally, our master bakers 
                create unforgettable moments, one cake at a time.
              </p>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=500&fit=crop" alt="Artisan baking" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Solas?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Premium Quality</h3>
              <p>Crafted with the finest Belgian chocolate, French buttercream, and organic ingredients</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Baked Fresh Daily</h3>
              <p>Every cake is made to order, ensuring maximum freshness and flavor in every bite</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Elegant Delivery</h3>
              <p>Carefully packaged and delivered with temperature control to your celebration</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Custom Designs</h3>
              <p>Work with our pastry artists to create a cake that perfectly captures your vision</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-section">
        <div className="container">
          <h2 className="section-title">Featured Collection</h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/shop" className="btn btn-primary">
              View Complete Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter-section">
        <div className="container">
          <div className="newsletter-card">
            <h2>Join Our Sweet Circle</h2>
            <p>Receive exclusive designs, seasonal flavors, and special offers</p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Your email address"
                className="newsletter-input"
              />
              <button className="btn btn-gold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
