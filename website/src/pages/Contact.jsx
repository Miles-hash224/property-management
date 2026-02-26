import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Printer } from 'lucide-react';

const Contact = () => {
    const [result, setResult] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);
        setResult("Sending....");

        const formData = new FormData(event.target);

        // --- IMPORTANT: REPLACE THIS KEY WITH YOUR WEB3FORMS ACCESS KEY ---
        // Go to https://web3forms.com/ to get your free key and paste it below:
        formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setResult("Message Sent Successfully!");
                event.target.reset();
            } else {
                console.log("Error", data);
                setResult(data.message);
            }
        } catch (error) {
            console.error("Submission Error", error);
            setResult("An error occurred. Please try again later.");
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setResult(''), 5000); // Clear success message after 5 seconds
        }
    };

    return (
        <div className="pt-32 pb-20 bg-brand-cream min-h-screen">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 border-b-8 border-[#1E3A5F] pb-4 inline-block w-full"
                >
                    <h1 className="text-4xl md:text-5xl font-serif text-brand-dark">Get in touch</h1>
                </motion.div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">

                    {/* Left Column: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-sans text-brand-gray"
                    >
                        <h2 className="text-2xl font-serif text-brand-dark mb-8 tracking-wide">
                            Sherman Cooper Property<br />Management.
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 text-brand-gold mt-1 flex-shrink-0" />
                                <p className="leading-relaxed">
                                    2 Massachusetts AVE NE<br />
                                    Suite 77001<br />
                                    Washington, DC 20013
                                </p>
                            </div>

                            <div className="flex flex-col gap-3">
                                <div className="flex items-center gap-4">
                                    <Phone className="w-5 h-5 text-brand-gold flex-shrink-0" />
                                    <p>Phone: 202-420-8691</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Printer className="w-5 h-5 text-brand-gold flex-shrink-0" />
                                    <p>Fax: 202-888-4681</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <form onSubmit={onSubmit} className="flex flex-col gap-4 font-sans h-full">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                                {/* Left side fields */}
                                <div className="flex flex-col gap-4 h-full">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Name *"
                                        required
                                        className="w-full bg-[#0a486e] text-white placeholder:text-white/70 px-4 py-3 border-none focus:outline-none focus:ring-2 focus:ring-brand-gold"
                                    />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email *"
                                        required
                                        className="w-full bg-[#0a486e] text-white placeholder:text-white/70 px-4 py-3 border-none focus:outline-none focus:ring-2 focus:ring-brand-gold"
                                    />
                                    <input
                                        type="text"
                                        name="subject"
                                        placeholder="Subject"
                                        className="w-full bg-[#0a486e] text-white placeholder:text-white/70 px-4 py-3 border-none focus:outline-none focus:ring-2 focus:ring-brand-gold"
                                    />
                                </div>

                                {/* Right side textarea */}
                                <div className="h-full">
                                    <textarea
                                        name="message"
                                        placeholder="Message *"
                                        required
                                        rows="6"
                                        className="w-full h-full bg-[#0a486e] text-white placeholder:text-white/70 px-4 py-3 border-none resize-none focus:outline-none focus:ring-2 focus:ring-brand-gold"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                                <span className={`text-sm ${result.includes('Successfully') ? 'text-green-600' : 'text-red-500'}`}>
                                    {result}
                                </span>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-[#0a486e] hover:bg-[#073450] disabled:bg-[#0a486e]/50 disabled:cursor-not-allowed transition-colors text-white px-8 py-2 font-medium tracking-wide shadow-sm"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send'}
                                </button>
                            </div>
                        </form>
                    </motion.div>

                </div>
            </div>

            {/* Full Width Map */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="w-full h-[500px] border-t-2 border-b-2 border-[#1E3A5F]"
            >
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.1502476020556!2d-77.0125!3d38.8988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b827e02e604f%3A0xe67dbedc1f1ec423!2s2%20Massachusetts%20Ave%20NE%2C%20Washington%2C%20DC%2020002!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Sherman Cooper Location"
                ></iframe>
            </motion.div>

            {/* Map Sub-footer text matching screenshot */}
            <div className="max-w-4xl mx-auto px-6 py-6 text-center font-serif">
                <p className="text-brand-dark/80 text-sm tracking-widest font-medium uppercase mb-1">
                    Sherman Cooper Property MGMT / (T) 202.420.8691 / (F) 202.888.4681 / Shermancooper.com
                </p>
                <p className="text-brand-dark font-semibold tracking-wide">
                    Specializing in Property Management and Leasing services in the nations Capital.
                </p>
            </div>
        </div>
    );
};

export default Contact;
