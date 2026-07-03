// HeroSection.jsx
import { ArrowRight, Download, Play } from 'lucide-react';

const Herosection = () => {
    return (
        <div className="text-center px-4 max-w-7xl mx-auto relative z-10">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-400/10 rounded-full text-teal-400 text-sm font-medium mb-8 border border-teal-400/20 animate-pulse-slow">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
                </span>
                Introducing SlotGo - Your Sports Companion
            </div>

            {/* Main headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white">Revolutionize Sports with</span>
                <br />
                <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    SlotGo
                </span>
                <br />
                <span className="text-2xl sm:text-3xl md:text-4xl text-gray-400 font-normal">
                    by Skynex Technology Solutions
                </span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                Streamline turf bookings, match scheduling, and tournaments in one scalable app—built for players, owners, and organizers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <button className="group px-8 py-4 bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-900 rounded-full font-semibold hover:shadow-2xl hover:shadow-teal-400/25 hover:scale-105 transition-all duration-300 flex items-center gap-2">
                    <Download size={20} />
                    Download SlotGo
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-teal-400/20">
                    <Play size={20} className="text-teal-400" />
                    Learn More
                </button>
            </div>

            {/* App Mockup */}
            <div className="relative max-w-4xl mx-auto animate-float">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-3xl blur-3xl opacity-20 animate-pulse" />
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-teal-500/20">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-emerald-400" />
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80"
                        alt="SlotGo App Interface"
                        className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity duration-500"
                    />
                </div>
            </div>
        </div>
    );
};

export default Herosection;