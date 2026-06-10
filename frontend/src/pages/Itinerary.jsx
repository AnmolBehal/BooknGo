import React, { useContext, useState } from 'react';
import { ItineraryContext } from '../context/ItineraryContext';
import { ShoppingBag, Trash2, CreditCard, ArrowRight, Loader, ArrowLeft, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import PaymentModal from '../components/PaymentModal';
import api from '../services/api';
import { toast } from 'react-toastify';

const Itinerary = () => {
  const { itinerary, removeFromItinerary, clearItinerary } = useContext(ItineraryContext);
  const [showPayment, setShowPayment] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingBookings, setPendingBookings] = useState([]);
  const navigate = useNavigate();

  const totalAmount = itinerary.reduce((sum, item) => sum + item.totalPrice, 0);

  const handleCheckout = async () => {
    if (itinerary.length === 0) return;
    
    try {
      setLoading(true);
      const createdBookings = [];

      // Create all bookings in backend as 'pending'
      for (const item of itinerary) {
        const payload = {
          serviceType: item.bookingType,
          serviceId: item.bookingDetails.serviceId,
          serviceName: item.bookingDetails.serviceName,
          totalPrice: item.totalPrice,
          pricePerUnit: item.totalPrice / (item.quantity || 1), // approximate
          numberOfSeats: item.bookingType !== 'hotel' ? item.quantity : undefined,
          numberOfRooms: item.bookingType === 'hotel' ? item.quantity : undefined,
          travelDate: item.travelDate
        };

        const res = await api.post('/bookings', payload);
        if (res.data.success) {
          createdBookings.push(res.data.data);
        }
      }

      setPendingBookings(createdBookings);
      setShowPayment(true);
    } catch (error) {
      toast.error('Failed to prepare checkout. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    clearItinerary();
    toast.success('All items in your itinerary have been booked successfully!');
    navigate('/bookings');
  };

  if (itinerary.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24 px-4 flex flex-col items-center transition-colors duration-300">
        <button
          onClick={() => navigate('/')}
          className="absolute left-6 top-24 md:left-12 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white p-3 rounded-full border border-gray-200 dark:border-white/10 transition-all flex items-center justify-center group shadow-md z-20"
          title="Back to Home"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>
        <div className="bg-white dark:bg-slate-800 p-8 rounded-full mb-6 mt-12 shadow-lg shadow-blue-500/10 border border-gray-100 dark:border-transparent">
          <ShoppingBag className="w-20 h-20 text-slate-400 dark:text-slate-500" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Your Itinerary is Empty</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-md text-center mb-8">
          Looks like you haven't added any travel services to your basket yet. Explore our flights, hotels, and more to start planning your trip!
        </p>
        <Link to="/" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-bold transition-transform hover:scale-105 shadow-lg shadow-purple-500/25">
          Start Exploring
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative">
      <button
        onClick={() => navigate('/')}
        className="absolute left-4 top-24 sm:left-6 lg:left-8 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white p-2 sm:p-3 rounded-full border border-gray-200 dark:border-white/10 transition-all hidden sm:flex items-center justify-center group shadow-md z-20"
        title="Back to Home"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
      </button>
      <div className="max-w-5xl mx-auto sm:pl-16">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
          <ShoppingBag className="text-blue-500" /> Your Itinerary
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {itinerary.map((item) => (
              <motion.div
                key={item.itineraryId}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-white/10 shadow-lg relative group"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400 mb-3">
                      {item.bookingType}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{item.bookingDetails.serviceName}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                      Quantity: {item.quantity} | Date: {new Date(item.travelDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">₹{item.totalPrice}</p>
                    <button
                      onClick={() => removeFromItinerary(item.itineraryId)}
                      className="text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-500 mt-2 transition-colors flex items-center gap-1 text-sm ml-auto"
                    >
                      <Trash2 className="w-4 h-4" /> Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-white/10 shadow-lg sticky top-28">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 border-b border-gray-100 dark:border-white/10 pb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Items ({itinerary.length})</span>
                  <span>₹{totalAmount}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Taxes & Fees</span>
                  <span>₹0</span>
                </div>
                <div className="border-t border-gray-100 dark:border-white/10 pt-4 flex justify-between items-center">
                  <span className="text-slate-900 dark:text-white font-bold text-lg">Total</span>
                  <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600 dark:from-green-400 dark:to-emerald-500">
                    ₹{totalAmount}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={loading || itinerary.length === 0}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center"
              >
                {loading ? (
                  <><Clock className="w-4 h-4 inline mr-1 animate-spin" /> ...</>
                ) : (
                  'Pay Now'
                )}
              </button>
              
              <button 
                onClick={clearItinerary}
                className="w-full mt-4 text-slate-500 hover:text-red-400 text-sm font-medium transition-colors"
              >
                Clear Itinerary
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPayment && (
        <PaymentModal
          bookings={pendingBookings}
          onClose={() => setShowPayment(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

export default Itinerary;
