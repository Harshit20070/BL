import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Truck,
  Package,
  Headphones,
  Star,
  ChevronLeft,
  ChevronRight,
  Award,
  CheckCircle,
  Quote,
} from "lucide-react";
import ProductCard from "../components/ui/ProductCard";
import EnquiryModal from "../components/ui/EnquiryModal";
import {
  products,
  testimonials,
  serviceFeatures,
  whatMakesUsDifferent,
} from "../data/mockData";

const iconMap = {
  Shield: Shield,
  Truck: Truck,
  Package: Package,
  Headphones: Headphones,
};

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [countersVisible, setCountersVisible] = useState(false);
  const counterRef = useRef(null);

  const trendingProducts = products.filter((p) => p.trending);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCountersVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (counterRef.current) observer.observe(counterRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80"
            alt="Natural stone paving"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>

        <div
          className={`relative z-10 text-center max-w-4xl mx-auto px-4 transition-all duration-1000 ${
            heroVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
            Welcome To
            <br />
            <span className="text-[#C89548]">Bhagya Laxmi</span> Stone
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Elevate Your Home With Natural Stone
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C89548] text-white font-medium rounded-full hover:bg-[#B07E35] transition-all duration-300 hover:shadow-xl hover:shadow-[#C89548]/20 text-base"
            >
              View Our Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setEnquiryOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-full border border-white/30 hover:bg-white/20 transition-all duration-300 text-base"
            >
              Enquiry Now
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#C89548] text-sm font-semibold tracking-widest uppercase">
              Our Collection
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mt-3">
              Trending Products
            </h2>
            <div className="w-16 h-1 bg-[#C89548] mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {trendingProducts.slice(0, 10).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#C89548] text-[#C89548] font-medium rounded-full hover:bg-[#C89548] hover:text-white transition-all duration-300"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-[#F8F6F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C89548] text-sm font-semibold tracking-widest uppercase">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mt-3 mb-6">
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

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-[#2C2C2C]">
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

              <Link
                to="/about"
                className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 bg-[#C89548] text-white font-medium rounded-full hover:bg-[#B07E35] transition-all duration-300"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80"
                  alt="Natural stone interior design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#C89548] text-white px-8 py-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-bold">10+</p>
                <p className="text-sm text-white/80">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification & Stats */}
      <section
        ref={counterRef}
        className="py-20 bg-[#2C2C2C] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-14">
            <Award className="w-12 h-12 text-[#C89548] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Certified & Verified by Government of India
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Bhagyalaxmi Stone is a government-registered enterprise, certified
              by the District Industries Centre (DIC), Rajasthan, and authorized
              with an Import–Export Code (IEC). We ensure authenticity, quality,
              and compliance at every step — delivering premium natural stones
              you can trust.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p
                className={`text-5xl font-bold text-[#C89548] transition-all duration-1000 ${
                  countersVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                98%
              </p>
              <p className="text-gray-400 mt-2">Customer Satisfaction</p>
            </div>
            <div className="text-center">
              <p
                className={`text-5xl font-bold text-[#C89548] transition-all duration-1000 delay-200 ${
                  countersVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                103K
              </p>
              <p className="text-gray-400 mt-2">Stone Sold</p>
            </div>
            <div className="text-center">
              <p
                className={`text-5xl font-bold text-[#C89548] transition-all duration-1000 delay-300 ${
                  countersVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                59+
              </p>
              <p className="text-gray-400 mt-2">Stone Varieties</p>
            </div>
            <div className="text-center">
              <p
                className={`text-5xl font-bold text-[#C89548] transition-all duration-1000 delay-500 ${
                  countersVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                9
              </p>
              <p className="text-gray-400 mt-2">Stone Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceFeatures.map((feature, i) => {
              const Icon = iconMap[feature.icon];
              return (
                <div
                  key={i}
                  className="group text-center p-8 rounded-2xl border border-gray-100 hover:border-[#C89548]/30 hover:shadow-xl hover:shadow-[#C89548]/5 transition-all duration-500"
                >
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#C89548]/10 flex items-center justify-center group-hover:bg-[#C89548] transition-colors duration-500">
                    <Icon className="w-7 h-7 text-[#C89548] group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2C2C2C] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#F8F6F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#C89548] text-sm font-semibold tracking-widest uppercase">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mt-3">
              What Our Clients Say
            </h2>
            <div className="w-16 h-1 bg-[#C89548] mx-auto mt-4 rounded-full" />
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative bg-white rounded-2xl shadow-lg p-10 md:p-14">
              <Quote className="w-10 h-10 text-[#C89548]/20 absolute top-6 left-6" />
              <div className="text-center">
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-[#C89548] fill-[#C89548]"
                      />
                    )
                  )}
                </div>
                <p className="text-gray-600 text-lg leading-relaxed italic mb-8">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div>
                  <p className="font-bold text-[#2C2C2C]">
                    {testimonials[currentTestimonial].name}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {testimonials[currentTestimonial].location}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === currentTestimonial
                        ? "w-8 bg-[#C89548]"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#C89548] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=40"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Explore our premium collection of natural stones or get in touch
            with our experts for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#C89548] font-bold rounded-full hover:bg-gray-100 transition-all duration-300 text-base"
            >
              Browse Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setEnquiryOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white font-medium rounded-full border-2 border-white/50 hover:bg-white/10 transition-all duration-300 text-base"
            >
              Contact Us Today
            </button>
          </div>
        </div>
      </section>

      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
};

export default Home;
