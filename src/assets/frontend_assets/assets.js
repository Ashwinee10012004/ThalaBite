import basket_icon from './basket_icon.png'
import search_icon from './search_icon.png'
import menu_1 from './menu_1.png'
import menu_2 from './menu_2.png'
import menu_3 from './menu_3.png'
import menu_4 from './menu_4.png'
import menu_5 from './menu_5.png'
import menu_6 from './menu_6.png'
import menu_7 from './menu_7.png'
import menu_8 from './menu_8.png'
import menu_9 from './menu_9.png'
import menu_10 from './menu_10.png'


import food_1 from './food_1.png'
import food_2 from './food_2.png'
import food_3 from './food_3.png'
import food_4 from './food_4.png'
import food_5 from './food_5.png'
import food_6 from './food_6.png'
import food_7 from './food_7.png'
import food_8 from './food_8.png'
import food_9 from './food_9.png'
import food_10 from './food_10.png'
import food_11 from './food_11.png'
import food_12 from './food_12.png'
import food_13 from './food_13.png'
import food_14 from './food_14.png'
import food_15 from './food_15.png'
import food_16 from './food_16.png'
import food_17 from './food_17.png'
import food_18 from './food_18.png'
import food_19 from './food_19.png'
import food_20 from './food_20.png'
import food_21 from './food_21.png'
import food_22 from './food_22.png'
import food_23 from './food_23.png'
import food_24 from './food_24.png'
import food_25 from './food_25.png'
import food_26 from './food_26.png'
import food_27 from './food_27.png'
import food_28 from './food_28.png'
import food_29 from './food_29.png'
import food_30 from './food_30.png'
import food_31 from './food_31.png'
import food_32 from './food_32.png'

import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import app_store from './app_store.png'
import play_store from './play_store.png'
import linkedin_icon from './linkedin_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import cross_icon from './cross_icon.png'
import selector_icon from './selector_icon.png'
import rating_starts from './rating_starts.png'
import profile_icon from './profile_icon.png'
import bag_icon from './bag_icon.png'
import logout_icon from './logout_icon.png'
import parcel_icon from './parcel_icon.png'
import logo from "./Thalabite.png"
import hero from "./Hero.png"

export const assets = {
  basket_icon,
  search_icon,
  rating_starts,
  add_icon_green,
  add_icon_white,
  remove_icon_red,
  app_store,
  play_store,
  linkedin_icon,
  facebook_icon,
  twitter_icon,
  cross_icon,
  selector_icon,
  profile_icon,
  logout_icon,
  bag_icon,
  parcel_icon,
  logo,
  hero
}

export const menu_list = [
  {
    menu_name: "Burger",
    menu_image: menu_1
  },
  {
    menu_name: "Chinese",
    menu_image: menu_2
  },
  {
    menu_name: "Deserts",
    menu_image: menu_3
  },
  {
    menu_name: "Sandwich",
    menu_image: menu_4
  },
  {
    menu_name: "Biryani",
    menu_image: menu_5
  },
  {
    menu_name: "Pasta",
    menu_image: menu_6
  },
  {
    menu_name: "Momo",
    menu_image: menu_7
  },
  {
    menu_name: "Ice cream",
    menu_image: menu_8
  },
  {
    menu_name: "Rolls",
    menu_image: menu_9
  },
  {
    menu_name: "Pizza",
    menu_image: menu_10
  }
]


export const restaurant_list = [
  {
    id: 1,
    name: "The Pizza House",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    cuisines: ["Pizza", "Italian", "Fast Food"],
    rating: 4.5,
    deliveryTime: "25-30 min",
    priceForTwo: 400,
    location: "Salt Lake, Kolkata",
    offer: null,
    featured: true,
    foodType: "Both",
    menuCategories: "Pizza",
    foodItems: [101, 102, 103, 104, 105]
  },
  {
    id: 2,
    name: "Burger King",
    image: "https://i.pinimg.com/736x/8b/1b/2e/8b1b2ea4c2a61c31ddd5522410e1136d.jpg",
    cuisines: ["Burgers", "American", "Fast Food"],
    rating: 4.3,
    deliveryTime: "20-25 min",
    priceForTwo: 350,
    location: "Park Street, Kolkata",
    offer: "40% OFF up to ₹80",
    featured: true,
    foodType: "Both",
    menuCategories: "Burger",
    foodItems: [106, 107, 108, 109, 110]
  },
  {
    id: 3,
    name: "Spicy Kitchen",
    image: "https://i.pinimg.com/736x/7c/b7/90/7cb7904d6bf89f6b751ebd479fa5ab66.jpg",
    cuisines: ["Indian", "North Indian", "Thali"],
    rating: 4.6,
    deliveryTime: "30-35 min",
    priceForTwo: 500,
    location: "New Town, Kolkata",
    offer: null,
    featured: true,
    foodType: "Veg",
    menuCategories: "Biryani",
    foodItems: [111, 112, 113, 114, 115]
  },
  {
    id: 4,
    name: "Sushi World",
    image: "https://i.pinimg.com/1200x/87/7a/ce/877ace87eff27016a0379d83e6fe4716.jpg",
    cuisines: ["Japanese", "Sushi", "Asian"],
    rating: 4.7,
    deliveryTime: "35-40 min",
    priceForTwo: 900,
    location: "Ballygunge, Kolkata",
    offer: null,
    featured: false,
    foodType: "Non-Veg",
    menuCategories: "Momo",
    foodItems: [116, 117, 118, 119, 120]
  },
  {
    id: 5,
    name: "Sweet Cravings",
    image: "https://i.pinimg.com/736x/2f/10/89/2f10895ecd12ac32e9befe98b3c8f231.jpg",
    cuisines: ["Desserts", "Bakery", "Cake"],
    rating: 4.4,
    deliveryTime: "20-30 min",
    priceForTwo: 300,
    location: "Howrah, Kolkata",
    offer: "Buy 1 Get 1",
    featured: true,
    foodType: "Veg",
    menuCategories: "Deserts",
    foodItems: [121, 122, 123, 124, 125]
  },
  {
    id: 6,
    name: "Chinese Wok",
    image: "https://i.pinimg.com/736x/5d/68/c4/5d68c4771b7aef979712b6a578c60c3d.jpg",
    cuisines: ["Chinese", "Noodles", "Asian"],
    rating: 4.2,
    deliveryTime: "25-30 min",
    priceForTwo: 450,
    location: "Behala, Kolkata",
    offer: null,
    featured: false,
    foodType: "Both",
    menuCategories: "Noodles",
    foodItems: [126, 127, 128, 129, 130]
  },
  {
    id: 7,
    name: "Royal Biryani",
    image: "https://i.pinimg.com/1200x/af/08/ae/af08ae013ac4fa6747ce2aca276083b8.jpg",
    cuisines: ["Biryani", "Mughlai", "Indian"],
    rating: 4.8,
    deliveryTime: "30-35 min",
    priceForTwo: 550,
    location: "Park Circus, Kolkata",
    offer: null,
    featured: true,
    foodType: "Non-Veg",
    menuCategories: "Biryani",
    foodItems: [131, 132, 133, 134, 135]
  },
  {
    id: 8,
    name: "Green Leaf Cafe",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    cuisines: ["Healthy Food", "Salads", "Vegan"],
    rating: 4.3,
    deliveryTime: "20-25 min",
    priceForTwo: 400,
    location: "Rajarhat, Kolkata",
    offer: null,
    featured: false,
    foodType: "Veg",
    menuCategories: "Pasta",
    foodItems: [136, 137, 138, 139, 140]
  },
  {
    id: 9,
    name: "Tandoori Flames",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    cuisines: ["North Indian", "Tandoori", "Kebab"],
    rating: 4.5,
    deliveryTime: "30-40 min",
    priceForTwo: 650,
    location: "Gariahat, Kolkata",
    offer: "30% OFF up to ₹100",
    featured: true,
    foodType: "Non-Veg",
    menuCategories: "Biryani",
    foodItems: [141, 142, 143, 144, 145]
  },
  {
    id: 10,
    name: "Pasta Paradise",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    cuisines: ["Italian", "Pasta", "Continental"],
    rating: 4.4,
    deliveryTime: "25-30 min",
    priceForTwo: 600,
    location: "New Town, Kolkata",
    offer: "20% OFF",
    featured: false,
    foodType: "Both",
    menuCategories: "Pasta",
    foodItems: [146, 147, 148, 149, 150]
  },
  {
    id: 11,
    name: "Cafe Coffee Corner",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
    cuisines: ["Coffee", "Cafe", "Snacks"],
    rating: 4.1,
    deliveryTime: "15-20 min",
    priceForTwo: 250,
    location: "Salt Lake, Kolkata",
    offer: "Flat ₹50 OFF",
    featured: false,
    foodType: "Veg",
    menuCategories: "Sandwich",
    foodItems: [151, 152, 153, 154, 155]
  },
  {
    id: 12,
    name: "Mexican Fiesta",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600",
    cuisines: ["Mexican", "Tacos", "Wraps"],
    rating: 4.3,
    deliveryTime: "25-35 min",
    priceForTwo: 500,
    location: "Park Street, Kolkata",
    offer: "30% OFF",
    featured: false,
    foodType: "Both",
    menuCategories: "Rolls",
    foodItems: [156, 157, 158, 159, 160]
  },
  {
    id: 13,
    name: "Dosa Junction",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
    cuisines: ["South Indian", "Dosa", "Idli"],
    rating: 4.6,
    deliveryTime: "20-25 min",
    priceForTwo: 300,
    location: "Jadavpur, Kolkata",
    offer: null,
    featured: true,
    foodType: "Veg",
    menuCategories: "Pure Veg",
    foodItems: [161, 162, 163, 164, 165]
  },
  {
    id: 14,
    name: "Waffle House",
    image: "https://i.pinimg.com/736x/04/c5/52/04c55237082cfb2b029d661e728dd5d1.jpg",
    cuisines: ["Waffles", "Desserts", "Cafe"],
    rating: 4.2,
    deliveryTime: "20-30 min",
    priceForTwo: 350,
    location: "Ballygunge, Kolkata",
    offer: "Buy 1 Get 1",
    featured: false,
    foodType: "Veg",
    menuCategories: "Deserts",
    foodItems: [166, 167, 168, 169, 170]
  },
  {
    id: 15,
    name: "Kolkata Rolls",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    cuisines: ["Rolls", "Street Food", "Fast Food"],
    rating: 4.7,
    deliveryTime: "15-20 min",
    priceForTwo: 200,
    location: "Esplanade, Kolkata",
    offer: null,
    featured: true,
    foodType: "Non-Veg",
    menuCategories: "Rolls",
    foodItems: [171, 172, 173, 174, 175]
  },
  {
    id: 16,
    name: "Dragon Palace",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    cuisines: ["Chinese", "Thai", "Asian"],
    rating: 4.5,
    deliveryTime: "35-40 min",
    priceForTwo: 750,
    location: "Tangra, Kolkata",
    offer: "20% OFF",
    featured: false,
    foodType: "Both",
    menuCategories: "Chinese",
    foodItems: [176, 177, 178, 179, 180]
  },
  {
    id: 17,
    name: "The Sandwich Spot",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    cuisines: ["Sandwich", "Fast Food", "Snacks"],
    rating: 4.0,
    deliveryTime: "15-25 min",
    priceForTwo: 250,
    location: "Lake Gardens, Kolkata",
    offer: "Flat ₹60 OFF",
    featured: false,
    foodType: "Both",
    menuCategories: "Sandwich",
    foodItems: [181, 182, 183, 184, 185]
  },
  {
    id: 18,
    name: "Grill House",
    image: "https://i.pinimg.com/736x/0d/8b/6b/0d8b6b9119752c29d67d9a4880f5f29f.jpg",
    cuisines: ["BBQ", "Grill", "Continental"],
    rating: 4.6,
    deliveryTime: "35-45 min",
    priceForTwo: 850,
    location: "New Town, Kolkata",
    offer: "30% OFF",
    featured: true,
    foodType: "Non-Veg",
    menuCategories: "Rolls",
    foodItems: [186, 187, 188, 189, 190]
  },
  {
    id: 19,
    name: "Momo Magic",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    cuisines: ["Momos", "Tibetan", "Street Food"],
    rating: 4.4,
    deliveryTime: "20-25 min",
    priceForTwo: 250,
    location: "Dumdum, Kolkata",
    offer: "20% OFF",
    featured: false,
    foodType: "Both",
    menuCategories: "Momo",
    foodItems: [191, 192, 193, 194, 195]
  },
  {
    id: 20,
    name: "The Healthy Bowl",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    cuisines: ["Healthy Food", "Salads", "Bowls"],
    rating: 4.5,
    deliveryTime: "20-30 min",
    priceForTwo: 450,
    location: "Salt Lake, Kolkata",
    offer: null,
    featured: true,
    foodType: "Veg",
    menuCategories: "Salad",
    foodItems: [196, 197, 198, 199, 200]
  },
  {
    id: 21,
    name: "Punjabi Dhaba",
    image: "https://i.pinimg.com/736x/d0/ff/6c/d0ff6cee210bbbb973842e5ea8b652cd.jpg",
    cuisines: ["Punjabi", "North Indian", "Thali"],
    rating: 4.3,
    deliveryTime: "30-35 min",
    priceForTwo: 400,
    location: "Howrah, Kolkata",
    offer: null,
    featured: false,
    foodType: "Both",
    menuCategories: "Biryani",
    foodItems: [201, 202, 203, 204, 205]
  },
  {
    id: 22,
    name: "Ice Cream Factory",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    cuisines: ["Ice Cream", "Desserts", "Shakes"],
    rating: 4.7,
    deliveryTime: "15-20 min",
    priceForTwo: 200,
    location: "Park Street, Kolkata",
    offer: "Buy 1 Get 1",
    featured: true,
    foodType: "Veg",
    menuCategories: "Ice cream",
    foodItems: [206, 207, 208, 209, 210]
  },
  {
    id: 23,
    name: "Seafood Stories",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600",
    cuisines: ["Seafood", "Bengali", "Indian"],
    rating: 4.6,
    deliveryTime: "35-40 min",
    priceForTwo: 800,
    location: "Ballygunge, Kolkata",
    offer: null,
    featured: false,
    foodType: "Non-Veg",
    menuCategories: "Chinese",
    foodItems: [211, 212, 213, 214, 215]
  },
  {
    id: 24,
    name: "Chaat Street",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    cuisines: ["Chaat", "Street Food", "Indian"],
    rating: 4.2,
    deliveryTime: "15-20 min",
    priceForTwo: 180,
    location: "Esplanade, Kolkata",
    offer: null,
    featured: false,
    foodType: "Veg",
    menuCategories: "Chaat",
    foodItems: [216, 217, 218, 219, 220]
  },
  {
    id: 25,
    name: "Steak & Sizzle",
    image: "https://i.pinimg.com/736x/6f/d2/c2/6fd2c2f8208e44c6eccab21c3193b779.jpg",
    cuisines: ["Steak", "Continental", "Grill"],
    rating: 4.8,
    deliveryTime: "40-45 min",
    priceForTwo: 1200,
    location: "Park Street, Kolkata",
    offer: "15% OFF",
    featured: true,
    foodType: "Non-Veg",
    menuCategories: "Rolls",
    foodItems: [221, 222, 223, 224, 225]
  },
  {
    id: 26,
    name: "Bengal Spice",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600",
    cuisines: ["Bengali", "Indian", "Thali"],
    rating: 4.5,
    deliveryTime: "30-35 min",
    priceForTwo: 500,
    location: "Behala, Kolkata",
    offer: null,
    featured: true,
    foodType: "Both",
    menuCategories: "Biryani",
    foodItems: [226, 227, 228, 229, 230]
  },
  {
    id: 27,
    name: "Donut Delight",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    cuisines: ["Donuts", "Bakery", "Desserts"],
    rating: 4.3,
    deliveryTime: "15-20 min",
    priceForTwo: 250,
    location: "New Town, Kolkata",
    offer: "Buy 1 Get 1",
    featured: false,
    foodType: "Veg",
    menuCategories: "Cake",
    foodItems: [231, 232, 233, 234, 235]
  },
  {
    id: 28,
    name: "Arabian Nights",
    image: "https://i.pinimg.com/736x/06/d9/a3/06d9a300c7e6ee2e121645063f488200.jpg",
    cuisines: ["Middle Eastern", "Kebab", "Shawarma"],
    rating: 4.4,
    deliveryTime: "30-40 min",
    priceForTwo: 600,
    location: "Rajarhat, Kolkata",
    offer: null,
    featured: false,
    foodType: "Non-Veg",
    menuCategories: "Rolls",
    foodItems: [236, 237, 238, 239, 240]
  },
  {
    id: 29,
    name: "Noodle Nation",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    cuisines: ["Noodles", "Chinese", "Asian"],
    rating: 4.2,
    deliveryTime: "20-30 min",
    priceForTwo: 350,
    location: "Jadavpur, Kolkata",
    offer: null,
    featured: false,
    foodType: "Both",
    menuCategories: "Noodles",
    foodItems: [241, 242, 243, 244, 245]
  },
  {
    id: 30,
    name: "Midnight Cravings",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
    cuisines: ["Pizza", "Burgers", "Fast Food"],
    rating: 4.6,
    deliveryTime: "25-35 min",
    priceForTwo: 450,
    location: "Salt Lake, Kolkata",
    offer: "40% OFF up to ₹100",
    featured: true,
    foodType: "Both",
    menuCategories: "Sandwich",
    foodItems: [246, 247, 248, 249, 250]
  }
];



export const food_list = [
  // 1. The Pizza House (Restaurant ID: 1)
  {
    id: 101,
    restaurantId: 1,
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    price: 199,
    description: "Classic Italian pizza topped with mozzarella cheese and fresh basil.",
    category: "Pizza",
  },
  {
    id: 102,
    restaurantId: 1,
    name: "Farmhouse Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    price: 299,
    description: "Loaded pizza with capsicum, onion, tomato and mushrooms.",
    category: "Pizza",
  },
  {
    id: 103,
    restaurantId: 1,
    name: "Pepperoni Pizza",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    price: 349,
    description: "Delicious pizza topped with spicy pepperoni and mozzarella cheese.",
    category: "Pizza",
  },
  {
    id: 104,
    restaurantId: 1,
    name: "Cheese Garlic Bread",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600",
    price: 129,
    description: "Toasted garlic bread topped with melted cheese and herbs.",
    category: "Pizza",
  },
  {
    id: 105,
    restaurantId: 1,
    name: "White Sauce Pasta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    price: 179,
    description: "Creamy Italian pasta prepared with white sauce and fresh herbs.",
    category: "Pasta",
  },

  // 2. Burger King (Restaurant ID: 2)
  {
    id: 106,
    restaurantId: 2,
    name: "Classic Veg Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    price: 99,
    description: "Crispy vegetable patty with fresh lettuce and special burger sauce.",
    category: "Burger",
  },
  {
    id: 107,
    restaurantId: 2,
    name: "Chicken Whopper",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    price: 199,
    description: "Juicy grilled chicken patty with fresh vegetables and mayonnaise.",
    category: "Burger",
  },
  {
    id: 108,
    restaurantId: 2,
    name: "Cheese Burger",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    price: 149,
    description: "Delicious burger with melted cheddar cheese and a crispy patty.",
    category: "Burger",
  },
  {
    id: 109,
    restaurantId: 2,
    name: "French Fries",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
    price: 89,
    description: "Golden and crispy potato fries seasoned with salt.",
    category: "Fries",
  },
  {
    id: 110,
    restaurantId: 2,
    name: "Chicken Wrap",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 159,
    description: "Grilled chicken wrapped with fresh vegetables and creamy sauce.",
    category: "Rolls",
  },

  // 3. Spicy Kitchen (Restaurant ID: 3)
  {
    id: 111,
    restaurantId: 3,
    name: "Paneer Butter Masala",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
    price: 229,
    description: "Soft paneer cubes cooked in rich and creamy tomato gravy.",
    category: "Pure Veg",
  },
  {
    id: 112,
    restaurantId: 3,
    name: "Veg Thali",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    price: 179,
    description: "Complete Indian meal with rice, dal, seasonal vegetables and roti.",
    category: "Pure Veg",
  },
  {
    id: 113,
    restaurantId: 3,
    name: "Chicken Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
    price: 249,
    description: "Aromatic basmati rice cooked with tender chicken and Indian spices.",
    category: "Non-Veg",
  },
  {
    id: 114,
    restaurantId: 3,
    name: "Dal Tadka",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    price: 129,
    description: "Yellow lentils tempered with garlic, cumin and Indian spices.",
    category: "Pure Veg",
  },
  {
    id: 115,
    restaurantId: 3,
    name: "Butter Naan",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 45,
    description: "Soft traditional Indian bread brushed with melted butter.",
    category: "Pure Veg",
    
  },

  // 4. Sushi World (Restaurant ID: 4)
  {
    id: 116,
    restaurantId: 4,
    name: "California Sushi Roll",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",
    price: 399,
    description: "Japanese sushi roll with avocado, cucumber and crab-style filling.",
    category: "Sushi",
    
  },
  {
    id: 117,
    restaurantId: 4,
    name: "Salmon Sushi",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",
    price: 449,
    description: "Fresh salmon served over perfectly seasoned Japanese sushi rice.",
    category: "Sushi",
    
  },
  {
    id: 118,
    restaurantId: 4,
    name: "Veg Sushi Roll",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",
    price: 299,
    description: "Japanese rice rolls filled with fresh cucumber, avocado and carrots.",
    category: "Roll",
    
  },
  {
    id: 119,
    restaurantId: 4,
    name: "Chicken Teriyaki",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    price: 349,
    description: "Grilled chicken glazed with sweet and savoury Japanese teriyaki sauce.",
    category: "Chicken",
    
  },
  {
    id: 120,
    restaurantId: 4,
    name: "Tempura Prawns",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600",
    price: 399,
    description: "Crispy Japanese-style battered prawns served with dipping sauce.",
    category: "Prawns",
    
  },
  // 5. Sweet Cravings (Restaurant ID: 5)
  {
    id: 121,
    restaurantId: 5,
    name: "Chocolate Truffle Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    price: 299,
    description: "Rich chocolate cake layered with smooth chocolate ganache.",
    category: "Cake",
    
  },
  {
    id: 122,
    restaurantId: 5,
    name: "Black Forest Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    price: 349,
    description: "Chocolate sponge layered with whipped cream and juicy cherries.",
    category: "Cake",
    
  },
  {
    id: 123,
    restaurantId: 5,
    name: "Red Velvet Cake",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600",
    price: 379,
    description: "Soft red velvet sponge topped with delicious cream cheese frosting.",
    category: "Cake",
    
  },
  {
    id: 124,
    restaurantId: 5,
    name: "Chocolate Brownie",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    price: 129,
    description: "Rich and fudgy chocolate brownie with a soft, gooey centre.",
    category: "Deserts",
    
  },
  {
    id: 125,
    restaurantId: 5,
    name: "Vanilla Cupcake",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600",
    price: 89,
    description: "Soft vanilla cupcake topped with creamy vanilla frosting.",
    category: "Cake",
    
  },

  // 6. Chinese Wok (Restaurant ID: 6)
  {
    id: 126,
    restaurantId: 6,
    name: "Veg Hakka Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 149,
    description: "Chinese-style stir-fried noodles tossed with fresh vegetables.",
    category: "Noodles",
    
  },
  {
    id: 127,
    restaurantId: 6,
    name: "Chicken Fried Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
    price: 179,
    description: "Flavourful fried rice prepared with chicken, eggs and vegetables.",
    category: "Rice",
    
  },
  {
    id: 128,
    restaurantId: 6,
    name: "Chicken Manchurian",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    price: 199,
    description: "Crispy chicken pieces tossed in a spicy and tangy Manchurian sauce.",
    category: "Chicken",
    
  },
  {
    id: 129,
    restaurantId: 6,
    name: "Veg Spring Rolls",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    price: 119,
    description: "Golden crispy rolls stuffed with seasoned mixed vegetables.",
    category: "Rolls",
    
  },
  {
    id: 130,
    restaurantId: 6,
    name: "Schezwan Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 169,
    description: "Spicy noodles tossed with vegetables and homemade Schezwan sauce.",
    category: "Noodles",
    
  },

  // 7. Royal Biryani (Restaurant ID: 7)
  {
    id: 131,
    restaurantId: 7,
    name: "Chicken Dum Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
    price: 249,
    description: "Traditional dum-cooked basmati rice layered with aromatic chicken masala.",
    category: "Biryani",
    
  },
  {
    id: 132,
    restaurantId: 7,
    name: "Mutton Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
    price: 329,
    description: "Fragrant basmati rice cooked with tender mutton and royal Indian spices.",
    category: "Biryani",
    
  },
  {
    id: 133,
    restaurantId: 7,
    name: "Egg Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
    price: 179,
    description: "Flavourful basmati rice served with boiled eggs and aromatic spices.",
    category: "Biryani",
    
  },
  {
    id: 134,
    restaurantId: 7,
    name: "Chicken Kebab",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 199,
    description: "Juicy grilled chicken kebabs marinated with traditional Indian spices.",
    category: "Kebab",
    
  },
  {
    id: 135,
    restaurantId: 7,
    name: "Veg Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
    price: 169,
    description: "Aromatic basmati rice cooked with fresh seasonal vegetables.",
    category: "Biryani",
    
  },

  // 8. Green Leaf Cafe (Restaurant ID: 8)
  {
    id: 136,
    restaurantId: 8,
    name: "Greek Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    price: 179,
    description: "Fresh cucumber, tomatoes, olives and feta cheese tossed with herbs.",
    category: "Salad",
    
  },
  {
    id: 137,
    restaurantId: 8,
    name: "Caesar Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    price: 199,
    description: "Fresh lettuce and crunchy croutons tossed in creamy Caesar dressing.",
    category: "Salad",
    
  },
  {
    id: 138,
    restaurantId: 8,
    name: "Veg Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    price: 129,
    description: "Toasted sandwich filled with fresh vegetables and melted cheese.",
    category: "Sandwich",
    
  },
  {
    id: 139,
    restaurantId: 8,
    name: "Fresh Fruit Bowl",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600",
    price: 149,
    description: "Healthy bowl of freshly cut seasonal fruits.",
    category: "Salad",
    
  },
  {
    id: 140,
    restaurantId: 8,
    name: "Grilled Veg Wrap",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 159,
    description: "Grilled seasonal vegetables wrapped in soft flatbread.",
    category: "Rolls",
    
  },
  // 9. Tandoori Flames (Restaurant ID: 9)
  {
    id: 141,
    restaurantId: 9,
    name: "Chicken Tandoori",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 299,
    description: "Juicy chicken marinated in yogurt and aromatic Indian spices, roasted in a tandoor.",
    category: "Tandoori",
    
  },
  {
    id: 142,
    restaurantId: 9,
    name: "Paneer Tikka",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",
    price: 229,
    description: "Soft paneer cubes marinated with spices and grilled to perfection.",
    category: "Pure Veg",
    
  },
  {
    id: 143,
    restaurantId: 9,
    name: "Chicken Seekh Kebab",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 249,
    description: "Minced chicken mixed with herbs and spices, grilled on skewers.",
    category: "Kebab",
    
  },
  {
    id: 144,
    restaurantId: 9,
    name: "Tandoori Roti",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 35,
    description: "Traditional whole wheat flatbread freshly baked in a clay oven.",
    category: "Pure Veg",
    
  },
  {
    id: 145,
    restaurantId: 9,
    name: "Malai Chicken Tikka",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 279,
    description: "Tender chicken pieces marinated in cream, cheese and mild spices.",
    category: "Gravy",
    
  },

  // 10. Pasta Paradise (Restaurant ID: 10)
  {
    id: 146,
    restaurantId: 10,
    name: "Alfredo White Sauce Pasta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    price: 229,
    description: "Creamy pasta prepared with Alfredo sauce, herbs and parmesan cheese.",
    category: "Pasta",
    
  },
  {
    id: 147,
    restaurantId: 10,
    name: "Arrabbiata Red Sauce Pasta",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600",
    price: 219,
    description: "Italian pasta tossed in spicy tomato and garlic sauce.",
    category: "Pasta",
    
  },
  {
    id: 148,
    restaurantId: 10,
    name: "Chicken Pesto Pasta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
    price: 279,
    description: "Pasta tossed in aromatic basil pesto sauce with grilled chicken.",
    category: "Pasta",
    
  },
  {
    id: 149,
    restaurantId: 10,
    name: "Cheese Garlic Bread",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600",
    price: 119,
    description: "Crispy toasted bread topped with garlic butter and melted cheese.",
    category: "Bread",
    
  },
  {
    id: 150,
    restaurantId: 10,
    name: "Veg Lasagna",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600",
    price: 259,
    description: "Baked Italian pasta layered with vegetables, tomato sauce and cheese.",
    category: "Pasta",
    
  },

  // 11. Cafe Coffee Corner (Restaurant ID: 11)
  {
    id: 151,
    restaurantId: 11,
    name: "Cappuccino",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
    price: 119,
    description: "Freshly brewed espresso topped with steamed milk and creamy foam.",
    category: "Coffee",
    
  },
  {
    id: 152,
    restaurantId: 11,
    name: "Cold Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
    price: 139,
    description: "Refreshing chilled coffee blended with milk and ice cream.",
    category: "Coffee",
    
  },
  {
    id: 153,
    restaurantId: 11,
    name: "Veg Club Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    price: 149,
    description: "Triple-layer sandwich stuffed with fresh vegetables, cheese and sauce.",
    category: "Sandwich",
    
  },
  {
    id: 154,
    restaurantId: 11,
    name: "Chocolate Muffin",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600",
    price: 89,
    description: "Soft chocolate muffin filled with rich chocolate chips.",
    category: "Deserts",
    
  },
  {
    id: 155,
    restaurantId: 11,
    name: "Cheese Garlic Toast",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600",
    price: 99,
    description: "Toasted bread topped with garlic butter, herbs and melted cheese.",
    category: "Bread",
    
  },

  // 12. Mexican Fiesta (Restaurant ID: 12)
  {
    id: 156,
    restaurantId: 12,
    name: "Mexican Veg Tacos",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600",
    price: 179,
    description: "Crunchy taco shells filled with seasoned vegetables, salsa and cheese.",
    category: "Tacos",
    
  },
  {
    id: 157,
    restaurantId: 12,
    name: "Chicken Burrito",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 229,
    description: "Soft tortilla wrapped around spicy chicken, rice, beans and fresh salsa.",
    category: "Rolls",
    
  },
  {
    id: 158,
    restaurantId: 12,
    name: "Cheese Quesadilla",
    image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600",
    price: 169,
    description: "Toasted tortilla filled with melted cheese and Mexican spices.",
    category: "Rolls",
    
  },
  {
    id: 159,
    restaurantId: 12,
    name: "Chicken Nachos",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600",
    price: 199,
    description: "Crispy tortilla chips topped with chicken, cheese and spicy salsa.",
    category: "Nachos",
    
  },
  {
    id: 160,
    restaurantId: 12,
    name: "Veg Burrito Bowl",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    price: 189,
    description: "A healthy Mexican bowl with rice, beans, vegetables and salsa.",
    category: "Pure Veg",
    
  },
  // 13. Dosa Junction (Restaurant ID: 13)
  {
    id: 161,
    restaurantId: 13,
    name: "Masala Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
    price: 129,
    description: "Crispy South Indian dosa filled with spiced potato masala, served with chutney and sambar.",
    category: "Dosa",
    
  },
  {
    id: 162,
    restaurantId: 13,
    name: "Plain Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
    price: 89,
    description: "Traditional thin and crispy dosa served with coconut chutney and sambar.",
    category: "Dosa",
    
  },
  {
    id: 163,
    restaurantId: 13,
    name: "Idli Sambar",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
    price: 79,
    description: "Soft steamed rice cakes served with hot lentil sambar and coconut chutney.",
    category: "Idli",
    
  },
  {
    id: 164,
    restaurantId: 13,
    name: "Paneer Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
    price: 159,
    description: "Crispy dosa stuffed with spiced paneer filling and served with chutneys.",
    category: "Dosa",
    
  },
  {
    id: 165,
    restaurantId: 13,
    name: "Uttapam",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
    price: 119,
    description: "Soft and thick South Indian pancake topped with onions, tomatoes and chillies.",
    category: "Uttapam",
    
  },

  // 14. Waffle House (Restaurant ID: 14)
  {
    id: 166,
    restaurantId: 14,
    name: "Classic Belgian Waffle",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600",
    price: 149,
    description: "Golden Belgian waffle served with maple syrup and butter.",
    category: "Deserts",
    
  },
  {
    id: 167,
    restaurantId: 14,
    name: "Chocolate Overload Waffle",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600",
    price: 199,
    description: "Crispy waffle loaded with rich chocolate sauce and chocolate chips.",
    category: "Deserts",
    
  },
  {
    id: 168,
    restaurantId: 14,
    name: "Strawberry Waffle",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600",
    price: 189,
    description: "Freshly made waffle topped with strawberries and whipped cream.",
    category: "Deserts",
    
  },
  {
    id: 169,
    restaurantId: 14,
    name: "Nutella Waffle",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600",
    price: 219,
    description: "Warm waffle generously topped with Nutella and crushed hazelnuts.",
    category: "Deserts",
    
  },
  {
    id: 170,
    restaurantId: 14,
    name: "Vanilla Ice Cream Waffle",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600",
    price: 199,
    description: "Crispy waffle served with a scoop of creamy vanilla ice cream.",
    category: "Deserts",
    
  },

  // 15. Kolkata Rolls (Restaurant ID: 15)
  {
    id: 171,
    restaurantId: 15,
    name: "Classic Egg Roll",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 69,
    description: "Traditional Kolkata street-style roll with egg, onion, cucumber and tangy sauce.",
    category: "Rolls",
    
  },
  {
    id: 172,
    restaurantId: 15,
    name: "Chicken Kathi Roll",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 119,
    description: "Soft paratha wrapped around juicy spiced chicken, onions and chutney.",
    category: "Rolls",
    
  },
  {
    id: 173,
    restaurantId: 15,
    name: "Paneer Roll",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 99,
    description: "Indian flatbread stuffed with spicy paneer cubes and fresh vegetables.",
    category: "Rolls",
    
  },
  {
    id: 174,
    restaurantId: 15,
    name: "Double Egg Chicken Roll",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 149,
    description: "Loaded Kolkata roll with double egg, tender chicken and spicy sauces.",
    category: "Rolls",
    
  },
  {
    id: 175,
    restaurantId: 15,
    name: "Veg Spring Roll",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    price: 89,
    description: "Crispy rolls filled with seasoned cabbage, carrots and mixed vegetables.",
    category: "Rolls",
    
  },

  // 16. Dragon Palace (Restaurant ID: 16)
  {
    id: 176,
    restaurantId: 16,
    name: "Chicken Hakka Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 189,
    description: "Stir-fried noodles tossed with chicken, vegetables and Chinese sauces.",
    category: "Noodles",
    
  },
  {
    id: 177,
    restaurantId: 16,
    name: "Veg Manchurian",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    price: 159,
    description: "Crispy vegetable balls tossed in a spicy and tangy Chinese sauce.",
    category: "Gravy",
    
  },
  {
    id: 178,
    restaurantId: 16,
    name: "Chicken Chilli",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    price: 219,
    description: "Tender chicken pieces tossed with green chillies, onions and spicy sauces.",
    category: "Gravy",
    
  },
  {
    id: 179,
    restaurantId: 16,
    name: "Thai Red Curry",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
    price: 249,
    description: "Creamy Thai red curry prepared with coconut milk and fresh vegetables.",
    category: "Gravy",
    
  },
  {
    id: 180,
    restaurantId: 16,
    name: "Schezwan Fried Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
    price: 179,
    description: "Spicy fried rice tossed with vegetables and homemade Schezwan sauce.",
    category: "Rice",
    
  },
  // 17. The Sandwich Spot (Restaurant ID: 17)
  {
    id: 181,
    restaurantId: 17,
    name: "Classic Veg Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    price: 99,
    description: "Freshly prepared sandwich filled with cucumber, tomato, lettuce and cheese.",
    category: "Sandwich",
    
  },
  {
    id: 182,
    restaurantId: 17,
    name: "Grilled Cheese Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    price: 129,
    description: "Golden toasted bread filled with melted cheddar and mozzarella cheese.",
    category: "Sandwich",
    
  },
  {
    id: 183,
    restaurantId: 17,
    name: "Chicken Club Sandwich",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600",
    price: 179,
    description: "Triple-layer sandwich loaded with grilled chicken, lettuce and creamy mayonnaise.",
    category: "Sandwich",
    
  },
  {
    id: 184,
    restaurantId: 17,
    name: "Paneer Tikka Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    price: 149,
    description: "Toasted sandwich stuffed with spicy paneer tikka and crunchy vegetables.",
    category: "Sandwich",
    
  },
  {
    id: 185,
    restaurantId: 17,
    name: "Corn and Cheese Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    price: 119,
    description: "Creamy sweet corn and melted cheese stuffed between toasted bread slices.",
    category: "Sandwich",
    
  },

  // 18. Grill House (Restaurant ID: 18)
  {
    id: 186,
    restaurantId: 18,
    name: "Grilled Chicken Breast",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
    price: 299,
    description: "Juicy chicken breast grilled with herbs, garlic and black pepper.",
    category: "Tandoori",
    
  },
  {
    id: 187,
    restaurantId: 18,
    name: "BBQ Chicken Wings",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600",
    price: 249,
    description: "Smoky grilled chicken wings coated with sweet and spicy barbecue sauce.",
    category: "Wings",
    
  },
  {
    id: 188,
    restaurantId: 18,
    name: "Grilled Paneer Steak",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600",
    price: 229,
    description: "Thick paneer slices grilled with herbs and served with sautéed vegetables.",
    category: "Pure Veg",
    
  },
  {
    id: 189,
    restaurantId: 18,
    name: "Chicken Seekh Kebab",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 279,
    description: "Minced chicken mixed with aromatic spices and grilled over charcoal.",
    category: "Kebab",
    
  },
  {
    id: 190,
    restaurantId: 18,
    name: "Peri Peri Grilled Chicken",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
    price: 329,
    description: "Tender grilled chicken coated in a bold and spicy peri peri marinade.",
    category: "Tandoori",
    
  },

  // 19. Momo Magic (Restaurant ID: 19)
  {
    id: 191,
    restaurantId: 19,
    name: "Veg Steamed Momos",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    price: 99,
    description: "Soft steamed dumplings filled with seasoned cabbage, carrots and vegetables.",
    category: "Momo",
    
  },
  {
    id: 192,
    restaurantId: 19,
    name: "Chicken Steamed Momos",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    price: 129,
    description: "Juicy steamed dumplings filled with minced chicken and aromatic spices.",
    category: "Momo",
    
  },
  {
    id: 193,
    restaurantId: 19,
    name: "Chicken Fried Momos",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    price: 149,
    description: "Crispy fried dumplings stuffed with delicious chicken filling.",
    category: "Momo",
    
  },
  {
    id: 194,
    restaurantId: 19,
    name: "Paneer Momos",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    price: 119,
    description: "Soft dumplings filled with spiced paneer and fresh herbs.",
    category: "Momo",
    
  },
  {
    id: 195,
    restaurantId: 19,
    name: "Kurkure Momos",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
    price: 169,
    description: "Crunchy crispy-coated momos served with spicy red chutney.",
    category: "Momo",
    
  },

  // 20. The Healthy Bowl (Restaurant ID: 20)
  {
    id: 196,
    restaurantId: 20,
    name: "Quinoa Veg Bowl",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    price: 229,
    description: "Nutritious quinoa bowl topped with fresh vegetables and a light dressing.",
    category: "Salad",
    
  },
  {
    id: 197,
    restaurantId: 20,
    name: "Grilled Chicken Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    price: 249,
    description: "Fresh greens topped with grilled chicken, cherry tomatoes and herbs.",
    category: "Salad",
    
  },
  {
    id: 198,
    restaurantId: 20,
    name: "Mediterranean Veg Bowl",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    price: 199,
    description: "A refreshing combination of chickpeas, cucumber, tomatoes and hummus.",
    category: "Salad",
    
  },
  {
    id: 199,
    restaurantId: 20,
    name: "Avocado Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    price: 219,
    description: "Fresh avocado mixed with lettuce, cucumber, cherry tomatoes and lemon dressing.",
    category: "Salad",
    
  },
  {
    id: 200,
    restaurantId: 20,
    name: "Protein Chicken Bowl",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    price: 279,
    description: "Balanced bowl with grilled chicken, brown rice, vegetables and protein-rich toppings.",
    category: "Salad",
    
  },
  // 21. Punjabi Dhaba (Restaurant ID: 21)
  {
    id: 201,
    restaurantId: 21,
    name: "Dal Makhani",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    price: 189,
    description: "Creamy black lentils slow-cooked with butter, cream and Punjabi spices.",
    category: "Pure Veg",
    
  },
  {
    id: 202,
    restaurantId: 21,
    name: "Shahi Paneer",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
    price: 219,
    description: "Soft paneer cubes cooked in a rich, creamy tomato and cashew gravy.",
    category: "Pure Veg",
    
  },
  {
    id: 203,
    restaurantId: 21,
    name: "Amritsari Chole Kulche",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 149,
    description: "Spicy Punjabi chickpea curry served with soft and buttery kulchas.",
    category: "Pure Veg",
    
  },
  {
    id: 204,
    restaurantId: 21,
    name: "Butter Chicken",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 279,
    description: "Tender chicken cooked in a delicious buttery tomato and cream gravy.",
    category: "Non Veg",
    
  },
  {
    id: 205,
    restaurantId: 21,
    name: "Paneer Paratha",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 99,
    description: "Traditional Punjabi flatbread stuffed with spiced grated paneer.",
    category: "Pure Veg",
    
  },

  // 22. Ice Cream Factory (Restaurant ID: 22)
  {
    id: 206,
    restaurantId: 22,
    name: "Vanilla Ice Cream",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    price: 79,
    description: "Classic creamy vanilla ice cream made with rich milk and vanilla.",
    category: "Deserts",
    
  },
  {
    id: 207,
    restaurantId: 22,
    name: "Chocolate Ice Cream",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    price: 99,
    description: "Smooth chocolate ice cream packed with rich cocoa flavour.",
    category: "Deserts",
    
  },
  {
    id: 208,
    restaurantId: 22,
    name: "Strawberry Sundae",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    price: 129,
    description: "Creamy strawberry ice cream topped with strawberry sauce and fresh fruit.",
    category: "Deserts",
    
  },
  {
    id: 209,
    restaurantId: 22,
    name: "Chocolate Brownie Sundae",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    price: 159,
    description: "Warm chocolate brownie served with vanilla ice cream and chocolate sauce.",
    category: "Deserts",
    
  },
  {
    id: 210,
    restaurantId: 22,
    name: "Mango Milkshake",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
    price: 119,
    description: "Refreshing thick milkshake blended with ripe mangoes and chilled milk.",
    category: "Deserts",
    
  },

  // 23. Seafood Stories (Restaurant ID: 23)
  {
    id: 211,
    restaurantId: 23,
    name: "Fish Curry",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600",
    price: 249,
    description: "Traditional Bengali-style fish curry cooked with mustard and aromatic spices.",
    category: "Gravy",
    
  },
  {
    id: 212,
    restaurantId: 23,
    name: "Prawn Malai Curry",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600",
    price: 329,
    description: "Juicy prawns cooked in a rich and creamy coconut milk gravy.",
    category: "Gravy",
    
  },
  {
    id: 213,
    restaurantId: 23,
    name: "Fish Fry",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600",
    price: 199,
    description: "Bengali-style fish fillet marinated with spices and shallow-fried until crispy.",
    category: "Gravy",
    
  },
  {
    id: 214,
    restaurantId: 23,
    name: "Grilled Prawns",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600",
    price: 299,
    description: "Fresh prawns marinated with garlic, lemon and herbs, then grilled.",
    category: "Tandoori",
    
  },
  {
    id: 215,
    restaurantId: 23,
    name: "Fish Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
    price: 279,
    description: "Fragrant basmati rice layered with spiced fish and aromatic biryani masala.",
    category: "Biryani",
    
  },

  // 24. Chaat Street (Restaurant ID: 24)
  {
    id: 216,
    restaurantId: 24,
    name: "Pani Puri",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 49,
    description: "Crispy puris filled with spicy tangy water, potatoes and chickpeas.",
    category: "Pure Veg",
    
  },
  {
    id: 217,
    restaurantId: 24,
    name: "Papdi Chaat",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 79,
    description: "Crispy papdi topped with potatoes, yogurt, chutneys and spices.",
    category: "Pure Veg",
    
  },
  {
    id: 218,
    restaurantId: 24,
    name: "Aloo Tikki Chaat",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 69,
    description: "Crispy potato patties topped with chickpeas, yogurt and tangy chutneys.",
    category: "Pure Veg",
    
  },
  {
    id: 219,
    restaurantId: 24,
    name: "Dahi Puri",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 69,
    description: "Crunchy puris filled with potatoes, creamy yogurt and sweet chutney.",
    category: "Pure Veg",
    
  },
  {
    id: 220,
    restaurantId: 24,
    name: "Sev Puri",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 59,
    description: "Crispy puris topped with potatoes, onions, chutneys and crunchy sev.",
    category: "Pure Veg",
    
  },
  // 25. Steak & Sizzle (Restaurant ID: 25)
  {
    id: 221,
    restaurantId: 25,
    name: "Classic Grilled Steak",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600",
    price: 599,
    description: "Juicy grilled steak seasoned with black pepper, herbs and garlic.",
    category: "Tandoori",
    
  },
  {
    id: 222,
    restaurantId: 25,
    name: "Pepper Steak",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600",
    price: 649,
    description: "Tender steak topped with rich black pepper sauce and served with vegetables.",
    category: "Non Veg",
    
  },
  {
    id: 223,
    restaurantId: 25,
    name: "Grilled Chicken Steak",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600",
    price: 399,
    description: "Herb-marinated chicken breast grilled and served with sautéed vegetables.",
    category: "Tandoori",
    
  },
  {
    id: 224,
    restaurantId: 25,
    name: "BBQ Chicken Platter",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    price: 449,
    description: "Smoky barbecue chicken served with grilled vegetables and potato wedges.",
    category: "Tandoori",
    
  },
  {
    id: 225,
    restaurantId: 25,
    name: "Grilled Veg Platter",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    price: 299,
    description: "A delicious platter of grilled seasonal vegetables, mushrooms and paneer.",
    category: "Pure Veg",
    
  },

  // 26. Bengal Spice (Restaurant ID: 26)
  {
    id: 226,
    restaurantId: 26,
    name: "Bengali Fish Thali",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    price: 249,
    description: "Traditional Bengali meal served with rice, fish curry, dal and vegetables.",
    category: "Thali",
    
  },
  {
    id: 227,
    restaurantId: 26,
    name: "Shorshe Ilish",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600",
    price: 399,
    description: "Traditional hilsa fish cooked in a rich mustard seed gravy.",
    category: "Gravy",
    
  },
  {
    id: 228,
    restaurantId: 26,
    name: "Luchi Aloo Dum",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    price: 129,
    description: "Fluffy deep-fried luchis served with spicy Bengali-style potato curry.",
    category: "Pure Veg",
    
  },
  {
    id: 229,
    restaurantId: 26,
    name: "Kosha Mangsho",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 329,
    description: "Slow-cooked Bengali mutton curry prepared with caramelized onions and spices.",
    category: "Gravy",
    
  },
  {
    id: 230,
    restaurantId: 26,
    name: "Mishti Pulao",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
    price: 169,
    description: "Fragrant Bengali sweet rice prepared with ghee, cashews and raisins.",
    category: "Pure Veg",
    
  },

  // 27. Donut Delight (Restaurant ID: 27)
  {
    id: 231,
    restaurantId: 27,
    name: "Classic Glazed Donut",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    price: 69,
    description: "Soft and fluffy donut coated with a delicious sweet sugar glaze.",
    category: "Deserts",
    
  },
  {
    id: 232,
    restaurantId: 27,
    name: "Chocolate Frosted Donut",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    price: 89,
    description: "Freshly baked donut topped with smooth chocolate frosting.",
    category: "Deserts",
    
  },
  {
    id: 233,
    restaurantId: 27,
    name: "Strawberry Sprinkle Donut",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    price: 99,
    description: "Soft donut covered with strawberry icing and colourful sprinkles.",
    category: "Deserts",
    
  },
  {
    id: 234,
    restaurantId: 27,
    name: "Chocolate Filled Donut",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    price: 109,
    description: "Fluffy donut filled with rich and creamy chocolate filling.",
    category: "Deserts",
    
  },
  {
    id: 235,
    restaurantId: 27,
    name: "Vanilla Cream Donut",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    price: 99,
    description: "Delicious soft donut filled with smooth vanilla cream.",
    category: "Deserts",
    
  },

  // 28. Arabian Nights (Restaurant ID: 28)
  {
    id: 236,
    restaurantId: 28,
    name: "Chicken Shawarma Roll",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 179,
    description: "Juicy marinated chicken wrapped in flatbread with garlic sauce and fresh vegetables.",
    category: "Rolls",
    
  },
  {
    id: 237,
    restaurantId: 28,
    name: "Chicken Seekh Kebab",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: 229,
    description: "Minced chicken blended with Middle Eastern spices and grilled on skewers.",
    category: "Kebab",
    
  },
  {
    id: 238,
    restaurantId: 28,
    name: "Falafel Wrap",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    price: 149,
    description: "Crispy chickpea falafel wrapped with fresh vegetables and tahini sauce.",
    category: "Rolls",
    
  },
  {
    id: 239,
    restaurantId: 28,
    name: "Chicken Hummus Platter",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    price: 279,
    description: "Grilled chicken served with creamy hummus, pita bread and fresh salad.",
    category: "Non Veg",
    
  },
  {
    id: 240,
    restaurantId: 28,
    name: "Veg Falafel Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    price: 189,
    description: "Fresh salad topped with crispy falafel, cucumber, tomatoes and tahini dressing.",
    category: "Salad",
    
  },
  // 29. Noodle Nation (Restaurant ID: 29)
  {
    id: 241,
    restaurantId: 29,
    name: "Veg Hakka Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 149,
    description: "Classic stir-fried noodles tossed with fresh vegetables and Chinese sauces.",
    category: "Noodles",
    
  },
  {
    id: 242,
    restaurantId: 29,
    name: "Chicken Hakka Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 189,
    description: "Delicious Chinese noodles tossed with tender chicken and crunchy vegetables.",
    category: "Noodles",
    
  },
  {
    id: 243,
    restaurantId: 29,
    name: "Schezwan Veg Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 169,
    description: "Spicy noodles tossed with vegetables in homemade Schezwan sauce.",
    category: "Noodles",
    
  },
  {
    id: 244,
    restaurantId: 29,
    name: "Chilli Garlic Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 159,
    description: "Stir-fried noodles flavoured with garlic, green chillies and Chinese spices.",
    category: "Noodles",
    
  },
  {
    id: 245,
    restaurantId: 29,
    name: "Chicken Manchurian Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600",
    price: 219,
    description: "Chinese noodles served with juicy chicken Manchurian tossed in spicy sauce.",
    category: "Noodles",
    
  },

  // 30. Midnight Cravings (Restaurant ID: 30)
  {
    id: 246,
    restaurantId: 30,
    name: "Farmhouse Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    price: 299,
    description: "Loaded pizza topped with capsicum, onions, tomatoes, mushrooms and cheese.",
    category: "Pizza",
    
  },
  {
    id: 247,
    restaurantId: 30,
    name: "Chicken Pepperoni Pizza",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    price: 349,
    description: "Classic pizza topped with spicy chicken pepperoni and melted mozzarella.",
    category: "Pizza",
    
  },
  {
    id: 248,
    restaurantId: 30,
    name: "Double Cheese Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    price: 199,
    description: "Juicy burger loaded with double cheese, fresh lettuce and special sauce.",
    category: "Burger",
    
  },
  {
    id: 249,
    restaurantId: 30,
    name: "Chicken Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    price: 179,
    description: "Crispy chicken patty served with lettuce, cheese and creamy mayonnaise.",
    category: "Burger",
    
  },
  {
    id: 250,
    restaurantId: 30,
    name: "Cheese Garlic Bread",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600",
    price: 129,
    description: "Toasted garlic bread topped with melted mozzarella cheese and herbs.",
    category: "Bread",
  }
];