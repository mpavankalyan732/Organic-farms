import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Filter, Search } from 'lucide-react';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Leafy Vegetables', 'Fruits', 'Honey', 'Flowers'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 min-h-screen">
      {/* Page Header */}
      <section className="bg-nature-950 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl lg:text-6xl font-display font-bold text-white mb-4">Our Fresh Harvest</h1>
          <p className="text-nature-400 text-lg max-w-2xl mx-auto">
            Browse through our seasonal organic produce. 100% pesticide-free, freshly harvested and ready for your kitchen.
          </p>
        </div>
      </section>

      {/* Filter & Shop Area */}
      <section className="py-12 bg-nature-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-nature-700 text-white shadow-lg'
                      : 'bg-white text-nature-600 hover:bg-nature-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-nature-100 focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode='popLayout'>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-24 space-y-4">
               <div className="w-24 h-24 bg-nature-100 rounded-full flex items-center justify-center mx-auto text-nature-300">
                  <Search className="w-12 h-12" />
               </div>
               <h3 className="text-2xl font-bold text-nature-950">No products found</h3>
               <p className="text-nature-500">Try adjusting your filters or search terms.</p>
               <button 
                onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                className="btn-secondary"
               >
                 Clear all filters
               </button>
            </div>
          )}

          {/* Availability Notice */}
          <div className="mt-20 p-8 rounded-[40px] bg-earth-100 border border-earth-200 text-center">
            <p className="text-earth-900 font-medium">
               📢 <span className="font-bold">Seasonal Note:</span> Our inventory changes weekly based on harvest cycles. If a product is out of stock, it means we're letting the soil rest or waiting for the next ripening phase. Check back frequently!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
