import { NavLink } from "react-router-dom";
import "./helpLayout.css";

const HelpTabs = () => {
  return (
    <div className="help-tabs">
      <NavLink
        to="/help/terms"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        TERMS
      </NavLink>
      <NavLink
        to="/help/faq"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        FAQ
      </NavLink>
      <NavLink
        to="/help/contact"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        CONTACT
      </NavLink>
    </div>
  );
};

export default HelpTabs;
