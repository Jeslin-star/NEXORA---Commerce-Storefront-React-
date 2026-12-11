import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useEffect } from 'react'
import {BrowserRouter, Link, Route, Routes} from 'react-router-dom'
import { ProductListing } from './components/ProductListing'
import { ProductDetails } from './components/productDetails'
import {Cart} from './components/cart'
function App() {
  let [categories, setCategories] = useState([]); 
  let [cartItems, setCartItems] = useState([]);
  
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products/categories")
    .then(response => response.json())
    .then(data => setCategories(data))
  },[])

  return (
    <>
    <BrowserRouter>
      
     <header>
        <h1>NEXORA</h1>
        <p>Discover More. Shop Smarter.</p>
        <small>Your E-Commerce Brand</small>

      <div>
        <Link to="/cart">Cart ({cartItems.length})</Link>
      </div>
     </header>

      
      <nav>
        {categories.map(category => (
          <Link key={category} to={`/categories/${category}`}>
            {category}
          </Link>
        ))}
          
        
      </nav>
      <Routes>
        <Route path="/" element={<ProductListing />}/>
        <Route path="/categories/:category" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetails cartItems={cartItems} setCartItems={setCartItems}/>} />
        <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems}/>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
