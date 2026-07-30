import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";
import { TbBrandFacebook } from "react-icons/tb";
import { Link } from "react-router-dom";
import { FiPhoneCall } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="border-t py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0">
        <div>
          <h3 className="text-lg text-gray-800 mb-4">NewsLetter</h3>
          <p className="text-gray-500 mb-4">
            Be the first to hear about new products exculsive events, and online
            offers.
          </p>
          <p className="font-bold text-sm text-gray-600 mb-6">
            Sign up and get 10% off
          </p>

          <form className="flex">
            <input
              type="email"
              placeholder="Enter a Email"
              className="p-3 w-full text-sm border-l border-b border-gray-300 rounded-l-md focus: outline-none focus:ring-2 ocus:ring-gray-600 transition-all "
              required
            />
            <button
              type="submit"
              className="bg-black text-white px-6 py-3 text-sm rounded-r-md hover:bg-gray-800 transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="text-lg text-gray-800 mb-4">Shop</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex flex-col space-y-2">
              <Link to="#" className="hover:text-gray-600 transition-colors">
                Men Top Wear
              </Link>
              <Link to="#" className="hover:text-gray-600 transition-colors">
                Women Top Wear
              </Link>
              <Link to="#" className="hover:text-gray-600 transition-colors">
                Men Bottom Wear
              </Link>
              <Link to="#" className="hover:text-gray-600 transition-colors">
                Women Bottom Wear
              </Link>
            </li>
          </ul>
        </div>
        {/* Supports Link */}
        <div>
          <h3 className="text-lg text-gray-800 mb-4">Shop</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex flex-col space-y-2">
              <Link to="#" className="hover:text-gray-600 transition-colors">
                Conatct us
              </Link>
              <Link to="#" className="hover:text-gray-600 transition-colors">
                About us
              </Link>
              <Link to="#" className="hover:text-gray-600 transition-colors">
                FAQ
              </Link>
              <Link to="#" className="hover:text-gray-600 transition-colors">
                Features
              </Link>
            </li>
          </ul>
        </div>
        {/* Follow Sections */}
        <div>
          <h3 className="text-lg text-gray-800 mb-4">Follow Us</h3>
          <div className="flex items-center ">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="nooper noreferrer"
              className="hover:text-gray-700 h-10 w-10"
            >
              <TbBrandFacebook />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="nooper noreferrer"
              className="hover:text-gray-700 h-10 w-10"
            >
              <IoLogoInstagram />
            </a>
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="nooper noreferrer"
              className="hover:text-gray-700 h-10 w-10"
            >
              <RiTwitterXLine />
            </a>
          </div>
          <p className="text-gray-500">Call us</p>
          <p>
            <FiPhoneCall className="inline-block  mr-2" />
            0123-456-789
          </p>
        </div>
      </div>
      <hr className="mt-3"/>
      <div className="container mx-auto mt-2 px-4 lg:px-0 boredr-t border-gray-200 pt-6 ">
            <p className="text-gray-500 text-sm tracking-tighter text-center">ALL Right Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
