// AboutSection.jsx
import { Building2, Rocket, Users, Globe, MapPin } from 'lucide-react';

const Aboutsection = () => {
    return (
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
                <div>
                    <span className="text-teal-400 font-semibold text-sm tracking-wider uppercase">About Us</span>
                    <h2 className="text-4xl font-bold text-white mt-2 mb-6">
                        Skynex Technology Solutions
                        <span className="block text-2xl text-gray-400 mt-2">Private Limited</span>
                    </h2>
                    <p className="text-lg text-gray-300 leading-relaxed">
                        A tech-driven company building scalable, user-friendly digital products that solve real-world challenges.
                        Our mission leverages technology for organized, efficient systems across industries.
                    </p>
                </div>

                {/* Stats/Info Grid */}
                <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-start gap-3 group">
                        <div className="p-2 bg-teal-400/10 rounded-lg group-hover:bg-teal-400/20 transition-colors">
                            <Building2 className="w-5 h-5 text-teal-400" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Based in</p>
                            <p className="font-semibold text-white">Coimbatore</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 group">
                        <div className="p-2 bg-emerald-400/10 rounded-lg group-hover:bg-emerald-400/20 transition-colors">
                            <Rocket className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Focus</p>
                            <p className="font-semibold text-white">Long-term Impact</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 group">
                        <div className="p-2 bg-cyan-400/10 rounded-lg group-hover:bg-cyan-400/20 transition-colors">
                            <Users className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Team</p>
                            <p className="font-semibold text-white">Innovation Driven</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 group">
                        <div className="p-2 bg-teal-400/10 rounded-lg group-hover:bg-teal-400/20 transition-colors">
                            <Globe className="w-5 h-5 text-teal-400" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Scale</p>
                            <p className="font-semibold text-white">Nationwide</p>
                        </div>
                    </div>
                </div>

                {/* Quote */}
                <blockquote className="border-l-4 border-teal-400 pl-6 py-2 bg-white/5 rounded-r-2xl">
                    <p className="text-gray-300 italic">
                        "Creating technology ecosystems, not just apps."
                    </p>
                </blockquote>

                {/* Location Badge */}
                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin size={16} className="text-teal-400" />
                    <span>Tamil Nadu, India</span>
                </div>
            </div>

            {/* Image with effects */}
            <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent rounded-3xl" />
                    <img
                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                        alt="Skynex Team Working on Technology Solutions"
                        className="rounded-3xl shadow-2xl w-full h-auto object-cover border border-teal-500/20"
                    />

                    {/* Floating Card */}
                    <div className="absolute -bottom-6 -left-6 bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-4 border border-teal-500/20 animate-float">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl flex items-center justify-center">
                                <span className="text-slate-900 font-bold">S</span>
                            </div>
                            <div>
                                <p className="text-white font-semibold">Innovation Hub</p>
                                <p className="text-xs text-teal-400">Est. 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Aboutsection;