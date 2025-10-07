import React, { useState, useEffect } from 'react';
import Cube from '../components/Cube';
import Navbar from '../components/navbar/Navbar';
import { Card } from '../components/Card';
import dp from "../imgs/dp.jpg"


const Projects = () => {
    const [loaded, setLoaded] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [typedText, setTypedText] = useState('');
    const headerText = '// COMMAND ARSENAL: DEPLOYED SYSTEMS';

    useEffect(() => {
        setLoaded(true);

        // Typing animation for header
        let index = 0;
        const typeInterval = setInterval(() => {
            if (index <= headerText.length) {
                setTypedText(headerText.slice(0, index));
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 50);

        return () => clearInterval(typeInterval);
    }, []);

    const handleMouseMove = (e: { clientX: any; clientY: any; }) => {
        setMousePos({
            x: e.clientX,
            y: e.clientY
        });
    };

    return (
        <div
            className="min-h-screen bg-gradient-to-br from-[#050510] via-[#050500] to-[#050520] text-white relative overflow-x-hidden"

            onMouseMove={handleMouseMove}
        >
            <Navbar />
            {/* Animated Grid Background */}
            <div className="fixed inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0" style={{
                    backgroundImage: `
            linear-gradient(to right, #00f5ff 1px, transparent 1px),
            linear-gradient(to bottom, #00f5ff 1px, transparent 1px)
          `,
                    backgroundSize: '40px 40px',
                    transform: `translate(${mousePos.x * 0.01}px, ${mousePos.y * 0.01}px)`
                }} />
            </div>

            {/* Scanline Effect */}
            <div className="fixed inset-0 pointer-events-none opacity-5">
                <div className="absolute inset-0 animate-scanline" style={{
                    background: 'linear-gradient(transparent 50%, rgba(0, 245, 255, 0.1) 50%)',
                    backgroundSize: '100% 4px'
                }} />
            </div>

            {/* Floating Orbs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float-delayed" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Cursor Glow */}
            <div
                className="fixed w-64 h-64 rounded-full pointer-events-none opacity-20 blur-3xl transition-all duration-300 z-50"
                style={{
                    background: 'radial-gradient(circle, rgba(0,245,255,0.4) 0%, transparent 70%)',
                    left: mousePos.x - 128,
                    top: mousePos.y - 128
                }}
            />

            <div className="relative z-10 px-4 py-8 lg:px-8 lg:py-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-gray-500 text-sm font-mono tracking-wider min-h-[20px]">
                        {/* {typedText}<span className="animate-blink">_</span> */}
                    </h1>
                </div>

                {/* Top Section - Two Columns */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
                    {/* Left Panel - Mission Brief */}
                    <div className={`lg:col-span-2 transition-all duration-700 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                        <div className="lg:sticky lg:top-8 backdrop-blur-xl bg-cyan-400/5 border border-cyan-400/20 rounded-3xl p-8 shadow-2xl hover:shadow-cyan-500/20 hover:bg-cyan-400/10 hover:scale-[1.02] transition-all duration-500 group relative overflow-hidden">
                            {/* Corner Brackets */}
                            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-cyan-400/50" />
                            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-cyan-400/50" />
                            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-cyan-400/50" />
                            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-cyan-400/50" />

                            {/* Floating Particles */}
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                {[...Array(8)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-1 h-1 bg-cyan-400/40 rounded-full animate-float-particle"
                                        style={{
                                            left: `${Math.random() * 100}%`,
                                            top: `${Math.random() * 100}%`,
                                            animationDelay: `${Math.random() * 3}s`,
                                            animationDuration: `${3 + Math.random() * 2}s`
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Data Stream Lines */}
                            <div className="absolute left-8 top-0 bottom-0 w-px overflow-hidden">
                                <div className="w-full h-32 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent animate-data-stream" />
                            </div>
                            <div className="absolute right-8 top-0 bottom-0 w-px overflow-hidden">
                                <div className="w-full h-32 bg-gradient-to-b from-transparent via-blue-400/50 to-transparent animate-data-stream-delayed" />
                            </div>

                            <div className="relative z-10">

                                {/* Title */}
                                <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent" style={{ fontFamily: 'Sora, sans-serif' }}>
                                    THE ARSENAL
                                </h2>
                                <p className="text-cyan-400/80 text-sm mb-6 font-mono">
                                    Deployed Systems & Active Missions
                                </p>

                                {/* Description */}
                                <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
                                    <p>
                                        Each project represents a solved challenge, a deployed system, or an active experiment in the digital realm.
                                    </p>
                                    <p>
                                        Built with cutting-edge technologies, these systems showcase mastery in full-stack development, 3D experiences, and user-centric design.
                                    </p>
                                    <p className="text-cyan-400/60 italic">
                                        "Code is poetry. Design is art. Together, they create magic."
                                    </p>
                                </div>

                                {/* Status Indicators */}
                                <div className="mt-8 flex flex-wrap gap-3">
                                    <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-xs text-green-400 font-mono">ACTIVE</span>
                                    </div>
                                    <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                                        <span className="text-xs text-blue-400 font-mono">DEPLOYED</span>
                                    </div>
                                    <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30">
                                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                                        <span className="text-xs text-purple-400 font-mono">EXPERIMENTAL</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - Cube Core */}
                    <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        {/* Cube Placeholder */}
                        <div className="relative z-10">
                            <div className="text-center space-y-4">
                                <div className="font-mono text-cyan-400 text-sm pt-[500px]" >{<Cube />}</div>
                            </div>
                        </div>

                        {/* Connection Lines to Bottom */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-cyan-400/50 to-transparent" />
                        {/* </div> */}
                    </div>
                </div>

                {/* Bottom Section - Project Cards Grid */}
                <div className="max-w-6xl mx-auto">

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />

                    </div>

                </div>
            </div>


        </div>
    );
};

export default Projects;