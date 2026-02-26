import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, ArrowUpRight } from 'lucide-react';

const properties = [
    {
        id: 1,
        address: '2104 Eluna Court, Vienna, VA',
        price: '$3,400',
        beds: 3,
        baths: '3.5',
        image: '/property_eluna.png',
        features: ['Hardwood Floors', 'Private patio and deck', 'Off-street parking', 'Close to everything!'],
        notes: 'Tenant pays all utilities.',
        link: 'https://www.zillow.com/homedetails/2104-Eluna-Ct-Vienna-VA-22182/51775706_zpid/?view=public'
    },
    {
        id: 2,
        address: '8105 Madrillon Springs Ln, Vienna, VA',
        price: '$3,800',
        beds: 3,
        baths: '3.5',
        image: '/property_madrillon.png',
        features: ['Hardwood Floors & Carpet', 'Garage and driveway parking', 'Huge deck!', 'Amazing location!'],
        notes: '',
        link: 'https://www.zillow.com/homedetails/8105-Madrillon-Springs-Ln-Vienna-VA-22182/51776233_zpid/?view=public'
    },
    {
        id: 3,
        address: '1433 S St NW #1, Washington, DC',
        price: '$2,600',
        beds: 1,
        baths: '1.5',
        image: '/property_sst.png',
        features: ['W/D in unit', 'Close to metro!'],
        notes: '',
        link: 'https://www.zillow.com/homedetails/1433-S-St-NW-APT-1-Washington-DC-20009/404781_zpid/'
    }
];

const Properties = () => {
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
                    <span className="text-brand-gold font-sans font-medium uppercase tracking-widest text-sm mb-6 block">Current Listings</span>
                    <h1 className="text-5xl md:text-6xl font-serif text-brand-dark leading-tight mb-8">
                        Available Properties
                    </h1>
                    <p className="text-xl text-brand-gray font-sans leading-relaxed">
                        Explore our curated selection of premier rental properties across the Washington D.C. metropolitan area.
                    </p>
                </motion.div>
            </div>

            {/* Properties List */}
            <div className="max-w-5xl mx-auto px-6 lg:px-8 pb-32 space-y-24">
                {properties.map((property, index) => (
                    <motion.div
                        key={property.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.8 }}
                        className="group flex flex-col md:flex-row gap-8 lg:gap-12 items-center"
                    >
                        {/* Image Side */}
                        <div className={`w-full md:w-1/2 aspect-[4/3] overflow-hidden rounded-sm shadow-xl relative ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                            <img
                                src={property.image}
                                alt={property.address}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute top-6 left-6 bg-brand-dark text-brand-cream px-4 py-2 font-serif text-lg tracking-wide shadow-md">
                                {property.price}<span className="text-sm font-sans text-brand-cream/70 ml-1">/mo</span>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className={`w-full md:w-1/2 space-y-6 ${index % 2 !== 0 ? 'md:order-1 md:text-right' : ''}`}>

                            <div className={`flex items-center gap-2 text-brand-gold ${index % 2 !== 0 ? 'md:justify-end' : ''}`}>
                                <MapPin className="w-5 h-5 flex-shrink-0" />
                                <h2 className="text-2xl lg:text-3xl font-serif text-brand-dark leading-snug">{property.address}</h2>
                            </div>

                            <div className={`flex flex-wrap gap-6 text-brand-gray font-sans ${index % 2 !== 0 ? 'md:justify-end' : ''}`}>
                                <div className="flex items-center gap-2">
                                    <BedDouble className="w-5 h-5 text-gray-400" />
                                    <span>{property.beds} Bedrooms</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Bath className="w-5 h-5 text-gray-400" />
                                    <span>{property.baths} Bathrooms</span>
                                </div>
                            </div>

                            <hr className={`border-brand-gold/20 w-1/3 ${index % 2 !== 0 ? 'ml-auto' : ''}`} />

                            <ul className={`space-y-3 font-sans text-brand-gray text-base ${index % 2 !== 0 ? 'md:text-right' : ''}`}>
                                {property.features.map((feature, idx) => (
                                    <li key={idx}>• {feature}</li>
                                ))}
                            </ul>

                            {property.notes && (
                                <p className="text-sm italic font-sans text-brand-gray/80">{property.notes}</p>
                            )}

                            <div className={`pt-4 ${index % 2 !== 0 ? 'md:flex md:justify-end' : ''}`}>
                                <a
                                    href={property.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-[#1E3A5F] text-brand-cream px-8 py-4 font-sans text-sm tracking-wider uppercase transition-all duration-300 hover:bg-brand-gold hover:shadow-lg"
                                >
                                    <span>View Full Listing</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>

                        </div>
                    </motion.div>
                ))}
            </div>

            {/* CTA Section */}
            <div className="bg-brand-cream border-t border-brand-gold/10 py-24 text-center">
                <div className="max-w-2xl mx-auto px-6">
                    <h3 className="text-3xl font-serif text-brand-dark mb-6">Looking for something else?</h3>
                    <p className="text-brand-gray font-sans mb-10">Our portfolio is constantly updating. Contact our leasing team to hear about upcoming properties before they hit the market.</p>
                    <a href="/contact" className="inline-block border border-brand-dark text-brand-dark px-8 py-4 font-sans text-sm tracking-wider uppercase hover:bg-brand-dark hover:text-brand-cream transition-colors">
                        Contact Leasing Team
                    </a>
                </div>
            </div>

        </div>
    );
};

export default Properties;
