import "../assets/css/navebar.css";
import Graph2 from "../component/Graph2";
import Graph3 from "../component/Graph3";
import Graph4 from "../component/Graph4";
import Bar from "../component/Progressbar";
import React, { useState, useEffect, PureComponent } from "react";
import Logo from "../assets/images/Profile.png";
import Card from "../component/Card";
import Notification from "../assets/images/Dropdown.png";
import { FaBars, FaSearch } from "react-icons/fa";
export default function Navbar(props) {
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const [width, setWidth] = useState(false);
  window.addEventListener("resize", function () {
    if (window.innerWidth < 1000) {
      setWidth(true);
    } else {
      setWidth(false);
    }
  });
  return (
    <section id="wrapper" className={width ? "wrapper" : ""}>
      <nav class="navbar navbar-expand-lg ">
        <div class="navbar-header  ">
          <div class=" searchbar">
            <div className="serachicon">
              <FaSearch />
            </div>
            <input
              className="form-control"
              type="text"
              placeholder="Search here..."
              aria-label="Search"
            ></input>
          </div>
          <div className="space">
            <ul className="ul">
              <li class="nav-item none notif">
                <a className="nav-link" href="#">
                  <img className="notification" src={Notification}></img>
                </a>
              </li>
              <li className="none notif1">
                <img className="logo" src={Logo}></img>
              </li>
              <li className="bar1">
                <FaBars onClick={props.name} className="bar" />
              </li>
              <li
                className={
                  isNavExpanded ? "navigation-menu expanded" : "navigation-menu"
                }
              >
                <a
                  onClick={() => {
                    setIsNavExpanded(!isNavExpanded);
                  }}
                  className="nav-link dropdown-toggle mt-3 user"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                ></a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li>
                    <a className="dropdown-item" href="#">
                      My account
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      My inbox
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Help
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider"></hr>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Log out
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <Card />
      <div className="graph2">
        <div className="row">
          <div className="col-12 col-md-8">
            <div className="grph2-right">
              <h2 className="product">Top Products</h2>
              <Bar />
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="grph2-right">
              <h1 className="graph--2">Customer Fulfilment</h1>
              <Graph3 />
              <div className="Graph3-data">
                <div className="inner">
                  <div className="Graph3-right">
                    <div className="dot3"></div>
                    <h1>Last Month</h1>
                  </div>
                  <h1 className="inner">$4,087</h1>
                </div>
                <div className="inner">
                  <div className="Graph3-left">
                    <div className="dot4"></div>
                    <h1>This Month</h1>
                  </div>
                  <h1 className="inner">$5,506</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="graph3">
        <div className="row">
          <div className="col-12 col-md-4">
            <div className="grph2-right">
              <h2>Earnings</h2>
              <h3>Total Expense</h3>
              <h1>$6078.76</h1>
              <p>Profit is 48% More than last Month</p>
              <Graph4 />
            </div>
          </div>
          <div className="col-12 col-md-8">
            <div className="grph2-right">
              <div className="graph2-data">
                <div className="vistor">
                  <h1>Visitor Insights</h1>
                </div>
                <div className="dottt">
                  <div className="doot"></div>
                  <h1>New Visitors</h1>
                </div>
              </div>
              <Graph2 />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
