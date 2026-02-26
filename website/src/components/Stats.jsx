import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { value: "0", suffix: "%", label: "Eviction Rate" },
    { value: "99", suffix: "%", label: "Occupancy Rate" },
    { value: "15", suffix: "+", label: "Years in D.C." },
    { value: "$50", suffix: "M+", label: "Assets Managed" }
];

const Stats = () => {
    return (
        <section className="py-20 bg-brand-gold text-brand-dark">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-x divide-brand-dark/20">

                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="flex flex-col justify-center px-4"
                        >
                            <div className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-2 flex items-baseline justify-center">
                                <span>{stat.value}</span>
                                <span className="text-3xl md:text-4xl ml-1">{stat.suffix}</span>
                            </div>
                            <div className="text-sm md:text-base font-sans tracking-widest uppercase font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Stats;
