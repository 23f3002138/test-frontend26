import { useState, useEffect } from 'react';
import { fetchEvents, fetchSiteConfig } from '../api';
import EventCard from '../components/EventCard';
import RegisterModal from '../components/RegisterModal';

export default function EventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [bgImage, setBgImage] = useState('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400');
    const [bgVideo, setBgVideo] = useState('');

    const loadEvents = () => {
        fetchEvents()
            .then(setEvents)
            .catch(() => { })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadEvents();
        fetchSiteConfig().then(c => {
            if (c.events_bg) setBgImage(c.events_bg);
            if (c.events_video) setBgVideo(c.events_video);
        }).catch(() => { });
    }, []);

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
                        Our <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">Events</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Command the machines — explore our lineup of technical events and competitions
                    </p>
                </div>
            </section>

            {/* Events Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="card-metallic rounded-2xl overflow-hidden">
                                    <div className="h-48 shimmer" />
                                    <div className="p-5 space-y-3">
                                        <div className="h-5 w-3/4 rounded shimmer" />
                                        <div className="h-4 w-full rounded shimmer" />
                                        <div className="h-4 w-1/2 rounded shimmer" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : events.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-kalki-400 text-lg">No events available yet. The machines are being assembled...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {events.map((event, index) => (
                                <div key={event.id}>
                                    <EventCard event={event} onRegister={setSelectedEvent} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Event Details Section */}
            {events.length > 0 && (
                <section className="py-16 border-t border-kalki-200">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-kalki-800 mb-8 text-center">Event Details & Rules</h2>
                        <div className="space-y-6">
                            {events.map(event => (
                                <div key={event.id} className="card-metallic rounded-2xl p-6 hover:shadow-lg hover:shadow-primary-500/5 transition-all">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-kalki-800 mb-2">{event.name}</h3>
                                            <p className="text-kalki-500 text-sm mb-3">{event.description}</p>
                                            {event.rules && (
                                                <div className="mt-3">
                                                    <p className="text-xs uppercase tracking-wider text-primary-600 mb-2 font-semibold">Rules</p>
                                                    <ul className="space-y-1">
                                                        {event.rules.split('\\n').map((rule, i) => (
                                                            <li key={i} className="text-kalki-500 text-sm flex items-start gap-2">
                                                                <span className="text-primary-500 mt-0.5">▸</span>
                                                                {rule}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-shrink-0">
                                            <span className="inline-block px-3 py-1 rounded-full text-xs bg-primary-50 text-primary-600 font-medium border border-primary-100">
                                                {event.date}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {selectedEvent && (
                <RegisterModal
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                    onSuccess={loadEvents}
                />
            )}
        </div>
    );
}
