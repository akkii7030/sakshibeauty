import React from 'react';
import { usePackages } from '../../context/PackagesContext';

// Professional Gift/Package Icon
const GiftIcon = () => (
    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
);

const Offers: React.FC = () => {
    const { packages, loading } = usePackages();

    if (loading) {
        return (
            <section id="offers" className="py-24 bg-bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex items-center justify-center gap-3">
                        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                        <p className="text-gray-light font-medium">Loading offers...</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="offers" className="py-24 bg-bg-cream relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="decoration-blob decoration-blob-gold absolute top-20 left-0 w-64 h-64 opacity-20"></div>
            <div className="decoration-blob decoration-blob-primary absolute bottom-20 right-10 w-80 h-80 opacity-20"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16 reveal">
                    <span className="badge-gold inline-block mb-6">
                        Special Offers
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal mb-6 text-shadow-soft">
                        Exclusive{' '}
                        <span className="gradient-text">Packages</span>
                    </h2>
                    <div className="golden-line w-24 mx-auto mb-6"></div>
                    <p className="text-gray-light max-w-2xl mx-auto text-lg">
                        Take advantage of our special offers and packages for incredible savings.
                    </p>
                </div>

                {/* Offers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map((offer, index) => (
                        <div
                            key={offer.id}
                            className="reveal group glass-card card-hover-lift p-8 relative overflow-hidden"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Discount Badge */}
                            {offer.discount && (
                                <div className="absolute -right-8 top-6 bg-gradient-to-r from-secondary to-accent text-white text-sm font-bold py-1.5 px-10 rotate-45 shadow-lg">
                                    {offer.discount}
                                </div>
                            )}

                            {/* Content */}
                            <div className="relative z-10">
                                <div className="icon-container w-16 h-16 inline-flex items-center justify-center mb-6">
                                    <GiftIcon />
                                </div>

                                <h3 className="font-display text-2xl font-semibold text-charcoal mb-4 group-hover:text-primary transition-colors duration-300">
                                    {offer.title}
                                </h3>

                                <p className="text-gray-light text-base leading-relaxed mb-6">
                                    {offer.description}
                                </p>

                                {offer.validUntil && (
                                    <div className="flex items-center gap-2 text-sm text-secondary-dark mb-6">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>Valid until: {new Date(offer.validUntil).toLocaleDateString('en-IN', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric'
                                        })}</span>
                                    </div>
                                )}

                                <a
                                    href="#contact"
                                    className="btn-primary w-full text-center inline-flex items-center justify-center"
                                >
                                    Book This Package
                                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </a>
                            </div>

                            {/* Decorative Background */}
                            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-primary/5 rounded-full"></div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {packages.length === 0 && !loading && (
                    <div className="text-center py-16">
                        <div className="glass-card inline-block p-8 rounded-2xl">
                            <svg className="w-16 h-16 text-gray-light mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                            </svg>
                            <p className="text-gray-light font-medium">No special offers available at the moment.</p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Offers;
