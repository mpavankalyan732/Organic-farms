import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    { src: '/assets/hero_farm_landscape_1776780002415.png', title: 'Morning Dew on the Farm', category: 'Landscape' },
    { src: '/assets/fresh_leafy_vegetables_1776780337541.png', title: 'Harvesting Spinach', category: 'Harvest' },
    { src: '/assets/organic_honey_jar_1776780375456.png', title: 'Pure Gold Honey', category: 'Products' },
    { src: '/assets/exotic_organic_fruits_1776780469228.png', title: 'Summer Fruit Basket', category: 'Fruits' },
    { src: '/assets/hero_farm_landscape_1776780002415.png', title: 'Organic Rows', category: 'Landscape' },
    { src: '/assets/fresh_leafy_vegetables_1776780337541.png', title: 'Fresh Greens', category: 'Harvest' },
  ];

  return (
    <div className="pt-20">
      <section className="py-24 bg-nature-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-display font-bold text-nature-950 mb-4 text-center">Farm Gallery</h1>
            <p className="text-nature-600 text-lg max-w-2xl mx-auto">
              A glimpse into our daily life at NatureRoots. From the first sprout to the final harvest.
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group rounded-3xl overflow-hidden cursor-pointer"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nature-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-nature-400 text-sm font-bold uppercase tracking-widest mb-1">{image.category}</span>
                  <p className="text-white text-xl font-display font-bold">{image.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
