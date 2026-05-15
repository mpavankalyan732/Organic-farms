import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, Send, Instagram, Twitter } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-20">
      <section className="py-24 bg-nature-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <div>
                <h1 className="text-5xl lg:text-6xl font-display font-bold text-nature-950 mb-6">Let's Connect.</h1>
                <p className="text-nature-600 text-lg leading-relaxed max-w-md">
                  Have questions about our farming practices? Want to order in bulk? Or just want to say hi? We'd love to hear from you.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-nature-700 shadow-sm border border-nature-100">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-nature-500 uppercase tracking-widest">Call or WhatsApp</p>
                    <p className="text-xl font-bold text-nature-950">+62 812 3456 7890</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-nature-700 shadow-sm border border-nature-100">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-nature-500 uppercase tracking-widest">Email Us</p>
                    <p className="text-xl font-bold text-nature-950">hello@natureroots.farm</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-nature-700 shadow-sm border border-nature-100">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-nature-500 uppercase tracking-widest">Visit the Farm</p>
                    <p className="text-xl font-bold text-nature-950">Green Valley, Bukit Tinggi, West Sumatra</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex items-center space-x-6">
                <a href="#" className="w-12 h-12 bg-nature-900 text-white rounded-full flex items-center justify-center hover:bg-earth-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 bg-nature-900 text-white rounded-full flex items-center justify-center hover:bg-earth-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="https://wa.me/6281234567890" target="_blank" className="flex items-center space-x-2 bg-nature-700 text-white px-6 py-3 rounded-full font-bold hover:bg-nature-800 transition-all">
                  <MessageSquare className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-10 rounded-[40px] shadow-2xl shadow-nature-900/5 border border-nature-100"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-nature-700 ml-1">Your Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 rounded-2xl bg-nature-50 border border-nature-100 focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-nature-700 ml-1">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-6 py-4 rounded-2xl bg-nature-50 border border-nature-100 focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-nature-700 ml-1">Subject</label>
                  <select className="w-full px-6 py-4 rounded-2xl bg-nature-50 border border-nature-100 focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all appearance-none cursor-pointer">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Bulk Order Request</option>
                    <option>Farm Visit Booking</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-nature-700 ml-1">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-6 py-4 rounded-2xl bg-nature-50 border border-nature-100 focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
                    placeholder="Tell us what's on your mind..."
                  ></textarea>
                </div>
                <button className="w-full btn-primary py-4 flex items-center justify-center space-x-2 text-lg">
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-nature-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#f0f0f0]">
             {/* Simple visual replacement for an actual map embed */}
            <div className="w-full h-full flex items-center justify-center">
                 <div className="text-center space-y-4">
                     <MapPin className="w-12 h-12 text-nature-700 mx-auto" />
                     <p className="font-bold text-nature-950 text-xl tracking-tight">NatureRoots Farm, Green Valley</p>
                     <p className="text-nature-600">Location Map Placeholder</p>
                 </div>
            </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-nature-50 to-transparent" />
      </section>
    </div>
  );
};

export default Contact;
