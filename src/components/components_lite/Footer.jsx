import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Section */}
        <p className="text-gray-600 text-sm text-center md:text-left">
          © 2024 <span className="font-semibold">StandoutStudioz</span>. All rights reserved.
        </p>

        {/* Center / Powered by */}
        <p className="text-gray-600 text-sm text-center">
          Powered by{" "}
          <a
            href="https://github.com/Abdul-rehman-rgb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:underline"
          >
            Abdul Rehman
          </a>
        </p>

        {/* Right Section / Links */}
        <div className="flex gap-4 text-sm">
          <Link
            to="/PrivacyPolicy"
            className="text-gray-600 hover:text-purple-600 hover:underline transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="text-gray-400">|</span>
          <Link
            to="/TermsofService"
            className="text-gray-600 hover:text-purple-600 hover:underline transition-colors"
          >
            Terms of Service
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;