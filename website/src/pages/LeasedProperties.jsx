import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
    { id: 1, src: '/leased_1.png', alt: 'Grand luxury brick colonial home exterior' },
    { id: 2, src: '/leased_2.png', alt: 'Modern luxury penthouse living room overlooking DC' },
    { id: 3, src: '/leased_3.png', alt: 'Historic luxury rowhome exterior in Georgetown' },
    { id: 4, src: '/leased_4.png', alt: 'Elegant classic luxury dining room' },
    { id: 5, src: '/leased_5.png', alt: 'Modern stone and glass single family home exterior' },
    { id: 6, src: '/leased_6.png', alt: 'Ultra high-end luxury kitchen with double marble islands' }
];

const LeasedProperties = () => {
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);

    // Handle Keyboard Navigation for Modal
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selectedImageIndex === null) return;
            if (e.key === 'Escape') setSelectedImageIndex(null);
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };

        window.addEventListener('keydown', handleKeyDown);
        // Prevent background scrolling when modal is open
        if (selectedImageIndex !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [selectedImageIndex]);

    const handleNext = () => {
        setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const handlePrev = () => {
        setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <div className="pt-32 bg-brand-cream min-h-screen pb-24">

            {/* Header Content */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto"
                >
                    <span className="text-brand-gold font-sans font-medium uppercase tracking-widest text-sm mb-6 block">Our Portfolio</span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark leading-tight mb-8">
                        Just a few of the properties we have leased.
                    </h1>
                </motion.div>
            </div>

            {/* Photo Grid */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img, index) => (
                        <motion.div
                            key={img.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="aspect-[4/3] overflow-hidden cursor-pointer group relative shadow-lg"
                            onClick={() => setSelectedImageIndex(index)}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-brand-cream font-sans uppercase tracking-widest text-sm bg-brand-dark/50 px-6 py-2 backdrop-blur-sm">View</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImageIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
                        onClick={() => setSelectedImageIndex(null)} // Close when clicking backdrop
                    >

                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 z-[110]"
                            onClick={() => setSelectedImageIndex(null)}
                        >
                            <X className="w-8 h-8" />
                        </button>

                        {/* Navigation Arrows */}
                        <button
                            className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors p-4 z-[110]"
                            onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                        >
                            <ChevronLeft className="w-10 h-10 md:w-16 md:h-16 drop-shadow-lg" />
                        </button>

                        <button
                            className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors p-4 z-[110]"
                            onClick={(e) => { e.stopPropagation(); handleNext(); }}
                        >
                            <ChevronRight className="w-10 h-10 md:w-16 md:h-16 drop-shadow-lg" />
                        </button>

                        {/* Main Image Container */}
                        <div
                            className="relative max-w-7xl max-h-[90vh] mx-auto px-12 md:px-24 w-full h-full flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
                        >
                            <img
                                key={selectedImageIndex} // Force re-render for animation on change
                                src={images[selectedImageIndex].src}
                                alt={images[selectedImageIndex].alt}
                                className="max-w-full max-h-full object-contain drop-shadow-2xl animate-in fade-in zoom-in-95 duration-300"
                            />
                        </div>

                        {/* Image Counter */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 font-sans tracking-widest text-sm">
                            {selectedImageIndex + 1} / {images.length}
                        </div>

                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default LeasedProperties;
