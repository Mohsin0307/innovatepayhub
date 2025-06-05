import Link from 'next/link'

export default function SponsorSplit() {
  return (
    <section className="bg-gradient-to-br from-[#4ecdc4] to-[#44b3aa] py-12 px-6 text-center text-white relative overflow-hidden">
      {/* Flower/Organic Background Elements */}
      <div className="absolute inset-0 opacity-10">
        {/* Flower shapes */}
        <div className="absolute top-8 left-8 w-20 h-20">
          <div className="relative w-full h-full">
            <div className="absolute top-2 left-2 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute top-0 left-8 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute top-2 right-2 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute top-8 left-0 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute top-8 right-0 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute bottom-0 left-8 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-white rounded-full"></div>
          </div>
        </div>
        
        <div className="absolute bottom-12 right-12 w-16 h-16">
          <div className="relative w-full h-full">
            <div className="absolute top-1 left-1 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute top-0 left-6 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute top-6 left-0 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute top-6 right-0 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute bottom-1 left-1 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute bottom-0 left-6 w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute bottom-1 right-1 w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>

        {/* Organic leaf-like shapes */}
        <div className="absolute top-1/3 right-1/4 w-12 h-6 bg-white rounded-full transform rotate-45"></div>
        <div className="absolute bottom-1/4 left-1/3 w-8 h-4 bg-white rounded-full transform -rotate-12"></div>
        <div className="absolute top-1/2 left-1/6 w-6 h-12 bg-white rounded-full transform rotate-12"></div>
        
        {/* Small scattered dots */}
        <div className="absolute top-1/4 left-1/2 w-2 h-2 bg-white rounded-full"></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-white rounded-full"></div>
        <div className="absolute top-3/4 left-1/4 w-2 h-2 bg-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Sponsors Block */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-[1.02] border border-white/20">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-3 tracking-tight">Sponsors</h2>
              <p className="text-lg leading-relaxed text-white/95">
                Are you a sponsor or a potential sponsor looking for expert advice and support?
              </p>
              <div className="pt-3">
                <Link href="/services/sponsors">
                  <button className="group bg-[#e4413d] hover:bg-[#c7322f] transition-all duration-300 text-white px-6 py-3 font-bold text-sm tracking-wider uppercase rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0">
                    <span className="flex items-center justify-center space-x-2">
                      <span>Services for Sponsors</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Sponsor Seekers Block */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-[1.02] border border-white/20">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-3 tracking-tight">Sponsor Seekers</h2>
              <p className="text-lg leading-relaxed text-white/95">
                // eslint-disable-next-line react/no-unescaped-entities
                We've helped many organisations from all sectors achieve impressive results.
              </p>
              <div className="pt-3">
                <Link href="/services/sponsorship">
                  <button className="group bg-[#e4413d] hover:bg-[#c7322f] transition-all duration-300 text-white px-6 py-3 font-bold text-sm tracking-wider uppercase rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0">
                    <span className="flex items-center justify-center space-x-2">
                      <span>Sponsorship Services</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="mt-8 mx-auto w-24 h-1 bg-white/30 rounded-full"></div>
      </div>
    </section>
  )
}
