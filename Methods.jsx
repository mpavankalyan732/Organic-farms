import React from 'react';
import { Leaf, Droplets, ShieldCheck, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const Methods = () => {
  const methods = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Natural Manure',
      description: 'We use premium compost and natural manure from our farm animals to enrich the soil without chemicals.'
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: 'Organic Pest Control',
      description: 'Our neem-based and botanical pest control methods keep crops safe while maintaining ecological balance.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Zero Chemicals',
      description: 'Guaranteed no synthetic pesticides, herbicides, or artificial ripening agents. Purely nature-grown.'
    },
    {
      icon: <Sun className="w-8 h-8" />,
      title: 'Sustainable Farming',
      description: 'Drip irrigation and crop rotation ensure we give back to the earth as much as we take from it.'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-earth-600 font-bold uppercase tracking-widest text-sm"
          >
            How We Grow
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-display font-bold text-nature-950 mt-4 mb-6"
          >
            Healing the Earth, <br />
            Nurturing You.
          </motion.h2>
          <p className="text-nature-600 text-lg">
            At NatureRoots, we believe in farming as nature intended. No shortcuts, no poisons—just honest, organic agriculture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {methods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-nature-50 border border-nature-100 hover:border-nature-300 transition-colors group"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-nature-700 mb-6 shadow-sm group-hover:bg-nature-700 group-hover:text-white transition-all">
                {method.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-nature-950 mb-3">{method.title}</h3>
              <p className="text-nature-600 leading-relaxed">
                {method.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methods;
