import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import './styles/global.css';

const App = () => {
  return (
    <BrowserRouter>
      <BookingProvider>
        <AuthProvider>
        <div className="App">
          <AppRoutes />
        </div>
      </AuthProvider>
      </BookingProvider>
    </BrowserRouter>
  );
};

export default App;