import React from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl overflow-hidden border border-nature-100 hover:shadow-2xl hover:shadow-nature-900/5 transition-all duration-500"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 space-y-2">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-nature-600 hover:text-earth-600 transition-colors shadow-sm">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        {!product.available && (
          <div className="absolute inset-0 bg-nature-950/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white px-4 py-1 rounded-full text-sm font-bold text-nature-900">
              Sold Out
            </span>
          </div>
        )}
        {product.isNew && (
            <div className="absolute top-4 left-4">
                 <span className="bg-earth-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Seasonal
                </span>
            </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-xs font-bold text-nature-500 uppercase tracking-widest">{product.category}</span>
            <h3 className="text-xl font-display font-bold text-nature-900">{product.name}</h3>
          </div>
          <div className="text-right">
            <span className="text-2xl font-display font-bold text-nature-900">₹{product.price}</span>
            <p className="text-xs text-nature-500">per unit</p>
          </div>
        </div>
        
        <p className="text-nature-600 text-sm mb-6 line-clamp-2">
          {product.description || "Freshly harvested from our organic farm using natural practices."}
        </p>

        <button
          onClick={() => addToCart(product)}
          disabled={!product.available}
          className={`w-full flex items-center justify-center space-x-2 py-3 rounded-xl font-bold transition-all ${
            product.available 
            ? 'bg-nature-50 text-nature-800 hover:bg-nature-700 hover:text-white' 
            : 'bg-nature-100 text-nature-400 cursor-not-allowed'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          <span>{product.available ? 'Add to Basket' : 'Out of Stock'}</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
