import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchEvents, fetchStats, fetchSiteConfig } from '../api';
import EventCard from '../components/EventCard';
import RegisterModal from '../components/RegisterModal';

export default function HomePage() {
    const [events, setEvents] = useState([]);
    const [stats, setStats] = useState({});
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [heroVideo, setHeroVideo] = useState('https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_30fps.mp4');

    useEffect(() => {
        fetchEvents().then(data => setEvents(data.slice(0, 3))).catch(() => { });
        fetchStats().then(setStats).catch(() => { });
        fetchSiteConfig().then(c => { if (c.hero_video) setHeroVideo(c.hero_video); }).catch(() => { });
    }, []);

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Background Video */}
                <video
                    key={heroVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    src={heroVideo}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Dark overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

                {/* Subtle colored light bleed */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm text-white/90 font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        The Age of Machines Begins
                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">Connaissance</span>
                        <br />
                        <span className="text-white/60 text-2xl sm:text-3xl md:text-4xl font-light tracking-wide">2026 — KALKI ERA</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
                        After the human arena, the machines rise. The Annual Technical Symposium by Mechanical Engineering Students at
                        <span className="text-cyan-300 font-medium"> JNTUH-UCEST</span>
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/events"
                            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold hover:shadow-xl hover:shadow-primary-500/30 transition-all hover:scale-105"
                        >
                            Explore Events
                        </Link>
                        <Link
                            to="/about"
                            className="px-8 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium hover:bg-white/20 transition-all"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 border-t border-kalki-200">
                <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                        { label: 'Events', value: stats.total_events || '6+', icon: '⚙️' },
                        { label: 'Registrations', value: stats.total_participants || '0', icon: '🤖' },
                        { label: 'Colleges', value: stats.total_colleges || '0', icon: '🏛️' },
                    ].map(stat => (
                        <div key={stat.label} className="card-metallic rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-primary-500/5 transition-all">
                            <div className="text-3xl mb-2">{stat.icon}</div>
                            <div className="text-3xl font-bold text-kalki-800 mb-1">{stat.value}</div>
                            <div className="text-kalki-400 text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Events */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-kalki-800 mb-3">Featured Events</h2>
                        <p className="text-kalki-400 max-w-xl mx-auto">Compete, innovate, and command the machines of tomorrow</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map(event => (
                            <EventCard key={event.id} event={event} onRegister={setSelectedEvent} />
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <Link
                            to="/events"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-primary-600 hover:text-primary-700 hover:bg-white/80 transition-all font-medium"
                        >
                            View All Events
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Kalki Theme Banner */}
            <section className="py-16 border-t border-kalki-200">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <div className="card-metallic rounded-3xl p-10 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-cyan to-blue-400" />
                        <h2 className="text-2xl sm:text-3xl font-bold text-kalki-800 mb-4">
                            🦾 Theme: <span className="gradient-text">Kalki — The Machine Era</span>
                        </h2>
                        <p className="text-kalki-500 max-w-2xl mx-auto leading-relaxed">
                            After the human arena, the machines will be there. Connaissance 2026 explores the
                            convergence of human ingenuity and mechanical evolution. From robotic warriors to
                            precision-engineered marvels — this is where the future is forged.
                        </p>
                    </div>
                </div>
            </section>

            {/* Sponsors */}
            <section className="py-16 border-t border-kalki-200">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold text-kalki-800 mb-8">Our Sponsors</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {['Sponsor 1', 'Sponsor 2', 'Sponsor 3', 'Sponsor 4'].map(s => (
                            <div key={s} className="card-metallic rounded-xl p-8 flex items-center justify-center text-kalki-400 text-sm font-medium">
                                {s}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <div className="glass-strong rounded-3xl p-10 sm:p-14 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-accent-cyan to-blue-400" />
                        <h2 className="text-3xl sm:text-4xl font-bold text-kalki-800 mb-4">Ready to Command?</h2>
                        <p className="text-kalki-500 mb-8 max-w-lg mx-auto">
                            Register now and be part of the machine revolution at JNTUH-UCEST.
                        </p>
                        <Link
                            to="/events"
                            className="inline-block px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold hover:shadow-xl hover:shadow-primary-500/20 transition-all hover:scale-105"
                        >
                            Register Now
                        </Link>
                    </div>
                </div>
            </section>

            {selectedEvent && (
                <RegisterModal
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                    onSuccess={() => fetchStats().then(setStats).catch(() => { })}
                />
            )}
        </div>
    );
}
