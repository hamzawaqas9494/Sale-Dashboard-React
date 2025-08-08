import React from "react";
import Graph1 from "../component/Graph1";
import "../assets/css/card.css";
import Logo1 from "../assets/images/vacter1.png";
import Logo2 from "../assets/images/vacter2.png";
import Logo3 from "../assets/images/vacter3.png";
import Logo4 from "../assets/images/vacter4.png";
function Card() {
  return (
    <div className="card">
      <div className="row">
        <div className="col-12 col-md-8">
          <div className="card-section">
            <h1>Today’s Sales</h1>
            <h2>Sales Summary</h2>
            <div class="card-box-1">
              <div class="card-box p-3">
                <img className="logo" src={Logo1}></img>
                <div className="card-data">
                  <h1>$5k</h1>
                  <h6>Total Sales</h6>
                  <span className="span1">+10% from yesterday</span>
                </div>
              </div>
              <div class="card-box p-3">
                <img className="logo" src={Logo2}></img>

                <div className="card-data">
                  <h1>500</h1>
                  <h6>Total Order</h6>
                  <span className="span2">+8% from yesterday</span>
                </div>
              </div>
              <div class="card-box p-3">
                <img className="logo" src={Logo3}></img>
                <div className="card-data">
                  <h1>9</h1>
                  <h6>Product Sold</h6>
                  <span className="span3">+2% from yesterday</span>
                </div>
              </div>
              <div class="card-box p-3">
                <img className="logo" src={Logo4}></img>
                <div className="card-data">
                  <h1>12</h1>
                  <h6>New Customer</h6>
                  <span className="span4">+3% from yesterday</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card-section2">
            <div className="card-section">
              <div className="graph1">
                <h1>Level</h1>
                <Graph1 />
                <div className="graph1-data">
                  <div className="graph1-right">
                    <div className="dot1"></div>
                    <h1>Volume</h1>
                  </div>
                  <div className="graph1-left">
                    <div className="dot2"></div>
                    <h1>Service</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Card;
