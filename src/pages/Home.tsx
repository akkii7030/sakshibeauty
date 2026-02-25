import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/public/Hero';
import Services from '../components/public/Services';
import About from '../components/public/About';
import Gallery from '../components/public/Gallery';
import Testimonials from '../components/public/Testimonials';
import Offers from '../components/public/Offers';
import Contact from '../components/public/Contact';

const Home: React.FC = () => {
    const scrollRef = useScrollReveal();

    return (
        <div ref={scrollRef} className="min-h-screen">
            <Navbar />
            <main className="pb-16 md:pb-0"> {/* Padding for mobile fixed CTAs */}
                <Hero />
                <Services />
                <About />
                <Gallery />
                <Testimonials />
                <Offers />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
