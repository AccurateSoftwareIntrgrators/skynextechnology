// Components/PrivacyPolicy.jsx
import { useEffect } from 'react';
import { Shield, Lock, Database, Eye, Globe, Mail, MapPin, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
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
                            GDPR-aligned
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-white to-teal-400 bg-clip-text text-transparent">
                        Privacy Policy
                    </h1>

                    <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span>Effective Date: <strong className="text-white">21 Jan 2026</strong></span>
                        <span>•</span>
                        <span>Company: <strong className="text-white">Skynex Technology Solutions</strong></span>
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 md:p-8 space-y-8">

                        <p className="text-gray-300 leading-relaxed">
                            Slotgo ("we", "our", "us") is a sports turf and ground booking platform operating in India, with future plans for global expansion.
                            This Privacy Policy explains how we collect, use, store, and protect your personal information when you use our mobile applications
                            (Android & iOS) and related services.
                        </p>

                        <p className="text-gray-300 leading-relaxed">
                            By using our app, you agree to the collection and use of information in accordance with this Privacy Policy.
                        </p>

                        {/* Section 1 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Database size={22} className="text-teal-400" />
                                1. Information We Collect
                            </h2>

                            <div className="space-y-4 ml-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-teal-400 mb-2">1.1 Personal Information</h3>
                                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                                        <li>Full name</li>
                                        <li>Mobile number</li>
                                        <li>Email address</li>
                                        <li>Profile information</li>
                                        <li>Login credentials (encrypted)</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-teal-400 mb-2">1.2 Authentication Data</h3>
                                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                                        <li>OTP verification details</li>
                                        <li>Google Sign-In authentication tokens (via Google Firebase)</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-teal-400 mb-2">1.3 Booking & Usage Data</h3>
                                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                                        <li>Turf / court booking details</li>
                                        <li>Date, time slot, and venue information</li>
                                        <li>Cancellation and refund records</li>
                                        <li>Reviews and ratings submitted by users</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-teal-400 mb-2">1.4 Location Information</h3>
                                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                                        <li>Approximate or precise location (GPS), only when permission is granted</li>
                                        <li>Used for showing nearby turfs and improving search results</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-teal-400 mb-2">1.5 Payment Information</h3>
                                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                                        <li>Transaction ID</li>
                                        <li>Payment method used (UPI / Card / Wallet)</li>
                                        <li>Payment status</li>
                                    </ul>
                                    <p className="mt-2 text-teal-400 text-sm bg-teal-400/5 p-3 rounded-lg border border-teal-400/20">
                                        <strong>We do NOT store any card numbers, CVV, or UPI PINs.</strong> All payments are securely processed by third-party payment gateways.
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-teal-400 mb-2">1.6 Device & Technical Data</h3>
                                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                                        <li>Device type, OS version</li>
                                        <li>App usage analytics</li>
                                        <li>IP address (anonymized where feasible)</li>
                                        <li>Crash logs</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* Section 2 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Eye size={22} className="text-teal-400" />
                                2. Purpose of Data Collection
                            </h2>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-6">
                                <li>Create and manage user accounts</li>
                                <li>Verify identity using OTP</li>
                                <li>Enable turf and slot bookings</li>
                                <li>Process payments and refunds</li>
                                <li>Show nearby turfs using location services</li>
                                <li>Send booking confirmations and notifications</li>
                                <li>Improve app performance and user experience</li>
                                <li>Prevent fraud and misuse</li>
                                <li>Comply with legal obligations</li>
                            </ul>
                        </section>

                        {/* Section 3 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Shield size={22} className="text-teal-400" />
                                3. Firebase & Third-Party Services
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                We use <strong className="text-teal-400">Google Firebase</strong> for authentication (OTP, Google login), push notifications,
                                analytics, and crash reporting. We may also use payment gateways, SMS/email providers, and cloud hosting services.
                                These providers process data only to deliver their services and in accordance with applicable laws.
                            </p>
                        </section>

                        {/* Section 4 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Globe size={22} className="text-teal-400" />
                                4. Data Sharing & Disclosure
                            </h2>
                            <p className="text-gray-300 mb-3">We may share necessary data with:</p>
                            <ul className="list-disc list-inside space-y-1 text-gray-300 ml-6">
                                <li>Turf owners / venue managers (booking-related information only)</li>
                                <li>Payment processors for transaction handling</li>
                                <li>Government or legal authorities when required by law</li>
                            </ul>
                            <p className="mt-3 text-teal-400 text-sm bg-teal-400/5 p-3 rounded-lg border border-teal-400/20">
                                <strong>We do not sell</strong> personal data to third parties.
                            </p>
                        </section>

                        {/* Section 5 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Lock size={22} className="text-teal-400" />
                                5. Your Rights
                            </h2>
                            <ul className="list-disc list-inside space-y-1 text-gray-300 ml-6">
                                <li>Access your personal data</li>
                                <li>Update or correct your information</li>
                                <li>Request deletion of your account</li>
                                <li>Withdraw consent for certain permissions</li>
                            </ul>
                            <p className="mt-3 text-gray-300">
                                Requests can be sent to <a href="mailto:hello@skynex.tech" className="text-teal-400 hover:underline">hello@skynex.tech</a>.
                            </p>
                        </section>

                        {/* Section 6 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">6. Contact Us</h2>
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

export default PrivacyPolicy;