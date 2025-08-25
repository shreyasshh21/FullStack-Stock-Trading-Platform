import React from 'react'
function Universe({imageURL}) {
    return ( <div className="container">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>Extend your trading and investment experience even further with our partner platforms</p>
        <div className="col-4 p-3 mt-4">
            <img src="media/images/smallcaselogo.png"></img>
            <p className='text-small text-muted'>Thematic investment platform</p>
          
        </div>
        <div className="col-4 p-3 mt-4">
            <img src="media/images/streakLogo.png" style={{width:"40%"}}></img>
            <p className='text-small text-muted'>Algo & strategy platform</p>
         
        </div>
        <div className="col-4 p-3 mt-4">
            <img src="media/images/sensibullLogo.svg" style={{width:"50%"}}></img>
            <p className='text-small text-muted mt-3'>Options trading platform</p>
         
        </div>
        <div className="col-4 p-3 mt-4">
            <img src="media/images/zerodhaFundhouse.png" style={{width:"50%"}}></img>
            <p className='text-small text-muted'>Asset management</p>
          
        </div>
        <div className="col-4 p-3 mt-4">
            <img src="media/images/goldenpiLogo.png"></img>
            <p className='text-small text-muted'>Bond trading platform</p>
         
        </div>
        <div className="col-4 p-3 mt-4">
            <img src="media/images/dittoLogo.png" style={{width:"35%"}}></img>
            <p className='text-small text-muted'>Insurance</p>
         
        </div>
        <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%",margin:"0 auto "}}>Signup Now</button>
      </div>
    </div> );
}

export default Universe;