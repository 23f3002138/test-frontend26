import { useState, useEffect } from 'react';
import { fetchSiteConfig } from '../api';

export default function ContactPage() {
    const [bgImage, setBgImage] = useState('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400');
    const [bgVideo, setBgVideo] = useState('');

    useEffect(() => {
        fetchSiteConfig().then(c => {
            if (c.contact_bg) setBgImage(c.contact_bg);
            if (c.contact_video) setBgVideo(c.contact_video);
        }).catch(() => { });
    }, []);

    const coordinators = [
        { name: 'Dr. Ramesh ', role: 'Faculty ', phone: '+91 98765 43210', email: 'ramesh.k@jntuhucest.ac.in' },
        { name: 'Priya Sharma', role: 'Student Coordinator', phone: '+91 91234 56789', email: 'priya.s@jntuhucest.ac.in' },
        { name: 'Anil Reddy', role: 'Event Head', phone: '+91 90123 45678', email: 'anil.r@jntuhucest.ac.in' },
    ];

    return (
        <div className="pt-16">
            {/* Header */}
            <section className="relative py-28 overflow-hidden">
                {bgVideo ? (
                    <video key={bgVideo} autoPlay loop muted playsInline src={bgVideo} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                    <img src={bgImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        Get in <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">Touch</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Have questions? Reach out to our coordinators
                    </p>
                </div>
            </section>

            <section className="py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Coordinator cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        {coordinators.map((coord, i) => (
                            <div
                                key={i}
                                className="card-metallic rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-primary-500/5 transition-all"
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
                                    {coord.name[0]}
                                </div>
                                <h3 className="text-kalki-800 font-semibold text-lg">{coord.name}</h3>
                                <p className="text-primary-600 text-sm mb-4">{coord.role}</p>
                                <div className="space-y-2">
                                    <a href={`tel:${coord.phone}`} className="block text-kalki-500 text-sm hover:text-primary-600 transition-colors">
                                        📞 {coord.phone}
                                    </a>
                                    <a href={`mailto:${coord.email}`} className="block text-kalki-500 text-sm hover:text-primary-600 transition-colors">
                                        ✉️ {coord.email}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* General Contact */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="glass-strong rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-kalki-800 mb-6">Contact Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <span className="text-xl mt-0.5">📍</span>
                                    <div>
                                        <p className="text-kalki-800 font-medium">Address</p>
                                        <p className="text-kalki-500 text-sm">JNTUH-UCEST, Kukatpally, Hyderabad, Telangana - 500085</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-xl mt-0.5">✉️</span>
                                    <div>
                                        <p className="text-kalki-800 font-medium">Email</p>
                                        <p className="text-kalki-500 text-sm">connaissance@jntuhucest.ac.in</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-xl mt-0.5">🌐</span>
                                    <div>
                                        <p className="text-kalki-800 font-medium">Social Media</p>
                                        <div className="flex gap-3 mt-2">
                                            {[
                                                { name: 'Instagram', icon: '📸' },
                                                { name: 'LinkedIn', icon: '💼' },
                                                { name: 'YouTube', icon: '▶️' },
                                                { name: 'Twitter', icon: '🐦' },
                                            ].map(s => (
                                                <a
                                                    key={s.name}
                                                    href="#"
                                                    className="w-10 h-10 rounded-lg card-metallic flex items-center justify-center hover:shadow-md hover:border-primary-300 transition-all"
                                                    title={s.name}
                                                >
                                                    {s.icon}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map placeholder */}
                        <div className="card-metallic rounded-2xl overflow-hidden relative min-h-[300px] shadow-lg">
                            <img
                                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600"
                                alt="Location"
                                className="w-full h-full object-cover opacity-50"
                            />
                            <div className="absolute inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center">
                                <div className="text-center">
                                    <p className="text-kalki-800 font-semibold text-lg mb-2">📍 JNTUH-UCEST</p>
                                    <p className="text-kalki-500 text-sm">Kukatpally, Hyderabad</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
