import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      
      <div className="flex flex-col md:flex-row justify-between max-w-7xl  mx-auto ">
        
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-4">About Us</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/company">Our Company</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/buy">Buy Properties</Link></li>
            <li><Link to="/rent">Rent Properties</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/support">Support</Link></li>
          </ul>
        </div>

        
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <Link to="https://facebook.com"><Facebook size={20} /></Link>
            <Link to="https://twitter.com"><Twitter size={20} /></Link>
            <Link to="https://instagram.com"><Instagram size={20} /></Link>
            <Link to="https://linkedin.com"><Linkedin size={20} /></Link>
          </div>
        </div>

        
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-4">
            Subscribe to Our Newsletter
          </h3>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 rounded-l bg-gray-800 text-white border border-gray-700 focus:outline-none"
            />
            <button className="bg-blue-600 px-4 py-2 rounded-r hover:bg-blue-700">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      
      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between text-sm text-gray-400 max-w-6xl mx-auto">
        <p>© 2026 NairobiNest. All Rights Reserved.</p>
        <p>
          <Link to="/privacy">Privacy Policy</Link>
          <span className="mx-2">|</span>
          <Link to="/terms">Terms of Service</Link>
        </p>
      </div>
    </footer>
  );
}
