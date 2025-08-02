import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import SearchResults from '../pages/SearchResults/SearchResults';
import SeatSelection from '../pages/SeatSelection/SeatSelection';
import Checkout from '../pages/Checkout/Checkout';
import BookingSuccess from '../pages/BookingSuccess/BookingSuccess';
import { useAuth } from '../hooks/useAuth';
import ProtectedRoute from '../components/common/ProtectedRoute';

///auth pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';


const AppRoutes = () => {
    const { isAuthenticated } = useAuth();
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search-results" element={  <ProtectedRoute>
            <SearchResults />
          </ProtectedRoute>} />
      <Route path="/seat-selection"   element={
          <ProtectedRoute>
            <SeatSelection />
          </ProtectedRoute>
        } />
      <Route path="/checkout" element={  <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>} />
      <Route path="/booking-success" element={  <ProtectedRoute>
            <BookingSuccess />
          </ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default AppRoutes;