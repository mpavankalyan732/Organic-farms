import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    cartTotal 
  } = useCart();

  const handleWhatsAppOrder = () => {
    const orderDetails = cart.map(item => `- ${item.name} (${item.quantity}x) - ₹${item.price * item.quantity}`).join('%0A');
    const message = `Halo NatureRoots Farm! Saya ingin memesan:%0A${orderDetails}%0A%0ATotal: ₹${cartTotal}%0A%0AAlamat Pengiriman:%0A[Isi Alamat Anda]`;
    window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
          >
            <div className="p-6 flex items-center justify-between border-b border-nature-100">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="text-nature-700 w-6 h-6" />
                <h2 className="text-xl font-display font-bold text-nature-900">Your Basket</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-nature-50 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-nature-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-nature-50 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-nature-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-nature-900">Your basket is empty</h3>
                    <p className="text-nature-500">Add some fresh organic goodness!</p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-primary"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex space-x-4 pb-6 border-b border-nature-50 last:border-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-nature-900">{item.name}</h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-nature-400 hover:text-earth-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-nature-500">₹{item.price} / item</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 bg-nature-50 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:bg-white rounded-md transition-colors"
                          >
                            <Minus className="w-4 h-4 text-nature-700" />
                          </button>
                          <span className="font-medium text-nature-900 w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:bg-white rounded-md transition-colors"
                          >
                            <Plus className="w-4 h-4 text-nature-700" />
                          </button>
                        </div>
                        <span className="font-bold text-nature-900">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-nature-50 space-y-4">
                <div className="flex justify-between items-center text-lg font-bold text-nature-900">
                  <span>Total</span>
                  <span>₹{cartTotal}</span>
                </div>
                <p className="text-xs text-nature-500 text-center">
                  Taxes and delivery calculated at checkout
                </p>
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full btn-primary py-4 text-lg flex items-center justify-center space-x-2"
                >
                  <span>Order via WhatsApp</span>
                </button>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-sm text-nature-600 font-medium hover:text-nature-900 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
