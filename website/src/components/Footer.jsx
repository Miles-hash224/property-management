import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-gray-200 text-brand-gray pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-5">
                        <img src="/logo.png" alt="Sherman Cooper Logo" className="h-24 w-auto object-contain mb-6 drop-shadow-sm" />
                        <p className="font-sans leading-relaxed mb-8 max-w-sm">
                            Redefining property management in the Washington D.C. metropolitan area through uncompromising standards, proactive strategy, and bespoke client service.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-dark hover:border-brand-gold hover:text-brand-gold transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-dark hover:border-brand-gold hover:text-brand-gold transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-brand-dark hover:border-brand-gold hover:text-brand-gold transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div className="lg:col-span-3">
                        <h4 className="font-serif text-brand-dark text-lg mb-6">Navigation</h4>
                        <ul className="space-y-4 font-sans text-sm">
                            <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
                            <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
                            <li><Link to="/what-we-do" className="hover:text-brand-gold transition-colors">What We Do</Link></li>
                            <li><Link to="/services" className="hover:text-brand-gold transition-colors">Services</Link></li>
                            <li><Link to="/properties" className="hover:text-brand-gold transition-colors">Properties For Rent</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="lg:col-span-4">
                        <h4 className="font-serif text-brand-dark text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-5 font-sans text-sm">
                            <li className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                                <span>1200 17th Street NW, Suite 400<br />Washington, D.C. 20036</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                                <span>(202) 555-0148</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                                <span>inquiries@shermancooper.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-xs font-sans text-brand-gray/70">
                    <p>© {currentYear} Sherman Cooper Property Management. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-brand-dark transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-dark transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-brand-dark transition-colors">Fair Housing</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
