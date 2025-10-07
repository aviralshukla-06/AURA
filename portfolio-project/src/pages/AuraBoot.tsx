import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AuraBoot.css";

const AuraBoot = () => {
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);
    const [done, setDone] = useState(false);
    const [phase, setPhase] = useState("loading"); // "loading" | "terminal" | "hero"
    const [terminalText, setTerminalText] = useState("");

    useEffect(() => {
        if (phase === "loading") {
            let p = 0;
            const interval = setInterval(() => {
                p++;
                setProgress(p);
                if (p >= 100) {
                    clearInterval(interval);
                    setDone(true); // ✅ only set true when done
                    setTimeout(() => setPhase("terminal"), 500);
                }
            }, 5);

            return () => clearInterval(interval);
        }
    }, [phase]);

    useEffect(() => {
        if (phase === "terminal") {
            const lines = [
                "> Initializing AURA OS...",
                "> Synching neural pathways...",
                "> Welcome.",
            ];

            let lineIndex = 0;
            let text = "";

            const typeLine = () => {
                if (lineIndex < lines.length) {
                    const line = lines[lineIndex];
                    let i = 0;
                    const typer = setInterval(() => {
                        text += line[i];
                        setTerminalText(text);
                        i++;
                        if (i === line.length) {
                            text += "\n";
                            setTerminalText(text);
                            clearInterval(typer);
                            lineIndex++;
                            setTimeout(typeLine, 600);
                        }
                    }, 40);
                } else {
                    setTimeout(() => setPhase("hero"), 1500);
                }
            };
            setTimeout(typeLine, 400);
        }
    }, [phase]);

    const goToPage = (path: string) => {
        navigate(path);
    };

    const circumference = 2 * Math.PI * 55;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="aura-body">
            {phase !== "hero" && (
                <div id="boot-sequence">
                    <div className="loader-container">
                        <svg width="120" height="120">
                            <circle cx="60" cy="60" r="55" stroke="#1A1A2A" strokeWidth="4" />
                            <circle
                                className="circle"
                                cx="60"
                                cy="60"
                                r="55"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                            />
                        </svg>

                        {/* ✅ Show text properly */}
                        {!done ? (
                            <div className="percent-text">{progress}%</div>
                        ) : (
                            <div className="done-text">✓</div>
                        )}
                    </div>

                    {/* ✅ Keep loading text below circle */}
                    <div className="loading-text">
                        {phase === "loading" ? "Loading..." : ""}
                    </div>

                    <div className="terminal">{terminalText}</div>
                    <div className="grid-bg"></div>
                </div>
            )}

            {phase === "hero" && (
                <div id="hero">
                    <h1>AVIRAL</h1>
                    <p>CODE MEETS CONSCIOUSNESS</p>
                    <button onClick={() => goToPage("/about")} id="enter-btn">
                        [ ENTER OS ]
                    </button>
                </div>
            )}
        </div>
    );
};

export default AuraBoot;