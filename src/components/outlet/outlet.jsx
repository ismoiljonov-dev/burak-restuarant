import React from 'react'
import { NavLink } from "react-router-dom";

const Outlet = () => {
    return (
        <div>


            <div className="help-tabs">
                <NavLink to="/help/terms">Terms</NavLink>
                <NavLink to="/help/faq">FAQ</NavLink>
                <NavLink to="/help/contact">Contact</NavLink>
            </div>
        </div>
    )
}

export default Outlet
