import { useState, useEffect } from 'react';
import { fetchEvents, fetchParticipants, createEvent, updateEvent, deleteEvent, getDownloadUrl, verifyAdmin, updateParticipant, deleteParticipantApi, fetchSiteConfig, updateSiteConfig } from '../api';

export default function AdminPage() {
    const [authenticated, setAuthenticated] = useState(false);
    const [passkey, setPasskey] = useState('');
    const [authError, setAuthError] = useState('');
    const [authLoading, setAuthLoading] = useState(false);

    const [tab, setTab] = useState('events');
    const [events, setEvents] = useState([]);
    const [participants, setParticipants] = useState([]);
    const [filterEventId, setFilterEventId] = useState('');
    const [showEventForm, setShowEventForm] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [eventForm, setEventForm] = useState({ name: '', description: '', date: '', rules: '', eligibility: '', image_url: '' });
    const [message, setMessage] = useState('');

    // Participant edit/delete state
    const [showParticipantForm, setShowParticipantForm] = useState(false);
    const [editingParticipant, setEditingParticipant] = useState(null);
    const [participantForm, setParticipantForm] = useState({ name: '', email: '', phone: '', college: '', event_id: '' });

    // Site config state
    const [siteConfig, setSiteConfig] = useState({
        hero_video: '', about_bg: '', about_video: '', events_bg: '', events_video: '', gallery_bg: '', gallery_video: '', contact_bg: '', contact_video: ''
    });
    const [configLoading, setConfigLoading] = useState(false);

    // Check if already authenticated this session
    useEffect(() => {
        if (sessionStorage.getItem('admin_auth') === 'true') {
            setAuthenticated(true);
        }
    }, []);

    useEffect(() => {
        if (authenticated) loadEvents();
    }, [authenticated]);

    useEffect(() => {
        if (authenticated && tab === 'participants') loadParticipants();
        if (authenticated && tab === 'settings') loadConfig();
    }, [tab, filterEventId, authenticated]);

    const handleAuth = async (e) => {
        e.preventDefault();
        setAuthError('');
        setAuthLoading(true);
        try {
            await verifyAdmin(passkey);
            sessionStorage.setItem('admin_auth', 'true');
            setAuthenticated(true);
        } catch (err) {
            setAuthError(err.message);
        } finally {
            setAuthLoading(false);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('admin_auth');
        setAuthenticated(false);
        setPasskey('');
    };

    const loadEvents = () => fetchEvents().then(setEvents).catch(() => { });
    const loadParticipants = () => {
        fetchParticipants(filterEventId || undefined).then(setParticipants).catch(() => { });
    };

    const loadConfig = () => {
        fetchSiteConfig().then(setSiteConfig).catch(() => { });
    };

    const handleSaveConfig = async () => {
        setConfigLoading(true);
        try {
            await updateSiteConfig(siteConfig);
            flash('Settings saved!');
        } catch (err) {
            flash(err.message);
        } finally {
            setConfigLoading(false);
        }
    };

    const flash = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 3000);
    };

    const openCreate = () => {
        setEditingEvent(null);
        setEventForm({ name: '', description: '', date: '', rules: '', eligibility: '', image_url: '' });
        setShowEventForm(true);
    };

    const openEdit = (ev) => {
        setEditingEvent(ev);
        setEventForm({
            name: ev.name,
            description: ev.description,
            date: ev.date,
            rules: ev.rules,
            eligibility: ev.eligibility,
            image_url: ev.image_url,
        });
        setShowEventForm(true);
    };

    const handleSaveEvent = async (e) => {
        e.preventDefault();
        try {
            if (editingEvent) {
                await updateEvent(editingEvent.id, eventForm);
                flash('Event updated!');
            } else {
                await createEvent(eventForm);
                flash('Event created!');
            }
            setShowEventForm(false);
            loadEvents();
        } catch (err) {
            flash(err.message);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this event?')) return;
        try {
            await deleteEvent(id);
            flash('Event deleted');
            loadEvents();
        } catch (err) {
            flash(err.message);
        }
    };

    // Participant edit/delete handlers
    const openEditParticipant = (p) => {
        setEditingParticipant(p);
        setParticipantForm({
            name: p.name,
            email: p.email,
            phone: p.phone,
            college: p.college,
            event_id: p.event_id,
        });
        setShowParticipantForm(true);
    };

    const handleSaveParticipant = async (e) => {
        e.preventDefault();
        try {
            await updateParticipant(editingParticipant.id, participantForm);
            flash('Participant updated!');
            setShowParticipantForm(false);
            loadParticipants();
        } catch (err) {
            flash(err.message);
        }
    };

    const handleDeleteParticipant = async (id) => {
        if (!confirm('Are you sure you want to delete this participant?')) return;
        try {
            await deleteParticipantApi(id);
            flash('Participant deleted');
            loadParticipants();
        } catch (err) {
            flash(err.message);
        }
    };

    // ── Passkey Gate ──────────────────────────────────────────────────────────
    if (!authenticated) {
        return (
            <div className="pt-16 min-h-screen flex items-center justify-center">
                <div className="w-full max-w-sm mx-auto px-4 animate-fade-in">
                    <div className="card-metallic rounded-2xl p-8 shadow-xl">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-lg">
                                🔒
                            </div>
                            <h2 className="text-2xl font-bold text-kalki-800">Admin Access</h2>
                            <p className="text-kalki-400 text-sm mt-2">Enter the admin passkey to continue</p>
                        </div>

                        {authError && (
                            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm text-center">
                                {authError}
                            </div>
                        )}

                        <form onSubmit={handleAuth} className="space-y-4">
                            <input
                                type="password"
                                value={passkey}
                                onChange={(e) => setPasskey(e.target.value)}
                                placeholder="Enter passkey"
                                required
                                className="w-full px-4 py-3 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-800 placeholder-kalki-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-sm text-center tracking-widest"
                                autoFocus
                            />
                            <button
                                type="submit"
                                disabled={authLoading}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all disabled:opacity-50"
                            >
                                {authLoading ? 'Verifying...' : 'Unlock Dashboard'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    // ── Admin Dashboard ───────────────────────────────────────────────────────
    return (
        <div className="pt-16">
            {/* Header */}
            <section className="hero-bg py-12 relative">
                <div className="relative z-10 max-w-7xl mx-auto px-4 flex justify-between items-center">
                    <div className="text-center flex-1 animate-fade-in">
                        <h1 className="text-3xl sm:text-4xl font-bold text-kalki-800 mb-2">
                            Admin <span className="gradient-text">Dashboard</span>
                        </h1>
                        <p className="text-kalki-500">Manage events and view registrations</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 rounded-lg text-sm text-kalki-500 hover:text-red-500 hover:bg-red-50 transition-all"
                    >
                        Logout
                    </button>
                </div>
            </section>

            <section className="py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Flash message */}
                    {message && (
                        <div className="mb-6 p-3 rounded-lg bg-primary-50 border border-primary-200 text-primary-700 text-sm text-center animate-fade-in">
                            {message}
                        </div>
                    )}

                    {/* Tabs */}
                    <div className="flex gap-2 mb-8">
                        {['events', 'participants', 'settings'].map(t => (
                            <button
                                key={t}
                                onClick={() => setTab(t)}
                                className={`px-6 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${tab === t
                                    ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
                                    : 'card-metallic text-kalki-500 hover:text-kalki-700 hover:shadow-md'
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* Events Tab */}
                    {tab === 'events' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-kalki-800">All Events ({events.length})</h2>
                                <button
                                    onClick={openCreate}
                                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white text-sm font-medium hover:shadow-lg hover:shadow-primary-500/20 transition-all"
                                >
                                    + Add Event
                                </button>
                            </div>

                            <div className="grid gap-4">
                                {events.map(ev => (
                                    <div key={ev.id} className="card-metallic rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-all">
                                        <div className="flex-1">
                                            <h3 className="text-kalki-800 font-semibold">{ev.name}</h3>
                                            <p className="text-kalki-400 text-sm mt-1">{ev.description.slice(0, 100)}...</p>
                                            <div className="flex gap-4 mt-2 text-xs text-kalki-400">
                                                <span>📅 {ev.date}</span>
                                                <span>👥 {ev.participant_count} registered</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => openEdit(ev)}
                                                className="px-4 py-2 rounded-lg card-metallic text-primary-600 text-sm hover:shadow-md hover:border-primary-300 transition-all"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(ev.id)}
                                                className="px-4 py-2 rounded-lg card-metallic text-red-500 text-sm hover:shadow-md hover:bg-red-50 transition-all"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Participants Tab */}
                    {tab === 'participants' && (
                        <div>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                                <h2 className="text-xl font-bold text-kalki-800">Registrations ({participants.length})</h2>
                                <div className="flex gap-3 items-center">
                                    <select
                                        value={filterEventId}
                                        onChange={(e) => setFilterEventId(e.target.value)}
                                        className="px-4 py-2 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-700 text-sm focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                                    >
                                        <option value="">All Events</option>
                                        {events.map(ev => (
                                            <option key={ev.id} value={ev.id}>{ev.name}</option>
                                        ))}
                                    </select>
                                    <a
                                        href={getDownloadUrl(filterEventId || undefined)}
                                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-accent-cyan to-primary-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-primary-500/20 transition-all"
                                        download
                                    >
                                        ⬇ Download CSV
                                    </a>
                                </div>
                            </div>

                            {participants.length === 0 ? (
                                <div className="text-center py-16">
                                    <p className="text-kalki-400">No registrations yet</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto card-metallic rounded-xl">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-kalki-200">
                                                {['#', 'Name', 'Email', 'Phone', 'College', 'Event', 'Date', 'Actions'].map(h => (
                                                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-kalki-500 uppercase tracking-wider">
                                                        {h}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {participants.map((p, i) => (
                                                <tr key={p.id} className="border-b border-kalki-100 hover:bg-kalki-50/50 transition-colors">
                                                    <td className="px-4 py-3 text-sm text-kalki-400">{i + 1}</td>
                                                    <td className="px-4 py-3 text-sm text-kalki-800 font-medium">{p.name}</td>
                                                    <td className="px-4 py-3 text-sm text-kalki-500">{p.email}</td>
                                                    <td className="px-4 py-3 text-sm text-kalki-500">{p.phone}</td>
                                                    <td className="px-4 py-3 text-sm text-kalki-500">{p.college}</td>
                                                    <td className="px-4 py-3 text-sm text-primary-600 font-medium">{p.event_name}</td>
                                                    <td className="px-4 py-3 text-sm text-kalki-400">{new Date(p.registered_at).toLocaleDateString()}</td>
                                                    <td className="px-4 py-3 text-sm">
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => openEditParticipant(p)}
                                                                className="px-3 py-1 rounded-lg text-xs text-primary-600 bg-primary-50 border border-primary-100 hover:bg-primary-100 transition-colors"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteParticipant(p.id)}
                                                                className="px-3 py-1 rounded-lg text-xs text-red-500 bg-red-50 border border-red-100 hover:bg-red-100 transition-colors"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Settings Tab */}
                    {tab === 'settings' && (
                        <div>
                            <h2 className="text-xl font-bold text-kalki-800 mb-6">Background Media Settings</h2>
                            <div className="card-metallic rounded-xl p-6 space-y-5">
                                {[
                                    { key: 'hero_video', label: '🎬 Homepage Hero Video', hint: 'Direct link to MP4 video' },
                                    { key: 'about_bg', label: '🖼️ About Page — Background Image', hint: 'Image URL (fallback)' },
                                    { key: 'about_video', label: '🎬 About Page — Video (optional)', hint: 'MP4 URL — overrides image if set' },
                                    { key: 'events_bg', label: '🖼️ Events Page — Background Image', hint: 'Image URL (fallback)' },
                                    { key: 'events_video', label: '🎬 Events Page — Video (optional)', hint: 'MP4 URL — overrides image if set' },
                                    { key: 'gallery_bg', label: '🖼️ Gallery Page — Background Image', hint: 'Image URL (fallback)' },
                                    { key: 'gallery_video', label: '🎬 Gallery Page — Video (optional)', hint: 'MP4 URL — overrides image if set' },
                                    { key: 'contact_bg', label: '🖼️ Contact Page — Background Image', hint: 'Image URL (fallback)' },
                                    { key: 'contact_video', label: '🎬 Contact Page — Video (optional)', hint: 'MP4 URL — overrides image if set' },
                                ].map(field => (
                                    <div key={field.key}>
                                        <label className="block text-sm font-medium text-kalki-700 mb-1">{field.label}</label>
                                        <input
                                            type="url"
                                            value={siteConfig[field.key] || ''}
                                            onChange={e => setSiteConfig({ ...siteConfig, [field.key]: e.target.value })}
                                            placeholder={field.hint}
                                            className="w-full px-4 py-2.5 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-800 placeholder-kalki-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-sm"
                                        />
                                        {siteConfig[field.key] && !field.key.includes('video') && (
                                            <div className="mt-2 h-20 rounded-lg overflow-hidden border border-kalki-200">
                                                <img src={siteConfig[field.key]} alt="preview" className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <button
                                    onClick={handleSaveConfig}
                                    disabled={configLoading}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all disabled:opacity-50"
                                >
                                    {configLoading ? 'Saving...' : 'Save Settings'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Event Form Modal */}
            {showEventForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowEventForm(false)}>
                    <div className="absolute inset-0 bg-kalki-900/30 backdrop-blur-sm" />
                    <div className="relative w-full max-w-lg glass-strong rounded-2xl p-6 animate-slide-up max-h-[85vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setShowEventForm(false)} className="absolute top-4 right-4 text-kalki-400 hover:text-kalki-700">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <h3 className="text-xl font-bold text-kalki-800 mb-6">{editingEvent ? 'Edit Event' : 'Create Event'}</h3>

                        <form onSubmit={handleSaveEvent} className="space-y-4">
                            {[
                                { name: 'name', label: 'Event Name', type: 'text', required: true },
                                { name: 'date', label: 'Date', type: 'date', required: true },
                                { name: 'eligibility', label: 'Eligibility', type: 'text' },
                                { name: 'image_url', label: 'Image URL', type: 'url' },
                            ].map(field => (
                                <div key={field.name}>
                                    <label className="block text-sm font-medium text-kalki-600 mb-1.5">{field.label}</label>
                                    <input
                                        type={field.type}
                                        value={eventForm[field.name]}
                                        onChange={e => setEventForm({ ...eventForm, [field.name]: e.target.value })}
                                        required={field.required}
                                        className="w-full px-4 py-2.5 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-800 placeholder-kalki-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-sm"
                                    />
                                </div>
                            ))}

                            <div>
                                <label className="block text-sm font-medium text-kalki-600 mb-1.5">Description</label>
                                <textarea
                                    value={eventForm.description}
                                    onChange={e => setEventForm({ ...eventForm, description: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-800 placeholder-kalki-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-sm resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-kalki-600 mb-1.5">Rules (one per line)</label>
                                <textarea
                                    value={eventForm.rules}
                                    onChange={e => setEventForm({ ...eventForm, rules: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-800 placeholder-kalki-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-sm resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                            >
                                {editingEvent ? 'Update Event' : 'Create Event'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Participant Edit Modal */}
            {showParticipantForm && editingParticipant && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowParticipantForm(false)}>
                    <div className="absolute inset-0 bg-kalki-900/30 backdrop-blur-sm" />
                    <div className="relative w-full max-w-md glass-strong rounded-2xl p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setShowParticipantForm(false)} className="absolute top-4 right-4 text-kalki-400 hover:text-kalki-700">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <h3 className="text-xl font-bold text-kalki-800 mb-6">Edit Participant</h3>

                        <form onSubmit={handleSaveParticipant} className="space-y-4">
                            {[
                                { name: 'name', label: 'Full Name', type: 'text' },
                                { name: 'email', label: 'Email', type: 'email' },
                                { name: 'phone', label: 'Phone', type: 'tel' },
                                { name: 'college', label: 'College', type: 'text' },
                            ].map(field => (
                                <div key={field.name}>
                                    <label className="block text-sm font-medium text-kalki-600 mb-1.5">{field.label}</label>
                                    <input
                                        type={field.type}
                                        value={participantForm[field.name]}
                                        onChange={e => setParticipantForm({ ...participantForm, [field.name]: e.target.value })}
                                        required
                                        className="w-full px-4 py-2.5 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-800 placeholder-kalki-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-sm"
                                    />
                                </div>
                            ))}

                            <div>
                                <label className="block text-sm font-medium text-kalki-600 mb-1.5">Event</label>
                                <select
                                    value={participantForm.event_id}
                                    onChange={e => setParticipantForm({ ...participantForm, event_id: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl bg-kalki-50 border border-kalki-200 text-kalki-700 text-sm focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                                >
                                    {events.map(ev => (
                                        <option key={ev.id} value={ev.id}>{ev.name}</option>
                                    ))}
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                            >
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
