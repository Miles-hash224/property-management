import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Clock, Headset, Users, Wrench } from 'lucide-react';

const features = [
    {
        icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />,
        title: "Complete Peace of Mind",
        description: "We handle the late-night calls, tenant screening, and legal compliance so you don't have to."
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-brand-gold" />,
        title: "Maximized Returns",
        description: "Data-driven pricing strategies and proactive maintenance ensure your investment performs to its highest potential."
    },
    {
        icon: <Users className="w-8 h-8 text-brand-gold" />,
        title: "Rigorous Tenant Selection",
        description: "Our comprehensive background, credit, and reference checks place reliable, long-term tenants in your property."
    },
    {
        icon: <Wrench className="w-8 h-8 text-brand-gold" />,
        title: "Proactive Maintenance",
        description: "We resolve small issues before they become costly repairs through our trusted network of premium vendors."
    },
    {
        icon: <Clock className="w-8 h-8 text-brand-gold" />,
        title: "Transparent Reporting",
        description: "Access your financial statements, maintenance logs, and property updates 24/7 through your owner portal."
    },
    {
        icon: <Headset className="w-8 h-8 text-brand-gold" />,
        title: "Bespoke Communication",
        description: "A dedicated property manager ensures you receive the high-touch, personalized service you deserve."
    }
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

const Features = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-brand-gold font-medium uppercase tracking-widest text-sm mb-4 block">Our Advantage</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">Uncompromising Quality.</h2>
                    <p className="text-lg text-brand-gray font-sans">
                        We don't just manage properties; we curate a stress-free ownership experience defined by meticulous luxury and rigorous standards.
                    </p>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="bg-brand-cream p-10 shadow-sm border border-brand-cream hover:border-brand-gold/20 transition-all duration-300 group"
                        >
                            <div className="mb-6 p-4 bg-white inline-block rounded-sm shadow-sm group-hover:bg-brand-gold/5 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-serif text-brand-dark mb-4">{feature.title}</h3>
                            <p className="text-brand-gray font-sans leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default Features;
