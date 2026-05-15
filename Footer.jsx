import React from 'react';
import { Leaf, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-nature-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-nature-700 rounded-xl flex items-center justify-center">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">
                NatureRoots<span className="text-nature-400">Farm</span>
              </span>
            </Link>
            <p className="text-nature-400 leading-relaxed">
              Cultivating a healthier future through traditional organic farming and sustainable practices. Freshly harvested, chemical-free, and full of life.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-nature-700 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-nature-700 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-nature-700 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-nature-400">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Shop Harvest</Link></li>
              <li><Link to="/practices" className="hover:text-white transition-colors">Farming Practices</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Farm Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-bold mb-6">Harvest Categories</h4>
            <ul className="space-y-4 text-nature-400">
              <li><Link to="/products" className="hover:text-white transition-colors">Leafy Vegetables</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Seasonal Fruits</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Organic Honey</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Wild Flowers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold mb-6">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-nature-400">
                <MapPin className="w-5 h-5 mt-1 shrink-0" />
                <p>Green Valley, Bukit Tinggi, West Sumatra</p>
              </div>
              <div className="flex items-center space-x-3 text-nature-400">
                <Phone className="w-5 h-5 shrink-0" />
                <p>+62 812 3456 7890</p>
              </div>
              <div className="flex items-center space-x-3 text-nature-400">
                <Mail className="w-5 h-5 shrink-0" />
                <p>hello@natureroots.farm</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-nature-500">
          <p>© 2026 NatureRoots Farm. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Delivery Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
