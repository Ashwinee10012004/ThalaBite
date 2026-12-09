import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import AllRestaurant from './pages/RestaurantPage/AllRestaurant'
import RestaurantDetails from './pages/RestaurantDetails/RestaurantDetails'
import Footer from './components/Footer/Footer'
import PageNotFound from './pages/PageNotFound/PageNotFound'
import Cart from './pages/Cart/Cart'

const App = () => {
  return (
    <BrowserRouter basename="/ThalaBite">
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/restaurant' element={<AllRestaurant/>}/>
      <Route path='/cart' element={<Cart/>}/>
      {/* <Route path='/profile' element={</>}/> */}
      <Route path='/restaurant/:id' element={<RestaurantDetails/>}/>
      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App