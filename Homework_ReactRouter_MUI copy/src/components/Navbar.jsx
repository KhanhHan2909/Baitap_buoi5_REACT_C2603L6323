import { Link } from "react-router-dom";
import '../layouts/Navbar.css';

export function Navbar() {
    return(
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/products" className="navbar-logo">
                    MyStore
                </Link>
                <div className="navbar-menu">
                    <Link to="/about" className="navbar-item">About</Link>
                    <Link to="/products" className="navbar-item">Products</Link>
                    <Link to="/cart" className="navbar-item">Your Cart</Link>
                </div>
                <div className="navbar-actions">
                    <button 
                        className="btn-logout" 
                        onClick={() => window.location.href = "/"}
                    >
                        Log out
                    </button>
                </div>
            </div>
        </nav>
    );
}