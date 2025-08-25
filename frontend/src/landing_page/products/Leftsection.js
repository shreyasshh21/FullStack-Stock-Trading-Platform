import React from "react";
function Leftsection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row p-3">
        <div className="col-6 p-4">
          <img src={imageURL}  />
        </div>
        <div className="col-6 p-5  ">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo}>tryDemo</a>
            <a href={learnMore} style={{marginLeft:"50px"}}>learnMore</a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore}style={{marginLeft:"50px"}}>
              <img src="media/images/appStoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leftsection;
