// ContactSection.jsx
import { Mail, MapPin, Send, Phone, Clock } from 'lucide-react';
import { useState } from 'react';

const Contactsection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <span className="text-teal-400 font-semibold text-sm tracking-wider uppercase">Get in Touch</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
                    Let's Build Something Amazing
                </h2>
                <p className="text-xl text-gray-400">
                    Ready to transform your sports experience? Reach out to us!
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Contact Info Cards */}
                <div className="space-y-6">
                    {/* Info Cards */}
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl p-8 border border-teal-500/20">
                        <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-teal-400/10 rounded-xl group-hover:bg-teal-400/20 transition-colors">
                                    <Mail className="w-6 h-6 text-teal-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Email</p>
                                    <a href="mailto:karuppiahsubbiah14@gmail.com" className="text-white hover:text-teal-400 transition">
                                        karuppiahsubbiah14@gmail.com
                                    </a>
                                    <br />
                                    <a href="mailto:vkashi327@gmail.com" className="text-white hover:text-teal-400 transition">
                                        vkashi327@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-emerald-400/10 rounded-xl group-hover:bg-emerald-400/20 transition-colors">
                                    <MapPin className="w-6 h-6 text-emerald-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Office</p>
                                    <p className="text-white">Coimbatore, Tamil Nadu</p>
                                    <p className="text-white">India</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-cyan-400/10 rounded-xl group-hover:bg-cyan-400/20 transition-colors">
                                    <Clock className="w-6 h-6 text-cyan-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Business Hours</p>
                                    <p className="text-white">Mon - Fri: 9:00 AM - 6:00 PM</p>
                                    <p className="text-white">Sat: 10:00 AM - 4:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map/Stats Card */}
                    <div className="bg-gradient-to-br from-teal-400/10 to-emerald-400/10 backdrop-blur-sm rounded-3xl p-8 border border-teal-500/20">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-lg font-semibold text-white">Quick Stats</h4>
                            <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-3xl font-bold text-white">24/7</div>
                                <div className="text-sm text-gray-400">Support</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white">&lt; 2hr</div>
                                <div className="text-sm text-gray-400">Response Time</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl p-8 border border-teal-500/20">
                    <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

                    <div className="space-y-5">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/5 border border-teal-500/20 rounded-xl focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition text-white placeholder-gray-500"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/5 border border-teal-500/20 rounded-xl focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition text-white placeholder-gray-500"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                Your Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                className="w-full px-4 py-3 bg-white/5 border border-teal-500/20 rounded-xl focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none transition text-white placeholder-gray-500 resize-none"
                                placeholder="Tell us about your requirements..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-4 bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-900 rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-400/25 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 group"
                        >
                            Send Message
                            <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Contactsection;