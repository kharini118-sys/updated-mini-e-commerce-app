import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import API from "./services/api";

const fallbackProducts = [
  { _id: "1", name: "Wireless Headphones", description: "Immersive sound with noise cancellation", price: 89, image: "" },
  { _id: "2", name: "Smart Watch", description: "Track fitness and notifications", price: 129, image: "" },
  { _id: "3", name: "Laptop Backpack", description: "Durable and spacious for daily use", price: 49, image: "" },
];

function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("shopnest-user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("shopnest-token") || "");
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("shopnest-cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [products, setProducts] = useState(fallbackProducts);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await API.get("/products");
        if (Array.isArray(response.data)) {
          setProducts(response.data);
        }
      } catch {
        setProducts(fallbackProducts);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("shopnest-cart", JSON.stringify(cart));
  }, [cart]);

  const handleAuthSuccess = (authUser, authToken) => {
    setUser(authUser);
    setToken(authToken);
    localStorage.setItem("shopnest-user", JSON.stringify(authUser));
    localStorage.setItem("shopnest-token", authToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("shopnest-user");
    localStorage.removeItem("shopnest-token");
  };

  const addToCart = (product) => {
    setCart((currentCart) => {
      const exists = currentCart.find((item) => item.product._id === product._id);
      if (exists) {
        return currentCart.map((item) =>
          item.product._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentCart, { product, quantity: 1 }];
    });
  };

  const updateCartItem = (productId, quantity) => {
    if (quantity <= 0) {
      setCart((currentCart) => currentCart.filter((item) => item.product._id !== productId));
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) => (item.product._id === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.product._id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <BrowserRouter>
      <Navbar user={user} isAuthenticated={Boolean(user && token)} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home products={products} onAddToCart={addToCart} />} />
        <Route path="/login" element={<Login onAuthSuccess={handleAuthSuccess} />} />
        <Route path="/register" element={<Register onAuthSuccess={handleAuthSuccess} />} />
        <Route path="/cart" element={<Cart cart={cart} onUpdate={updateCartItem} onRemove={removeFromCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} user={user} onClearCart={clearCart} />} />
        <Route path="/product/:id" element={<ProductDetails products={products} onAddToCart={addToCart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;