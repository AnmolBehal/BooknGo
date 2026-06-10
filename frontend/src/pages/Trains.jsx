import React, { useState, useEffect, useContext, useMemo } from 'react';
import { toast } from 'react-toastify';
import { TrainFront, Clock, Star, CreditCard } from 'lucide-react';
import PaymentModal from '../components/PaymentModal';
import { AuthContext } from '../context/AuthContext';
import { ItineraryContext } from '../context/ItineraryContext';
import bookingService from '../services/bookingService';

const Trains = ({ searchTerm }) => {
  const { auth } = useContext(AuthContext);
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState(1);
  const [paymentBooking, setPaymentBooking] = useState(null);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const { addToItinerary } = useContext(ItineraryContext);

  const filteredTrains = useMemo(() => {
    if (!searchTerm) return trains;
    const lowerSearch = searchTerm.toLowerCase();
    return trains.filter(t => 
      t.from?.toLowerCase().includes(lowerSearch) ||
      t.to?.toLowerCase().includes(lowerSearch) ||
      t.name?.toLowerCase().includes(lowerSearch) ||
      t.trainNumber?.toString().includes(lowerSearch)
    );
  }, [trains, searchTerm]);

  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    try {
      setLoading(true);
      const response = await bookingService.getAllTrains();
      setTrains(response.data.trains || []);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to load trains');
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (train) => {
    try {
      const bookingData = {
        trainId: train._id,
        seats: selectedSeats,
        travelDate: new Date()
      };

      const response = await bookingService.bookTrain(bookingData);
      const booking = response.data.booking;

      setPaymentBooking({
        _id: booking._id,
        bookingType: 'train',
        bookingDetails: {
          serviceName: train.name
        },
        quantity: selectedSeats,
        totalPrice: booking.totalPrice,
        userEmail: auth.user?.email
      });

      setSelectedTrain(null);
    } catch (error) {
      console.error('Booking error:', error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handlePaymentSuccess = () => {
    toast.success('Booking confirmed! Check your booking history.');
    fetchTrains();
    setPaymentBooking(null);
  };

  const handleAddToItinerary = (train) => {
    const item = {
      bookingType: 'train',
      bookingDetails: {
        serviceId: train._id,
        serviceName: train.name
      },
      quantity: selectedSeats,
      totalPrice: train.price * selectedSeats,
      travelDate: new Date()
    };

    addToItinerary(item);
    setSelectedTrain(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-slate-400 text-xl flex items-center justify-center gap-2"><Clock className="w-5 h-5 animate-spin" /> Searching trains...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Trains List */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="mb-6 flex justify-between items-center text-slate-600 dark:text-slate-300">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Available Trains</h2>
          <p>{filteredTrains.length} results found</p>
        </div>

        {filteredTrains.length === 0 ? (
          <div className="text-center text-slate-500 py-12 bg-gray-100/50 dark:bg-slate-800/30 rounded-2xl border border-gray-200 dark:border-white/5 backdrop-blur-sm">
            <p className="text-lg">{searchTerm ? `No trains found matching "${searchTerm}"` : 'No trains available'}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTrains.map((train) => (
              <div
                key={train._id}
                className="bg-white/80 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-600 transition-all hover:shadow-lg"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Train Info */}
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{train.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">#{train.trainNumber}</p>
                    <span className="inline-block mt-2 px-2 py-1 rounded text-xs bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30 capitalize font-medium">
                      {train.seatClass}
                    </span>
                  </div>

                  {/* From City & Time */}
                  <div className="md:col-span-2 text-center md:text-left">
                    <p className="text-sm text-slate-500 dark:text-slate-400">From</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">{train.from}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{train.departureTime}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Departure</p>
                  </div>

                  {/* Duration */}
                  <div className="md:col-span-2 text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{train.duration}</p>
                    <div className="flex items-center justify-center gap-2">
                      <div className="h-px bg-gray-300 dark:bg-slate-600 flex-1"></div>
                      <span className="mx-2"><TrainFront className="w-6 h-6 text-slate-400" /></span>
                      <div className="h-px bg-gray-300 dark:bg-slate-600 flex-1"></div>
                    </div>
                  </div>

                  {/* To City & Time */}
                  <div className="md:col-span-2 text-center md:text-left">
                    <p className="text-sm text-slate-500 dark:text-slate-400">To</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">{train.to}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{train.arrivalTime}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Arrival</p>
                  </div>

                  {/* Price & Rating */}
                  <div className="md:col-span-2 text-center">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">₹{train.price}</p>
                    <p className="text-sm text-yellow-500 dark:text-yellow-400 font-semibold mt-1 flex items-center justify-center gap-1"><Star className="w-4 h-4 fill-current" /> {train.rating}</p>
                    <p className="text-xs text-slate-500 mt-1">{train.availableSeats} seats left</p>
                  </div>

                  {/* Book Button */}
                  <div className="md:col-span-2">
                    {selectedTrain === train._id ? (
                      <div className="space-y-2">
                        <input
                          type="number"
                          min="1"
                          max={train.availableSeats}
                          value={selectedSeats}
                          onChange={(e) => setSelectedSeats(parseInt(e.target.value))}
                          className="w-full bg-gray-50 dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 rounded border border-gray-300 dark:border-slate-600 focus:border-blue-500 focus:outline-none text-sm"
                        />
                        <p className="text-sm text-slate-600 dark:text-slate-300 text-center font-semibold">
                          Total: ₹{(train.price * selectedSeats).toLocaleString()}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAddToItinerary(train)}
                            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-bold py-2 rounded transition-all text-xs sm:text-sm"
                          >
                            Add
                          </button>
                          <button
                            onClick={() => handleBook(train)}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition-colors text-xs sm:text-sm"
                          >
                            <CreditCard className="w-4 h-4 inline mr-1" /> Pay Now
                          </button>
                        </div>
                        <button
                          onClick={() => setSelectedTrain(null)}
                          className="w-full bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-slate-700 dark:text-white font-semibold py-2 rounded transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedTrain(train._id)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors"
                      >
                        Book Now →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {paymentBooking && (
        <PaymentModal
          booking={paymentBooking}
          onClose={() => setPaymentBooking(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

export default Trains;
