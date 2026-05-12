

import React from 'react'
import { Routes, Route,Navigate } from 'react-router-dom'


import './App.css'
import Login from "./stores/pages/Login";
import Signup from './stores/pages/Signup';
import LandingPage from './stores/pages/LandingPage'
import Kitchen from './stores/components/Kitchen'
import MobilePage from './stores/pages/MobilePage'
import CompPage from './stores/pages/CompPage'
import WatchPage from './stores/pages/WatchPage'
import MenPage from './stores/pages/MenPage'
import WomanPage from './stores/pages/WomanPage'
import FurniturePage from './stores/pages/FurniturePage'
import AcPage from './stores/pages/AcPage'
import KitchenPage from './stores/pages/KitchenPage'
import BookPage from './stores/pages/BookPage'



import MobileSingle from './stores/singles/MobileSingle'
import UserCart from './stores/UserCart'
import UserWishlist from './stores/UserWishlist'
import FridgePage from './stores/pages/FridgePage'
import ComputerSingle from './stores/singles/ComputerSingle'
import FurnitureSingle from './stores/singles/FurnitureSingle'
import KitchenSingle from './stores/singles/KitchenSingle'
import AcSingle from './stores/singles/AcSingle'
import MenSingle from './stores/singles/MenSingle'
import WatchSingle from './stores/singles/WatchSingle'
import WomanSingle from './stores/singles/WomanSingle'
import FridgeSingle from './stores/singles/FridgeSingle'
import SpeakerPage from './stores/pages/SpeakerPage'
import TvPage from './stores/pages/TvPage'
import BooksSingle from './stores/singles/BooksSingle'
import SpeakerSingle from './stores/singles/SpeakerSingle'
import TvSingle from './stores/singles/TvSingle'
import SearchPage from './stores/pages/SearchPage'
import Checkout from './stores/pages/Checkout'
import OrderHistory from './stores/pages/OrderHistory'


const App = () => {
  return (
    <div>
      <Routes>
         <Route path="/login" element={<Login />} />
        
        <Route path="/signup" element={<Signup />} />
         <Route path="/emart" element={<LandingPage />} />

      <Route path='/' element={<Navigate to="/login" />} />
        <Route path= '/kitchen' element = {<KitchenPage />} />
        <Route path='/mobiles' element= {<MobilePage />} />
        <Route path='/computers' element= {<CompPage />} />
        <Route path='/watch' element= {<WatchPage />} />
        <Route path='/fridge' element={<FridgePage />} />
        <Route path='/men' element= {<MenPage />} /> 
        <Route path='/woman' element= {<WomanPage />} />             
        <Route path='/furniture' element= {<FurniturePage />} />             
        <Route path='/ac' element= {<AcPage />} /> 
        <Route path='/books'   element={<BookPage/>} />
        <Route path='/speaker' element={<SpeakerPage/>}/>
        <Route path='/tv'  element={<TvPage/>}/>
        <Route path='/search' element={<SearchPage/>}/>
       


         <Route path='/mobiles/:id' element = {<MobileSingle />} />
      <Route path='/cart' element = {<UserCart />} />
      <Route path='/wishlist' element = {<UserWishlist />} />
      <Route path='/ac/:id' element = {<AcSingle />} />
      <Route path='/computers/:id' element = {<ComputerSingle />} />
      <Route path='/furniture/:id' element = {<FurnitureSingle />} />
      <Route path='/kitchen/:id' element = {<KitchenSingle />} />
      <Route path='/men/:id' element = {<MenSingle />} />
      <Route path='/watch/:id' element = {<WatchSingle />} />
      <Route path='/woman/:id' element = {<WomanSingle />} />
      <Route path='/fridge/:id' element = {<FridgeSingle />} />
      <Route path='/books/:id'  element = {<BooksSingle/>}/>
      <Route path='/speaker/:id' element={<SpeakerSingle/>}/>
      <Route path='/tv/:id' element={<TvSingle/>}/>
      <Route path='/checkout' element={<Checkout/>}/>
      <Route path='/orders' element={<OrderHistory/>}/>
      </Routes>
    </div>
  )
}

export default App