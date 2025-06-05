import React from 'react';

const SponsorshipSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-blue-50 text-[#1A1A1A] py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Animation Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-teal-400 rounded-full animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-emerald-400 rounded-full animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main Heading */}
        <div className="text-center mb-16">
          <h2 className="text-[28px] md:text-[36px] lg:text-[42px] font-bold text-[#1A1A1A] mb-6 leading-tight hover:text-blue-600 transition-colors duration-300">
            Sponsorship & Strategic Partnerships
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
        </div>

        {/* Content Container */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 hover:shadow-2xl transition-shadow duration-500 transform hover:scale-[1.01] transition-transform">
          {/* Paragraph 1 */}
          <p className="text-[17px] md:text-[18px] leading-relaxed text-[#333] mb-6 hover:text-[#1A1A1A] transition-colors duration-300">
            // eslint-disable-next-line react/no-unescaped-entities
            InnovatePayHub's extensive range of{" "}
            <a
              href="#"
              className="text-teal-600 hover:text-teal-700 hover:underline font-medium transition-all duration-300 relative group"
            >
              sponsorship and partnership experience
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            , built on years of strategic insight, positions us as one of the most forward-thinking consultancy providers in the digital finance and payment innovation space. We work with both{" "}
            <a
              href="#"
              className="text-teal-600 hover:text-teal-700 hover:underline font-medium transition-all duration-300 relative group"
            >
              payment sponsors
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"></span>
            </a>{" "}
            and{" "}
            <a
              href="#"
              className="text-teal-600 hover:text-teal-700 hover:underline font-medium transition-all duration-300 relative group"
            >
              fintech platforms
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"></span>
            </a>{" "}
            to deliver creative and strategic sponsorship solutions aligned with business goals.
          </p>

          {/* Paragraph 2 */}
          <p className="text-[17px] md:text-[18px] leading-relaxed text-[#333] mb-12 hover:text-[#1A1A1A] transition-colors duration-300">
            We're committed to building lasting relationships and measurable results. Many of our partners re-engage us across different ventures or bring us onboard as they transition to new roles and organizations.
          </p>

          {/* Features Grid */}
          // eslint-disable-next-line react/no-unescaped-entities
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl hover:from-blue-100 hover:to-blue-200 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h4 className="font-bold text-[#1A1A1A] mb-2">Strategic Planning</h4>
              <p className="text-sm text-gray-600">Comprehensive sponsorship strategies tailored to your business objectives</p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-2xl hover:from-teal-100 hover:to-teal-200 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="font-bold text-[#1A1A1A] mb-2">Partnership Management</h4>
              <p className="text-sm text-gray-600">Building and nurturing long-term strategic partnerships</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-2xl hover:from-emerald-100 hover:to-emerald-200 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-bold text-[#1A1A1A] mb-2">Campaign Activation</h4>
              <p className="text-sm text-gray-600">End-to-end execution and performance optimization</p>
            </div>
          </div>

          {/* Secondary Heading */}
          // eslint-disable-next-line react/no-unescaped-entities
          <h3 className="text-[24px] md:text-[28px] font-bold text-[#1A1A1A] mb-6 text-center hover:text-blue-600 transition-colors duration-300">
            Experts in Local, Regional, and Global Sponsorship Strategy, Audit & Activation
          </h3>

          {/* Final Paragraph with Stats */}
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-8 rounded-2xl">
            <p className="text-[17px] md:text-[18px] leading-relaxed text-[#333] mb-6 hover:text-[#1A1A1A] transition-colors duration-300">
              As part of InnovatePayHub's growing global footprint, we are proud to partner with industry specialists and performance marketers to offer sponsorship services across North America, Europe, Asia, and other high-growth fintech markets.
            </p>

            {/* Global Reach Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-1">50+</div>
                <div className="text-sm text-gray-600">Global Partners</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-teal-600 mb-1">25+</div>
                <div className="text-sm text-gray-600">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-emerald-600 mb-1">95%</div>
                <div className="text-sm text-gray-600">Client Retention</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-purple-600 mb-1">$100M+</div>
                <div className="text-sm text-gray-600">Revenue Generated</div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <button className="group bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              <span className="relative z-10">Explore Our Partnership Opportunities</span>
              <svg className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorshipSection;
