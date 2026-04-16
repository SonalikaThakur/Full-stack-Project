import './App.css';
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Services from './pages/Services';
import Providers from './pages/Providers';
import Dashboard from './pages/Dashboard';
import ProviderDetail from './pages/ProviderDetail';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [userBookings, setUserBookings] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState('user'); // 'user' or 'provider'
  const [userData, setUserData] = useState({ name: '', email: '', phone: '', type: 'user' });

  const handleBooking = (booking) => {
    setUserBookings([...userBookings, { ...booking, id: Date.now(), status: 'pending' }]);
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Header
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
          userData={userData}
          userType={userType}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/providers" element={<Providers />} />
            <Route path="/provider/:id" element={<ProviderDetail onBook={handleBooking} />} />
            <Route path="/dashboard" element={<Dashboard bookings={userBookings} userType={userType} />} />
            <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setUserData={setUserData} setUserType={setUserType} />} />
            <Route path="/register" element={<Register setIsLoggedIn={setIsLoggedIn} setUserData={setUserData} setUserType={setUserType} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}