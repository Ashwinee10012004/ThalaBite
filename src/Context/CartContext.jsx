import { createContext, useState } from "react"
import { food_list } from "../assets/frontend_assets/assets"

export const CartContextData=createContext(null)

const CartContext = ({children}) => {
    const [cartItems,setCartItems]=useState({})

    //{101: 3},{103:1}
    const addToCart = (itemId) =>{
        // console.log(itemId);
        setCartItems({...cartItems,[itemId]:(cartItems[itemId] || 0)+1})
    }

    const decreaseQuantity = (itemId) =>{
        setCartItems((prev)=>{
            const updatedCart ={...prev}
            // if quantity is >1 then decrease the value by 1 
            if(updatedCart[itemId]>1){
                updatedCart[itemId]-=1
            }
            //else if the quantity is 1 delete the item
            else{
                delete updatedCart[itemId]
            }
            return updatedCart
        })
    }

    const removeFromCart = (itemId) => {
        setCartItems((prev)=>{
             const updatedCart={...prev}
            delete updatedCart[itemId] 
            return updatedCart

        })
    }
    // Total items present in the cart
     const totalItems=Object.values(cartItems).reduce((acc,ele)=>{
            return acc+ele
        },0) //[3,1]

    
    // Total Quantity 
    const totalQuantity = food_list.reduce((total,item)=>{
        return total + (item.price * (cartItems[item.id] || 0))
    },0)
    console.log(totalQuantity);
    
    console.log(cartItems);
    console.log(totalItems);
    

  return (
    <CartContextData.Provider value={{cartItems,addToCart,totalItems,removeFromCart,decreaseQuantity,totalQuantity}}>
        {children}
    </CartContextData.Provider>  
    )
}
export default CartContext