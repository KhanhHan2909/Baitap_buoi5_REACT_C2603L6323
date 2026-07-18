import { Navbar } from "./Navbar";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import '../layouts/ProductList.css';

export function ProductList({products}) {
    const [searchTerm, setSearchTerm] = useState("");
    const [result, setResult] = useState([]);
    const filteredProducts = products.filter((prod) =>
        prod.title.toLowerCase().includes(searchTerm.toLowerCase()));

    return(
        <div>
            <Navbar/>
            <div className="search-box-wrapper">
                <input
                    type="text"
                    placeholder="Search product..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                {searchTerm && (
                    <button 
                        className="btn-clear-search" 
                        onClick={() => setSearchTerm("")}
                    >
                        ✕
                    </button>
                )}
            </div>
            <div className="products-container">
                <h2 className="section-title">{searchTerm ? `Search result for "${searchTerm}"` : "Products List"}</h2>
                    {filteredProducts.length > 0 ? (
                    <div className="products-grid">
                        {filteredProducts.map((prod) => (
                            <Card 
                                sx={{ 
                                    maxWidth: 345, 
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                                className="product-card"
                            >
                                <CardMedia
                                    component="img"
                                    sx={{ height: 180, width: '100%', objectFit: 'contain', padding: '16px'}}
                                    src={prod.image}
                                />
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography gutterBottom variant="h5" component="div">
                                    {prod.title}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {prod.description}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ marginTop: 'auto' }}>
                                    <Button 
                                        size="small" 
                                        component={Link}
                                        to={`/products/${prod.id}`}
                                    >
                                        View details
                                    </Button>
                                </CardActions>
                            </Card>
                        ))}
                    </div>
                    ) : (
                        <div className="no-products">
                            <p>No item matches your search.</p>
                        </div>
                    )}
            </div>
        </div>
    );
}