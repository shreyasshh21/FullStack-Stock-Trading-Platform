import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes,Route} from 'react-router-dom';
import './index.css';
import Homepage from './landing_page/home/Homepage';
import './index.css'
import Signup from './landing_page/signup/signup';
import Aboutpage from './landing_page/about/Aboutpage';
import Pricingpage from './landing_page/pricing/Pricingpage';
import Supportpage from './landing_page/support/Supportpage';
import ProductPage from './landing_page/products/ProductPage';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import Notfound from './landing_page/notfound';
import reactToastify from 'react';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>

  <Navbar/>
    <Routes>
    

      <Route path='/' element={<Homepage/>}></Route>
       <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/about' element={<Aboutpage/>}></Route>
      <Route path='/product' element={<ProductPage/>}></Route>
      <Route path='/pricing' element={<Pricingpage/>}></Route>
      <Route path='/support' element={<Supportpage/>}></Route>
      <Route path='*' element={<Notfound/>}></Route>
    </Routes><Footer/>
  </BrowserRouter>
);



