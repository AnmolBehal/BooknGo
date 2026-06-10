import React, { useState, useEffect, useContext } from 'react';
import { User, Lock, Camera, Save, Loader, ClipboardList, Calendar, Clock, Film, TrainFront, Bus, Hotel, Plane, FileText } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../services/api';
import bookingService from '../services/bookingService';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Profile = () => {
  const { auth, setAuth } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('details'); // 'details' or 'password' or 'bookings'
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: auth?.user?.firstName || '',
    lastName: auth?.user?.lastName || '',
    profilePicture: auth?.user?.profilePicture || ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users/profile');
      if (res.data.success) {
        setFormData({
          firstName: res.data.data.firstName || auth?.user?.firstName || '',
          lastName: res.data.data.lastName || auth?.user?.lastName || '',
          profilePicture: res.data.data.profilePicture || auth?.user?.profilePicture || ''
        });
      }
    } catch (error) {
      console.error('Failed to load profile details:', error);
      // Suppressed toast error because fallback to auth.user works fine
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      setBookingsLoading(true);
      const response = await bookingService.getUserBookings();
      setBookings(response.data.data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setBookingsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchBookings();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
        case 'confirmed': return 'text-green-500 dark:text-green-400';
        case 'pending': return 'text-yellow-500 dark:text-yellow-400';
        case 'cancelled': return 'text-red-500 dark:text-red-400';
        default: return 'text-slate-500 dark:text-slate-400';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
        case 'movie': return <Film className="w-6 h-6" />;
        case 'train': return <TrainFront className="w-6 h-6" />;
        case 'bus': return <Bus className="w-6 h-6" />;
        case 'hotel': return <Hotel className="w-6 h-6" />;
        case 'flight': return <Plane className="w-6 h-6" />;
        default: return <FileText className="w-6 h-6" />;
    }
  };

  const handleDetailsSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await api.put('/users/profile', formData);
      if (res.data.success) {
        toast.success('Profile updated successfully!');
        // Update local auth state with new details
        const updatedUser = { ...auth.user, ...res.data.data };
        setAuth({ ...auth, user: updatedUser });
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match!');
      return;
    }
    
    try {
      setSaving(true);
      const res = await api.put('/users/password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      if (res.data.success) {
        toast.success('Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center transition-colors duration-300">
        <Loader className="w-10 h-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <Navbar />
      <div className="pt-12 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-200 dark:border-white/10 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-10 text-center relative">
            <div className="relative inline-block group">
              {formData.profilePicture ? (
                <img src={formData.profilePicture} alt="Profile" className="w-24 h-24 rounded-full border-4 border-white/50 dark:border-white/20 object-cover" />
              ) : (
                <div className="w-24 h-24 rounded-full border-4 border-white/50 dark:border-white/20 bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-4xl font-bold text-slate-800 dark:text-white">
                  {formData.firstName?.[0]}
                </div>
              )}
              {/* Optional: Add camera icon overlay for picture upload later */}
            </div>
            <h2 className="mt-4 text-2xl font-bold text-white">{formData.firstName} {formData.lastName}</h2>
            <p className="text-blue-100 mb-6">{auth.user?.email}</p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-slate-800/50">
            <button
              onClick={() => setActiveTab('details')}
              className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'details' ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 bg-white dark:bg-white/5' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <User className="w-4 h-4" /> Personal Details
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'bookings' ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 bg-white dark:bg-white/5' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <ClipboardList className="w-4 h-4" /> My Bookings
            </button>
            <button
              onClick={() => setActiveTab('password')}
              className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'password' ? 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-400 bg-white dark:bg-white/5' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Lock className="w-4 h-4" /> Security
            </button>
          </div>

          {/* Forms */}
          <div className="p-8">
            {activeTab === 'details' ? (
              <form onSubmit={handleDetailsSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">First Name</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Last Name</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Profile Picture URL</label>
                  <div className="flex gap-4 items-center">
                    <input
                      type="url"
                      placeholder="https://example.com/avatar.png"
                      value={formData.profilePicture}
                      onChange={(e) => setFormData({...formData, profilePicture: e.target.value})}
                      className="flex-1 bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                    <Camera className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">Paste an image URL to update your avatar.</p>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors disabled:opacity-50"
                  >
                    {saving ? <Loader className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    Save Changes
                  </button>
                </div>
              </form>
            ) : activeTab === 'bookings' ? (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {bookingsLoading ? (
                  <div className="flex justify-center items-center py-8">
                    <Clock className="w-8 h-8 animate-spin text-blue-500" />
                  </div>
                ) : bookings.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                    <p>No recent bookings found.</p>
                  </div>
                ) : (
                  bookings.map((booking) => (
                    <div key={booking._id} className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-white dark:bg-slate-800 rounded-full text-blue-500 shadow-sm">
                          {getTypeIcon(booking.bookingType)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white capitalize">{booking.bookingType} • {booking.bookingDetails?.serviceName}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
                            <Calendar className="w-3 h-3" /> {new Date(booking.travelDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-left md:text-right w-full md:w-auto">
                        <p className="font-bold text-green-600 dark:text-green-400">₹{booking.totalPrice}</p>
                        <p className={`text-sm font-semibold capitalize mt-1 ${getStatusColor(booking.bookingStatus)}`}>
                          {booking.bookingStatus}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <form onSubmit={handlePasswordSubmit} className="space-y-6 max-w-md mx-auto">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Current Password</label>
                  <input
                    type="password"
                    required
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                    className="w-full bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">New Password</label>
                  <input
                    type="password"
                    required
                    minLength="6"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                    className="w-full bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    minLength="6"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                    className="w-full bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors disabled:opacity-50 w-full justify-center"
                  >
                    {saving ? <Loader className="w-5 h-5 animate-spin" /> : <Lock className="w-5 h-5" />}
                    Update Security
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
    </div>
  );
};

export default Profile;
