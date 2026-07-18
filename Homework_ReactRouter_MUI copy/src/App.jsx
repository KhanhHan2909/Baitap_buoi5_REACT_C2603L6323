import './App.css';
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from './components/Home';
import { About } from './components/About';
import { Cart } from './components/Cart';
import { ProductList } from './components/ProductList';
import { ProductDetails } from './components/ProductDetails';
import { useEffect } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const fetchData = async () => {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data ?? []);
    }

  useEffect(() => {fetchData();}, []);

  return(
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/products" element={<ProductList products={products}/>} />
      <Route path="/products/:id" element={<ProductDetails products={products} setCart={setCart} />} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>} />
      <Route path="*" element={<h1>404 Not found</h1>} />
    </Routes>
  );
}

export default App
