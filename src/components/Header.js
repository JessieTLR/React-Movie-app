import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="Header-container">
      <div className="navigation">
        <ul>
          <NavLink
            to="/"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            <li>Accueil</li>
          </NavLink>
          <NavLink
            to="/favorites"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            <li>Favoris</li>
          </NavLink>
        </ul>
      </div>
      <div className="Logo">
        <h1>React Moovies</h1>
      </div>
    </div>
  );
};

export default Header;
