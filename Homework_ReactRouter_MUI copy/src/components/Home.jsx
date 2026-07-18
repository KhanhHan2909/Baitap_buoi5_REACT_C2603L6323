import { Navbar } from "./Navbar";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import '../layouts/Home.css';

const accounts = [
    {
        email: "nguyenvana@gmail.com",
        password: "12345"
    },
    {
        email: "nguyenthib@gmail.com",
        password: "12345678"
    },
    {
        email: "nguyenthic@gmail.com",
        password: "1234"
    }
];

localStorage.setItem('accounts', JSON.stringify(accounts));

export function Home() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        console.log(`You entered email: ${email} and password: ${password}`);
        
        let incorrectLogin = 0;
        accounts.forEach((acc) => {
            if(email === acc.email && password === acc.password) {
                navigate("/products");
                return;
            }
            else incorrectLogin++;
        });
        if(incorrectLogin === accounts.length) setError(true);
        else setError(false);
    }

    useEffect(() => {
        // Chèn một trạng thái ảo vào lịch sử duyệt web khi người dùng vào trang Login
        window.history.pushState(null, null, window.location.href);
        
        const handlePopState = (event) => {
        // Khi người dùng nhấn Forward, ta lại chèn tiếp trạng thái ảo để chặn đứng hành vi đó
        window.history.pushState(null, null, window.location.href);
        };

        // Lắng nghe sự kiện nhấn Back/Forward của trình duyệt
        window.addEventListener('popstate', handlePopState);

        return () => {
        window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    return(
        <div className="login-wrapper">
            <div className="login-box">
                <h2 className="login-title">Log In</h2>
                <form onSubmit={handleLogin} className="login-form">
                    <TextField 
                        type="email"
                        id="outlined-basic" 
                        label="Email" 
                        variant="outlined"
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <TextField 
                        type="password"
                        id="outlined-basic" 
                        label="Password" 
                        variant="outlined"
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {error && (
                        <span className="error-box">
                            Incorrect email or password!
                        </span>
                    )}
                    <Button variant="contained" type="submit">Log in</Button>
                </form>
            </div>
        </div>
    );
}