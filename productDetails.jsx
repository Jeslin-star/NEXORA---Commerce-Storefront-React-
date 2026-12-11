
import { useEffect, useState} from "react";
import { useParams, Link } from "react-router-dom";
import loading from "../assets/loading-white.gif";

export const ProductDetails = ({cartItems, setCartItems})=>{
    let [product, setProduct] = useState({});
    let params = useParams();
    let [load, setLoad]= useState(false);

    useEffect(()=>{
        setLoad(true);
        fetch(`https://fakestoreapi.com/products/${params.id}`)
        .then(response => response.json())
        .then(data => {
            setProduct(data);
            setLoad(false);
        })
    },[params.id])

    const addTocart = (product) => {
        let cartItem = {...product, quantity: 1};
        let arr = [...cartItems];
        arr.push(cartItem);
        setCartItems(arr);
       
    }
    return(<>
    {load?<p><img src={loading} height="50" width="50"/></p>:''}
       <div className="pdetails">
                    <img src={product.image} alt={product.title || "Product image"}/>

                    <p className="title">{product.title}</p>

                    <p>{product.description}</p>

                    <p><b>Category:</b> {product.category}</p>

                    <p><b>Price:</b> ₹{(product.price * 85).toFixed(2)}</p>

                    <p><b>Customer Rating:</b> ⭐ {product.rating?.rate}/5</p>

                    <p><b>Customer Reviews:</b> {product.rating?.count}</p>

                    <p><b>Availability:</b> Online shopping</p>

                    <p><b>Shopping Benefits:</b> Easy online ordering</p>

                    <p>
                        <input
                            type="button"
                            value="Add to Cart"
                            onClick={() => addTocart(product)}
                            disabled={cartItems.some(item => item.id === product.id)}
                        />
                    </p>
               </div>
    </>)
}
