import { NavLink } from "react-router-dom";
import logo from "./uzum.svg";

const Header = () => {
  return (
    <div>
      <header className="bg-white  px-20 py-4">
        <div className="flex items-center justify-between gap-5 max-w-7xl mx-auto">
          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-purple-600 hover:text-purple-800"
          >
            <img src={logo} alt="" />
          </NavLink>

          {/* Catalog */}
          <NavLink
            to="/catalog"
            className="text-gray-700 hover:text-purple-600 font-medium"
          >
            Katalog
          </NavLink>

          {/* Search */}
          <div className="flex-1 max-w-lg">
            <input
              type="search"
              placeholder="Qidirish..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Login */}
          <NavLink
            to="/login"
            className="text-gray-700 hover:text-purple-600 font-medium"
          >
            Kirish
          </NavLink>

          {/* Wishlist */}
          <NavLink
            to="/wishlist"
            className="text-gray-700 hover:text-purple-600 font-medium"
          >
            Wishlist
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/cart"
            className="text-gray-700 hover:text-purple-600 font-medium"
          >
            Cart
          </NavLink>
        </div>
      </header>{" "}
    </div>
  );
};

export default Header;
