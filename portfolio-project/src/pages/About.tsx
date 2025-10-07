import React, { useState, useEffect } from "react";
import Navbar from "../components/navbar/Navbar";
import Cube from "../components/Cube";
import { Card } from "../components/Card";
import dp from "../imgs/dp.jpg";

const About = () => {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#050510] via-[#050500] to-[#050520] text-white relative overflow-hidden">
            <Navbar />

            {/* Background Grid */}
            <div className="absolute inset-0 opacity-20">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
              linear-gradient(to right, #00f5ff 1px, transparent 1px),
              linear-gradient(to bottom, #00f5ff 1px, transparent 1px)
            `,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            {/* Floating Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
                <div
                    className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
                    style={{ animationDelay: "1s" }}
                />
            </div>

            {/* Main Content */}
            <div className="relative z-10 px-4 py-8 lg:px-10 lg:py-16">
                <div className="text-center mb-10">
                    <h1 className="text-gray-500 text-sm font-mono tracking-wider"></h1>
                </div>

                {/* Split Section */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
                    {/* Left - About Info */}
                    <div
                        className={`flex justify-center transition-all duration-700 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                            }`}
                    >
                        <div className="w-full max-w-md backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-3xl p-8 shadow-2xl space-y-6">
                            {/* Avatar */}
                            <div className="flex justify-center">
                                <img
                                    src={dp}
                                    alt="Avatar"
                                    className="w-32 h-32 rounded-full border-4 border-cyan-400/50 shadow-xl hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Name & Tagline */}
                            <div>
                                <h2 className="text-3xl font-bold text-white font-sora tracking-wide">
                                    Aviral Shukla
                                </h2>
                                <p className="text-cyan-400 text-sm font-mono mt-1">// Creator of Aura.ai</p>
                            </div>

                            {/* Description */}
                            <p className="text-gray-400 text-sm font-inter leading-relaxed">
                                I design futuristic interfaces and experiences that merge AI and human creativity. Currently building Aura.ai, a high-immersion AI-powered OS for developers and creators.
                            </p>

                            {/* Highlights / Skills */}
                            <div className="grid grid-cols-2 gap-4 mt-4">
                                {["AI / ML", "Frontend", "React / Next.js", "Design Systems"].map((skill, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-cyan-400/10 border border-cyan-400/30 rounded-xl p-2 text-xs font-mono text-cyan-400 hover:bg-cyan-400/20 transition-all duration-300"
                                    >
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right - Cube */}
                    {/* Right - Cube */}
                    <div className={`transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        {/* Cube Placeholder */}
                        <div className="relative z-10">
                            <div className="text-center space-y-4">
                                <div className="font-mono text-cyan-400 text-sm pt-[500px]">
                                    <Cube />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Cards */}
                <div className="mt-16">
                    <h2 className="text-center text-cyan-400 font-mono text-sm mb-6"></h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        <Card _id="2323" title="hfdub" img={dp} gitLink="#" aiLink="#" />

                    </div>
                </div>
            </div>

            {/* Animations */}
            <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
      `}</style>
        </div>
    );
};

export default About;
