import React from 'react';
import logo3 from '../assets/sadat.png';

const AboutusSection = () => {
    return (
        <section
            className="relative w-full min-h-screen py-16 px-4 md:px-8 lg:px-16 zebra overflow-x-hidden">
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/90 to-white/95"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-0">
                {/* Section Title */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wider mb-4"
                        style={{ color: 'var(--red-color)' }}>
                        About Us
                    </h2>
                    <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-[var(--red-color)] to-transparent"></div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Image Section */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-start overflow-hidden">
                        <div className="relative group w-full max-w-sm">
                            <div className="absolute inset-0 bg-gradient-to-r from-[var(--red-color)] to-[var(--yellow-color)] rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity -z-10"></div>
                            <img
                                src={logo3}
                                alt="Aethel Integrated Solutions"
                                className="relative w-full h-auto rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300 object-cover"
                                style={{ maxHeight: '500px' }}
                            />
                        </div>
                    </div>

                    {/* Text Content Section */}
                    <div className="lg:col-span-6 space-y-7">
                        {/* Main Heading */}
                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-light uppercase tracking-wide mb-4"
                            style={{ color: 'var(--gray-color)' }}>
                            Aethel Integrated Solutions, The First Industrial Developer in Egypt
                        </h3>
                        <div>
                            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                                Egypt today is a very attractive market for direct foreign investment
                            </p>
                        </div>

                        {/* Experience Card */}
                        <div className="relative inline-block w-full max-w-sm overflow-visible">
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--red-color)] to-[var(--yellow-color)] rounded-2xl transform rotate-3 opacity-20 -z-10"></div>
                            <div className="relative bg-white border-4 border-[var(--red-color)] rounded-2xl p-8 md:p-12 shadow-xl transform hover:scale-105 transition-transform duration-300 w-full">
                                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-2"
                                    style={{ color: 'var(--red-color)' }}>
                                    16
                                </h1>
                                <p className="text-xl md:text-2xl font-semibold text-center uppercase tracking-wide"
                                    style={{ color: 'var(--black-color)' }}>
                                    Years of Experience
                                </p>
                                <div className="mt-4 flex justify-center">
                                    <div className="w-16 h-1 bg-gradient-to-r from-[var(--red-color)] to-[var(--yellow-color)]"></div>
                                </div>
                            </div>
                        </div>

                        {/* Description Paragraphs */}
                        <div className="space-y-4 pt-4">
                            <p className="text-base md:text-lg text-gray-800 leading-relaxed">
                                <span className="font-semibold" style={{ color: 'var(--red-color)' }}>Aethel Integrated Solutions</span>,
                                {' '}the first industrial developer in Egypt, is launching a new industrial park in Sadat City offering optimum solutions for investors: industrial lands, small units as well as warehouses.
                            </p>
                            <p className="text-base md:text-lg text-gray-800 leading-relaxed">
                                Sadat City will be open for investors from all over the world interested to profit from the high quality services that will be offered by Aethel Integrated Solutions.
                            </p>
                        </div>

                        {/* Call to Action Button */}
                        <div className="pt-6">
                            <button
                                className="px-8 py-4 bg-gradient-to-r from-[var(--red-color)] to-[var(--red-color)] hover:from-[var(--red-color)] hover:to-[#a00d25] text-white font-semibold uppercase tracking-wide rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-[var(--yellow-color)]"
                            >
                                Learn More About Us
                            </button>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                    <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border-t-4 w-full" style={{ borderTopColor: 'var(--red-color)' }}>
                        <div className="text-4xl font-bold mb-2" style={{ color: 'var(--red-color)' }}>16+</div>
                        <div className="text-sm uppercase tracking-wide text-gray-600">Years Experience</div>
                    </div>
                    <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border-t-4 w-full" style={{ borderTopColor: 'var(--yellow-color)' }}>
                        <div className="text-4xl font-bold mb-2" style={{ color: 'var(--yellow-color)' }}>100+</div>
                        <div className="text-sm uppercase tracking-wide text-gray-600">Projects Completed</div>
                    </div>
                    <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border-t-4 w-full" style={{ borderTopColor: 'var(--red-color)' }}>
                        <div className="text-4xl font-bold mb-2" style={{ color: 'var(--red-color)' }}>50+</div>
                        <div className="text-sm uppercase tracking-wide text-gray-600">Happy Clients</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutusSection;