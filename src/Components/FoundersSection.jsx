// FoundersSection.jsx
import { Linkedin, Mail, Quote } from 'lucide-react';

const FoundersSection = () => {
    const founders = [
        {
            name: 'Karuppiah Subbiah',
            role: 'Co Founder',
            email: 'karuppiahsubbiah14@gmail.com',

            image: '/k.jpeg',
            quote: 'Building independent, resilient tech organizations through innovation.',
            expertise: ['Leadership', 'Strategy', 'Innovation']
        },
        {
            name: 'Vishal Kashi Raja',
            role: 'Co Founder',
            email: 'vkashi327@gmail.com',
            image: '/vk (1).jpeg',
            quote: 'Passionate about sustainable scaling and technology as a growth engine.',
            expertise: ['Technology', 'Scaling', 'Product']
        }
    ];

    return (
        <div className="text-center">
            <span className="text-teal-400 font-semibold text-sm tracking-wider uppercase">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                Meet Our Founders
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-16">
                Driven by passion for innovation and sustainable growth
            </p>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {founders.map((founder, index) => (
                    <div key={index} className="group relative">
                        {/* Background Glow */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity" />

                        {/* Card */}
                        <div className="relative bg-slate-800 rounded-3xl overflow-hidden">
                            {/* Quote Icon */}
                            <Quote className="absolute top-6 right-6 w-12 h-12 text-teal-400/20" />

                            {/* Image */}
                            <div className="relative h-80 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
                                <img
                                    src={founder.image}
                                    alt={founder.name}
                                    className="w-full h-full object-contain object-center group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>

                            {/* Content */}
                            <div className="relative z-20 p-6 -mt-20">
                                <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl p-6 border border-teal-500/20">
                                    <h3 className="text-2xl font-bold text-white mb-1">{founder.name}</h3>
                                    <p className="text-teal-400 font-medium mb-3">{founder.role}</p>

                                    <p className="text-gray-300 mb-4 text-sm italic">
                                        "{founder.quote}"
                                    </p>

                                    {/* Expertise Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {founder.expertise.map((item, i) => (
                                            <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs text-teal-400">
                                                {item}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Contact Links */}
                                    <div className="flex items-center justify-center gap-3 pt-4 border-t border-teal-500/20">
                                        <a
                                            href={`mailto:${founder.email}`}
                                            className="p-2 bg-white/5 rounded-lg hover:bg-teal-400/20 hover:text-teal-400 transition-colors group"
                                        >
                                            <Mail size={18} className="text-gray-400 group-hover:text-teal-400" />
                                        </a>
                                        <a
                                            href="#"
                                            className="p-2 bg-white/5 rounded-lg hover:bg-teal-400/20 hover:text-teal-400 transition-colors group"
                                        >
                                            <Linkedin size={18} className="text-gray-400 group-hover:text-teal-400" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FoundersSection;