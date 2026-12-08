
import Navbar from './components/Navbar.jsx';
import './App.css';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Features from './components/Features.jsx';
import Tutorials from './components/Tutorials.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';


function App() {
    return (
        <>
            <Navbar />

            <ScrollReveal>
                <Hero />
            </ScrollReveal>

            <ScrollReveal>
                <HowItWorks />
            </ScrollReveal>

            <ScrollReveal>
                <Features />
            </ScrollReveal>

            <ScrollReveal>
                <Tutorials />
            </ScrollReveal>

            <ScrollReveal>
                <About />
            </ScrollReveal>

            <ScrollReveal>
                <Footer />
            </ScrollReveal>
        </>
    );
}

export default App;