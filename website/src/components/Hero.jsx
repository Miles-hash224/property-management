import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center bg-brand-cream overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between w-full h-full py-20 lg:py-0">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full lg:w-1/2 z-10"
                >
                    <div className="mb-8">
                        <img src="/logo.png" alt="Sherman Cooper Logo" className="h-20 md:h-24 w-auto object-contain drop-shadow-md" />
                    </div>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brand-dark leading-tight mb-8">
                        Elevating the Standard of Property Ownership.
                    </h1>
                    <p className="text-lg md:text-xl text-brand-gray mb-10 max-w-lg font-sans leading-relaxed">
                        Experience Washington D.C.'s most refined property management, offering transparent communication, effortless returns, and total peace of mind.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link to="/contact">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-block bg-brand-dark text-brand-cream px-8 py-4 rounded-sm text-sm tracking-wider uppercase font-medium shadow-xl hover:bg-black transition-colors"
                            >
                                Get Started Today!
                            </motion.div>
                        </Link>
                    </div>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="w-full lg:w-5/12 mt-16 lg:mt-0 relative"
                >
                    <div className="aspect-[4/5] overflow-hidden rounded-t-full shadow-2xl relative">
                        <img
                            src="/hero-image.webp"
                            alt="Luxury Washington D.C. apartment interior"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 border border-brand-gold/30 rounded-t-full m-4 pointer-events-none"></div>
                    </div>

                    {/* Decorative element */}
                    <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl"></div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
