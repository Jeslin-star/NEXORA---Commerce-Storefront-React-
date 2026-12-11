export const Cart = ({cartItems, setCartItems})=>{
    console.log(cartItems);
    return(<>
        <h1>Cart Component</h1>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Quantity</th>
                </tr>
            </thead>
            <tbody>
                {cartItems.map(item => 
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.title}</td>
                        <td>{item.price}</td>
                        <td>{item.quantity}</td>
                    </tr>
                )} 
               
            </tbody>
           
        </table>
    </>)
}
