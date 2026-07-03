// VisionSection.jsx
import { Target, Globe, Cpu, TrendingUp, Eye, Rocket, Sparkles, ArrowRight } from 'lucide-react';

const VisionSection = () => {
    const goals = [
        {
            icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6" />,
            text: 'Develop multiple platforms',
            description: 'Expanding our digital footprint',
            color: 'from-teal-400 to-cyan-400'
        },
        {
            icon: <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />,
            text: 'Expand across industries',
            description: 'From sports to enterprise',
            color: 'from-emerald-400 to-teal-400'
        },
        {
            icon: <Cpu className="w-5 h-5 sm:w-6 sm:h-6" />,
            text: 'Build SaaS solutions',
            description: 'Scalable cloud platforms',
            color: 'from-cyan-400 to-emerald-400'
        },
        {
            icon: <Target className="w-5 h-5 sm:w-6 sm:h-6" />,
            text: 'Innovate continuously',
            description: 'Pushing technological boundaries',
            color: 'from-teal-400 to-emerald-400'
        }
    ];

    const milestones = [
        { year: '2024', event: 'Founded' },
        { year: '2025', event: 'SlotGo Launch' },
        { year: '2026', event: 'Pan-India' },
        { year: '2027', event: 'Global' },
    ];

    return (
        <div className="relative">
            {/* Background elements - hidden on mobile */}
            <div className="hidden sm:block absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-float" />
                <div className="absolute bottom-20 right-10 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-float animation-delay-2000" />
            </div>

            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
                {/* Left Column - Content */}
                <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
                    {/* Section tag */}
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-teal-400/10 rounded-full text-teal-400 text-xs sm:text-sm font-medium border border-teal-400/20">
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                        Our Vision
                    </div>

                    {/* Main heading */}
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 mb-4 sm:mb-6">
                        Shaping the{' '}
                        <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent block sm:inline">
                            Future
                        </span>
                        <br className="hidden sm:block" />
                        of Technology
                    </h2>

                    {/* Description */}
                    <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                        Skynex aims to develop multiple platforms, expand industries, build SaaS solutions,
                        and innovate continuously. We're designed to grow, adapt, and create technology-driven ecosystems.
                    </p>

                    {/* Goals Grid - 2 columns on mobile */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
                        {goals.map((goal, index) => (
                            <div
                                key={index}
                                className="group relative bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-teal-500/10 hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-r ${goal.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity`} />
                                <div className="relative">
                                    <div className={`p-1.5 sm:p-2 bg-gradient-to-r ${goal.color} rounded-lg text-slate-900 inline-block mb-2 sm:mb-3`}>
                                        {goal.icon}
                                    </div>
                                    <h4 className="font-semibold text-white text-xs sm:text-sm mb-0.5 sm:mb-1 leading-tight">{goal.text}</h4>
                                    <p className="text-xs text-gray-400 hidden sm:block">{goal.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA - Stack on mobile */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
                        <button className="group px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-900 rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-400/25 transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base">
                            Explore Our Roadmap
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-4 sm:px-6 py-2.5 sm:py-3 bg-white/5 text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 border border-teal-500/20 text-sm sm:text-base">
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Right Column - Visual Elements */}
                <div className="relative order-1 lg:order-2 mb-6 lg:mb-0">
                    {/* Main Image */}
                    <div className="relative group">
                        {/* Glow effect - reduced on mobile */}
                        <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />

                        {/* Image container */}
                        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-teal-500/20">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1472&q=80"
                                alt="Future Technology Vision"
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Floating milestone cards - repositioned for mobile */}
                        <div className="absolute -bottom-4 sm:-bottom-6 left-2 sm:-left-6 z-20">
                            <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 sm:p-4 border border-teal-500/20 shadow-xl">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <Rocket className="w-4 h-4 sm:w-5 sm:h-5 text-teal-400" />
                                    <div>
                                        <p className="text-xs text-gray-400">Next</p>
                                        <p className="text-xs sm:text-sm text-white font-semibold whitespace-nowrap">Q2 2025: Launch</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats card - repositioned for mobile */}
                        <div className="absolute -top-4 sm:-top-6 right-2 sm:-right-6 z-20">
                            <div className="bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl">
                                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-slate-900 mb-0.5 sm:mb-1" />
                                <p className="text-base sm:text-2xl font-bold text-slate-900">2024</p>
                                <p className="text-[10px] sm:text-xs text-slate-800">Founded</p>
                            </div>
                        </div>
                    </div>

                    {/* Timeline - scrollable on mobile if needed */}
                    <div className="mt-6 sm:mt-8 overflow-x-auto pb-2 sm:pb-0">
                        <div className="grid grid-cols-4 gap-1 sm:gap-2 min-w-[300px] sm:min-w-0">
                            {milestones.map((item, index) => (
                                <div key={index} className="text-center relative">
                                    <div className="text-teal-400 font-bold text-xs sm:text-sm">{item.year}</div>
                                    <div className="text-[10px] sm:text-xs text-gray-400 truncate">{item.event}</div>
                                    {index < milestones.length - 1 && (
                                        <div className="hidden sm:block absolute -right-2 top-1/2 w-4 h-0.5 bg-gradient-to-r from-teal-400 to-emerald-400 opacity-30" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisionSection;