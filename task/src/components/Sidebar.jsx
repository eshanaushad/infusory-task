import React from 'react'
import { Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';


function Sidebar() {
    return (
        <div
      className="bg-dark text-white p-3 vh-100"
      style={{ width: "250px" }}
    >
      <h4 className="text-center mb-4">
        Admin Dashboard
      </h4>

      <NavLink
        to="/"
        className="btn btn-outline-light w-100 mb-3"
      >
        Upload Models
      </NavLink>

      <NavLink
        to="/view-models"
        className="btn btn-outline-light w-100"
      >
        All Models
      </NavLink>
    </div>

    )
}

export default Sidebar