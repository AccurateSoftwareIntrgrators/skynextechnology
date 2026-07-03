// FoundationsSection.jsx
import { Lightbulb, Zap, TrendingUp, Shield } from 'lucide-react';

const FoundationsSection = () => {
    const pillars = [
        {
            icon: <Lightbulb className="w-8 h-8" />,
            title: 'Innovation',
            description: 'Modern digital systems for traditional industries.',
            gradient: 'from-teal-400 to-cyan-400',
            bgGlow: 'bg-teal-400',
            stats: '10+ Patents'
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: 'Efficiency',
            description: 'Automating manual processes with smart tech.',
            gradient: 'from-emerald-400 to-teal-400',
            bgGlow: 'bg-emerald-400',
            stats: '99.9% Uptime'
        },
        {
            icon: <TrendingUp className="w-8 h-8" />,
            title: 'Scalability',
            description: 'Products that expand nationwide.',
            gradient: 'from-cyan-400 to-emerald-400',
            bgGlow: 'bg-cyan-400',
            stats: '1M+ Users'
        }
    ];

    return (
        <div className="text-center relative">
            {/* Background decorative elements - hidden on mobile */}
            <div className="hidden sm:block absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-blob" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-blob animation-delay-2000" />
            </div>

            {/* Section Header */}
            <div className="relative z-10 px-4 sm:px-0">
                <span className="inline-block px-3 sm:px-4 py-1 bg-teal-400/10 rounded-full text-teal-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3 sm:mb-4 border border-teal-400/20">
                    Our Foundation
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 mb-3 sm:mb-4">
                    Built on{' '}
                    <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent block sm:inline">
                        Three Pillars
                    </span>
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 sm:mb-16 px-4">
                    Skynex stands on principles that guide every product we build
                </p>
            </div>

            {/* Pillars Cards - Equal height grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto relative z-10 px-4 sm:px-6">
                {pillars.map((pillar, index) => (
                    <div
                        key={index}
                        className="group relative h-full"
                    >
                        {/* Card glow effect */}
                        <div className={`absolute -inset-0.5 bg-gradient-to-r ${pillar.gradient} rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />

                        {/* Main card - Fixed height with flex column to ensure equal height */}
                        <div className="relative bg-slate-800/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-teal-500/10 hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                            {/* Icon with gradient background - centered */}
                            <div className="relative mb-4 sm:mb-6 flex justify-center">
                                <div className={`absolute inset-0 bg-gradient-to-r ${pillar.gradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`} />
                                <div className={`relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${pillar.gradient} rounded-2xl flex items-center justify-center text-slate-900 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                    {pillar.icon}
                                </div>
                            </div>

                            {/* Content - flex-grow to push stats to bottom */}
                            <div className="flex-grow flex flex-col">
                                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-teal-400 group-hover:to-emerald-400 group-hover:bg-clip-text transition-all">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm sm:text-base text-gray-400 mb-4 flex-grow">
                                    {pillar.description}
                                </p>

                                {/* Stats tag - fixed at bottom */}
                                <div className="mt-auto pt-2">
                                    <div className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs sm:text-sm text-teal-400 border border-teal-400/20">
                                        {pillar.stats}
                                    </div>
                                </div>
                            </div>

                            {/* Decorative corner */}
                            <div className="absolute top-4 right-4 w-8 h-8 sm:w-12 sm:h-12 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r ${pillar.gradient} rounded-full`} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Banner - Mobile optimized */}
            <div className="mt-12 sm:mt-16 relative z-10 px-4 sm:px-6">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-emerald-400/20 rounded-2xl sm:rounded-3xl blur-2xl sm:blur-3xl" />
                <div className="relative bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-teal-500/20 overflow-hidden">
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-grid-pattern opacity-5" />

                    <div className="relative flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6">
                        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
                            <div className="p-2 sm:p-3 bg-teal-400/10 rounded-xl sm:rounded-2xl">
                                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-teal-400" />
                            </div>
                            <div>
                                <p className="text-base sm:text-lg md:text-xl font-medium text-white">
                                    We create technology ecosystems, not just apps.
                                </p>
                                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                                    Building for the future, today
                                </p>
                            </div>
                        </div>

                        {/* Stats - Responsive grid */}
                        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                            <div className="text-center min-w-[60px] sm:min-w-[80px]">
                                <div className="text-xl sm:text-2xl font-bold text-teal-400">3</div>
                                <div className="text-[10px] sm:text-xs text-gray-400">Core Pillars</div>
                            </div>
                            <div className="text-center min-w-[60px] sm:min-w-[80px]">
                                <div className="text-xl sm:text-2xl font-bold text-emerald-400">5+</div>
                                <div className="text-[10px] sm:text-xs text-gray-400">Years Exp</div>
                            </div>
                            <div className="text-center min-w-[60px] sm:min-w-[80px]">
                                <div className="text-xl sm:text-2xl font-bold text-cyan-400">∞</div>
                                <div className="text-[10px] sm:text-xs text-gray-400">Possibilities</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoundationsSection;