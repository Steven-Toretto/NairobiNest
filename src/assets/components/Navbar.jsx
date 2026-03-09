import { Link } from "react-router-dom";
import logo from "../../../public/images/Copilot_20260307_132419.png"
export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-4 py-0 flex justify-between items-center sticky top-0 z-50">
      
      <Link to="/" className="flex items-center ">
        <img
          src={logo}
          alt="NN Logo"
          className="h-auto w-30 object-contain"
        />
        <span className="font-bold text-2xl leading-none">NairobiNest</span>
      </Link>

      <div className="space-x-6 hidden md:flex">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/properties/1" className="hover:text-gray-200">Properties</Link>
        <Link to="/about" className="hover:text-gray-200">About</Link>
      </div>

      <div className="space-x-4">
        <Link
          to="/login"
          className="px-3 py-1 bg-white text-blue-600 rounded cursor-pointer hover:bg-gray-100"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-3 py-1 bg-white text-blue-600 rounded cursor-pointer hover:bg-gray-100"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}
