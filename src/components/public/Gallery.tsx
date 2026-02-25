import React, { useState } from 'react';
import { useGallery } from '../../context/GalleryContext';
import { GalleryItem } from '../../types';

const categories = ['All', 'Hair', 'Facial', 'Bridal', 'Other'] as const;

const Gallery: React.FC = () => {
    const { gallery, loading } = useGallery();
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

    const filteredGallery = activeCategory === 'All'
        ? gallery
        : gallery.filter(item => item.category === activeCategory);

    if (loading) {
        return (
            <section id="gallery" className="py-24 section-gradient">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex items-center justify-center gap-3">
                        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                        <p className="text-gray-light font-medium">Loading gallery...</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="gallery" className="py-24 section-gradient relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="decoration-blob decoration-blob-primary absolute top-40 left-0 w-64 h-64 opacity-20"></div>
            <div className="decoration-blob decoration-blob-gold absolute bottom-20 right-10 w-80 h-80 opacity-20"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16 reveal">
                    <span className="badge-premium inline-block mb-6">
                        Our Work
                    </span>
                    <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal mb-6 text-shadow-soft">
                        Beauty{' '}
                        <span className="gradient-text">Gallery</span>
                    </h2>
                    <div className="golden-line w-24 mx-auto mb-6"></div>
                    <p className="text-gray-light max-w-2xl mx-auto text-lg">
                        Browse through our collection of stunning transformations and beautiful work.
                    </p>
                </div>

                {/* Category Filters - Premium Pills */}
                <div className="flex flex-wrap justify-center gap-3 mb-14 reveal">
                    {categories.map((category, index) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-400 ${activeCategory === category
                                ? 'btn-primary'
                                : 'glass-card hover:bg-white/90 text-charcoal hover:-translate-y-1'
                                }`}
                            style={{ transitionDelay: `${index * 50}ms` }}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid - Masonry Style */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {filteredGallery.map((item, index) => (
                        <div
                            key={item.id}
                            className={`reveal group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg ${index % 5 === 0 ? 'row-span-2' : ''
                                }`}
                            style={{ transitionDelay: `${index * 50}ms` }}
                            onClick={() => setSelectedImage(item)}
                        >
                            <img
                                src={item.imageUrl}
                                alt={item.caption}
                                className={`w-full ${index % 5 === 0 ? 'h-full' : 'h-64'} object-cover transition-transform duration-700 group-hover:scale-110`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400">
                                <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                                    <span className="badge-gold text-xs inline-block mb-3">
                                        {item.category}
                                    </span>
                                    <p className="text-white font-medium">{item.caption}</p>
                                </div>
                            </div>
                            {/* Hover Icon */}
                            <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass-card flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-400">
                                <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredGallery.length === 0 && (
                    <div className="text-center py-16">
                        <div className="glass-card inline-block p-8 rounded-2xl">
                            <svg className="w-16 h-16 text-gray-light mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-gray-light font-medium">No photos in this category yet.</p>
                        </div>
                    </div>
                )}

                {/* Lightbox Modal - Premium */}
                {selectedImage && (
                    <div
                        className="fixed inset-0 bg-charcoal/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <div className="relative max-w-5xl w-full animate-scale-in">
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute -top-16 right-0 w-12 h-12 rounded-full glass-card flex items-center justify-center text-charcoal hover:bg-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <img
                                src={selectedImage.imageUrl.includes('unsplash') ? selectedImage.imageUrl.replace('w=400', 'w=1200') : selectedImage.imageUrl}
                                alt={selectedImage.caption}
                                className="w-full rounded-3xl shadow-2xl"
                            />
                            <div className="mt-6 text-center">
                                <span className="badge-gold inline-block mb-3">
                                    {selectedImage.category}
                                </span>
                                <p className="text-white text-xl font-display">{selectedImage.caption}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;
