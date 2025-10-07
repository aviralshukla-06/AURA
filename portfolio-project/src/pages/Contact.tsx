import React, { useState } from "react";
import Navbar from "../components/navbar/Navbar";
import Cube from "../components/Cube";
import { Card } from "../components/Card";
import dp from "../imgs/dp.jpg"
const Contact = () => {
    const [loaded, setLoaded] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        contact: "",
        message: "",
    });

    // Use mailto link for now (no backend)
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`New Message from ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nContact: ${formData.contact}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:contact@aviral.dev?subject=${subject}&body=${body}`;
    };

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
                    {/* Divider Line */}
                    <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px z-20">
                        <div className="h-full w-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-pulse-slow" />
                        <div className="absolute inset-0 w-2 -left-0.5 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent blur-sm animate-pulse-slow" />
                    </div>

                    {/* Left Section - Message Form */}
                    <div className="lg:pr-12 flex items-center justify-center">
                        <form
                            onSubmit={handleSubmit}
                            className="w-full max-w-md backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6"
                        >
                            <div>
                                <h2 className="text-2xl font-bold mb-2 text-white font-sora">Leave a Message</h2>
                                <p className="text-gray-400 text-sm font-inter">
                                    You can contact me directly through this form.
                                </p>
                            </div>

                            {/* Name */}
                            <div>
                                <label className="block text-xs font-mono text-gray-400 mb-1">NAME:</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter your name..."
                                    className="w-full bg-transparent border-b-2 border-gray-700 focus:border-cyan-400 outline-none py-2 text-gray-200 font-mono text-sm placeholder:text-gray-700 transition-all duration-300"
                                />
                            </div>

                            {/* Contact */}
                            <div>
                                <label className="block text-xs font-mono text-gray-400 mb-1">EMAIL / CONTACT:</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.contact}
                                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                    placeholder="Enter your email or phone..."
                                    className="w-full bg-transparent border-b-2 border-gray-700 focus:border-cyan-400 outline-none py-2 text-gray-200 font-mono text-sm placeholder:text-gray-700 transition-all duration-300"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-xs font-mono text-gray-400 mb-1">MESSAGE:</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Write your message..."
                                    className="w-full bg-slate-900/50 border border-cyan-400/30 rounded-lg p-4 text-gray-200 font-mono text-sm outline-none resize-none focus:border-cyan-400 transition-all duration-300"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full py-3 border-2 border-cyan-400 text-cyan-400 font-mono tracking-wider text-sm hover:bg-cyan-400 hover:text-slate-950 transition-all duration-300 rounded-lg"
                            >
                                [ SEND MESSAGE ]
                            </button>
                        </form>
                    </div>


                    <div className={`flex items-center justify-center transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                        <div className="w-full lg:w-[40%] flex items-center justify-center text-center">
                            <div className="text-gray-400 font-mono text-lg opacity-60">
                                <Cube />
                            </div>
                        </div>
                    </div>


                </div>

                {/* Bottom Section - Cards */}
                <div className="mt-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />
                        <Card _id={'223'} title={'Portfolio'} img={dp} gitLink={'sdf'} aiLink={'sfg'} />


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

export default Contact;
