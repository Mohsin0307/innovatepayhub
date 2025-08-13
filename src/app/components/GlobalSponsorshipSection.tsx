import React from "react";

const GlobalSponsorshipSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-emerald-500 text-white py-20 px-6 md:px-12 lg:px-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-white rounded-full animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full animate-pulse animation-delay-2000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* First Section - Global Sponsorship */}
        <div className="mb-20 transform hover:scale-[1.01] transition-transform duration-500">
          {/* Heading 1 */}
          <h2 className="text-[30px] md:text-[36px] lg:text-[42px] font-bold text-white mb-8 leading-tight hover:text-yellow-200 transition-colors duration-300">
            Global Sponsorship Consultancy for Exhibition Organisers.
          </h2>
          {/* Paragraph 1 */}
          <p className="text-[17px] md:text-[19px] leading-relaxed text-white/90 mb-10 max-w-4xl hover:text-white transition-colors duration-300">
            Central Payments Office boasts over three decades of expertise in uncovering methods that enable exhibition 
            organisers to significantly boost their sponsorship income. As a premier global sponsorship consultancy, 
            we serve a diverse clientele within the exhibition industry, including notable names such as Informa, The 
            International Chamber of Commerce, and The Farnborough International Airshow.
          </p>
          {/* CTA Button */}
          <button className="group relative bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 text-[14px] md:text-[16px] uppercase tracking-wide shadow-lg hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1">
            <span className="relative z-10">FIND OUT MORE ABOUT EXHIBITION SPONSORSHIP</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Second Section - Partnerships for Sustainability */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12">
          <div className="flex-1 transform hover:scale-[1.02] transition-transform duration-500">
            {/* Heading 2 */}
            <h3 className="text-[26px] md:text-[32px] font-bold text-white mb-8 hover:text-green-200 transition-colors duration-300">
              Partnerships for Sustainability Goals
            </h3>
            {/* Paragraph 2 */}
            <p className="text-[17px] md:text-[19px] leading-relaxed text-white/90 mb-8 hover:text-white transition-colors duration-300">
              Central Payments Office is increasingly working with companies through sponsorship as well as 
              strategic partnerships to help deliver SDG17.
            </p>
            {/* SDG Goal Explanation */}
            <p className="text-[17px] md:text-[19px] leading-relaxed text-white/90 hover:text-white transition-colors duration-300">
              <strong className="text-yellow-300">Goal 17</strong> : Enhance the Global Partnership for Sustainable Development, 
              complemented by multi-stakeholder partnerships that mobilize and share 
              knowledge, expertise, technology and financial resources, to support the 
              achievement of the Sustainable Development Goals in all countries.
            </p>
          </div>
          
          {/* SDG 17 Icon */}
          <div className="flex-shrink-0 transform hover:scale-110 hover:rotate-3 transition-all duration-500">
            <div className="w-52 h-52 bg-gradient-to-br from-blue-800 to-blue-900 rounded-2xl flex flex-col items-center justify-center p-8 shadow-2xl hover:shadow-3xl border border-blue-600 hover:border-blue-400 transition-all duration-300">
              <div className="text-white text-[28px] font-bold mb-3 hover:text-yellow-300 transition-colors duration-300">17</div>
              <div className="text-white text-[13px] font-semibold mb-6 text-center hover:text-yellow-200 transition-colors duration-300">
                PARTNERSHIPS<br />FOR THE GOALS
              </div>
              <div className="w-20 h-20 relative group">
                {/* SDG 17 Symbol - Interlocking circles */}
                <svg viewBox="0 0 64 64" className="w-full h-full text-white fill-current group-hover:text-yellow-300 transition-colors duration-300">
                  <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-pulse"/>
                  <circle cx="44" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-pulse animation-delay-300"/>
                  <circle cx="20" cy="44" r="12" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-pulse animation-delay-600"/>
                  <circle cx="44" cy="44" r="12" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-pulse animation-delay-900"/>
                  <circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-pulse animation-delay-1200"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalSponsorshipSection;