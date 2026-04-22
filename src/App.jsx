import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// N'importou les pages li creyinahom
import Main from './pages/Main';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AITracker from './pages/AITracker';
import Consultation from './pages/Consultation';
import Payment from './pages/Payment';
import Patient from './pages/Patient';
import Doctor from './pages/Doctor';
import Plans from './pages/Plans';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Community from './pages/Community';
import Admin from './pages/Admin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Hna n7edou les liens (URLs) */}
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/ai-tracker" element={<AITracker />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/patient" element={<Patient />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/community" element={<Community />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;