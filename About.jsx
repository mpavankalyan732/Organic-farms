import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Leaf, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-nature-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-earth-600 font-bold uppercase tracking-widest text-sm">Our Roots</span>
              <h1 className="text-5xl lg:text-6xl font-display font-bold text-nature-950 mt-4 mb-6">
                Born from <span className="text-nature-700 italic">Passion</span>, <br />
                Raised with Love.
              </h1>
              <p className="text-nature-700 text-lg mb-8 leading-relaxed">
                NatureRoots Farm started 15 years ago with a simple belief: food should be grown the way nature intended. Our founder, a life-long farmer, saw the impact of chemicals on soil and health and decided to return to traditional, organic ways.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-nature-700 shadow-sm">
                        <Leaf className="w-5 h-5" />
                    </div>
                  <span className="font-bold text-nature-900 leading-tight">100% Organic certified</span>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-nature-700 shadow-sm">
                        <Heart className="w-5 h-5" />
                    </div>
                  <span className="font-bold text-nature-900 leading-tight">Hand-Grown with care</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/assets/hero_farm_landscape_1776780002415.png"
                alt="Farmer working"
                className="rounded-[40px] shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-nature-100 max-w-xs">
                <p className="text-nature-800 italic font-medium">
                  "We don't just grow food; we cultivate health and restore the earth's natural balance."
                </p>
                <div className="mt-4 flex items-center space-x-3">
                    <div className="w-10 h-10 bg-nature-700 rounded-full" />
                    <div>
                        <p className="text-sm font-bold text-nature-950">Farmer John</p>
                        <p className="text-xs text-nature-500">Founder & CEO</p>
                    </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-nature-950">Our Mission & Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-6 flex flex-col items-center">
              <div className="w-20 h-20 bg-nature-50 rounded-full flex items-center justify-center text-nature-700">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-nature-950">No Chemicals Guarantee</h3>
              <p className="text-nature-600">
                We promise that not a single drop of synthetic pesticide or chemical fertilizer ever touches our soil or your food.
              </p>
            </div>
            <div className="space-y-6 flex flex-col items-center">
              <div className="w-20 h-20 bg-nature-50 rounded-full flex items-center justify-center text-nature-700">
                <Leaf className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-nature-950">Sustainability First</h3>
              <p className="text-nature-600">
                Our farming methods focus on soil regeneration, water conservation, and promoting local biodiversity.
              </p>
            </div>
            <div className="space-y-6 flex flex-col items-center">
              <div className="w-20 h-20 bg-nature-50 rounded-full flex items-center justify-center text-nature-700">
                <Users className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-nature-950">Community Focused</h3>
              <p className="text-nature-600">
                We believe in providing the highest quality food at fair prices to our local community while supporting local labor.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
