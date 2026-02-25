export default function EventCard({ event, onRegister }) {
    return (
        <div className="card-metallic rounded-2xl overflow-hidden group hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/10 transition-shadow duration-300">
            {/* Image */}
            <div className="h-48 overflow-hidden relative">
                <img
                    src={event.image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600'}
                    alt={event.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/10 to-transparent" />
                <div className="absolute bottom-3 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-500 text-white shadow-md">
                        {event.date}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-lg font-bold text-kalki-800 mb-2 group-hover:text-primary-600 transition-colors">
                    {event.name}
                </h3>
                <p className="text-kalki-400 text-sm line-clamp-2 mb-3 leading-relaxed">
                    {event.description}
                </p>

                {event.eligibility && (
                    <p className="text-xs text-accent-cyan font-medium mb-4">
                        ✦ {event.eligibility}
                    </p>
                )}

                <div className="flex items-center justify-between">
                    <span className="text-xs text-kalki-400">
                        {event.participant_count || 0} registered
                    </span>
                    <button
                        onClick={() => onRegister(event)}
                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                    >
                        Register
                    </button>
                </div>
            </div>
        </div>
    );
}
