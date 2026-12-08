
import Navbar from './components/Navbar.jsx';
import './App.css';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Features from './components/Features.jsx';
import Tutorials from './components/Tutorials.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';

function App() {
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
}

export default App;
