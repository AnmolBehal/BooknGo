import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Film, Globe, Hotel, Sparkles, Lock, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Home = () => {
  const { auth } = useContext(AuthContext);

  const bookingCategories = [
    {
      id: 'shows',
      path: '/shows',
      title: 'Shows',
      description: 'Book movies and live show tickets',
      icon: <Film className="w-14 h-14" />,
      gradient: 'from-red-500 via-pink-500 to-rose-500',
      lightGradient: 'from-red-50 to-pink-50',
    },
    {
      id: 'travel',
      path: '/travel',
      title: 'Travel',
      description: 'Book flights, trains, and buses',
      icon: <Globe className="w-14 h-14" />,
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      lightGradient: 'from-blue-50 to-cyan-50',
    },
    {
      id: 'hotels',
      path: '/hotels',
      title: 'Hotels',
      description: 'Stay in comfort and luxury',
      icon: <Hotel className="w-14 h-14" />,
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      lightGradient: 'from-green-50 to-emerald-50',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 overflow-hidden transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-32">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-blue-600/20 blur-[120px]"></div>
          <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-purple-600/20 blur-[100px]"></div>
          <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-pink-600/20 blur-[100px]"></div>
        </div>
        
        <motion.div 
          className="relative max-w-7xl mx-auto px-4"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <div className="text-center">
            <motion.h1 variants={itemVariants} className="text-6xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">BOOKNGO</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-10 font-light">
              Book movies, live shows, trains, buses, hotels, and flights all in one place. Seamless, secure, and extraordinary.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center gap-6">
              <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-full px-8 py-4 border border-gray-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-semibold shadow-lg dark:shadow-[0_0_15px_rgba(255,255,255,0.05)] flex items-center justify-center">
                <Sparkles className="w-5 h-5 mr-2 text-yellow-500 dark:text-yellow-400" /> Book instantly
              </div>
              <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-full px-8 py-4 border border-gray-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-semibold shadow-lg dark:shadow-[0_0_15px_rgba(255,255,255,0.05)] flex items-center justify-center">
                <Lock className="w-5 h-5 mr-2 text-green-500 dark:text-green-400" /> 100% Secure
              </div>
              <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-full px-8 py-4 border border-gray-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-semibold shadow-lg dark:shadow-[0_0_15px_rgba(255,255,255,0.05)] flex items-center justify-center">
                <IndianRupee className="w-5 h-5 mr-2 text-blue-500 dark:text-blue-400" /> Best Prices
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Profile Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto px-4 py-8"
      >
        <div className="bg-white dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-200 dark:border-white/10 mb-16 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"></div>
          <div className="relative z-10 text-center md:text-left">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-2 tracking-widest">WELCOME BACK,</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {auth?.user?.firstName} {auth?.user?.lastName}
            </p>
          </div>
          <div className="relative z-10">
            <Link to="/travel" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform hover:scale-105 inline-block">
              Start Exploring →
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Booking Categories */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-3">Services</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            What would you like to book?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-light">
            Choose from our wide range of services and book your next adventure
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {bookingCategories.map((category) => (
            <motion.div key={category.id} variants={itemVariants}>
              <Link to={category.path}>
                <div
                  className="h-[300px] group relative overflow-hidden rounded-3xl transition-all duration-500 hover:shadow-2xl dark:hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] cursor-pointer border border-gray-200 dark:border-white/5 bg-white dark:bg-slate-800/50 backdrop-blur-sm"
                >
                  {/* Background Gradient on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 dark:group-hover:opacity-100 transition-opacity duration-500`}></div>
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.lightGradient} opacity-0 group-hover:opacity-100 dark:hidden transition-opacity duration-500`}></div>

                  {/* Content */}
                  <div className="relative h-full p-8 flex flex-col justify-between z-10">
                    <div>
                      <div className="mb-6 transform group-hover:-translate-y-2 group-hover:scale-110 transition-transform duration-500 origin-left drop-shadow-md dark:drop-shadow-2xl">
                        {category.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">{category.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-white/90 transition-colors duration-300 font-light">{category.description}</p>
                    </div>

                    <div className="flex items-center text-blue-600 dark:text-blue-400 group-hover:text-blue-800 dark:group-hover:text-white font-bold group-hover:translate-x-2 transition-all duration-300">
                      Book Now <span className="ml-2">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Offers Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 border-t border-gray-200 dark:border-white/5">
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-blue-500 dark:text-blue-400 uppercase tracking-widest mb-3">Special Offers</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Limited Time Deals</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: '50% Off Shows', desc: 'On your first booking', color: 'from-pink-500 via-red-500 to-yellow-500' },
            { title: 'Free Train Booking', desc: 'Upto ₹500 cashback', color: 'from-cyan-500 via-blue-500 to-indigo-500' },
            { title: '20% Hotel Cashback', desc: 'On bookings above ₹5000', color: 'from-emerald-500 via-green-500 to-teal-500' },
          ].map((offer, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`bg-gradient-to-br ${offer.color} rounded-3xl p-8 text-white overflow-hidden relative cursor-pointer shadow-2xl`}
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 blur-3xl rounded-full"></div>
              <div className="relative z-10">
                <h3 className="text-3xl font-black mb-3">{offer.title}</h3>
                <p className="text-white/90 mb-8 text-lg font-medium">{offer.desc}</p>
                <button className="bg-white text-slate-900 font-bold px-8 py-3 rounded-full hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300">
                  Claim Offer →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <footer className="border-t border-gray-200 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 py-16 mt-20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <p className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent mb-4">
                BOOKNGO
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Your trusted, extraordinary booking companion for all your travels and entertainment.</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Services</h4>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                <li><Link to="/shows" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Shows</Link></li>
                <li><Link to="/travel" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Travel</Link></li>
                <li><Link to="/hotels" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Hotels</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Support</h4>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Legal</h4>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-white/10 pt-8 text-center text-slate-500 font-medium">
            <p>© 2026 BOOKNGO. All rights reserved. | Crafted with passion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;