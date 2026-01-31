
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import './Professional.css';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import InvestorDashboard from './InvestorDashboard';
import BrokerDashboard from './BrokerDashboard';
import AdminDashboard from './AdminDashboard';
import ClientDetailsPage from './ClientDetailsPage';
import RealDataTest from './components/RealDataTest';
import AMFIDataTest from './components/AMFIDataTest';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/test-real-data" element={<RealDataTest />} />
            <Route path="/test-amfi-data" element={<AMFIDataTest />} />
            <Route path="/investor/*" element={<InvestorDashboard />} />
            <Route path="/broker/client/:id" element={<ClientDetailsPage />} />
            <Route path="/broker/*" element={<BrokerDashboard />} />
            <Route path="/admin/*" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
