import type React from "react"

const SponsorshipAdvertising: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-32 relative overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 sm:top-20 left-4 sm:left-20 w-16 sm:w-24 md:w-32 h-16 sm:h-24 md:h-32 border border-cyan-400/40 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 sm:bottom-20 right-4 sm:right-20 w-12 sm:w-16 md:w-24 h-12 sm:h-16 md:h-24 border border-blue-400/40 rounded-lg transform rotate-45 animate-bounce"></div>
          <div className="absolute top-1/2 left-1/4 w-8 sm:w-12 md:w-16 h-8 sm:h-12 md:h-16 bg-gradient-to-r from-cyan-400/30 to-blue-400/30 rounded-full animate-pulse"></div>
          <div className="absolute top-1/4 right-1/3 w-6 sm:w-8 md:w-12 h-6 sm:w-8 md:h-12 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto">
          <div className="inline-block p-2 sm:p-3 md:p-4 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-2xl mb-6 md:mb-8 border border-cyan-400/30 backdrop-blur-sm">
            <svg
              className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-cyan-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 md:mb-8 bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent leading-tight">
            Sponsorship Advertising
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-8 md:mb-12 leading-relaxed max-w-5xl mx-auto px-4">
            Central Payments Office partners with events, organizations, and individuals to develop compelling
            sponsorship programs that attract the right sponsors—unlocking essential funding and growing your
            initiatives.
          </p>

          {/* Enhanced CTA Section */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center max-w-md sm:max-w-none mx-auto">
            
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-32">
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20 md:space-y-24">
          {/* How We Help You Succeed */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center mb-6 md:mb-8">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mr-3 sm:mr-4 shadow-lg">
                  <svg
                    className="w-5 sm:w-6 h-5 sm:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                  How We Help You Succeed
                </h2>
              </div>
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Our comprehensive sponsorship advertising solutions are designed to maximize your funding potential and
                create lasting partnerships that drive sustainable growth for your initiatives.
              </p>

              {/* Stats or highlights */}
              
            </div>

            <div className="order-1 lg:order-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="group bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-cyan-200 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-5 sm:w-6 h-5 sm:h-6 text-cyan-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0h2m0 0h2a2 2 0 002-2V7a2 2 0 00-2-2h-2m0 0V3m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                  Sponsorship Audits & Strategy
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  We assess your current sponsorship landscape and design strategies to unlock new revenue streams.
                </p>
              </div>

              <div className="group bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">Package Development</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Craft attractive sponsorship proposals that clearly demonstrate value to potential sponsors.
                </p>
              </div>

              <div className="group bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-5 sm:w-6 h-5 sm:h-6 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">Active Sponsor Sourcing</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Leverage our extensive network to find, approach, and secure sponsors that align with your vision.
                </p>
              </div>

              <div className="group bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-purple-200 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-5 sm:w-6 h-5 sm:h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">Flawless Implementation</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  We oversee every aspect, from negotiation to activation, ensuring sponsors receive their promised
                  value.
                </p>
              </div>
            </div>
          </div>

          {/* Why Invest in Sponsorship Advertising */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-50 via-blue-50/50 to-purple-50/30 rounded-3xl"></div>
            <div className="relative bg-gradient-to-r from-gray-50/80 to-blue-50/50 rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 backdrop-blur-sm">
              <div className="text-center mb-8 sm:mb-12 md:mb-16">
                <div className="inline-block p-3 sm:p-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl mb-4 sm:mb-6 shadow-xl">
                  <svg
                    className="w-6 sm:w-8 h-6 sm:h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">
                  Why Invest in Sponsorship Advertising?
                </h2>
                <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Unlock the power of strategic sponsorships to fuel growth, build credibility, and expand your reach
                  through meaningful partnerships.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                <div className="group text-center">
                  <div className="relative mb-4 sm:mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <div className="relative w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <svg
                        className="w-8 sm:w-10 h-8 sm:h-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">New Revenue Streams</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Funding from sponsors helps you grow without straining your own budget.
                  </p>
                </div>

                <div className="group text-center">
                  <div className="relative mb-4 sm:mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <div className="relative w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <svg
                        className="w-8 sm:w-10 h-8 sm:h-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">Reputation Building</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Attract respected sponsors to enhance your credibility and audience trust.
                  </p>
                </div>

                <div className="group text-center">
                  <div className="relative mb-4 sm:mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <div className="relative w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <svg
                        className="w-8 sm:w-10 h-8 sm:h-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">Audience Expansion</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Leverage sponsors' audiences and networks to reach new supporters.
                  </p>
                </div>

                <div className="group text-center">
                  <div className="relative mb-4 sm:mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <div className="relative w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <svg
                        className="w-8 sm:w-10 h-8 sm:h-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                    Long-Term Partnerships
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Build relationships that bring recurring value beyond a single event or campaign.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Why Work With Us */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 border border-gray-100">
              <div className="max-w-5xl mx-auto">
                <div className="text-center lg:text-left">
                  <div className="flex flex-col lg:flex-row items-center lg:items-start mb-6 sm:mb-8">
                    <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 lg:mb-0 lg:mr-4 shadow-xl">
                      <svg
                        className="w-6 sm:w-8 h-6 sm:h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                      Why Work With Us?
                    </h2>
                  </div>
                  <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-12 leading-relaxed max-w-4xl mx-auto lg:mx-0">
                    Our deep market knowledge, extensive network, and full-service approach ensure your sponsorship
                    programs deliver maximum value and sustainable growth for your organization.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                    <div className="group p-4 sm:p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl border border-cyan-100 hover:border-cyan-200 transition-all duration-300 hover:shadow-lg">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <svg
                            className="w-3 sm:w-4 h-3 sm:h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">In-Depth Market Knowledge</h3>
                          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            We know what sponsors are looking for and how to pitch it effectively.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="group p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 hover:border-blue-200 transition-all duration-300 hover:shadow-lg">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <svg
                            className="w-3 sm:w-4 h-3 sm:h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Network Advantage</h3>
                          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            Immediate access to sponsors eager to connect with meaningful initiatives.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="group p-4 sm:p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100 hover:border-indigo-200 transition-all duration-300 hover:shadow-lg md:col-span-3 lg:col-span-1">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <svg
                            className="w-3 sm:w-4 h-3 sm:h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Full-Service Management</h3>
                          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            From feasibility studies to activation—we handle everything so you can focus on your core
                            mission.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SponsorshipAdvertising
