
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import API from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();

  const [cart, setCart] = useState({ items: [] });
  const [cartLoading, setCartLoading] = useState(false);

  const fetchCart = async () => {
    if (!localStorage.getItem("token")) {
      setCart({ items: [] });
      return;
    }

    setCartLoading(true);

    try {
      const response = await API.get("/cart");
      setCart(response.data);
    } catch (error) {
      console.error("Cart loading error:", error);
    } finally {
      setCartLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart({ items: [] });
    }
  }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      throw new Error("Please login to add products to your cart.");
    }

    try {
      const response = await API.post("/cart/add", {
        productId,
        quantity,
      });

      setCart(response.data.cart);

      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
        "Unable to add product to cart."
      );
    }
  };

  const cartCount = cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartLoading,
        fetchCart,
        addToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
