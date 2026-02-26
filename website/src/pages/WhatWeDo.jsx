import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, Key, ShieldCheck, Clock, Heart } from 'lucide-react';

const WhatWeDo = () => {
    return (
        <div className="pt-32 bg-brand-cream min-h-screen">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <span className="text-brand-gold font-sans font-medium uppercase tracking-widest text-sm mb-6 block">Our Philosophy</span>
                    <h1 className="text-5xl md:text-6xl font-serif text-brand-dark leading-tight mb-8">
                        We manage property efficiently and effectively.
                    </h1>
                    <p className="text-xl text-brand-gray font-sans leading-relaxed">
                        Sherman Cooper Property Management is a boutique firm dedicated to providing exceptional, hands-on leasing and management services tailored specifically to the Washington D.C. market.
                    </p>
                </motion.div>
            </div>

            {/* Split Content Section */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-32">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="aspect-[4/5] overflow-hidden shadow-2xl relative">
                            <img
                                src="/what-we-do-interior.png"
                                alt="Luxury Rowhome Interior"
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute inset-0 border border-brand-gold/30 m-4 pointer-events-none"></div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full lg:w-1/2 space-y-12"
                    >
                        <div>
                            <h2 className="text-3xl font-serif text-brand-dark mb-4">A Boutique Approach to Management</h2>
                            <p className="text-brand-gray font-sans leading-relaxed">
                                We take immense pride in delivering management and leasing services that perfectly balance excellence with affordability. By intentionally maintaining a boutique structure, we ensure that every client receives the personalized, one-on-one customer service they deserve. We don't just manage buildings; we manage investments.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-3">
                                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-2">
                                    <Home className="w-6 h-6" />
                                </div>
                                <h3 className="font-serif text-xl text-brand-dark">Single-Family</h3>
                                <p className="text-sm text-brand-gray font-sans">Comprehensive care for individualized D.C. residences.</p>
                            </div>
                            <div className="flex flex-col gap-3">
                                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-2">
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <h3 className="font-serif text-xl text-brand-dark">Multi-Family</h3>
                                <p className="text-sm text-brand-gray font-sans">Strategic management for rowhomes and multi-unit assets.</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Rapid Response Highlight */}
            <div className="bg-brand-dark text-brand-cream py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="md:col-span-1"
                        >
                            <h2 className="text-4xl font-serif mb-6 text-white">The Standard of Care</h2>
                            <div className="w-16 h-1 px-auto mx-auto md:mx-0 bg-brand-gold mb-8"></div>
                        </motion.div>

                        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="space-y-4"
                            >
                                <Heart className="w-8 h-8 text-brand-gold mx-auto md:mx-0" />
                                <h3 className="text-2xl font-serif text-white">Treated Like Our Own</h3>
                                <p className="text-brand-cream/80 font-sans leading-relaxed">
                                    We take exceptional care of every property in our portfolio. Our operational philosophy is simple: we manage, protect, and maintain your property as if it were our own children.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="space-y-4"
                            >
                                <Clock className="w-8 h-8 text-brand-gold mx-auto md:mx-0" />
                                <h3 className="text-2xl font-serif text-white">Rapid Response System</h3>
                                <p className="text-brand-cream/80 font-sans leading-relaxed">
                                    Our unique infrastructure allows us to respond to tenant questions, maintenance requests, and emergencies immediately. When the unexpected arises, we are always ready and prepared to step in right away.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default WhatWeDo;
