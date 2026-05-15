import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background with parallax-like feel */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero_farm_landscape_1776780002415.png"
          alt="NatureRoots Farm Landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nature-950/80 via-nature-950/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2 text-nature-100 mb-6 bg-white/10 backdrop-blur-md w-fit px-4 py-2 rounded-full border border-white/20"
          >
            <Star className="w-4 h-4 text-earth-400 fill-earth-400" />
            <span className="text-sm font-medium">100% Certified Organic & Chemical-Free</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6"
          >
            Fresh from <span className="text-nature-400">Farm</span> <br />
            to Your <span className="text-earth-300 italic">Home</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-nature-100/90 mb-10 leading-relaxed"
          >
            Experience the true taste of nature. We grow everything with love, natural manure, and zero chemicals. Freshly harvested and delivered to your doorstep.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/products" className="btn-primary px-8 py-4 text-lg flex items-center justify-center space-x-2 bg-nature-600 hover:bg-nature-700">
              <span>Order Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/about" className="btn-secondary px-8 py-4 text-lg flex items-center justify-center space-x-2 bg-white/10 text-white border-white/30 backdrop-blur-md hover:bg-white/20">
              <span>Our Story</span>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 flex items-center space-x-8 text-white/80"
          >
            <div>
              <p className="text-3xl font-display font-bold text-white">50+</p>
              <p className="text-sm text-nature-200">Organic Crops</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-3xl font-display font-bold text-white">2k+</p>
              <p className="text-sm text-nature-200">Happy Families</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-3xl font-display font-bold text-white">100%</p>
              <p className="text-sm text-nature-200">Chemical Free</p>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden lg:block"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
