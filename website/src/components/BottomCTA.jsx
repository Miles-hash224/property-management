import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BottomCTA = () => {
    return (
        <section className="py-32 bg-brand-dark text-brand-cream relative overflow-hidden">

            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 transform translate-x-1/2 -skew-x-12"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full border border-brand-gold/20 -translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                >
                    <span className="text-brand-gold font-medium uppercase tracking-widest text-sm mb-6 block">Ready to Elevate Your Portfolio?</span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 leading-tight">
                        Exceptional Properties<br />Demand Exceptional Management.
                    </h2>
                    <p className="text-lg md:text-xl text-white/70 font-sans max-w-2xl mx-auto mb-12">
                        Schedule a confidential consultation to discuss your specific investment goals and discover how our bespoke approach can maximize your returns.
                    </p>

                    <Link to="/contact">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-brand-gold text-brand-dark px-10 py-5 rounded-sm text-sm tracking-widest uppercase font-bold shadow-2xl hover:bg-white inset-ring inset-ring-brand-gold transition-colors"
                        >
                            Get Started Today!
                        </motion.div>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default BottomCTA;
