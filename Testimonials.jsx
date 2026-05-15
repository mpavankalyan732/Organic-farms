import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: 'Aditi Sharma',
      role: 'Home Cook',
      comment: 'The spinach was so fresh it lasted a whole week in my fridge. You can really taste the difference between this and supermarket veggies!',
      rating: 5
    },
    {
      name: 'Dr. Rajesh Khanna',
      role: 'Family Physician',
      comment: 'Quality organic food is hard to find. NatureRoots has become our primary source for vegetables and honey. Highly recommended for healthy living.',
      rating: 5
    },
    {
      name: 'Meera Patel',
      role: 'Baker',
      comment: 'The wild honey is incredible. It has a complex floral flavor that elevated my honey cakes to a different level. Authentic and pure.',
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-4xl lg:text-5xl font-display font-bold text-nature-950"
          >
            Loved by Our Community
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 rounded-3xl bg-nature-50 border border-nature-100"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-nature-200" />
              <div className="flex space-x-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-earth-400 fill-earth-400" />
                ))}
              </div>
              <p className="text-nature-700 italic mb-6 relative z-10 leading-relaxed">
                "{review.comment}"
              </p>
              <div>
                <p className="font-bold text-nature-950">{review.name}</p>
                <p className="text-sm text-nature-500">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
