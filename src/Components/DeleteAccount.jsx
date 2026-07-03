// Components/DeleteAccount.jsx
import { useEffect, useState } from 'react';
import { Trash2, Mail, Clock, AlertTriangle, CheckCircle, MapPin, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const DeleteAccount = () => {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('hello@skynex.tech');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleEmailRequest = () => {
        const subject = encodeURIComponent('Delete My Account - Slotgo Venue');
        const body = encodeURIComponent(
            'Hello,\n\nI would like to request deletion of my Slotgo Venue account.\n\n' +
            'Details:\n' +
            '- Registered mobile number/email: \n' +
            '- User role (Turf Owner/Player): \n' +
            '- Reason (optional): \n\n' +
            'Thank you.'
        );
        window.location.href = `mailto:hello@skynex.tech?subject=${subject}&body=${body}`;
    };

    return (
        <div className="min-h-screen bg-slate-950 pt-24">
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-orange-500/5" />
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
                        <span className="px-3 py-1 bg-red-400/10 border border-red-400/20 rounded-full text-xs text-red-400">
                            Google Play compliant
                        </span>
                        <span className="px-3 py-1 bg-red-400/10 border border-red-400/20 rounded-full text-xs text-red-400">
                            Account deletion request
                        </span>
                        <span className="px-3 py-1 bg-red-400/10 border border-red-400/20 rounded-full text-xs text-red-400">
                            Data removal options
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-white to-red-400 bg-clip-text text-transparent">
                        Delete Account & Data
                    </h1>

                    <p className="text-gray-400 text-lg">
                        This page explains how to delete your <strong className="text-white">Slotgo Venue</strong> account and
                        request removal of your personal data.
                    </p>
                </div>

                {/* Content */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 md:p-8 space-y-8">

                        {/* Warning Box */}
                        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 flex items-start gap-4">
                            <AlertTriangle className="text-red-400 flex-shrink-0 mt-1" size={24} />
                            <div>
                                <h3 className="font-semibold text-red-400 mb-1">Important Notice</h3>
                                <p className="text-gray-300 text-sm">
                                    Account deletion is permanent and cannot be undone. All your personal data, booking history,
                                    and associated information will be removed from our systems.
                                </p>
                            </div>
                        </div>

                        {/* Option 1 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Trash2 size={22} className="text-teal-400" />
                                Option 1: Delete via App (Recommended)
                            </h2>
                            <div className="bg-slate-900/50 rounded-xl p-5 border border-white/5">
                                <p className="text-gray-300 mb-4">If you have access to the app, follow these steps:</p>
                                <ol className="list-decimal list-inside space-y-3 text-gray-300 ml-4">
                                    <li>Open <strong className="text-teal-400">Slotgo Venue</strong> app</li>
                                    <li>Go to <strong className="text-teal-400">Profile</strong> section</li>
                                    <li>Tap on <strong className="text-teal-400">Delete Account</strong></li>
                                    <li>Confirm your password to verify identity</li>
                                    <li>Click "Permanently Delete" to confirm</li>
                                </ol>
                                <p className="mt-4 text-sm text-gray-400">
                                    Once confirmed, your account will be scheduled for deletion and you will be logged out immediately.
                                </p>
                            </div>
                        </section>

                        {/* Option 2 */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Mail size={22} className="text-teal-400" />
                                Option 2: Request via Email
                            </h2>
                            <div className="bg-slate-900/50 rounded-xl p-5 border border-white/5 space-y-4">
                                <p className="text-gray-300">
                                    If you cannot access the app, send an email to our support team with your account details.
                                </p>

                                <div className="bg-slate-800/50 rounded-lg p-4">
                                    <p className="text-sm text-gray-400 mb-2">Email Address:</p>
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <code className="bg-slate-900 px-3 py-2 rounded-lg text-teal-400">hello@skynex.tech</code>
                                        <button
                                            onClick={handleCopyEmail}
                                            className="px-3 py-2 bg-teal-400/10 hover:bg-teal-400/20 text-teal-400 rounded-lg transition text-sm"
                                        >
                                            {copied ? 'Copied!' : 'Copy Email'}
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-slate-800/50 rounded-lg p-4">
                                    <p className="text-sm text-gray-400 mb-2">Email Subject:</p>
                                    <code className="bg-slate-900 px-3 py-2 rounded-lg text-teal-400 block">
                                        Delete My Account - Slotgo Venue
                                    </code>
                                </div>

                                <div className="bg-slate-800/50 rounded-lg p-4">
                                    <p className="text-sm text-gray-400 mb-2">Include these details:</p>
                                    <ul className="list-disc list-inside space-y-1 text-gray-300 ml-4">
                                        <li>Registered mobile number or email address</li>
                                        <li>User role (Turf Owner / Player / Organizer)</li>
                                        <li>Reason for deletion (optional but appreciated)</li>
                                    </ul>
                                </div>

                                <button
                                    onClick={handleEmailRequest}
                                    className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition-colors"
                                >
                                    Open Email Client →
                                </button>

                                <p className="text-xs text-gray-500">
                                    For security, we may ask for additional verification before processing your deletion request.
                                </p>
                            </div>
                        </section>

                        {/* What gets deleted */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">What gets deleted</h2>
                            <div className="bg-slate-900/50 rounded-xl p-5 border border-white/5">
                                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                                    <li>Your profile data (name, phone/email, account identifiers)</li>
                                    <li>Your court/venue details (if you're a turf owner)</li>
                                    <li>Your customer/player history</li>
                                    <li>Saved preferences and app settings</li>
                                    <li>Reviews and ratings (may be anonymized)</li>
                                </ul>
                            </div>
                        </section>

                        {/* What we retain */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">What we may retain (legal/compliance)</h2>
                            <div className="bg-slate-900/50 rounded-xl p-5 border border-white/5">
                                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                                    <li>Booking and transaction records for accounting purposes</li>
                                    <li>Refund and dispute logs</li>
                                    <li>Required records under applicable Indian laws</li>
                                </ul>
                                <p className="mt-3 text-sm text-gray-500">
                                    If retained, this data will be restricted and used only for legal/compliance needs.
                                </p>
                            </div>
                        </section>

                        {/* Timeline */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Clock size={22} className="text-teal-400" />
                                Processing Time
                            </h2>
                            <div className="bg-slate-900/50 rounded-xl p-5 border border-white/5">
                                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                                    <li>Most requests are completed within <strong className="text-teal-400">7–15 business days</strong></li>
                                    <li>Complex cases may take longer due to verification requirements</li>
                                    <li>You will receive email confirmation once deletion is complete</li>
                                </ul>
                            </div>
                        </section>

                        {/* Contact */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Need Help?</h2>
                            <div className="bg-slate-900/50 rounded-xl p-5 border border-white/5 space-y-3">
                                <p className="flex items-center gap-2 text-gray-300">
                                    <Mail size={18} className="text-teal-400" />
                                    <a href="mailto:hello@skynex.tech" className="hover:text-teal-400 transition">hello@skynex.tech</a>
                                </p>
                                <p className="flex items-center gap-2 text-gray-300">
                                    <MapPin size={18} className="text-teal-400" />
                                    Coimbatore, Tamil Nadu, India
                                </p>
                                <div className="pt-3 mt-2 border-t border-white/10">
                                    <p className="text-sm text-gray-400">
                                        <strong className="text-white">Skynex Technology Solutions Private Limited</strong>
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteAccount;