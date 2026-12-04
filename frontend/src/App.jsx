import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import {
  ShoppingBag,
  Search,
  User,
  Heart,
  Menu,
  ArrowRight,
  Package,
  Plus,
} from "lucide-react";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

import API from "./services/api";
import { useCart } from "./context/CartContext";
import { useAuth } from "./context/AuthContext";

import "./App.css";

// ======================================
// PRODUCT SECTION
// ======================================

function ProductSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    if (!user) {
      alert("Please login to add products to your cart!");
      navigate("/login");
      return;
    }

    try {
      await addToCart(productId);
      alert("Product added to your cart! 💛");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="products-section" id="products">

      <div className="section-heading">
        <span>OUR COLLECTION</span>
        <h2>Featured Products</h2>
        <p>Discover something special for yourself.</p>
      </div>

      {loading ? (

        <div className="product-placeholder">
          <ShoppingBag size={40} />
          <h3>Loading Products...</h3>
          <p>Please wait while we fetch our collection.</p>
        </div>

      ) : error ? (

        <div className="product-placeholder">
          <Package size={40} />
          <h3>Oops! Something went wrong.</h3>
          <p>{error}</p>
        </div>

      ) : products.length === 0 ? (

        <div className="product-placeholder">
          <ShoppingBag size={40} />
          <h3>No Products Available Yet!</h3>
          <p>Our collection will appear here soon.</p>
        </div>

      ) : (

        <div className="product-grid">

          {products.map((product) => (

            <div className="product-card" key={product._id}>

              <div className="product-image">

                <img
                  src={
                    product.image ||
                    "https://placehold.co/400x400?text=YellowCart"
                  }
                  alt={product.name}
                />

                {product.stock === 0 && (
                  <span className="out-of-stock">
                    Out of Stock
                  </span>
                )}

              </div>

              <div className="product-info">

                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-bottom">

                  <strong>₹{product.price}</strong>

                  <span>
                    {product.stock > 0
                      ? "In Stock"
                      : "Unavailable"}
                  </span>

                </div>

                <button
                  className="add-cart-button"
                  onClick={() => handleAddToCart(product._id)}
                  disabled={product.stock === 0}
                >
                  <Plus size={18} />

                  {product.stock === 0
                    ? "Out of Stock"
                    : "Add to Cart"}

                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
}

// ======================================
// HOMEPAGE
// ======================================

function Home() {
  const { cartCount } = useCart();
  const { user } = useAuth();

  return (
    <div className="app">

      {/* NAVBAR */}

      <header className="navbar">

        <Link to="/" className="logo">
          <ShoppingBag size={26} />

          <span>
            YELLOW<span className="logo-highlight">CART</span>
          </span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">

          <Search />

          <Heart />

          <Link to={user ? "/admin" : "/login"}>
            <User />
          </Link>

          <a href="#products" className="cart-icon">
            <ShoppingBag />
            <span>{cartCount}</span>
          </a>

        </div>

        <Menu className="mobile-menu" />

      </header>

      {/* HERO */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-label">
            WELCOME TO YELLOWCART
          </span>

          <h1>
            Shopping made
            <span> brighter.</span>
          </h1>

          <p>
            Discover products you'll love.
            Shop smarter, live better and enjoy every purchase.
          </p>

          <a href="#products" className="shop-button">
            Shop Now
            <ArrowRight size={20} />
          </a>

          <div className="hero-note">
            ✨ Your happiness, our priority.
          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900"
            alt="Shopping bags and shopping products"
          />

          <div className="floating-card">

            <ShoppingBag size={22} />

            <div>
              <strong>Happy Shopping!</strong>
              <p>Find your favourites</p>
            </div>

          </div>

        </div>

      </section>

      {/* CATEGORIES */}

      <section className="categories" id="categories">

        <div className="section-heading">
          <span>EXPLORE</span>
          <h2>Shop by Category</h2>
          <p>Find everything you need in one place.</p>
        </div>

        <div className="category-grid">

          {[
            "Fashion",
            "Electronics",
            "Accessories",
            "Lifestyle",
          ].map((category) => (

            <a
              href="#products"
              className="category-card"
              key={category}
            >

              <h3>{category}</h3>

              <span>
                Explore <ArrowRight size={15} />
              </span>

            </a>

          ))}

        </div>

      </section>

      {/* PRODUCTS */}

      <ProductSection />

      {/* FOOTER */}

      <footer className="footer" id="about">

        <h2>YELLOWCART 💛</h2>

        <p>
          Bringing happiness to every shopping experience.
        </p>

        <span>
          © 2026 YellowCart. All rights reserved.
        </span>

      </footer>

    </div>
  );
}

// ======================================
// MAIN APP
// ======================================

function App() {
  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;