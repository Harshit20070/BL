import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  Shield,
  Truck,
  Package,
  Headphones,
  Award,
  ChevronDown,
  ChevronUp,
  Users,
  Target,
  Gem,
} from "lucide-react";
import {
  teamMembers,
  whatMakesUsDifferent,
  serviceFeatures,
  faqs,
} from "../data/mockData";

const iconMap = {
  Shield: Shield,
  Truck: Truck,
  Package: Package,
  Headphones: Headphones,
};

const About = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [countersVisible, setCountersVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCountersVisible(true);
      },
      { threshold: 0.3 }
    );
    if (counterRef.current) observer.observe(counterRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen pt-[140px]">
      {/* Hero */}
      <div className="bg-[#2C2C2C] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[#C89548] text-sm font-semibold tracking-widest uppercase">
            About Us
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-3">
            We are Passionate
            <br />
            About Our Work
          </h1>
        </div>
      </div>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mb-6">
                Bhagyalaxmi Stone – Nature's Strength, Crafted to Perfection
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong>Bhagyalaxmi Stone</strong> is a trusted name in the
                natural stone supply industry, known for delivering the perfect
                blend of <strong>quality, durability, and design</strong>. We
                provide our customers with{" "}
                <strong>premium-quality natural stones</strong> that add a royal
                charm and long-lasting elegance to every space.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our mission is to bring you the{" "}
                <strong>
                  finest stones directly sourced from the best quarries in India
                </strong>
                , with no compromise on standards. Whether you are looking for
                stones for{" "}
                <strong>
                  home interiors, commercial projects, or large-scale
                  construction
                </strong>
                , Bhagyalaxmi Stone is your{" "}
                <strong>one-stop solution</strong> for excellence in natural
                stone.
              </p>

              <h3 className="text-xl font-bold text-[#2C2C2C] mb-4">
                What Makes Us Different?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {whatMakesUsDifferent.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#C89548] shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400&q=80"
                    alt="Natural stone interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-[#C89548] rounded-2xl p-6 text-white text-center">
                  <Users className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-2xl font-bold">500+</p>
                  <p className="text-white/80 text-sm">Happy Clients</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-[#2C2C2C] rounded-2xl p-6 text-white text-center">
                  <Target className="w-8 h-8 mx-auto mb-2 text-[#C89548]" />
                  <p className="text-2xl font-bold">10+</p>
                  <p className="text-gray-400 text-sm">Years Experience</p>
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80"
                    alt="Stone quarry"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-16 bg-[#F8F6F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceFeatures.map((feature, i) => {
              const Icon = iconMap[feature.icon];
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#C89548]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#C89548]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] text-sm">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#C89548] text-sm font-semibold tracking-widest uppercase">
              Our Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mt-3">
              Meet Our Team
            </h2>
            <div className="w-16 h-1 bg-[#C89548] mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-20">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <div className="relative">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-4 left-6 right-6 bg-[#C89548] text-white px-6 py-4 rounded-xl shadow-lg">
                      <h3 className="font-bold text-lg">{member.name}</h3>
                      <p className="text-white/80 text-sm">{member.role}</p>
                    </div>
                  </div>
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <h3 className="text-2xl font-bold text-[#2C2C2C] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-[#C89548] font-medium mb-6">
                    {member.role}
                  </p>
                  {member.bio.split("\n\n").map((paragraph, j) => (
                    <p
                      key={j}
                      className="text-gray-600 leading-relaxed mb-4"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification */}
      <section
        ref={counterRef}
        className="py-20 bg-[#2C2C2C] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Award className="w-12 h-12 text-[#C89548] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Certified & Verified by Government of India
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Bhagyalaxmi Stone is a government-registered enterprise, certified
              by the District Industries Centre (DIC), Rajasthan, and authorized
              with an Import–Export Code (IEC).
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 max-w-md mx-auto">
            <div className="text-center">
              <p
                className={`text-5xl font-bold text-[#C89548] transition-all duration-1000 ${
                  countersVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                98%
              </p>
              <p className="text-gray-400 mt-2">Customer Satisfaction</p>
            </div>
            <div className="text-center">
              <p
                className={`text-5xl font-bold text-[#C89548] transition-all duration-1000 delay-200 ${
                  countersVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                103K
              </p>
              <p className="text-gray-400 mt-2">Stone Sold</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#F8F6F3]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#C89548] text-sm font-semibold tracking-widest uppercase">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mt-3">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-1 bg-[#C89548] mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-[#2C2C2C] text-[15px] pr-4">
                    {faq.question}
                  </span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-[#C89548] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === i ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
