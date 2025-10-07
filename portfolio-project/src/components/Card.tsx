import React from "react";

interface CardProps {
    _id: string;
    title: string;
    img: string;
    gitLink: string;
    aiLink: string;
}

export function Card(props: CardProps) {
    return (
        <div
            key={props._id}
            className={`relative backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl p-4 
                  min-h-[360px] flex flex-col justify-between transition-all duration-500 
                  hover:bg-cyan-400/10 hover:border-cyan-400/50 hover:-translate-y-2 
                  hover:scale-[1.03] hover:shadow-2xl hover:shadow-cyan-500/20 
                  group overflow-hidden`}
        >
            {/* Corner Accents */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-cyan-400/30 group-hover:border-cyan-400/70 transition-colors" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-cyan-400/30 group-hover:border-cyan-400/70 transition-colors" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-cyan-400/30 group-hover:border-cyan-400/70 transition-colors" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-cyan-400/30 group-hover:border-cyan-400/70 transition-colors" />

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 
                      group-hover:from-cyan-500/10 group-hover:to-blue-500/10 
                      transition-all duration-500 pointer-events-none rounded-2xl" />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">

                {/* Header (10–15%) */}
                <div className="flex items-center justify-center h-[15%] text-lg font-bold text-cyan-300 tracking-wide text-center">
                    {props.title}
                </div>

                {/* Image (≈50%) */}
                <div className="flex items-center justify-center h-[50%]">
                    <img
                        src={props.img}
                        alt={props.title}
                        className="rounded-lg object-cover w-full h-full border border-cyan-400/30 shadow-md hover:scale-105 transition-transform duration-300"
                    />
                </div>

                {/* GitHub Link (10–15%) */}
                <div className="flex items-center justify-center h-[15%]">
                    <a
                        href={props.gitLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-sm text-cyan-300 hover:text-cyan-200 underline transition-colors"
                    >
                        Visit GitHub Repo →
                    </a>
                </div>

                {/* AI Link (10–15%) */}
                <div className="flex items-center justify-center h-[15%]">
                    <a
                        href={props.aiLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-sm text-gray-400 hover:text-cyan-200 underline transition-colors"
                    >
                        Summarize through AI ⚡
                    </a>
                </div>
            </div>
        </div>
    );
}
