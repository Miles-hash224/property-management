import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "How long does it typically take to find a qualified tenant?",
        answer: "Given our rigorous marketing and comprehensive screening process, our average placement time in the D.C. metro area is 14-21 days. We prioritize tenant quality over sheer speed, ensuring long-term stability for your asset."
    },
    {
        question: "How do you handle emergency maintenance after hours?",
        answer: "We maintain a 24/7/365 emergency dispatch center. Tenants can report urgent issues at any time, and our trusted, pre-vetted contractors are dispatched immediately to prevent property damage, all while keeping you informed via your owner portal."
    },
    {
        question: "Do I have to use your maintenance vendors?",
        answer: "While we highly recommend our established network of premium, insured vendors due to their negotiated rates and proven reliability, we are happy to coordinate with your preferred licensed contractors if you provide their documentation."
    },
    {
        question: "What happens if a tenant needs to be evicted?",
        answer: "Though our eviction rate is near 0% due to our strict screening, should it become necessary, we handle the entire legal process. For our Premier Portfolio clients, the legal costs of standard uncontested evictions are covered by our eviction protection guarantee."
    },
    {
        question: "How and when do I receive my rental income?",
        answer: "Owner disbursements are processed via ACH direct deposit on the 10th of every month (or the next business day). You will simultaneously receive an email notification and a detailed monthly statement in your portal."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">

                <div className="text-center mb-16">
                    <span className="text-brand-gold font-medium uppercase tracking-widest text-sm mb-4 block">Inquiries</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-brand-dark">Frequently Asked Questions.</h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-brand-dark/10 bg-brand-cream/30 overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                className="w-full text-left px-6 py-6 flex items-center justify-between focus:outline-none"
                            >
                                <span className="font-serif text-lg md:text-xl text-brand-dark pr-8">
                                    {faq.question}
                                </span>
                                <span className="text-brand-gold shrink-0">
                                    {openIndex === index ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 text-brand-gray font-sans leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FAQ;
