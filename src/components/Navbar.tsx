import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();

  return (
    <nav className="bg-white border-b border-primary-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-900 to-accent-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">AD</span>
              </div>
              <div className="text-2xl font-bold text-primary-900 font-poppins">AngoDigital</div>
            </div>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onPageChange('products')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'products'
                  ? 'text-primary-900 border-b-2 border-accent-500 pb-1'
                  : 'text-primary-600 hover:text-primary-900'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => onPageChange('cart')}
              className={`relative text-sm font-medium transition-colors ${
                currentPage === 'cart'
                  ? 'text-primary-900 border-b-2 border-accent-500 pb-1'
                  : 'text-primary-600 hover:text-primary-900'
              }`}
            >
              Cart
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-3 bg-accent-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </button>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-primary-600">Hi, {user?.name}</span>
            <button
              onClick={logout}
              className="text-sm text-primary-600 hover:text-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;