import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  Clock,
} from "lucide-react";
import { companyInfo } from "../data/mockData";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  const socialLinks = [
    { icon: Facebook, url: companyInfo.social.facebook, label: "Facebook" },
    { icon: Youtube, url: companyInfo.social.youtube, label: "Youtube" },
    { icon: Linkedin, url: companyInfo.social.linkedin, label: "Linkedin" },
    { icon: Twitter, url: companyInfo.social.twitter, label: "X-Twitter" },
    { icon: Instagram, url: companyInfo.social.instagram, label: "Instagram" },
  ];

  return (
    <div className="min-h-screen pt-[140px]">
      {/* Hero */}
      <div className="bg-[#2C2C2C] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#C89548] text-sm font-semibold tracking-widest uppercase">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-3">
            Let's Connect
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6">
              Send us Message
            </h2>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-2">
                  Message Sent Successfully!
                </h3>
                <p className="text-gray-500">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C89548] focus:ring-2 focus:ring-[#C89548]/10 transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C89548] focus:ring-2 focus:ring-[#C89548]/10 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C89548] focus:ring-2 focus:ring-[#C89548]/10 transition-all"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-5 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C89548] focus:ring-2 focus:ring-[#C89548]/10 transition-all resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#C89548] text-white font-medium rounded-full hover:bg-[#B07E35] transition-all duration-300 hover:shadow-lg"
                >
                  Submit
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-5 p-6 bg-[#F8F6F3] rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-[#C89548]/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#C89548]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C2C2C] mb-1">Phone</h4>
                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="text-gray-600 hover:text-[#C89548] transition-colors"
                  >
                    {companyInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5 p-6 bg-[#F8F6F3] rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-[#C89548]/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#C89548]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C2C2C] mb-1">Email</h4>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-gray-600 hover:text-[#C89548] transition-colors"
                  >
                    {companyInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5 p-6 bg-[#F8F6F3] rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-[#C89548]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#C89548]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C2C2C] mb-1">Address</h4>
                  <p className="text-gray-600">{companyInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-5 p-6 bg-[#F8F6F3] rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-[#C89548]/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#C89548]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C2C2C] mb-1">Business Hours</h4>
                  <p className="text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-500 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold text-[#2C2C2C] mb-4">
                Follow us @bhagyalaxmistone
              </h4>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-[#2C2C2C] flex items-center justify-center hover:bg-[#C89548] transition-all duration-300 group"
                    title={label}
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-lg h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.5!2d75.6390!3d25.1800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f85ed3e5f2f2d%3A0x0!2sBudhpura%2C%20Kota%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bhagyalaxmi Stone Location"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
