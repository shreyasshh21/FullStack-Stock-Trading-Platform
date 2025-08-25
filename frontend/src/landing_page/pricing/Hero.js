import React from 'react'
function Hero() {
    return ( <div className='container'>
        <div className='row p-5 mt-5 border-bottom text-center'>
            <h1>Pricing</h1>
            <h3 className='text-muted mt-3 fs-5'>Free equity investments and flat $20 intraday and F&O trades</h3>
        </div>
        <div className='row p-5 mt-5 text-center'>
            <div className='col-4 p-5'>
                <img src='media/images/pricingEquity.svg'></img>
                <h1>Free equity delivery</h1>
                <p className=''>All equity delivery investements (NSE, BSE),are absolutely free</p>
            </div>
            <div className='col-4 p-5'>
                <img src='media/images/intradayTrades.svg'></img>
                <h1>Intraday and F&O trades</h1>
                <p className=''>Flat Rs 20 or 0.03%(whichever is lower) per executed order on intraday trades across equity ,currency ,and commodity trades</p></div>
            <div className='col-4 p-5'>
                <img src='media/images/pricingEquity.svg'></img>
                <h1>Free and direct MF</h1>
                <p className=''>All direct mutual fund investments are absolutely free zero comission</p></div>
        </div>
    </div> );
}

export default Hero;