import Navbar from "../components/header/navbar";
import Footer from "../components/footer/footer";
import HelpTabs from "../components/help/HelpTabs";
import { Outlet, Navigate } from "react-router-dom";
import "../components/help/helpLayout.css";

const Help = () => {
  return (
    <div>
      <Navbar />

      <div className="help-layout">
        <div className="help-layout-inner">
          <HelpTabs />
          <div className="help-content-panel">
            <Outlet />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export const HelpIndexRedirect = () => <Navigate to="/help/faq" replace />;

export default Help;
