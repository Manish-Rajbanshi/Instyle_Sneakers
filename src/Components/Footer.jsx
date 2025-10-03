import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-500 text-white pb-12">
      {/* Top Section */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-8 py-10 border-b-2 border-gray-600">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4">About Us</h3>
          <ul className="space-y-2">
            <li>
              <a href="##" className="hover:text-gray-300">
                Company
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-gray-300">
                Teams
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-gray-300">
                Information
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-gray-300">
                Careers
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-center space-x-2">
              <FaMapMarkerAlt />
              <span>Biratnagar-12, Morang</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaEnvelope />
              <span>instyle_sneaker@gmail.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaPhone />
              <span>9819309044</span>
            </li>
          </ul>
        </div>

        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Instyle Sneakers</h3>
          <p className="text-gray-200">
            Independent Since 2025, Instyle Sneaker delivers top-quality,
            stylish sneakers nationwide at affordable prices, setting a new
            standard in footwear fashion.
          </p>
          <div className="flex space-x-4 mt-4">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook className="text-xl cursor-pointer hover:text-gray-400" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram className="text-xl cursor-pointer hover:text-gray-400" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter className="text-xl cursor-pointer hover:text-gray-400" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube className="text-xl cursor-pointer hover:text-gray-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center py-4">
        <p className="text-sm">
          Copyright © <span className="date">{new Date().getFullYear()}</span>{" "}
          All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
