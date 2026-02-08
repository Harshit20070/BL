import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  Share2,
  Heart,
  MessageSquare,
  Ruler,
  Palette,
  Layers,
  CheckCircle,
} from "lucide-react";
import ProductCard from "../components/ui/ProductCard";
import EnquiryModal from "../components/ui/EnquiryModal";
import { products } from "../data/mockData";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen pt-[140px] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#2C2C2C] mb-4">
            Product Not Found
          </h2>
          <Link
            to="/shop"
            className="text-[#C89548] hover:underline flex items-center gap-2 justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(
      (p) => p.categorySlug === product.categorySlug && p.id !== product.id
    )
    .slice(0, 4);

  const specs = [
    { icon: Palette, label: "Color", value: product.name.split(" ")[0] },
    { icon: Layers, label: "Category", value: product.category },
    { icon: Ruler, label: "Available Sizes", value: "Custom Sizes Available" },
    {
      icon: CheckCircle,
      label: "Finish",
      value: "Natural / Polished / Honed",
    },
  ];

  return (
    <div className="min-h-screen pt-[140px] bg-[#FAFAF8]">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#C89548] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/shop" className="hover:text-[#C89548] transition-colors">
              Shop
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link
              to={`/shop?category=${product.categorySlug}`}
              className="hover:text-[#C89548] transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#2C2C2C] font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse" />
              )}
              <img
                src={product.image}
                alt={`${product.name} natural stone`}
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
              />
            </div>

            {/* Actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button
                onClick={() => setLiked(!liked)}
                className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
                  liked
                    ? "bg-red-500 text-white"
                    : "bg-white/90 text-gray-600 hover:bg-white"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${liked ? "fill-white" : ""}`}
                />
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: product.name,
                      url: window.location.href,
                    });
                  }
                }}
                className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-md text-gray-600 hover:bg-white transition-all"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="lg:py-4">
            <span className="inline-block px-4 py-1.5 bg-[#C89548]/10 text-[#C89548] text-sm font-medium rounded-full mb-4">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mb-6">
              {product.name}
            </h1>
            <p className="text-gray-600 leading-relaxed text-base mb-8">
              {product.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {specs.map(({ icon: Icon, label, value }, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-[#C89548]" />
                    <span className="text-xs text-gray-500">{label}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#2C2C2C]">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Applications */}
            <div className="mb-8">
              <h3 className="font-bold text-[#2C2C2C] mb-3">Applications</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Flooring",
                  "Wall Cladding",
                  "Countertops",
                  "Paving",
                  "Landscaping",
                  "Interior Design",
                ].map((app) => (
                  <span
                    key={app}
                    className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setEnquiryOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C89548] text-white font-medium rounded-full hover:bg-[#B07E35] transition-all duration-300 hover:shadow-lg"
              >
                <MessageSquare className="w-5 h-5" />
                Enquiry Now
              </button>
              <a
                href={`https://wa.me/919680320224?text=Hi, I'm interested in ${encodeURIComponent(
                  product.name
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#25D366] text-[#25D366] font-medium rounded-full hover:bg-[#25D366] hover:text-white transition-all duration-300"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        productName={product.name}
      />
    </div>
  );
};

export default ProductDetail;
