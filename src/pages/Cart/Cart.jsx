
import { useContext } from "react";
import "./Cart.css";
import { CartContextData } from "../../Context/CartContext";
import { food_list } from "../../assets/frontend_assets/assets";

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ShoppingCart
} from "lucide-react";

const Cart = () => {

  const {
    cartItems,
    removeFromCart,
    addToCart,
    decreaseQuantity,
    totalQuantity
  } = useContext(CartContextData);

  const cartKeys = Object.keys(cartItems);

  const filterData = food_list.filter((ele) => {
    return cartKeys.includes(String(ele.id));
  });

  return (
    <div className="cart-page">

      {/* Page Heading */}
      <div className="cart-heading">
        <p>YOUR FOOD, YOUR CHOICE</p>
        <h1>My <span>Cart</span></h1>
        <div className="cart-heading-line"></div>
      </div>

      {filterData.length > 0 ? (

        <div className="cart-layout">

          {/* Cart Items */}
          <section className="cart-items-section">

            <div className="cart-items-heading">
              <h2>
                <ShoppingBag size={22} />
                Cart Items
              </h2>

              <span>{filterData.length} Items</span>
            </div>

            {filterData.map((ele) => (

              <div className="cart-item-card" key={ele.id}>

                {/* Product Image */}
                <div className="cart-item-image">
                  <img src={ele.image} alt={ele.name} />
                </div>

                {/* Product Details */}
                <div className="cart-item-details">

                  <h3>{ele.name}</h3>

                  <p className="cart-item-description">
                    {ele.description}
                  </p>

                  <h4>₹{ele.price}</h4>

                  {/* Quantity Controls */}
                  <div className="cart-quantity">

                    <button
                      onClick={() => decreaseQuantity(ele.id)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>

                    <span>{cartItems[ele.id]}</span>

                    <button
                      onClick={() => addToCart(ele.id)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>

                  </div>

                </div>

                {/* Remove Button */}
                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(ele.id)}
                >
                  <Trash2 size={17} />
                  <span>Remove</span>
                </button>

              </div>

            ))}

          </section>

          {/* Order Summary */}
          <aside className="cart-summary">

            <div className="cart-summary-heading">
              <h2>Order Summary</h2>
              <ShoppingCart size={22} />
            </div>

            <div className="cart-summary-details">

              <div className="cart-summary-row">
                <span>Total Items</span>
                <span>
                  {filterData.reduce(
                    (total, item) => total + cartItems[item.id],
                    0
                  )}
                </span>
              </div>

              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>₹{totalQuantity}</span>
              </div>

              <div className="cart-summary-row">
                <span>Delivery Fee</span>
                <span className="cart-free">FREE</span>
              </div>

              <div className="cart-summary-divider"></div>

              <div className="cart-total-row">
                <h3>Total Amount</h3>
                <h3>₹{totalQuantity}</h3>
              </div>

            </div>

            <button className="cart-checkout-btn">
              Proceed to Checkout
            </button>

            <p className="cart-summary-note">
              <ShoppingBag size={15} />
              Delicious food is just a step away!
            </p>

          </aside>

        </div>

      ) : (

        /* Empty Cart */
        <div className="cart-empty">

          <div className="cart-empty-icon">
            <ShoppingCart size={55} />
          </div>

          <h2>Your Cart is Empty!</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
            Explore our delicious menu and order your favourites.
          </p>

        </div>

      )}

    </div>
  );
};

export default Cart;
