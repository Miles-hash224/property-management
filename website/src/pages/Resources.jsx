import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CreditCard, FileWarning, ClipboardCheck } from 'lucide-react';

const tenantResources = [
    {
        title: "Rental Application",
        url: "https://shermancooper.managebuilding.com/Resident/rental-application/new",
        icon: <ClipboardCheck className="w-6 h-6" />,
        description: "Apply for one of our available properties online."
    },
    {
        title: "Pay Rent",
        url: "http://www.rentshare.com",
        icon: <CreditCard className="w-6 h-6" />,
        description: "Securely pay your rent online via RentShare."
    },
    {
        title: "Lead Pamphlet",
        url: "https://www.shermancooper.com/_files/ugd/aed228_9acd6bbd7f4194ec9fccdcbfca07ca66.pdf",
        icon: <FileWarning className="w-6 h-6" />,
        description: "Important information regarding lead-based paint."
    },
    {
        title: "Rental Registration Information",
        url: "https://dcra.dc.gov/service/get-one-family-rental-license",
        icon: <FileText className="w-6 h-6" />,
        description: "DC Government rental housing registration details."
    }
];

const Resources = () => {
    return (
        <div className="pt-32 pb-24 bg-brand-cream min-h-screen">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-brand-gold font-sans font-medium uppercase tracking-widest text-sm mb-6 block">Helpful Links</span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark">Resources</h1>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Tenant Resources Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl font-serif text-brand-dark mb-10 pb-4 border-b border-brand-gold/30">
                            Tenant Resources
                        </h2>

                        <div className="space-y-6">
                            {tenantResources.map((resource, index) => (
                                <a
                                    key={index}
                                    href={resource.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block p-6 bg-white border border-brand-dark/10 hover:border-brand-gold transition-all duration-300 shadow-sm hover:shadow-md"
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className="text-brand-gold mt-1 group-hover:scale-110 transition-transform duration-300">
                                            {resource.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-serif text-brand-dark group-hover:text-brand-gold transition-colors duration-300 mb-2">
                                                {resource.title}
                                            </h3>
                                            <p className="text-sm text-brand-gray font-sans leading-relaxed">
                                                {resource.description}
                                            </p>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Owner Resources Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-serif text-brand-dark mb-10 pb-4 border-b border-brand-gold/30">
                            Owner Resources
                        </h2>

                        <div className="p-8 bg-brand-dark text-brand-cream shadow-xl">
                            <h3 className="text-xl font-serif mb-6 text-brand-gold">Property Management & Leasing</h3>
                            <p className="text-sm font-sans text-brand-cream/80 leading-relaxed mb-8">
                                Specializing in Property Management and Leasing services in the nation's Capital.
                            </p>

                            <div className="space-y-4 font-sans text-sm">
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span className="text-brand-gold uppercase tracking-wider text-xs font-medium">Phone</span>
                                    <span>202.420.8691</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span className="text-brand-gold uppercase tracking-wider text-xs font-medium">Fax</span>
                                    <span>202.888.4681</span>
                                </div>
                                <div className="flex justify-between pt-2">
                                    <span className="text-brand-gold uppercase tracking-wider text-xs font-medium">Website</span>
                                    <span>Shermancooper.com</span>
                                </div>
                            </div>

                            <div className="mt-10">
                                <a href="/contact" className="inline-block border border-brand-gold text-brand-gold px-8 py-3 text-sm font-sans uppercase tracking-wider hover:bg-brand-gold hover:text-brand-dark transition-colors w-full text-center">
                                    Contact Us Directly
                                </a>
                            </div>
                        </div>
                    </motion.div>

                </div>

            </div>
        </div>
    );
};

export default Resources;
