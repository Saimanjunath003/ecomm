import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    addToCart(product);
    setIsLoading(false);
  };

  return (
    <div className="group bg-white rounded-xl card-shadow p-4 hover:-translate-y-1 transition-all duration-300 animate-fade-in">
      {/* Image Container */}
      <div className="relative mb-4 bg-primary-50 rounded-lg aspect-square overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          </div>
        )}
        <img
          src={product.image}
          alt={product.title}
          className={`w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-primary-700 px-2 py-1 rounded-md text-xs font-medium">
          {product.category}
        </div>

        {/* Rating */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center text-xs">
          <span className="text-yellow-500 mr-1">★</span>
          <span className="text-primary-700 font-medium">{product.rating.rate}</span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="font-medium text-primary-900 line-clamp-2 text-sm leading-5">
          {product.title}
        </h3>
        <p className="text-xs text-primary-600 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-primary-900">
            ₹{Math.round(product.price * 75)}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={isLoading}
            className="bg-primary-900 text-white px-4 py-2 rounded-lg hover:bg-primary-800 disabled:opacity-50 transition-all btn-hover text-sm font-medium"
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1"></div>
                Adding
              </div>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;