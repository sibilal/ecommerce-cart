import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProductListing from './components/ProductListing';
import ShoppingCart from './components/ShoppingCart';
import usePersistedState from './hooks/usePersistedState';
import './App.css';
function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartItems, setCartItems] = usePersistedState('shoppingCart', []);
  const [searchQuery, setSearchQuery] = useState('');
  // Fetch products from API when component mounts
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);
  // Add product to cart or increase quantity if already in cart
  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };
  // Remove item from cart
  const handleRemoveFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };
  // Update quantity of an item in cart
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };
  // Calculate total price of items in cart
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };
  // Count total number of items in cart
  const countCartItems = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };
  // Filter products based on search query
  const getFilteredProducts = () => {
    return products.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };
  return (
    <Router>
      <div className="app-container">
        <Header 
          itemCount={countCartItems()} 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <ProductListing 
                  products={getFilteredProducts()}
                  isLoading={isLoading}
                  error={error}
                  onAddToCart={handleAddToCart}
                />
              } 
            />
            <Route 
              path="/cart" 
              element={
                <ShoppingCart 
                  items={cartItems}
                  onRemoveItem={handleRemoveFromCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  calculateTotal={calculateTotal}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
export default App;