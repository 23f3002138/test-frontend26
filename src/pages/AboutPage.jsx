import { useState, useEffect } from 'react';
import { fetchSiteConfig } from '../api';

export default function AboutPage() {
    const [bgImage, setBgImage] = useState('https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=1400');
    const [bgVideo, setBgVideo] = useState('');

    useEffect(() => {
        fetchSiteConfig().then(c => {
            if (c.about_bg) setBgImage(c.about_bg);
            if (c.about_video) setBgVideo(c.about_video);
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
                        About <span className="bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">Connaissance</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        The rise of the machine era at JNTUH-UCEST's premier technical symposium
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-kalki-800 mb-6">Our Story</h2>
                            <div className="space-y-4 text-kalki-500 leading-relaxed">
                                <p>
                                    <span className="text-primary-600 font-semibold">Connaissance</span> is the flagship annual
                                    technical symposium organized by the Department of Mechanical Engineering at JNTUH University
                                    College of Engineering, Science & Technology (JNTUH-UCEST).
                                </p>
                                <p>
                                    Inspired by the <span className="text-primary-600 font-medium">Kalki</span> vision — after the human
                                    arena, the machines rise — this fest celebrates the evolution from manual craft to mechanical
                                    mastery. We bring together bright minds to build, compete, and push the boundaries of engineering.
                                </p>
                                <p>
                                    Each year features a diverse range of events from robotics combat and precision CAD
                                    challenges to paper presentations and technical quizzes, forging the engineers of tomorrow.
                                </p>
                            </div>
                        </div>

                        <div className="card-metallic rounded-2xl p-8 shadow-lg">
                            <h3 className="text-lg font-bold text-kalki-700 mb-6">Evolution Timeline</h3>
                            <div className="space-y-6">
                                {[
                                    { year: '2023', milestone: 'First edition with 200+ participants' },
                                    { year: '2024', milestone: 'Expanded to 500+ participants, 10+ events' },
                                    { year: '2025', milestone: 'Inter-state participation, industry sponsors' },
                                    { year: '2026', milestone: 'KALKI ERA — machines meet the future' },
                                ].map(item => (
                                    <div key={item.year} className="flex gap-4 items-start">
                                        <div className="flex-shrink-0 w-16 h-8 rounded-lg bg-gradient-to-r from-primary-500 to-accent-cyan flex items-center justify-center text-white text-sm font-bold shadow-md">
                                            {item.year}
                                        </div>
                                        <p className="text-kalki-600 text-sm pt-1">{item.milestone}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-16 border-t border-kalki-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="card-metallic rounded-2xl p-8 hover:shadow-lg hover:shadow-primary-500/5 transition-all">
                            <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-2xl mb-4">
                                🔭
                            </div>
                            <h3 className="text-xl font-bold text-kalki-800 mb-3">Our Vision</h3>
                            <p className="text-kalki-500 leading-relaxed">
                                To become the most recognized student-led technical symposium in Telangana,
                                fostering the fusion of human ingenuity with mechanical evolution — where engineers
                                forge the machine era.
                            </p>
                        </div>
                        <div className="card-metallic rounded-2xl p-8 hover:shadow-lg hover:shadow-primary-500/5 transition-all">
                            <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-2xl mb-4">
                                🦾
                            </div>
                            <h3 className="text-xl font-bold text-kalki-800 mb-3">Our Mission</h3>
                            <p className="text-kalki-500 leading-relaxed">
                                To provide a platform for students to command machines, showcase technical prowess,
                                learn from industry leaders, and build the bridge between human vision and
                                mechanical execution.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Department */}
            <section className="py-16 border-t border-kalki-200">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-kalki-800 mb-4">Organizing Department</h2>
                    <p className="text-kalki-500 leading-relaxed mb-8">
                        Connaissance is proudly organized by the <span className="text-primary-600 font-medium">Department of Mechanical Engineering</span> at
                        JNTUH University College of Engineering, Science & Technology, Hyderabad.
                    </p>
                    <div className="card-metallic rounded-2xl p-8 inline-block shadow-lg">
                        <p className="text-kalki-800 font-semibold text-lg">JNTUH-UCEST</p>
                        <p className="text-kalki-400 text-sm mt-1">Kukatpally, Hyderabad, Telangana</p>
                        <p className="text-primary-600 text-sm mt-2 font-medium">Dept. of Mechanical Engineering</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
