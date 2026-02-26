import React from 'react';
import { motion } from 'framer-motion';
import { Check, ClipboardCheck, Home, Key } from 'lucide-react';

const Services = () => {
    return (
        <div className="pt-32 bg-brand-cream min-h-screen">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto"
                >
                    <span className="text-brand-gold font-sans font-medium uppercase tracking-widest text-sm mb-6 block">Our Expertise</span>
                    <h1 className="text-5xl md:text-6xl font-serif text-brand-dark leading-tight mb-8">
                        Comprehensive Services
                    </h1>
                    <p className="text-xl text-brand-gray font-sans leading-relaxed">
                        From full-service property management to strategic leasing and compliance, we handle the complexities of your investment so you don't have to.
                    </p>
                </motion.div>
            </div>

            {/* Services Grid */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">

                    {/* Column 1: Property Management */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col bg-white border border-brand-gold/10 shadow-sm rounded-sm overflow-hidden"
                    >
                        <div className="h-64 overflow-hidden relative group">
                            <img src="/service-management.png" alt="Property Management" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-brand-dark/20 transition-colors group-hover:bg-brand-dark/10"></div>
                        </div>
                        <div className="p-10 flex-1 flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <Home className="w-8 h-8 text-brand-gold" />
                                <h2 className="text-3xl font-serif text-brand-dark">Property Management</h2>
                            </div>
                            <p className="text-brand-gray/80 font-sans text-sm mb-8 leading-relaxed italic">
                                Our standard property management agreement covers the following services:
                            </p>
                            <ul className="space-y-4 font-sans text-brand-gray">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Rent payment collection & forwarding (check, direct bank transfer, PayPal)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Utility payment management (if required)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>24-hour emergency hot line for your tenants to contact us</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Routine preventive maintenance (changing out HVAC filters quarterly, etc)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Supervision of contractors for services (landscaping, snow removal, contractor repairs, etc)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Consulting with you on ways to improve the marketability and attractiveness of your home</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Monthly & Annual financial reports</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Website build specifically for your property that you can access for detailed billing statements, review of ongoing work orders, etc and that your tenants can access to pay their rent & submit online trouble tickets.</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Column 2: Leasing Services */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col bg-white border border-brand-gold/10 shadow-sm rounded-sm overflow-hidden"
                    >
                        <div className="h-64 overflow-hidden relative group">
                            <img src="/service-leasing.png" alt="Leasing Services" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-brand-dark/20 transition-colors group-hover:bg-brand-dark/10"></div>
                        </div>
                        <div className="p-10 flex-1 flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <Key className="w-8 h-8 text-brand-gold" />
                                <h2 className="text-3xl font-serif text-brand-dark">Leasing Services</h2>
                            </div>
                            <p className="text-brand-gray/80 font-sans text-sm mb-8 leading-relaxed italic">
                                Our full leasing services include the following:
                            </p>
                            <ul className="space-y-4 font-sans text-brand-gray">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Aggressively advertising your vacancy on numerous online platforms</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Taking professional-quality photos of your home to use in advertising</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Showing your home to prospective tenants</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Screening prospective tenants (including a credit check, criminal background check, employment verification, court records check and reference check)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Lease negotiation and signing with new tenants</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Move-in inspection and orientation</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>Security deposit management (we can hold the deposit in an escrow account or forward it to you if we're not managing the property)</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Column 3: Rental Registration */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col bg-white border border-brand-gold/10 shadow-sm rounded-sm overflow-hidden"
                    >
                        <div className="h-64 overflow-hidden relative group">
                            <img src="/service-registration.png" alt="Rental Registration" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-brand-dark/20 transition-colors group-hover:bg-brand-dark/10"></div>
                        </div>
                        <div className="p-10 flex-1 flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <ClipboardCheck className="w-8 h-8 text-brand-gold" />
                                <h2 className="text-3xl font-serif text-brand-dark">Rental Registration</h2>
                            </div>
                            <ul className="space-y-6 font-sans text-brand-gray mt-6">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                    <span>All rentals in DC require the appropriate rental license.</span>
                                </li>

                                <li className="mt-8 border-t border-gray-100 pt-8">
                                    <div className="text-center mb-6">
                                        <h3 className="font-serif text-xl text-brand-dark underline decoration-brand-gold/50 underline-offset-4">Certificate Of Occupancy</h3>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                        <span>If you have any rental other than a one family condo/apt you need an appropriate C of O. We only obtain C of O's for clients hiring us for our full leasing service or active property management.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Services;
