import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Classic Handbag",
    price: 1299,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 2,
    name: "Stylish Watch",
    price: 999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Sneakers",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Sunglasses",
    price: 799,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  }
];

function App() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const [orderItems, setOrderItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
const viewProduct = (product) => {
  setSelectedProduct(product);
};
  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("trendyUser") || "null"
    );

    if (isLogin) {
      if (
        !savedUser ||
        savedUser.email !== form.email ||
        savedUser.password !== form.password
      ) {
        alert("Invalid login details. Please signup first.");
        return;
      }

      setUser(savedUser.name);
      alert("Login successful!");
    } else {
      if (!form.name.trim()) {
        alert("Enter your name");
        return;
      }

      if (form.password !== form.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      localStorage.setItem(
        "trendyUser",
        JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password
        })
      );

      alert("Signup successful! Please login.");
      setIsLogin(true);
      setForm({
        name: "",
        email: form.email,
        password: "",
        confirmPassword: ""
      });
    }
  };

  const addToCart = (product) => {
    setCart((oldCart) => {
      const existing = oldCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...oldCart, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const checkout = () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  setOrderTotal(total);
setOrderItems([...cart]);
setOrderPlaced(true);
setCart([]);
};
  const logout = () => {
    setUser(null);
    setCart([]);
    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    setIsLogin(true);
  };
if (orderPlaced) {
  return (
    <div className="order-success">
      <h1>🎉 Order Placed Successfully!</h1>
<h2>Thank you for shopping with TrendyCart!</h2>
<p>Your order has been confirmed.</p>

<h3>Order Details</h3>

{orderItems.map((item, index) => (
  <p key={index}>
    {item.name} × {item.quantity} — ₹{item.price * item.quantity}
  </p>
))}

<h2>Total Amount: ₹{orderTotal}</h2>
      <button onClick={() => setOrderPlaced(false)}>
        Continue Shopping
      </button>
    </div>
  );
}
  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h1>TrendyCart.</h1>
          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>
          <p>
            {isLogin
              ? "Login to continue shopping"
              : "Join TrendyCart today"}
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />

            {!isLogin && (
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({
                    ...form,
                    confirmPassword: e.target.value
                  })
                }
                required
              />
            )}

            <label className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) =>
                  setShowPassword(e.target.checked)
                }
              />
              Show Password
            </label>

            <button type="submit">
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <p className="switch-text">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
            <span
              onClick={() => {
                setIsLogin(!isLogin);
                setShowPassword(false);
              }}
            >
              {isLogin ? " Sign Up" : " Login"}
            </span>
          </p>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );
if (selectedProduct) {
  return (
    <div className="product-detail-page">
      <button onClick={() => setSelectedProduct(null)}>
        ← Back to Products
      </button>

      <div className="product-detail-card">
        <img
          src={selectedProduct.image}
          alt={selectedProduct.name}
        />

        <h1>{selectedProduct.name}</h1>

        <h2>₹{selectedProduct.price}</h2>

        <p>
          Discover your style with TrendyCart.
          Quality products at amazing prices.
        </p>
<button onClick={() => addToCart(selectedProduct)}>
  Add to Cart
</button>
        <button onClick={() => setSelectedProduct(null)}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
  return (
    <div className="shop-page">
      <header className="navbar">
        <h2>TrendyCart.</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart ({cart.reduce((n, i) => n + i.quantity, 0)})</a>
          <button onClick={logout}>Logout</button>
        </nav>
      </header>

      <section className="hero" id="home">
        <p>WELCOME TO TRENDYCART</p>
        <h1>Discover Your Own Style.</h1>
        <p>Find your favourites at amazing prices.</p>
        <a href="#products" className="shop-btn">
  Shop Now
</a>
     </section>

<section className="products-section" id="products">
  <h2>Our Products</h2>

        <input
  className="search-box"
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

        <div className="product-grid">
  {filteredProducts.map((product) => (
    <div className="product-card" key={product.id}>
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <button
        className="view-details-btn"
        onClick={() => viewProduct(product)}
      >
        View Details
      </button>
    </div>
  ))}
</div>

      <section className="cart-section" id="cart">
        <h2>Shopping Cart 🛒</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <span>
                {item.name} - ₹{item.price}
              </span>

              <div>
                <button onClick={() => changeQuantity(item.id, -1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => changeQuantity(item.id, 1)}>
                  +
                </button>
              </div>
            </div>
          ))
        )}

        <h3>Total: ₹{total}</h3>
        <button
          className="checkout-btn"
          onClick={checkout}
        >
          Checkout
        </button>
      </section>

      <footer>
        © 2026 TrendyCart. All Rights Reserved.
      </footer>
      </section>
    </div>
  );
  }

export default App;
/* PRODUCT DETAILS PAGE */

