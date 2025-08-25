import React from 'react'
function Education() {
    return ( <div className='container p-5'>
        <div className='row'>
            <div className='col'>
                <img src='media/images/education.svg' style={{width:"70%"}}></img>
            </div>
            <div className='col'>
                <h1 className='fs-2 mb-3'>Free and open market education</h1>
                <p>Varsity, the largest online stock market education book in the world <br></br>covering everything from the basics to advanced trading </p>
                <a href='' className='mb-5' style={{textDecoration:"none"}}>versity</a>

                <p className='mt-3'> TradingQ&A, the most active trading and investment community in <br></br>Inida for all your market related queries</p>
                <a href='' className='' style={{textDecoration:"none"}}>TradingQ&A</a>
            </div>
        </div>
    </div> );
}

export default Education;