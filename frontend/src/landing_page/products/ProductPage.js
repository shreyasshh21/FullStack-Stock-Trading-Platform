import React from 'react'
import Brokerage from './../pricing/Brokerage';
import Hero from './Hero';
import OpenAccount from '../OpenAccount';
import Leftsection from './Leftsection';
import Rightsection from './Rightsection';
import Universe from './Universe';
function ProductPage() {
    return (<>
    <Hero/>
    <Leftsection 
    imageURL="media/images/kite.png"
    productName="Kite"
     productDescription="Our ultra-fast flagship trading platform with streaming market datam advanced charts, an elegant UI,and more. Enjoy the kite experience seamlessly on your Android and iOS devices"
     tryDemo=""
     learnMore=""
     googlePlay=""
     appStore=""/>
     <Rightsection
     imageURL="media/images/console.png"
    productName="Console"
     productDescription="The centra dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisation"
     learnMore=""/>
     <Leftsection 
    imageURL="media/images/coin.png"
    productName="Coin"
     productDescription="Buy direct mutual funds online, comission-free, delivered directly to your Demat account.Enjoy the investment experience on your Andriod and iOS devices."
     tryDemo=""
     learnMore=""
     googlePlay=""
     appStore=""/>
     <Rightsection
     imageURL="media/images/kiteconnect.png"
     productName="Kite connect API"
     productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you re a startup, build your investment app and showcase it to our clientbase."
     learnMore=""/>
     <Leftsection 
    imageURL="media/images/varsity.png"
     productName="Varsity mobile"
     productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
     tryDemo=""
     learnMore=""
     googlePlay=""
     appStore=""/>
    <p className='text-center'>Want to know more about our technology stack? Check out the Zerodha.tech blog</p>
    <Universe
    /></> );
}

export default ProductPage;