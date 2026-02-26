import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        quote: "Sherman Cooper completely transformed my portfolio. Their rigorous standards and proactive approach have increased my ROI by 15% while completely eliminating my stress.",
        name: "Eleanor Vance",
        title: "Portfolio Investor",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop"
    },
    {
        quote: "I’ve worked with five management companies in D.C. over the last decade. None come close to the transparency and bespoke service level provided here. Elite.",
        name: "Marcus Sterling",
        title: "Real Estate Developer",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-brand-gold font-medium uppercase tracking-widest text-sm mb-4 block">Client Perspectives</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">Trusted by D.C.'s Finest.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.1 }}
                            className="bg-brand-cream p-10 md:p-12 relative"
                        >
                            {/* Decorative quote mark */}
                            <div className="absolute top-6 left-6 text-6xl font-serif text-brand-gold/20 leading-none">"</div>

                            <div className="relative z-10">
                                <p className="text-xl md:text-2xl font-serif text-brand-dark leading-snug mb-8">
                                    "{testimonial.quote}"
                                </p>

                                <div className="flex items-center gap-4">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold shadow-sm grayscale hover:grayscale-0 transition-all duration-500"
                                    />
                                    <div>
                                        <h4 className="font-serif font-medium text-lg text-brand-dark">{testimonial.name}</h4>
                                        <span className="text-sm font-sans tracking-wide text-brand-gray/80 uppercase">{testimonial.title}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
