import { useState, useEffect } from 'react';
import { fetchSiteConfig } from '../api';

export default function GalleryPage() {
    const [bgImage, setBgImage] = useState('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1400');
    const [bgVideo, setBgVideo] = useState('');

    useEffect(() => {
        fetchSiteConfig().then(c => {
            if (c.gallery_bg) setBgImage(c.gallery_bg);
            if (c.gallery_video) setBgVideo(c.gallery_video);
        }).catch(() => { });
    }, []);

    const images = [
        { url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600', caption: 'Opening Ceremony 2025' },
        { url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600', caption: 'Keynote Speaker Session' },
        { url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600', caption: 'RoboWars Arena' },
        { url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600', caption: 'CAD Design Challenge' },
        { url: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600', caption: 'Award Ceremony' },
        { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600', caption: 'Coding Marathon' },
        { url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600', caption: 'Paper Presentations' },
        { url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600', caption: 'Workshop Session' },
        { url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600', caption: 'Fest Highlights' },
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
                        <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">Gallery</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Moments from past editions of Connaissance
                    </p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer shadow-md hover:shadow-xl transition-shadow"
                            >
                                <img
                                    src={img.url}
                                    alt={img.caption}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-kalki-800/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                    <p className="text-white text-sm font-medium drop-shadow-md">{img.caption}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
