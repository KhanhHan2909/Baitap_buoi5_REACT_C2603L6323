import { useParams } from "react-router-dom";
import { Navbar } from "./Navbar";
import Button from '@mui/material/Button'
import '../layouts/ProductDetails.css';

export function ProductDetails({products, setCart}) {
    const {id} = useParams();

    const product = products.find(p => p.id === Number(id));

    const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    alert("Product added to cart!");
  };

    if (!product) {
        return <h2>Loading...</h2>;
    }

    return (
        <div>
            <Navbar/>
            <div className="product-details-container">
                <div className="product-layout">
                    <div className="product-image-wrapper">
                        <img 
                            src={product.image} 
                            alt={product.title} 
                            className="product-image" 
                        />
                    </div>
                    <div className="product-info">
                        <span className="product-category">{product.category}</span>
                        <h1 className="product-title">{product.title}</h1>
                        <div className="product-price">${product.price}</div>
                        <h3 className="product-description-title">Item description</h3>
                        <p className="product-description">{product.description}</p>
                        <Button variant="contained" style={{backgroundColor:'black'}} onClick={() => addToCart(product)}>Add to cart</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}