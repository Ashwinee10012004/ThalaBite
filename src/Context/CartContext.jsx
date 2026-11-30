import { createContext, useState } from "react"

export const CartContextData=createContext(null)

const CartContext = ({children}) => {
    const [cartItems,setCartItems]=useState([])

    //[{101: 1},{103:1}]
    const addToCart = (itemId) =>{
        // console.log(itemId);
        setCartItems([...cartItems,{[itemId]:1}])
    }
    console.log(cartItems);
    

  return (
    <CartContextData.Provider value={{cartItems,addToCart}}>
        {children}
    </CartContextData.Provider>  
    )
}

export default CartContext