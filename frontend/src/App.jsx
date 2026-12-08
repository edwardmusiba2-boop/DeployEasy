import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Features from './components/Features.jsx';
import Tutorials from './components/Tutorials.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

import CustomerDashboard from './pages/CustomerDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

import './App.css';

const HomePage = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <HowItWorks />
            <Features />
            <Tutorials />
            <About />
            <Footer />
        </>
    );
};

function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/customer/dashboard" element={<CustomerDashboard />} />

            <Route path="/admin/dashboard" element={<AdminDashboard />} />

        </Routes>
    );
}

export default App;
