import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: "Essential Collection",
        price: "8%",
        period: "of monthly rent",
        description: "Comprehensive management for independent owners seeking reliable operational execution.",
        features: [
            "Rigorous tenant screening",
            "Rent collection & financial reporting",
            "24/7 maintenance coordination",
            "Annual property inspections",
            "Online owner portal access"
        ],
        highlighted: false
    },
    {
        name: "Premier Portfolio",
        price: "6%",
        period: "of monthly rent",
        description: "Bespoke service and strategic oversight for investors with multiple high-value assets.",
        features: [
            "Everything in Essential, plus:",
            "Dedicated senior portfolio manager",
            "Bi-annual detailed asset reviews",
            "Eviction protection guarantee",
            "Discounted project management fees",
            "Priority vendor dispatch"
        ],
        highlighted: true
    }
];

const Pricing = () => {
    return (
        <section className="py-24 bg-brand-cream relative overflow-hidden">

            {/* Background styling */}
            <div className="absolute top-0 inset-x-0 h-1/2 bg-brand-dark/5"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-brand-gold font-medium uppercase tracking-widest text-sm mb-4 block">Investment Structure</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">Transparent Value.</h2>
                    <p className="text-lg text-brand-gray font-sans">
                        Straightforward pricing tiers aligned with your investment strategy, with no hidden fees or unexpected charges.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.1 }}
                            className={`relative p-10 md:p-12 transition-all duration-300 ${plan.highlighted
                                ? 'bg-brand-dark text-brand-cream shadow-2xl scale-100 md:scale-105 z-10 border border-brand-gold/20'
                                : 'bg-white text-brand-dark shadow-lg border border-gray-100'
                                }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-brand-dark text-xs font-bold uppercase tracking-widest py-1.5 px-6 rounded-full shadow-md">
                                    Most Preferred
                                </div>
                            )}

                            <h3 className={`text-2xl font-serif mb-2 ${plan.highlighted ? 'text-white' : 'text-brand-dark'}`}>
                                {plan.name}
                            </h3>
                            <p className={`text-sm mb-6 pb-6 border-b ${plan.highlighted ? 'text-white/70 border-white/10' : 'text-brand-gray border-gray-100'}`}>
                                {plan.description}
                            </p>

                            <div className="mb-8 flex items-baseline gap-2">
                                <span className={`text-5xl font-serif ${plan.highlighted ? 'text-brand-gold' : 'text-brand-dark'}`}>
                                    {plan.price}
                                </span>
                                <span className={`text-sm ${plan.highlighted ? 'text-white/60' : 'text-brand-gray/60'}`}>
                                    {plan.period}
                                </span>
                            </div>

                            <ul className="space-y-4 mb-10">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check className={`w-5 h-5 shrink-0 mt-0.5 ${plan.highlighted ? 'text-brand-gold' : 'text-brand-dark'}`} />
                                        <span className={plan.highlighted ? 'text-white/80' : 'text-brand-gray'}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-4 text-sm tracking-wider uppercase font-medium transition-colors ${plan.highlighted
                                    ? 'bg-brand-gold text-brand-dark hover:bg-white'
                                    : 'bg-brand-dark text-brand-cream hover:bg-black'
                                    }`}
                            >
                                Select {plan.name}
                            </button>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Pricing;
