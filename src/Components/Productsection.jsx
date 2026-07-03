// ProductSection.jsx
import { Calendar, CreditCard, Trophy, Users, BarChart, Zap, CheckCircle, Star } from 'lucide-react';

const Productsection = () => {
    const features = [
        {
            icon: <Calendar className="w-6 h-6" />,
            title: 'Real-time Availability',
            description: 'Book turfs instantly with live slot tracking',
            color: 'teal'
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: 'Instant Confirmation',
            description: 'No waiting, seamless booking experience',
            color: 'emerald'
        },
        {
            icon: <CreditCard className="w-6 h-6" />,
            title: 'Secure Payments',
            description: 'Safe, integrated transactions',
            color: 'cyan'
        },
        {
            icon: <Trophy className="w-6 h-6" />,
            title: 'Tournament Management',
            description: 'Automated brackets and scheduling',
            color: 'teal'
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: 'Matchmaking',
            description: 'Find players and teams easily',
            color: 'emerald'
        },
        {
            icon: <BarChart className="w-6 h-6" />,
            title: 'Analytics Dashboard',
            description: 'Insights for vendors and organizers',
            color: 'cyan'
        }
    ];

    return (
        <div className="space-y-16">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto">
                <span className="text-teal-400 font-semibold text-sm tracking-wider uppercase">Our Flagship Product</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                    Introducing{' '}
                    <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        SlotGo
                    </span>
                </h2>
                <p className="text-xl text-gray-400">
                    Your one-stop ecosystem for players, turf owners, and organizers
                </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-teal-500/10 hover:border-teal-500/30 transition-all duration-300 hover:transform hover:-translate-y-2"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-400/5 to-emerald-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="relative z-10">
                            <div className={`w-12 h-12 bg-${feature.color}-400/10 rounded-xl flex items-center justify-center text-${feature.color}-400 mb-4 group-hover:scale-110 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                            <p className="text-gray-400">{feature.description}</p>

                            {/* Hover Effect Indicator */}
                            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                <CheckCircle className="w-5 h-5 text-teal-400" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                {[
                    { label: 'Active Users', value: '10K+', icon: Users },
                    { label: 'Turfs Listed', value: '500+', icon: Calendar },
                    { label: 'Tournaments', value: '100+', icon: Trophy },
                    { label: 'Rating', value: '4.8 ★', icon: Star },
                ].map((stat, index) => (
                    <div key={index} className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-teal-500/10">
                        <stat.icon className="w-6 h-6 text-teal-400 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                        <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Productsection;