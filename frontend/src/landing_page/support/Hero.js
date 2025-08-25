import React from 'react'
function Hero() {
    return ( <section className='container-fluid'>
        <div className='row p-5 mb-3 mt-5 '>
            <h3>Support portal</h3>
            <h5>Search for an answer or browse help topics to create a ticket</h5>
            <input id='input' placeholder='eg. how to i activate F&O' style={{width:"25%"}} ></input>
        </div>
        

    </section> );
}

export default Hero;
