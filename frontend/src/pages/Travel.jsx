import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowLeft, Plane, TrainFront, Bus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Flights from './Flights';
import Trains from './Trains';
import Buses from './Buses';

const Travel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('flights');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'flights', label: 'Flights', icon: <Plane className="w-5 h-5" /> },
    { id: 'trains', label: 'Trains', icon: <TrainFront className="w-5 h-5" /> },
    { id: 'buses', label: 'Buses', icon: <Bus className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 overflow-hidden transition-colors duration-300">
      <Navbar />

      {/* Dynamic Header based on active tab */}
      <div className="relative overflow-hidden py-16 sm:py-20 transition-colors duration-500">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full blur-[120px] transition-colors duration-1000 ${
            activeTab === 'flights' ? 'bg-sky-600/20' : activeTab === 'trains' ? 'bg-blue-600/20' : 'bg-orange-600/20'
          }`}></div>
          <div className={`absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[100px] transition-colors duration-1000 ${
            activeTab === 'flights' ? 'bg-indigo-600/20' : activeTab === 'trains' ? 'bg-cyan-600/20' : 'bg-yellow-600/20'
          }`}></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <button
            onClick={() => navigate('/')}
            className="absolute left-6 top-0 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-900 dark:text-white p-2.5 rounded-full border border-gray-200 dark:border-white/20 backdrop-blur-md transition-all flex items-center justify-center group shadow-xl hover:shadow-2xl z-20"
            title="Back to Home"
          >
            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </button>

          <motion.h1 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 flex items-center justify-center gap-4"
          >
            {activeTab === 'flights' && <><Plane className="w-12 h-12" /> Book Flights</>}
            {activeTab === 'trains' && <><TrainFront className="w-12 h-12" /> Book Trains</>}
            {activeTab === 'buses' && <><Bus className="w-12 h-12" /> Book Buses</>}
          </motion.h1>

          {/* Tab Selector */}
          <div className="flex flex-col items-center justify-center gap-6 max-w-4xl mx-auto mt-8">
            {/* Tabs Navbar */}
            <div className="flex bg-gray-100/80 dark:bg-slate-800/50 backdrop-blur-md p-1.5 rounded-full border border-gray-200 dark:border-white/10 shadow-xl">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative py-3 px-8 rounded-full text-lg font-bold transition-colors ${
                      isActive ? 'text-white dark:text-slate-900' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="travel-tab-indicator"
                        className="absolute inset-0 bg-slate-900 dark:bg-white rounded-full shadow-md"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        style={{ zIndex: 0 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {tab.icon} <span className="hidden sm:inline">{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Bar - Now below tabs */}
            <div className="relative w-full max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-slate-900 dark:group-focus-within:text-white transition-colors" />
              <input
                type="text"
                placeholder={`Search for ${activeTab === 'flights' ? 'flight names or routes' : activeTab === 'trains' ? 'train names or stations' : 'bus operators or cities'}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/80 dark:bg-slate-800/40 backdrop-blur-md border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white pl-12 pr-4 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all placeholder:text-slate-500 shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative z-10">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {activeTab === 'flights' && <Flights searchTerm={searchTerm} />}
          {activeTab === 'trains' && <Trains searchTerm={searchTerm} />}
          {activeTab === 'buses' && <Buses searchTerm={searchTerm} />}
        </motion.div>
      </div>
    </div>
  );
};

export default Travel;
