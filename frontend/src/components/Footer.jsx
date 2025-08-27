import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1f1f1f] text-[#F7F7F7] py-8">
      <div className="container mx-auto px-4">
        <div className="flex gap-8 text-center p-3 flex-col lg:flex-row justify-evenly">
          {/* College Info */}
          <div>
            <h2 className="text-2xl font-bold text-[#FFB22C]">SSBAM</h2>
            <p className="mt-2 text-gray-400">
              Shri Sai Baba Aadarsh Mahavidyalaya Ambikapur,
              <br />A Post Graduate College
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-[#FFB22C]">
              Quick Links
            </h3>
            <ul className="mt-2 space-y-2">
              <li>
                <a
                  href="/alumni"
                  className="text-gray-300 hover:text-[#FFB22C] transition"
                >
                  Alumni List
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  className="text-gray-300 hover:text-[#FFB22C] transition"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/chat"
                  className="text-gray-300 hover:text-[#FFB22C] transition"
                >
                  Chat
                </a>
              </li>
              <li>
                <a
                  href="http://ssbam.co.in/"
                  target="_blank"
                  className="text-gray-300 hover:text-[#FFB22C] transition"
                >
                  ssbam.co.in
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-semibold text-[#FFB22C]">Follow Us</h3>
            <div className="flex justify-center md:justify-start mt-3 space-x-4">
              <a
                href="https://www.facebook.com/ssbam.co.in"
                className="text-gray-300 hover:text-[#FFB22C] transition text-lg"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://x.com/NssSsbam?t=jOe9ZvebWkrPyTL8QvCFSQ&s=09&mx=2"
                className="text-gray-300 hover:text-[#FFB22C] transition text-lg"
              >
                <FaTwitter />
              </a>

              <a
                href="https://www.youtube.com/c/ShriSaiBabaAadarshMahavidyalayaAmbikapur"
                className="text-gray-300 hover:text-[#FFB22C] transition text-lg"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#854836] mt-6 pt-4 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} SSBAM College | All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
