import React from 'react';
import Hero from '../components/Hero';
import Methods from '../components/Methods';
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Seasonal Banner */}
      <div className="bg-earth-600 text-white py-3 px-4 text-center">
        <p className="text-sm font-medium tracking-wide">
          🌿 Seasonal Alert: Fresh Jackfruit and Figs are now being harvested! <span className="font-bold underline decoration-2 underline-offset-4 ml-2 cursor-pointer">Shop Season Specials</span>
        </p>
      </div>

      <Hero />
      <Methods />
      <FeaturedProducts />
      <Testimonials />

      {/* Subscription Section */}
      <section className="py-24 bg-nature-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-display font-bold text-white leading-tight"
            >
              Get Fresh Harvest <br />
              <span className="text-nature-400">Every Week</span>
            </motion.h2>
            <p className="text-nature-200 text-lg">
              Join our weekly subscription and get a handpicked basket of seasonal vegetables delivered to your home. No chemicals, all natural, fully fresh.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-500 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-nature-400 focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
                />
              </div>
              <button className="btn-primary bg-nature-500 hover:bg-nature-600 border-none px-8 py-4 flex items-center justify-center space-x-2">
                <span>Subscribe</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            <p className="text-nature-500 text-sm">
              *Local delivery only. Pause or cancel anytime.
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-nature-700/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-earth-700/10 blur-[100px] rounded-full" />
      </section>
    </div>
  );
};

export default Home;
