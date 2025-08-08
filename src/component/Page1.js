import React, { useState } from "react";
import Sidebar from "./Navebar";
// import "../assets/css/main.css";
import Graphsection from "./Graphsection";
import { BrowserRouter, Link, NavLink } from "react-router-dom";
function Page1() {
  const [width, setWidth] = useState(false);
  window.addEventListener("resize", function () {
    if (window.innerWidth < 992) {
      setWidth(true);
    } else {
      setWidth(false);
    }
  });
  const Change = () => {
    setWidth(!width);
  };
  return (
    <div className="main">
      <BrowserRouter>
        <Sidebar width1={width} />
        <Graphsection name={Change} />
      </BrowserRouter>
    </div>
  );
}
export default Page1;
