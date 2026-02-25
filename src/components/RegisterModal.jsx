import { useState } from 'react';
import { registerParticipant } from '../api';

export default function RegisterModal({ event, onClose, onSuccess }) {
    const [form, setForm] = useState({ name: '', email: '', phone: '', college: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await registerParticipant({ ...form, event_id: event.id });
            setSuccess(true);
            if (onSuccess) onSuccess();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-kalki-900/30 backdrop-blur-sm" />

            {/* Modal */}
            <div
                className="relative w-full max-w-md glass-strong rounded-2xl p-6 animate-slide-up shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button onClick={onClose} className="absolute top-4 right-4 text-kalki-400 hover:text-kalki-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {success ? (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-kalki-800 mb-2">Registration Successful!</h3>
                        <p className="text-kalki-400 mb-6">You have been registered for <span className="text-primary-600 font-medium">{event.name}</span></p>
                        <button onClick={onClose} className="px-6 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-medium transition-colors shadow-md">
                            Done
                        </button>
                    </div>
                ) : (
                    <>
                        <h3 className="text-xl font-bold text-kalki-800 mb-1">Register for Event</h3>
                        <p className="text-primary-600 text-sm font-medium mb-6">{event.name}</p>

                        {error && (
                            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {[
                                { name: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@college.edu' },
                                { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '9876543210' },
                                { name: 'college', label: 'College Name', type: 'text', placeholder: 'JNTUH-UCEST' },
                            ].map(field => (
                                <div key={field.name}>
                                    <label className="block text-sm font-medium text-kalki-600 mb-1.5">{field.label}</label>
                                    <input
                                        type={field.type}
                                        name={field.name}
                                        value={form[field.name]}
                                        onChange={handleChange}
                                        placeholder={field.placeholder}
                                        required
                                        className="w-full px-4 py-2.5 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-800 placeholder-kalki-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-sm"
                                    />
                                </div>
                            ))}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all disabled:opacity-50 mt-2"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Registering...
                                    </span>
                                ) : 'Register Now'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
