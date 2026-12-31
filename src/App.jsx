import { useState } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import "./App.css";

import Product from "./components/Product";
import Cart from "./components/Cart";
import AddToCart from "./components/AddToCart";
import Price from "./components/Price";
import ContinueShopping from "./components/ContinueShopping";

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

// Product Details Page
function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div>
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <button onClick={() => navigate("/")}>
        Back to Products
      </button>

      <div className="product-detail-card">
        <img src={product.image} alt={product.name} />

        <h1>{product.name}</h1>

        <Price price={product.price} />

        <p>
          Discover your style with TrendyCart.
          Quality products at amazing prices.
        </p>

        <AddToCart
          product={product}
          onAddToCart={addToCart}
        />

        <ContinueShopping
          onContinue={() => navigate("/")}
        />
      </div>
    </div>
  );
}

// Order Success Page
function OrderSuccess({ orderItems, orderTotal }) {
  const navigate = useNavigate();

  return (
    <div className="order-success">
      <h1>🎉 Order Placed Successfully!</h1>

      <h2>Thank you for shopping with TrendyCart!</h2>

      <p>Your order has been confirmed.</p>

      <h3>Order Details</h3>

      {orderItems.length > 0 ? (
        orderItems.map((item) => (
          <p key={item.id}>
            {item.name} × {item.quantity} — ₹
            {item.price * item.quantity}
          </p>
        ))
      ) : (
        <p>No recent order found.</p>
      )}

      <h2>Total Amount: ₹{orderTotal}</h2>

      <ContinueShopping
        onContinue={() => navigate("/")}
      />
    </div>
  );
}

function App() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const [orderTotal, setOrderTotal] = useState(0);
  const [orderItems, setOrderItems] = useState([]);

  // Login and Signup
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

  // Add to Cart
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

  // Change Quantity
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

  // Calculate Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Checkout
  const checkout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setOrderTotal(total);
    setOrderItems([...cart]);
    setCart([]);

    navigate("/success");
  };

  // Logout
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
    navigate("/");
  };

  // Search Products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Login and Signup Page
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

  // Main Routes
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="App">
            <header>
              <h1>TrendyCart.</h1>

              <p>Welcome, {user}!</p>

              <button onClick={logout}>Logout</button>
            </header>

            <h2>Our Products</h2>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="products-container">
              {filteredProducts.map((product) => (
                <Product
                  key={product.id}
                  product={product}
                  onViewProduct={() =>
                    navigate(`/product/${product.id}`)
                  }
                  onAddToCart={addToCart}
                />
              ))}
            </div>

            <Cart
              cart={cart}
              changeQuantity={changeQuantity}
              total={total}
              checkout={checkout}
            />
          </div>
        }
      />

      <Route
        path="/product/:id"
        element={
          <ProductDetails addToCart={addToCart} />
        }
      />

      <Route
        path="/success"
        element={
          <OrderSuccess
            orderItems={orderItems}
            orderTotal={orderTotal}
          />
        }
      />

      <Route
        path="*"
        element={
          <div>
            <h2>Page Not Found</h2>
            <button onClick={() => navigate("/")}>
              Go Home
            </button>
          </div>
        }
      />
    </Routes>
  );
}

export default App;