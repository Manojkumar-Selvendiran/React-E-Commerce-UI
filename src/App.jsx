// import React from 'react'

import Header from "./components/Header"
import "./App.css"
import Banner from "./components/Banner"
import ProductCard from "./components/ProductCard"
import { useState } from "react"
import products from "./data/productsData"

const App = () => {

  const [cartCount, setCartCount] = useState(0);
  return (
    <div>
      <Header cartCount = {cartCount} />
      <Banner />
      <div className="toys-card-body">
        {
          products.map( (item) =>(
            
            <ProductCard key={item.id} product = {item} setCartCount = {setCartCount} cartCount ={cartCount} />
          ))
        }
      </div>
      
    </div>
  )
}

export default App
