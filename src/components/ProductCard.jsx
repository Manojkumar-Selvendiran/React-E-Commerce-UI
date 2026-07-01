// import React from 'react'
import { useState } from "react"

const ProductCard = ({setCartCount, cartCount, product}) => {

    const [isClicked, setIsClicked] = useState(false);

    function addToCart(){
        setCartCount(cartCount+1)
        setIsClicked(true);
    }

    function removeFromCart(){
        setCartCount(cartCount-1)
        setIsClicked(false);
    }

  return (
    <div>
        <div className="toys-card">
            <img className="toys" src={product.image} alt="Toys_image" />
            <p className="card-text">{product.name}</p>
            <p className="card-price">{product.price}</p>

            {
                isClicked ? <button onClick={removeFromCart} className="card-btn-rm">Remove from Cart</button> : <button onClick={addToCart} className="card-btn-ad">Add to Cart</button>
            }
            
            
        </div>      
        
    </div>
  )
}

export default ProductCard
