import React from "react";
function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-top">
        <div className="col-8 p-1">
          <a href="" style={{textDecoration:"none"}}>
            <h4>Brokerage calculator</h4></a>
            <ul style={{lineHeight:"2.2", textAlign:"left"}} className="text-muted">
                <li>Call & Trade and RMS auto-squareoff: Additional charges of 50 + GST per order. </li>
                <li>Digital contract nøtes will be sent via e-mail. Physical copies of contract notes,</li>
                <li> if required, shall be charged 20 per contract note. Courier charges apply. </li>
                <li> For NRI account (non-PIS), 0.5% or 100 per executed order for equity (whichever is lower). </li>
                <li>For NRI account (PIS), 0.5% or 200 per executed order for equity (whichever is lower). </li>
                <li>If the account is in debit balance, </li>
                <li> any order placed will be charged 40 per executed order instead of 20 per executed order.</li>
            </ul>
        </div>
        <div className="col-4 p-5">
        <a href="" style={{textDecoration:"none"}}>
            <h4>List of Charges</h4>
        </a></div>
      </div>
    </div>
  );
}

export default Brokerage;
