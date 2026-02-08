import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin, Twitter, ArrowRight, Send } from "lucide-react";
import { companyInfo, categories } from "../../data/mockData";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#1A1A1A] text-gray-300">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-gray-400 text-sm">
                Get the latest updates on new stone collections and offers.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full md:w-72 px-5 py-3 bg-[#2A2A2A] border border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-[#C89548] transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#C89548] text-white rounded-full hover:bg-[#B07E35] transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C89548] to-[#A67832] flex items-center justify-center">
                <span className="text-white font-bold text-sm">BL</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white leading-tight">
                  BHAGYA<span className="text-[#C89548]"> LAXMI</span>
                </h2>
                <p className="text-[10px] text-gray-500 tracking-[0.2em] uppercase">Stone</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Bhagyalaxmi Stone is a trusted name in the natural stone supply
              industry, known for delivering the perfect blend of quality,
              durability, and design.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, url: companyInfo.social.facebook },
                { icon: Instagram, url: companyInfo.social.instagram },
                { icon: Youtube, url: companyInfo.social.youtube },
                { icon: Linkedin, url: companyInfo.social.linkedin },
                { icon: Twitter, url: companyInfo.social.twitter },
              ].map(({ icon: Icon, url }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center hover:bg-[#C89548] transition-all duration-300 group"
                >
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Shop", "About", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                    className="text-sm text-gray-400 hover:text-[#C89548] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Categories</h3>
            <ul className="space-y-3">
              {categories.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="text-sm text-gray-400 hover:text-[#C89548] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C89548] mt-0.5 shrink-0" />
                <p className="text-sm text-gray-400">{companyInfo.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C89548] shrink-0" />
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="text-sm text-gray-400 hover:text-[#C89548] transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C89548] shrink-0" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-sm text-gray-400 hover:text-[#C89548] transition-colors"
                >
                  {companyInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Bhagyalaxmi Stone. All Rights Reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600">DIC Certified</span>
              <span className="text-gray-700">|</span>
              <span className="text-xs text-gray-600">IEC Authorized</span>
              <span className="text-gray-700">|</span>
              <span className="text-xs text-gray-600">Govt. of India Registered</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
