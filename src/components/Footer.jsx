import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="border-t border-kalki-200 bg-white/60 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-white font-bold text-lg shadow-md">
                                C
                            </div>
                            <span className="text-xl font-bold gradient-text">Connaissance</span>
                        </div>
                        <p className="text-kalki-400 text-sm leading-relaxed">
                            Annual Technical Symposium by Mechanical Engineering Students, JNTUH-UCEST. Where machines meet the future.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h3 className="text-sm font-semibold text-kalki-700 uppercase tracking-wider mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {[
                                { to: '/', label: 'Home' },
                                { to: '/events', label: 'Events' },
                                { to: '/about', label: 'About Us' },
                                { to: '/contact', label: 'Contact' },
                            ].map(link => (
                                <li key={link.to}>
                                    <Link to={link.to} className="text-kalki-400 hover:text-primary-600 transition-colors text-sm">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="text-sm font-semibold text-kalki-700 uppercase tracking-wider mb-4">Connect</h3>
                        <div className="flex gap-3">
                            {['Instagram', 'LinkedIn', 'YouTube'].map(platform => (
                                <a
                                    key={platform}
                                    href="#"
                                    className="w-10 h-10 rounded-lg card-metallic flex items-center justify-center text-kalki-400 hover:text-primary-600 hover:border-primary-300 transition-all"
                                    aria-label={platform}
                                >
                                    {platform[0]}
                                </a>
                            ))}
                        </div>
                        <p className="text-kalki-400 text-sm mt-4">connaissance@jntuhucest.ac.in</p>
                    </div>
                </div>

                <div className="border-t border-kalki-200 mt-8 pt-8 text-center">
                    <p className="text-kalki-400 text-sm">
                        © 2026 Connaissance | JNTUH-UCEST. The age of machines begins.
                    </p>
                </div>
            </div>
        </footer>
    );
}
