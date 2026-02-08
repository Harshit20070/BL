import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, ArrowUpRight } from "lucide-react";

const ProductCard = ({ product }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-[4/5]">
        {/* Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}

        {/* Image */}
        <img
          src={product.image}
          alt={`${product.name} natural stone`}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-white/90 backdrop-blur-sm text-[#2C2C2C] rounded-full">
            {product.category}
          </span>
        </div>

        {/* View Button */}
        <div
          className={`absolute bottom-4 left-4 right-4 flex items-center justify-between transition-all duration-300 ${
            isHovered
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-white text-sm font-medium">View Details</span>
          <div className="w-9 h-9 rounded-full bg-[#C89548] flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 px-1">
        <h3 className="text-[15px] font-semibold text-[#2C2C2C] group-hover:text-[#C89548] transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
