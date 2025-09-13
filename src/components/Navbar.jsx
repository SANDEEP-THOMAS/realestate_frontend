import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faHouse, faUser, faList } from "@fortawesome/free-solid-svg-icons";
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"));
      setEmail(sessionStorage.getItem("email"));
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.clear();
    setToken("");
    setEmail("");
    setShowMenu(false);
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Navbar Container */}
      <div className="md:flex items-center justify-between px-6 py-4 bg-gray-100 shadow-md sticky top-0 z-50">
        {/* Logo */}
        <h1 className="text-2xl text-blue-800 font-bold flex items-center">
          <FontAwesomeIcon icon={faHouse} className="mr-2" /> FindMyNest
        </h1>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-xl text-gray-700"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 text-gray-700 text-lg">
          <Link to="/add-property">
            <p className="hover:text-blue-600 transition cursor-pointer">
              Add New Listing
            </p>
          </Link>
          <HashLink
            smooth
            to="/#test"
            className="hover:text-blue-600 transition cursor-pointer"
          >
            Testimonials
          </HashLink>
          <HashLink
            smooth
            to="/#About"
            className="hover:text-blue-600 transition cursor-pointer"
          >
            About
          </HashLink>

          {token ? (
            <div className="relative">
              {/* User Icon */}
              <FontAwesomeIcon
                icon={faUser}
                className="text-blue-600 text-xl cursor-pointer"
                onClick={() => setShowMenu(!showMenu)}
              />

              {/* Dropdown */}
              {showMenu && (
                <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg py-3">
                  <p className="px-4 py-2 text-gray-700 font-medium border-b">
                    {email}
                  </p>

                  {/* My Properties Link */}
                  <Link to="/my-properties">
                    <p className="px-4 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 cursor-pointer transition">
                      <FontAwesomeIcon icon={faList} /> My Properties
                    </p>
                  </Link>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="mt-2 mx-3 px-4 py-2 w-[calc(100%-1.5rem)] bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/register">
              <button className="px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 transition flex items-center gap-2">
                <FontAwesomeIcon icon={faUser} /> Sign Up
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-100 text-gray-700 px-6 py-4 shadow-md">
          <div className="flex flex-col space-y-3 text-lg">
            <Link to="/add-property">
              <p className="hover:text-blue-600 transition cursor-pointer border-b pb-2">
                Add Property
              </p>
            </Link>
            <p className="hover:text-blue-600 transition cursor-pointer border-b pb-2">
              About
            </p>
            <p className="hover:text-blue-600 transition cursor-pointer border-b pb-2">
              Testimonials
            </p>

            {/* ✅ Conditional rendering for mobile */}
            {token ? (
              <div className="mt-4 flex flex-col items-start gap-2">
                <p className="text-gray-700 font-medium">{email}</p>

                <Link to="/my-properties" onClick={() => setIsMenuOpen(false)}>
                  <p className="hover:text-blue-600 transition cursor-pointer border-b pb-2 flex items-center gap-2">
                    <FontAwesomeIcon icon={faList} /> My Properties
                  </p>
                </Link>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded bg-red-500 text-white font-semibold hover:bg-red-600 transition w-full text-left"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/register">
                <button className="mt-4 px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 transition w-full">
                  Sign Up
                </button>
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
