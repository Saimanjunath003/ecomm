import React from 'react';

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl card-shadow p-4 animate-pulse">
      {/* Image skeleton */}
      <div className="bg-primary-200 h-64 rounded-lg mb-4 skeleton"></div>
      
      {/* Title skeleton */}
      <div className="bg-primary-200 h-4 rounded mb-2 skeleton"></div>
      <div className="bg-primary-200 h-4 rounded mb-4 w-3/4 skeleton"></div>
      
      {/* Description skeleton */}
      <div className="bg-primary-200 h-3 rounded mb-1 skeleton"></div>
      <div className="bg-primary-200 h-3 rounded mb-4 w-5/6 skeleton"></div>
      
      {/* Price and button skeleton */}
      <div className="flex justify-between items-center">
        <div className="bg-primary-200 h-6 w-16 rounded skeleton"></div>
        <div className="bg-primary-200 h-10 w-24 rounded skeleton"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
