import React from 'react';
import { useCart } from '../context/CartContext';

const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-primary-50 flex items-center justify-center">
        <div className="text-center animate-scale-in">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 mx-auto card-shadow">
            <svg className="w-12 h-12 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.8 9H19M7 13v9a1 1 0 001 1h9a1 1 0 001-1v-9M9 17h6" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-primary-900 mb-4 font-poppins">Your cart is empty</h2>
          <p className="text-primary-600">Looks like you haven't added any items to your cart yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-primary-900 font-poppins">Shopping Cart</h1>
          <button
            onClick={clearCart}
            className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="bg-white rounded-xl card-shadow p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-20 bg-primary-50 rounded-lg flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-primary-900 mb-1 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-primary-600 mb-2 capitalize">{item.category}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-primary-900">
                        ₹{Math.round(item.price * 75)}
                      </div>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 bg-primary-100 hover:bg-primary-200 rounded-full flex items-center justify-center text-primary-700 transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-primary-900 font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-primary-100 hover:bg-primary-200 rounded-full flex items-center justify-center text-primary-700 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-primary-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl card-shadow p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-primary-900 mb-4">Order Summary</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-primary-600">Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
                  <span className="text-primary-900">₹{Math.round(getCartTotal() * 75).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-600">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="border-t border-primary-200 pt-3">
                  <div className="flex justify-between font-bold text-primary-900">
                    <span>Total</span>
                    <span>₹{Math.round(getCartTotal() * 75).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-primary-900 text-white py-3 px-6 rounded-lg hover:bg-primary-800 transition-all btn-hover font-medium mb-3">
                Proceed to Checkout
              </button>
              <div className="text-center">
                <p className="text-primary-500 text-sm">Secure checkout with SSL encryption</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;