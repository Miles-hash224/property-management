import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
    return (
        <div className="pt-24 bg-brand-cream min-h-screen">

            {/* Hero Section */}
            <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/pricing_hero.png')" }}
                ></div>
                <div className="absolute inset-0 bg-brand-dark/40 mix-blend-multiply"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-6xl font-serif text-brand-cream text-center px-4"
                    >
                        Pricing & Services
                    </motion.h1>
                </div>
            </div>

            {/* Three Column Details Section */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">

                    {/* Column 1: Property Management */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col"
                    >
                        <h2 className="text-2xl font-serif text-brand-dark mb-8 text-center border-b border-brand-gold/30 pb-4">
                            Property Management
                        </h2>
                        <div className="text-brand-gray font-sans space-y-4 text-sm leading-relaxed">
                            <ul className="space-y-4 list-disc pl-5">
                                <li>
                                    Please call or request a quote through our "contact" section. We will need some basic details on the property. (Address, Number of bedrooms, Number of bathrooms, If a multi-apartment building, please provide number of units.)
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Column 2: Leasing services */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col"
                    >
                        <h2 className="text-2xl font-serif text-brand-dark mb-8 text-center border-b border-brand-gold/30 pb-4">
                            Leasing services
                        </h2>

                        <div className="mb-6">
                            <h3 className="font-serif text-brand-dark underline text-center mb-4">Full Leasing Service</h3>
                            <ul className="text-brand-gray font-sans space-y-3 text-sm leading-relaxed list-disc pl-5">
                                <li>Our full leasing service is equal to one month's full rent.</li>
                                <li>If you have 3 or more properties, Ask about our multiple property discount.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-serif text-brand-dark underline text-center mb-4">A-la-carte Services</h3>
                            <ul className="text-brand-gray font-sans space-y-3 text-sm leading-relaxed list-disc pl-5">
                                <li>Tenant Screening, Credit check, reference check, employment verification, lease negotiation & signing only. 35% of the montly rental amount.</li>
                                <li>Vacancy advertising only: (includes our advertising services and the initial communication with prospective tenant): 35% of the monthly rental amount.</li>
                                <li>Detailed Marketing Consultation $150 (<strong>free with any other service.</strong>)</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Column 3: Registration services */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col"
                    >
                        <h2 className="text-2xl font-serif text-brand-dark mb-8 text-center border-b border-brand-gold/30 pb-4">
                            Registration services
                        </h2>

                        <div className="mb-6">
                            <h3 className="font-serif text-brand-dark underline text-center mb-4">Rental Property Registration</h3>
                            <ul className="text-brand-gray font-sans space-y-3 text-sm leading-relaxed list-disc pl-5">
                                <li>Single-unit house or condo: $500</li>
                                <li>Two-unit row-home $600</li>
                                <li>Multi-unit apartment building: Depends on number of units.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-serif text-brand-dark underline text-center mb-4">Certificate Of Occupancy</h3>
                            <ul className="text-brand-gray font-sans space-y-3 text-sm leading-relaxed list-disc pl-5">
                                <li>Pricing for certificates of occupancy can vary greatly pending which C of O you need and how large your property is. g.</li>
                            </ul>
                        </div>
                    </motion.div>

                </div>

                {/* CTA */}
                <div className="mt-24 text-center">
                    <a href="/contact" className="inline-block bg-brand-dark text-brand-cream px-10 py-4 font-sans text-sm tracking-wider uppercase hover:bg-brand-gold transition-colors shadow-lg">
                        Request a Custom Quote
                    </a>
                </div>

            </div>
        </div>
    );
};

export default Pricing;
