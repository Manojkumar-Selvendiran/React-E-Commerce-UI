// import React from 'react'

const Header = ({cartCount}) => {
  return (
    <div className="nav-bar">
        <h3>Logo</h3>
        <ul className="header">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Shop</a></li>
        </ul>
        <p className="cart"><i className="fa-solid fa-cart-shopping"></i> Cart <span className="cart-count">{cartCount}</span></p>
    </div>
  )
}

export default Header
