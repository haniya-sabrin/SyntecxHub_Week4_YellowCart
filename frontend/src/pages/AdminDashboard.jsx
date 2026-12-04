import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Plus, Trash2, Edit, ArrowLeft } from "lucide-react";
import API from "../services/api";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");
      setProducts(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      category: "",
      image: "",
      stock: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const productData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
        setMessage("Product updated successfully!");
      } else {
        await API.post("/products", productData);
        setMessage("Product added successfully!");
      }

      resetForm();
      fetchProducts();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save product."
      );
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image || "",
      stock: product.stock,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/products/${id}`);
      setMessage("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete product."
      );
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-navbar">
        <Link to="/" className="logo">
          <ShoppingBag size={25} />
          <span>YELLOW<span className="logo-highlight">CART</span></span>
        </Link>

        <Link to="/" className="admin-back">
          <ArrowLeft size={17} /> Back to Store
        </Link>
      </header>

      <main className="admin-container">
        <div className="admin-heading">
          <span>ADMIN CONTROL PANEL</span>
          <h1>Product Management</h1>
          <p>Add, update and manage your store products.</p>
        </div>

        <section className="admin-form-section">
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

          {message && <div className="admin-message">{message}</div>}

          <form onSubmit={handleSubmit} className="admin-form">
            <label>Product Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter product description"
              required
            />

            <div className="admin-form-row">
              <div>
                <label>Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>

              <div>
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>
            </div>

            <label>Category</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Fashion, Electronics, etc."
              required
            />

            <label>Product Image URL</label>
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />

            <div className="admin-form-buttons">
              <button type="submit" className="admin-submit">
                <Plus size={18} />
                {editingId ? "Update Product" : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="admin-cancel"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="admin-products-section">
          <h2>All Products ({products.length})</h2>

          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p>No products added yet.</p>
          ) : (
            <div className="admin-product-list">
              {products.map((product) => (
                <div className="admin-product-card" key={product._id}>
                  <img
                    src={
                      product.image ||
                      "https://placehold.co/100x100?text=Product"
                    }
                    alt={product.name}
                  />

                  <div className="admin-product-details">
                    <h3>{product.name}</h3>
                    <p>{product.category}</p>
                    <strong>₹{product.price}</strong>
                    <span>Stock: {product.stock}</span>
                  </div>

                  <div className="admin-product-actions">
                    <button
                      onClick={() => handleEdit(product)}
                      title="Edit product"
                    >
                      <Edit size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
                      title="Delete product"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;