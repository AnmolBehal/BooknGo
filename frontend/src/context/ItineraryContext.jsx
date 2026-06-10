import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export const ItineraryContext = createContext();

export const useItinerary = () => {
  const context = useContext(ItineraryContext);
  if (!context) {
    throw new Error('useItinerary must be used within ItineraryProvider');
  }
  return context;
};

export const ItineraryProvider = ({ children }) => {
  const [itinerary, setItinerary] = useState(() => {
    const saved = localStorage.getItem('bookngo_itinerary');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('bookngo_itinerary', JSON.stringify(itinerary));
  }, [itinerary]);

  const addToItinerary = (item) => {
    // Generate a unique ID for the item since it hasn't been saved to DB yet
    const id = Date.now().toString() + Math.random().toString(36).substring(7);
    const newItem = { ...item, itineraryId: id };
    
    setItinerary((prev) => [...prev, newItem]);
    toast.success(`${item.bookingDetails.serviceName} added to itinerary!`);
  };

  const removeFromItinerary = (itineraryId) => {
    setItinerary((prev) => prev.filter(item => item.itineraryId !== itineraryId));
    toast.info('Item removed from itinerary');
  };

  const clearItinerary = () => {
    setItinerary([]);
  };

  return (
    <ItineraryContext.Provider value={{ itinerary, addToItinerary, removeFromItinerary, clearItinerary }}>
      {children}
    </ItineraryContext.Provider>
  );
};
