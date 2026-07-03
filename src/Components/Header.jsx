// Header.jsx
import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            const sections = ['hero', 'about', 'foundations', 'vision', 'product', 'founders', 'contact'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', href: '#hero' },
        { name: 'About', href: '#about' },
        { name: 'Foundations', href: '#foundations' },
        { name: 'Vision', href: '#vision' },
        { name: 'SlotGo', href: '#product' },
        { name: 'Team', href: '#founders' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setIsOpen(false);
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md border-b border-teal-500/20 py-3'
            : 'bg-transparent py-5'
            }`}>
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a
                        href="#hero"
                        onClick={(e) => handleNavClick(e, '#hero')}
                        className="flex items-center space-x-2 group"
                    >
                        {/* <div className="relative">
                            <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-emerald-400 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300">
                                <Zap className="w-6 h-6 text-slate-900" />
                            </div>
                            <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity" />
                        </div> */}
                        <div className="relative">
                            <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-emerald-400 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300">
                                <img src='/logo.jpeg' alt="Logo" className="w-8 h-8 object-contain" />
                            </div>

                            <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold leading-tight text-white">
                                Skynex
                            </span>
                            <span className="text-xs text-teal-400/80">Technology Solutions</span>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 relative group ${activeSection === item.href.substring(1)
                                    ? 'text-teal-400 bg-teal-400/10'
                                    : 'text-gray-300 hover:text-teal-400 hover:bg-white/5'
                                    }`}
                            >
                                {item.name}
                                {activeSection === item.href.substring(1) && (
                                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-teal-400 rounded-full" />
                                )}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={(e) => handleNavClick(e, '#contact')}
                            className="ml-4 px-6 py-2.5 bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-900 rounded-xl font-medium hover:shadow-lg hover:shadow-teal-400/25 hover:scale-105 transition-all duration-200"
                        >
                            Get Started
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors text-white"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[500px] mt-4 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="flex flex-col space-y-2 py-4 bg-slate-800/95 backdrop-blur-md rounded-2xl border border-teal-500/20">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className={`text-sm font-medium px-4 py-3 hover:bg-white/5 transition-colors ${activeSection === item.href.substring(1)
                                    ? 'text-teal-400 bg-teal-400/10'
                                    : 'text-gray-300'
                                    }`}
                            >
                                {item.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={(e) => handleNavClick(e, '#contact')}
                            className="mx-4 mt-2 px-4 py-3 bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-900 rounded-xl font-medium text-center hover:shadow-lg transition-all"
                        >
                            Get Started
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;