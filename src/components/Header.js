
import { LOGO_URL } from "../utils/constants";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
    const [btnText, setBtntext] = useState("Login");
    const location = useLocation();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Contact Us", path: "/contact" }
    ];

    return (
        <header className="header">
            <div className="header-inner">

                {/* Logo */}
                <Link to="/" className="logo-container">
                    <img
                        className="logo"
                        src={LOGO_URL}
                        alt="Faesto"
                    />
                    <span className="brand-name">Faesto</span>
                </Link>

                {/* Navigation */}
                <nav className="nav-items">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${
                                location.pathname === link.path
                                    ? "active"
                                    : ""
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="header-actions">
                    <Link to="/cart" className="cart-link">
                        <span className="cart-icon">🛒</span>
                        <span>Cart</span>
                    </Link>

                    <button
                        className={`auth-btn ${
                            btnText === "Login" ? "login-btn" : "logout-btn"
                        }`}
                        onClick={() =>
                            setBtntext(prev =>
                                prev === "Login" ? "Logout" : "Login"
                            )
                        }
                    >
                        {btnText}
                        <span>→</span>
                    </button>
                </div>

            </div>
        </header>
    );
};

export default Header;
