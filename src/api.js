const API_BASE = '/api';

// Site Config
export async function fetchSiteConfig() {
    const res = await fetch(`${API_BASE}/config`);
    if (!res.ok) throw new Error('Failed to fetch config');
    return res.json();
}

export async function updateSiteConfig(data) {
    const res = await fetch(`${API_BASE}/config`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update config');
    return res.json();
}

export async function fetchEvents() {
    const res = await fetch(`${API_BASE}/events`);
    if (!res.ok) throw new Error('Failed to fetch events');
    return res.json();
}

export async function fetchEvent(id) {
    const res = await fetch(`${API_BASE}/events/${id}`);
    if (!res.ok) throw new Error('Failed to fetch event');
    return res.json();
}

export async function createEvent(data) {
    const res = await fetch(`${API_BASE}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to create event');
    }
    return res.json();
}

export async function updateEvent(id, data) {
    const res = await fetch(`${API_BASE}/events/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to update event');
    }
    return res.json();
}

export async function deleteEvent(id) {
    const res = await fetch(`${API_BASE}/events/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete event');
    return res.json();
}

export async function registerParticipant(data) {
    const res = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Registration failed');
    return json;
}

export async function fetchParticipants(eventId) {
    const url = eventId ? `${API_BASE}/participants?event_id=${eventId}` : `${API_BASE}/participants`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch participants');
    return res.json();
}

export async function fetchStats() {
    const res = await fetch(`${API_BASE}/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
}

export async function updateParticipant(id, data) {
    const res = await fetch(`${API_BASE}/participants/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to update participant');
    }
    return res.json();
}

export async function deleteParticipantApi(id) {
    const res = await fetch(`${API_BASE}/participants/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete participant');
    return res.json();
}

export function getDownloadUrl(eventId) {
    return eventId ? `${API_BASE}/participants/download?event_id=${eventId}` : `${API_BASE}/participants/download`;
}

export async function verifyAdmin(passkey) {
    const res = await fetch(`${API_BASE}/admin/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Verification failed');
    return json;
}
