import React from "react";
function Rightsection({productName,productDescription,imageURL,learnMore
    
}) {
  return (
    <div className="container">
      <div className="row p-3">
        <div className="col-6 mt-5 p-5">
          <h1 className="mt-5 p-2">{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={learnMore} >
              learnMore
            </a>
          </div>
        </div>
        <div className="col-6 ">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default Rightsection;
