import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const links = [
    { name: 'Home', href: '/' },
    { name: 'Contact', href: '/contact' },
    { name: 'What we do', href: '/what-we-do' },
    { name: 'Services', href: '/services' },
    { name: 'For Rent', href: '/properties' },
    {
        name: 'More',
        dropdown: [
            { name: 'Pricing', href: '/pricing' },
            { name: 'Leased properties', href: '/leased-properties' },
            { name: 'Resources', href: '/resources' }
        ]
    },
];

const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Handle scroll effect for sticky nav
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || location.pathname !== '/'
                ? 'bg-brand-cream/95 backdrop-blur-md shadow-sm py-4 border-b border-brand-gold/10'
                : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">

                {/* Logo Area (Hidden on desktop to match original menu style, but visible on mobile for UX) */}
                <div className="flex-shrink-0 md:w-[140px]">
                    <Link to="/" className="font-serif text-xl text-brand-dark tracking-wide font-medium md:invisible">
                        SC.
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex flex-1 items-center justify-center gap-10 lg:gap-14">
                    {links.map((link) => (
                        link.dropdown ? (
                            <div key={link.name} className="relative group h-full flex items-center">
                                <button className="flex items-center gap-1 text-base md:text-lg tracking-wide transition-colors font-serif text-[#C7A951] hover:text-brand-dark">
                                    {link.name}
                                    <ChevronDown className="w-4 h-4 mt-0.5 transition-transform duration-300 group-hover:-rotate-180" />
                                </button>
                                <div className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-48 bg-brand-cream border border-brand-gold/20 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2">
                                    <div className="absolute -top-4 w-full h-4 bg-transparent"></div>
                                    {link.dropdown.map(dropLink => (
                                        <Link key={dropLink.name} to={dropLink.href} className="px-5 py-3 hover:bg-brand-gold/10 text-brand-dark font-sans text-sm transition-colors text-center block">
                                            {dropLink.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="text-base md:text-lg tracking-wide transition-colors font-serif text-[#C7A951] hover:text-brand-dark"
                            >
                                {link.name}
                            </Link>
                        )
                    ))}
                </nav>

                {/* Spacer for centering (balances the logo) */}
                <div className="hidden md:block w-[140px]"></div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-brand-dark p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-brand-cream border-t border-brand-gold/10 overflow-hidden"
                    >
                        <nav className="flex flex-col px-6 py-4">
                            {links.map((link) => (
                                link.dropdown ? (
                                    <div key={link.name} className="py-4 border-b border-brand-gold/10 last:border-0 flex flex-col">
                                        <div className="font-serif text-brand-gold text-lg mb-3">{link.name}</div>
                                        <div className="flex flex-col gap-3 pl-4 border-l-2 border-brand-gold/20 ml-2">
                                            {link.dropdown.map(dropLink => (
                                                <Link
                                                    key={dropLink.name}
                                                    to={dropLink.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="font-sans text-brand-gray text-base hover:text-brand-gold transition-colors"
                                                >
                                                    {dropLink.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="py-4 border-b border-brand-gold/10 last:border-0 text-lg font-serif text-brand-gold"
                                    >
                                        {link.name}
                                    </Link>
                                )
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navigation;
