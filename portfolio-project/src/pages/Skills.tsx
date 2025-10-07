import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/navbar/Navbar";
import Cube from "../components/Cube";
import SmallAuraCard from "../components/SmallAuraCard";
import reactIcon from "../imgs/reactIcon.png"
import JavascriptIcon from "../imgs/JavascriptIcon.png"
import TypescriptIcon from "../imgs/TypescriptIcon.png"
import dockerIcon from "../imgs/dockerIcon.png"
import htmlIcon from "../imgs/htmlIcon.png"
import javaIcon from "../imgs/javaIcon.png"
import nodejsIcon from "../imgs/nodejsIcon.png"
import postmanIcon from "../imgs/postmanIcon.png"
import tailwindIcon from "../imgs/tailwindIcon.png"
import githubIcon from "../imgs/githubIcon.png";


export default function AuraSkillsPage() {


    const skillCategories = [
        { id: "frontend", title: "Frontend Systems", items: ["React", "Next.js", "TypeScript", "Tailwind"], score: 97 },
        { id: "backend", title: "Backend Modules", items: ["Node.js", "Express", "Prisma", "Postgres"], score: 91 },
        { id: "ai", title: "AI & Automation", items: ["Python", "PyTorch", "LLMs", "Data Pipelines"], score: 88 },
        { id: "cloud", title: "Cloud & Infra", items: ["AWS", "Docker", "Kubernetes", "Terraform"], score: 90 },
        { id: "design", title: "Design Intelligence", items: ["Figma", "Motion", "System Design"], score: 85 },
        { id: "tools", title: "Tools & Workflow", items: ["Git", "CI/CD", "VSCode", "Testing"], score: 93 },
    ];

    const [loaded, setLoaded] = useState(true);
    return (
        <div className="min-h-screen relative overflow-hidden bg-[#03040a] text-slate-100 font-inter antialiased">
            {/* === Background Grid === */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,255,255,0.08),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(255,0,255,0.08),transparent_60%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

            <Navbar />

            {/* === Main Container === */}
            <div className="relative z-10 max-w-[1400px] mx-auto mt-20 p-6 grid grid-cols-12 gap-6">

                {/* === Left Section: Skill Matrix + Console === */}
                <section className="col-span-12 lg:col-span-8 grid grid-cols-12 gap-6">

                    {/* Skill Matrix */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.08 }}
                        className="col-span-12 lg:col-span-8"
                    >
                        <div className="rounded-2xl p-6 bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg shadow-cyan-500/10 h-full">
                            <h4 className="font-sora text-lg text-cyan-300 mb-3">Skill Matrix</h4>
                            <p className="text-sm text-white/70 mb-6">
                                Interactive nodes show category health and top tools.
                            </p>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {skillCategories.map((cat) => (
                                    <motion.button
                                        key={cat.id}
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="group relative rounded-xl p-4 bg-gradient-to-b from-white/5 to-white/10 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,255,255,0.25)]"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="text-sm font-semibold text-white">{cat.title}</div>
                                                <div className="text-xs text-white/60 mt-1">{cat.items.slice(0, 3).join(" · ")}</div>
                                            </div>
                                            <div className="ml-2 text-xs font-medium text-cyan-300">{cat.score}%</div>
                                        </div>
                                        <div className="absolute right-3 bottom-3 text-[10px] text-white/40 group-hover:text-cyan-200 transition">NODE</div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Analytics Console */}
                    <motion.div
                        className="col-span-12 mt-2"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.18 }}
                    >
                        <div className="rounded-2xl w-full max-w-[80%] p-6 bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg shadow-cyan-500/10">
                            {/* Header */}
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 w-full">
                                <div>
                                    <div className="text-sm md:text-base font-sora text-cyan-300">Skill Analytics Console</div>
                                    <div className="text-xs md:text-sm text-white/70 mt-1">Live telemetry, evolution timeline and learning threads.</div>
                                </div>
                            </div>

                            {/* Grid Sections */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 w-full">
                                <div className="flex flex-col justify-start">
                                    <div className="text-xs md:text-sm text-white/60 mb-2">Top Strengths</div>
                                    <ul className="text-sm md:text-base space-y-2">
                                        <li>System Architecture — Robust</li>
                                        <li>Frontend Performance — High</li>
                                        <li>Tooling & Automation — Mature</li>
                                    </ul>
                                </div>
                                <div className="flex flex-col justify-start">
                                    <div className="text-xs md:text-sm text-white/60 mb-2">Learning Threads</div>
                                    <div className="text-sm md:text-base space-y-2">
                                        <div>Exploring: WebGPU experiments</div>
                                        <div>Experimenting: Self-hosted model pipelines</div>
                                    </div>
                                </div>
                                <div className="flex flex-col justify-start">
                                    <div className="text-xs md:text-sm text-white/60 mb-2">Core Stability</div>
                                    <div className="text-sm md:text-base">Overall: <strong className="text-cyan-200">Stable</strong></div>
                                    <div className="mt-3 text-xs md:text-sm text-white/60">Skill Evolution</div>
                                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mt-2">
                                        <div className="h-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full" style={{ width: "62%" }} />
                                    </div>
                                </div>
                            </div>

                            {/* Evolution Timeline */}
                            <div className="mt-6 w-full">
                                <div className="text-xs md:text-sm text-white/60 mb-2">Evolution Timeline</div>
                                <div className="w-full h-16 rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-3 overflow-x-auto">
                                    {["2022— Frontend Foundations", "2023 — Fullstack Systems", "2024 — Cloud & Infra"].map((t, i) => (
                                        <div key={i} className="min-w-[160px] p-2 rounded-lg bg-white/10 text-xs md:text-sm text-white/70 flex items-center justify-center">
                                            {t}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>


                </section>

                {/* === Right Section: Cube Panel === */}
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

                {/* === Bottom Section: Skill Cards === */}
                <div className="col-span-12 mt-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.22 }}
                        className="rounded-2xl p-6 bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg shadow-cyan-500/10"
                    >

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mx-12 my-8">

                            <SmallAuraCard photo={javaIcon} nameText="JAVA" />
                            <SmallAuraCard photo={JavascriptIcon} nameText="JAVASCRIPT" />
                            <SmallAuraCard photo={TypescriptIcon} nameText="TYPESCRIPT" />
                            <SmallAuraCard photo={nodejsIcon} nameText="NODEJS" />
                            <SmallAuraCard photo={reactIcon} nameText="React" />
                            <SmallAuraCard photo={dockerIcon} nameText="DOCKER" />
                            <SmallAuraCard photo={postmanIcon} nameText="POSTMAN" />
                            <SmallAuraCard photo={githubIcon} nameText="GITHUB" />
                            <SmallAuraCard photo={tailwindIcon} nameText="TAILWIND CSS" />
                            <SmallAuraCard photo={htmlIcon} nameText="HTML5" />


                        </div>

                    </motion.div>
                </div>
            </div >
        </div >
    );
}

