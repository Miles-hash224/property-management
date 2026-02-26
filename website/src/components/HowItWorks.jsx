import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        number: "01",
        title: "Discovery & Appraisal",
        description: "We begin with an in-depth consultation and property walkthrough to understand your goals and determine optimal market positioning."
    },
    {
        number: "02",
        title: "Curation & Preparation",
        description: "Our team oversees any necessary enhancements, captures stunning editorial-style photography, and launches an exclusive marketing campaign."
    },
    {
        number: "03",
        title: "Placement & Management",
        description: "After rigorously selecting the ideal tenant, we transition your property into our proactive management portfolio, ensuring lasting performance."
    }
];

const HowItWorks = () => {
    return (
        <section className="py-24 bg-brand-dark text-brand-cream relative overflow-hidden">

            {/* Background accents */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
                    <div className="max-w-xl">
                        <span className="text-brand-gold font-medium uppercase tracking-widest text-sm mb-4 block">The Process</span>
                        <h2 className="text-4xl md:text-5xl font-serif mb-6">Refined Simplicity.</h2>
                        <p className="text-lg text-white/70 font-sans">
                            A seamless transition designed to protect your time and elevate your investment from day one.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 relative">

                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-px bg-white/10 z-0">
                        <motion.div
                            className="h-full bg-brand-gold"
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            viewport={{ once: true }}
                        />
                    </div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true, amount: 0.1 }}
                            className="relative z-10 text-center md:text-left"
                        >
                            <div className="w-24 h-24 mx-auto md:mx-0 bg-brand-dark border border-white/20 shadow-xl flex items-center justify-center mb-8 relative">
                                <span className="text-3xl font-serif text-brand-gold">{step.number}</span>
                                {/* Glow behind number box */}
                                <div className="absolute inset-0 bg-brand-gold/10 blur-xl -z-10"></div>
                            </div>

                            <h3 className="text-2xl font-serif mb-4">{step.title}</h3>
                            <p className="text-white/60 font-sans leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HowItWorks;
