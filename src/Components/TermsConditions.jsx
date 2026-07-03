// Components/TermsConditions.jsx
import { useEffect } from 'react';
import { FileText, Scale, AlertCircle, Mail, MapPin, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsConditions = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 pt-24">
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-emerald-500/5" />
                <div className="absolute inset-0 bg-grid-pattern" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
                {/* Back Button */}
                <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-teal-400 transition-colors mb-8 group">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Home
                </Link>

                {/* Header */}
                <div className="max-w-4xl mx-auto mb-12">
                    <div className="flex flex-wrap gap-3 mb-6">
                        <span className="px-3 py-1 bg-teal-400/10 border border-teal-400/20 rounded-full text-xs text-teal-400">
                            App-store friendly
                        </span>
                        <span className="px-3 py-1 bg-teal-400/10 border border-teal-400/20 rounded-full text-xs text-teal-400">
                            India-first
                        </span>
                        <span className="px-3 py-1 bg-teal-400/10 border border-teal-400/20 rounded-full text-xs text-teal-400">
                            Clear booking rules
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-white to-teal-400 bg-clip-text text-transparent">
                        Terms & Conditions
                    </h1>

                    <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span>Effective Date: <strong className="text-white">23 Jan 2026</strong></span>
                        <span>•</span>
                        <span>Company: <strong className="text-white">Skynex Technology Solutions</strong></span>
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 md:p-8 space-y-8">

                        <p className="text-gray-300 leading-relaxed">
                            By accessing or using Slotgo, you agree to be bound by these Terms & Conditions.
                            If you do not agree, please do not use the app.
                        </p>

                        {/* Section 1 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Scale size={22} className="text-teal-400" />
                                1. User Eligibility
                            </h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>Users must be <strong className="text-teal-400">13 years or older</strong></li>
                                <li>Users under <strong className="text-teal-400">18 years</strong> must have parental consent</li>
                                <li>You must provide accurate and complete information during registration</li>
                            </ul>
                        </section>

                        {/* Section 2 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">2. Account Responsibility</h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>You are responsible for maintaining the confidentiality of your account</li>
                                <li>Any activity performed using your account is your responsibility</li>
                                <li>Notify us immediately if you suspect unauthorized access</li>
                            </ul>
                        </section>

                        {/* Section 3 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">3. Booking & Slot Rules</h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>Bookings are subject to availability</li>
                                <li>Slot duration and pricing are determined by turf owners</li>
                                <li>Double bookings or misuse may result in cancellation</li>
                            </ul>
                        </section>

                        {/* Section 4 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">4. Cancellation & Refund Policy</h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>Cancellation rules vary by turf owner</li>
                                <li>Refund eligibility depends on venue-specific policies</li>
                                <li>Refunds, if applicable, will be processed to the original payment method</li>
                            </ul>
                        </section>

                        {/* Section 5 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">5. Payments</h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>All payments must be made through supported online methods</li>
                                <li>Prices are inclusive/exclusive of taxes as applicable</li>
                                <li>We are not responsible for payment gateway failures</li>
                            </ul>
                        </section>

                        {/* Section 6 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">6. Vendor / Turf Owner Disclaimer</h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>Turf owners are independent service providers</li>
                                <li>We do not guarantee turf quality, safety, or services</li>
                                <li>Disputes regarding turf conditions should be resolved with the venue owner</li>
                            </ul>
                        </section>

                        {/* Section 7 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">7. Reviews & Ratings</h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>Users must provide honest and lawful reviews</li>
                                <li>Offensive, misleading, or abusive content may be removed</li>
                                <li>We reserve the right to moderate reviews</li>
                            </ul>
                        </section>

                        {/* Section 8 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <AlertCircle size={22} className="text-teal-400" />
                                8. Prohibited Activities
                            </h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>Using the app for illegal purposes</li>
                                <li>Submitting false bookings or information</li>
                                <li>Attempting to hack, scrape, or disrupt the platform</li>
                                <li>Abusing vendors or other users</li>
                            </ul>
                        </section>

                        {/* Section 9 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">9. Limitation of Liability</h2>
                            <p className="text-gray-300">
                                Skynex Technology Solutions Private Limited shall not be liable for indirect or consequential damages,
                                losses caused by venue services, or payment/third-party failures.
                            </p>
                        </section>

                        {/* Section 10 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">10. Governing Law</h2>
                            <p className="text-gray-300">
                                These Terms shall be governed by the laws of <strong className="text-teal-400">India</strong>.
                            </p>
                        </section>

                        {/* Section 11 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">11. Contact Us</h2>
                            <div className="bg-slate-900/50 rounded-xl p-5 space-y-2 border border-white/5">
                                <p className="flex items-center gap-2 text-gray-300">
                                    <Mail size={18} className="text-teal-400" />
                                    <a href="mailto:hello@skynex.tech" className="hover:text-teal-400 transition">hello@skynex.tech</a>
                                </p>
                                <p className="flex items-center gap-2 text-gray-300">
                                    <MapPin size={18} className="text-teal-400" />
                                    Coimbatore, Tamil Nadu, India
                                </p>
                                <p className="text-gray-400 text-sm mt-3 pt-3 border-t border-white/10">
                                    <strong className="text-white">Skynex Technology Solutions Private Limited</strong>
                                </p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsConditions;