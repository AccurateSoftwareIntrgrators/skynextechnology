// Footer.jsx - Update the Quick Links section
import { Heart, Zap, Mail, MapPin, Linkedin, Twitter, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="relative bg-slate-900 border-t border-teal-500/20">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-teal-500/5" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl flex items-center justify-center">
                                <Zap className="w-5 h-5 text-slate-900" />
                            </div>
                            <span className="text-lg font-bold text-white">Skynex</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Building scalable, user-friendly digital products that solve real-world challenges through innovation and technology.
                        </p>
                        <div className="flex space-x-3">
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-teal-400/20 hover:text-teal-400 transition-colors">
                                <Linkedin size={18} className="text-gray-400 hover:text-teal-400" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-teal-400/20 hover:text-teal-400 transition-colors">
                                <Twitter size={18} className="text-gray-400 hover:text-teal-400" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-teal-400/20 hover:text-teal-400 transition-colors">
                                <Github size={18} className="text-gray-400 hover:text-teal-400" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {['Home', 'About', 'Product', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-teal-400 transition flex items-center gap-2">
                                        <span className="w-1 h-1 bg-teal-400 rounded-full opacity-0 group-hover:opacity-100" />
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links - Updated */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/privacy" className="text-gray-400 hover:text-teal-400 transition">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link to="/terms" className="text-gray-400 hover:text-teal-400 transition">
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link to="/delete-account" className="text-gray-400 hover:text-red-400 transition">
                                    Delete Account
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-gray-400">
                                <MapPin size={16} className="text-teal-400" />
                                Coimbatore, Tamil Nadu
                            </li>
                            <li className="flex items-center gap-2 text-gray-400">
                                <Mail size={16} className="text-teal-400" />
                                <span>hello@skynex.tech</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 mt-8 border-t border-teal-500/20">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm flex items-center gap-1">
                            © 2024 Skynex Technology Solutions Private Limited. All rights reserved.
                        </p>
                        <p className="text-gray-400 text-sm flex items-center gap-1">
                            Made with <Heart size={14} className="text-teal-400 fill-current" /> in India
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;