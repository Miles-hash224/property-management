import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import BottomCTA from '../components/BottomCTA';

const Home = () => {
    return (
        <>
            <Hero />
            <Features />
            <HowItWorks />
            <Stats />
            <Testimonials />
            <Pricing />
            <FAQ />
            <BottomCTA />
        </>
    );
};

export default Home;
