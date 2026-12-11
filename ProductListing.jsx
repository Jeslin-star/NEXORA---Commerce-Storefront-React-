
import { useEffect, useState} from "react";
import { useParams, Link } from "react-router-dom";
import loading from "../assets/loading-white.gif";

export const ProductListing = ()=>{
    let [products, setProducts] = useState([]);   
    let params = useParams();
    let [load,setLoad]= useState(false);
    
    useEffect(()=>{
        console.log(params.category);
        setLoad(true);
        if(params.category){
            fetch(`https://fakestoreapi.com/products/category/${params.category}`)
            .then(response => response.json())
            .then(data => {setProducts(data); setLoad(false);})
        }
        else{
            fetch("https://fakestoreapi.com/products?limit=5&sort=desc")
            .then(response => response.json())
            .then(data => {setProducts(data); setLoad(false);})

            .catch(error => {console.error("error fetching categirues:",error);
                navigate("/errPage");
            });
        }
    },[params.category])

    return(<>
        <h2>Explore Our Products</h2>
        {load?<p><img src={loading} height="50" width="50"/></p>:''}
       <section id="gallary">
        {products.map(product => <div key={product.id}>
            <img src={product.image} alt={product.title} />
           <ul>
            <li><b>{product.title}</b></li>
            <li>Category: {product.category}</li>
            <li>Price: ₹{(product.price * 85).toFixed(2)}</li>
            <li>Customer Rating: ⭐ {product.rating?.rate}/5</li>
            <li>{product.rating?.count} Customer Reviews</li>
            <li>Special online shopping offer</li>
            <li><Link to={`/product/${product.id}`}>Explore Product</Link></li>
           </ul>
           </div>)}   
        
       </section>
    </>)

}
