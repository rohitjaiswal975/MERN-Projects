import { Link } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiBars3BottomRight,
} from "react-icons/hi2";
import Searchbar from "./Searchbar";
import CartDrawer from "../Layout/CartDrawer";
import { useState } from "react";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const toggleNavDrawer = () => {
    setNavDrawerOpen(!navDrawerOpen);
  };
  const toggleCartDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };
  return (
    <>
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Left - Logo */}
        <div className="">
          <Link to="/" className="text-2xl font-semiblod">
            Rabbit
          </Link>
        </div>
        {/* Center - Navigations Links */}
        <div className="hidden md:flex space-x-6">
          <Link
            to="#"
            className="text-gray-300 hover:text-black text-sm font-extrabold uppercase"
          >
            Men
          </Link>
          <Link
            to="#"
            className="text-gray-300 hover:text-black text-sm font-extrabold uppercase"
          >
            Women
          </Link>
          <Link
            to="#"
            className="text-gray-300 hover:text-black text-sm font-extrabold uppercase"
          >
            Top Wear
          </Link>
          <Link
            to="#"
            className="text-gray-300 hover:text-black text-sm font-extrabold uppercase"
          >
            Bottom Wear
          </Link>
        </div>
        {/* Right - Icocns  */}
        <div className="flex items-center space-x-4">
          <Link to="/profile" className="hover:text-black">
            <HiOutlineUser className="h-6 w-6 text-gray-700" />
          </Link>
          <button
            onClick={toggleCartDrawer}
            className="relative hover:text-black"
          >
            <HiOutlineShoppingBag className="h-6 w-6 text-gray-700" />
            <span className="absolute -top-1 bg-red-500 text-white text-xs rounded-full px-2 py-0.5 ">
              4
            </span>
          </button>
          {/* Serach Icons */}
          <div className="overflow-hidden">
            <Searchbar />
          </div>
          
          <button onClick={toggleNavDrawer} className="md:hidden">
            <HiBars3BottomRight className="h-6 w-6 text-gray-600" />
          </button>
        </div>
      </nav>

      <CartDrawer toggleCartDrawer={toggleCartDrawer} drawerOpen={drawerOpen} />

      {/* Moblie Navigations  */}
      <div className={`fixed top-0 `}>
        
      </div>
    </>
  );
};

export default Navbar;
