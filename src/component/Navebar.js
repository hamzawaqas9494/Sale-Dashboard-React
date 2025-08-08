import "../assets/css/navebar.css";
import Vector1 from "../assets/images/Vector1.png";
import Vector2 from "../assets/images/Vector2.png";
import Vector3 from "../assets/images/Vector4.png";
import Vector4 from "../assets/images/Vector5.png";
import Vector5 from "../assets/images/Vector3.png";
import Vector6 from "../assets/images/Vector7.png";
import Vector7 from "../assets/images/Vector8.png";
import Vector8 from "../assets/images/Vector6.png";
import Vector9 from "../assets/images/Vector9.png";
import Vector10 from "../assets/images/Vector10.png";
import Vector11 from "../assets/images/Vector11.png";
import { Link, NavLink } from "react-router-dom";
export default function Navbar(props) {
  return (
    <div className={props.width1 ? "show-sidebar" : ""}>
      <aside className="sidebar" id="show-side-navigation1">
        <ul class="categories list-unstyled">
          <li class="has-dropdown hover">
            <img src={Vector1} />
            <a href="#">Dashboard</a>
          </li>
          <li class="has-dropdown link hover">
            <img src={Vector2} />
            <NavLink className="" to="/Profile">
              Profile
            </NavLink>
          </li>
          <li class="has-dropdown hover">
            <img src={Vector3} />
            <NavLink to="/Leaderboard">Leaderboard</NavLink>
          </li>
          <li class="has-dropdown hover">
            <img src={Vector4} />
            <NavLink to="/Order">Order</NavLink>
          </li>
          <li className="has-dropdown hover">
            <img src={Vector5} />
            <NavLink to="/Product">Product</NavLink>
          </li>
          <li class="has-dropdown hover">
            <img src={Vector6} />
            <NavLink to="/SalesReport">Sales Report</NavLink>
          </li>
          <li class="has-dropdown hover">
            <img src={Vector7} />
            <NavLink to="/Message">Message</NavLink>
          </li>
          <li class="has-dropdown hover">
            <img src={Vector8} />
            <NavLink to="/Settings">Settings</NavLink>
          </li>
          <li class="has-dropdown hover">
            <img src={Vector9} />
            <NavLink to="/Favourite">Favourite</NavLink>
          </li>
          <li className="has-dropdown hover">
            <img src={Vector10} />
            <NavLink to="/History">History</NavLink>
          </li>
          <li className="has-dropdown hover">
            <img src={Vector11} />
            <NavLink to="/Signout">Signout</NavLink>
          </li>
        </ul>
      </aside>
    </div>
  );
}
