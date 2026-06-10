import React, { useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { CreditCard, Clock } from 'lucide-react';

const PaymentModal = ({ booking, bookings, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const isBulk = !!bookings && bookings.length > 0;
    const itemsToPay = isBulk ? bookings : [booking];
    const totalAmount = itemsToPay.reduce((sum, item) => sum + item.totalPrice, 0);
    const bookingIds = itemsToPay.map(item => item._id);

    const handlePayment = async () => {
        try {
            setLoading(true);
            setError(null);

            // Step 1: Create order
            const orderPayload = isBulk 
                ? { amount: totalAmount, bookingIds, description: 'Bulk Payment for Itinerary' }
                : { amount: booking.totalPrice, bookingId: booking._id, description: `Payment for ${booking.bookingType} booking` };

            const orderResponse = await api.post('/payments/create-order', orderPayload);

            const { orderId, amount } = orderResponse.data;

            // Step 2: Load Razorpay script
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.async = true;
            document.body.appendChild(script);

            script.onload = () => {
                // Step 3: Open Razorpay modal
                const options = {
                    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                    amount: amount,
                    currency: 'INR',
                    name: 'BOOKNGO',
                    description: isBulk ? 'Bulk Payment for Itinerary' : `Payment for ${booking.bookingType} booking`,
                    order_id: orderId,
                    handler: async (response) => {
                        // Step 4: Verify payment
                        try {
                            const verifyPayload = isBulk 
                                ? { orderId: response.razorpay_order_id, paymentId: response.razorpay_payment_id, signature: response.razorpay_signature, bookingIds }
                                : { orderId: response.razorpay_order_id, paymentId: response.razorpay_payment_id, signature: response.razorpay_signature, bookingId: booking._id };
                                
                            const verifyResponse = await api.post('/payments/verify', verifyPayload);

                            if (verifyResponse.data.success) {
                                toast.success(isBulk ? 'Bulk Payment successful! Bookings confirmed.' : 'Payment successful! Booking confirmed.');
                                onSuccess(verifyResponse.data.bookings || verifyResponse.data.booking);
                                onClose();
                            }
                        } catch (verifyError) {
                            setError(verifyError.response?.data?.message || 'Payment verification failed');
                            console.error(verifyError);
                        } finally {
                            setLoading(false);
                        }
                    },
                    prefill: {
                        email: itemsToPay[0]?.userEmail || 'customer@example.com'
                    },
                    theme: {
                        color: '#7c3aed'
                    },
                    modal: {
                        ondismiss: () => setLoading(false)
                    }
                };

                try {
                    const rzp = new window.Razorpay(options);
                    rzp.on('payment.failed', (response) => {
                        setError(`Payment failed: ${response.error.description}`);
                        setLoading(false);
                    });
                    rzp.open();
                } catch (e) {
                    setError('Failed to initialize Razorpay');
                    setLoading(false);
                }
            };
            
            script.onerror = () => {
                setError('Failed to load Razorpay script');
                setLoading(false);
            };
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white dark:bg-slate-800 rounded-lg p-8 max-w-md w-full mx-4 border border-transparent dark:border-white/10 shadow-2xl transition-colors duration-300">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><CreditCard className="w-6 h-6 text-purple-600 dark:text-purple-500" /> Complete Payment</h2>

                <div className="bg-gray-50 dark:bg-slate-700 rounded p-4 mb-6 max-h-48 overflow-y-auto border border-gray-100 dark:border-transparent">
                    {isBulk ? (
                        <>
                            <h3 className="text-slate-900 dark:text-white font-semibold mb-2">Itinerary Items ({bookings.length})</h3>
                            {bookings.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-600 dark:text-slate-300 capitalize">{item.bookingType}: {item.quantity} unit(s)</span>
                                    <span className="text-slate-900 dark:text-white font-semibold">₹{item.totalPrice}</span>
                                </div>
                            ))}
                        </>
                    ) : (
                        <>
                            <div className="flex justify-between mb-2">
                                <span className="text-slate-600 dark:text-slate-300">Booking Type:</span>
                                <span className="text-slate-900 dark:text-white font-semibold capitalize">{booking.bookingType}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span className="text-slate-600 dark:text-slate-300">Quantity:</span>
                                <span className="text-slate-900 dark:text-white font-semibold">{booking.quantity}</span>
                            </div>
                        </>
                    )}
                    <div className="border-t border-gray-200 dark:border-slate-600 pt-2 mt-2">
                        <div className="flex justify-between">
                            <span className="text-slate-700 dark:text-slate-300 font-semibold">Total Amount:</span>
                            <span className="text-green-600 dark:text-green-400 font-bold text-lg">₹{totalAmount}</span>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-600 rounded p-3 mb-4">
                        <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                    </div>
                )}

                <div className="space-y-3">
                    <button
                        onClick={handlePayment}
                        disabled={loading}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                        {loading ? <><Clock className="w-5 h-5 inline mr-2 animate-spin" /> Processing...</> : <><CreditCard className="w-5 h-5 inline mr-2" /> Pay with Razorpay</>}
                    </button>

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 text-center mt-4">
                    Safe & secure payments powered by Razorpay
                </p>
            </div>
        </div>
    );
};

export default PaymentModal;