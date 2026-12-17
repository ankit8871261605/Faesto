import {LOGO_URL} from "../utils/constants";
import {useState} from "react";

const Header = () => {
    const [btnText,setBtntext] =  useState('Login');
  return (
    <div className="header">
        <div className="logo-container">
            <img className="logo" src={LOGO_URL} alt="logo" />
        </div>
        <div className="nav-items">
            <ul>
                <li>Home</li>
                <li>About Us</li> 
                <li>Contact Us</li>
                <li>Cart</li>
                <button onClick={() => {btnText === 'Login' ? setBtntext('LogOut'): setBtntext('Login')}} className="login-btn">{btnText}</button>
            </ul>
        </div>
    </div>
  );
}

export default Header;