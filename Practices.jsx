import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, Droplets, Recycle, Sun, BadgeCheck } from 'lucide-react';

const Practices = () => {
  const deepDive = [
    {
      title: 'Nutrient Rich Soil',
      icon: <Recycle className="w-8 h-8" />,
      description: 'We practice "living soil" management. Instead of adding artificial nutrients, we foster a healthy ecosystem of microbes and earthworms using multi-layered composting and green manure.',
      color: 'bg-earth-100 text-earth-700'
    },
    {
      title: 'Botanical Pest Shield',
      icon: <ShieldCheck className="w-8 h-8" />,
      description: 'Our secret weapon is high-potency Neem and Ginger extracts. We spray these natural repellents to keep harmful insects away without leaving toxic residues on your food.',
      color: 'bg-nature-100 text-nature-700'
    },
    {
      title: 'Smart Water Harvest',
      icon: <Droplets className="w-8 h-8" />,
      description: 'We use precision drip irrigation fueled by rainwater harvesting. Every drop is measured to ensure zero wastage while keeping the plants perfectly hydrated.',
      color: 'bg-blue-50 text-blue-700'
    },
    {
      title: 'Crop Harmony',
      icon: <Leaf className="w-8 h-8" />,
      description: 'Intercropping is at the heart of our farm. We plant tall crops next to shade-loving ones, creating a natural micro-climate that boosts growth and soil health.',
      color: 'bg-nature-100 text-nature-700'
    }
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-nature-700 text-white px-4 py-2 rounded-full mb-8"
          >
            <BadgeCheck className="w-5 h-5 text-earth-300" />
            <span className="text-sm font-bold uppercase tracking-widest">Our Trust Protocol</span>
          </motion.div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold text-nature-950 mb-8">
            How We Keep it <br /> <span className="text-nature-700 italic">Pure.</span>
          </h1>
          <p className="text-nature-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Organic farming isn't just about what we *don't* use—it's about the scientific, traditional methods we *do* use to build a resilient, healthy ecosystem.
          </p>
        </div>
      </section>

      {/* Trust Badges Bar */}
      <div className="bg-nature-50 border-y border-nature-100 py-12">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-12 lg:gap-24 opacity-60">
              <div className="flex items-center space-x-3">
                  <Leaf className="w-8 h-8" />
                  <span className="font-bold text-xl">100% Organic</span>
              </div>
              <div className="flex items-center space-x-3">
                  <ShieldCheck className="w-8 h-8" />
                  <span className="font-bold text-xl">Chemical-Free</span>
              </div>
              <div className="flex items-center space-x-3">
                  <Sun className="w-8 h-8" />
                  <span className="font-bold text-xl">Slow Grown</span>
              </div>
              <div className="flex items-center space-x-3">
                  <BadgeCheck className="w-8 h-8" />
                  <span className="font-bold text-xl">Non-GMO</span>
              </div>
          </div>
      </div>

      {/* Detailed Practices */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {deepDive.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col md:flex-row gap-8 p-10 rounded-[48px] bg-nature-50 border border-nature-100 hover:bg-white hover:shadow-xl transition-all group"
              >
                <div className={`w-20 h-20 shrink-0 rounded-3xl flex items-center justify-center ${item.color} shadow-sm group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-display font-bold text-nature-950">{item.title}</h3>
                  <p className="text-nature-700 text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Assurance Section */}
      <section className="py-24 bg-nature-950 text-white">
          <div className="max-w-5xl mx-auto px-4 text-center">
              <h2 className="text-4xl font-display font-bold mb-8">Our No-Chemicals Guarantee</h2>
              <p className="text-xl text-nature-400 mb-12 leading-relaxed">
                  We invite our customers to visit the farm anytime. We have nothing to hide. You can see the worms in the soil, the bees in the air, and the purity in every leaf.
              </p>
              <div className="inline-block border-2 border-nature-700 px-12 py-6 rounded-3xl">
                  <p className="text-sm font-bold uppercase tracking-widest text-nature-500 mb-2">Seal of Authenticity</p>
                  <p className="text-3xl font-display font-bold text-earth-400 italic">Farmer John Approved.</p>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Practices;
