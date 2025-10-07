import React, { useEffect, useRef, useState } from "react";
import "./BootScreen.css";

const BootScreen: React.FC = () => {
    const percentRef = useRef<HTMLDivElement>(null);
    const doneRef = useRef<HTMLDivElement>(null);
    const circleRef = useRef<SVGCircleElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);
    const bootRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);

    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const radius = 55;
        const circumference = 2 * Math.PI * radius;
        if (circleRef.current) circleRef.current.style.strokeDasharray = `${circumference}`;

        const loadingInterval = setInterval(() => {
            setProgress((prev) => {
                const next = prev + 1;
                const offset = circumference - (next / 100) * circumference;
                if (circleRef.current) circleRef.current.style.strokeDashoffset = `${offset}`;
                if (percentRef.current) percentRef.current.textContent = `${next}%`;

                if (next >= 100) {
                    clearInterval(loadingInterval);
                    if (percentRef.current) percentRef.current.style.display = "none";
                    if (doneRef.current) doneRef.current.style.display = "block";

                    setTimeout(startTerminal, 500);
                }
                return next;
            });
        }, 5);

        function startTerminal() {
            const loadingText = document.querySelector(".loading-text") as HTMLElement;
            if (loadingText) loadingText.style.display = "none";

            const lines = [
                "> Initializing AURA OS...",
                "> Synching neural pathways...",
                "> Welcome."
            ];

            let index = 0;

            function typeLine() {
                if (!terminalRef.current) return;

                if (index < lines.length) {
                    const line = lines[index];
                    let i = 0;
                    const typer = setInterval(() => {
                        if (terminalRef.current) terminalRef.current.textContent += line[i];
                        i++;
                        if (i === line.length) {
                            if (terminalRef.current) terminalRef.current.textContent += "\n";
                            clearInterval(typer);
                            index++;
                            setTimeout(typeLine, 600);
                        }
                    }, 40);
                } else {
                    setTimeout(() => {
                        if (bootRef.current) bootRef.current.style.opacity = "0";
                        setTimeout(() => {
                            if (bootRef.current) bootRef.current.style.display = "none";
                            if (heroRef.current) heroRef.current.style.display = "flex";
                        }, 1000);
                    }, 1000);
                }
            }

            setTimeout(typeLine, 400);
        }

        return () => clearInterval(loadingInterval);
    }, []);

    const handleEnter = () => {
        window.location.href = "/about";
    };

    return (
        <>
            <div id="boot-sequence" ref={bootRef}>
                <div className="loader-container">
                    <svg width="120" height="120">
                        <circle cx="60" cy="60" r="55" stroke="#1A1A2A" strokeWidth="4"></circle>
                        <circle className="circle" ref={circleRef} cx="60" cy="60" r="55"></circle>
                    </svg>
                    <div className="percent-text" ref={percentRef}>0%</div>
                    <div className="done-text" ref={doneRef}>Done</div>
                </div>
                <div className="loading-text">Loading...</div>
                <div className="terminal" ref={terminalRef}></div>
                <div className="grid-bg"></div>
            </div>

            <div id="hero" ref={heroRef} style={{ display: "none" }}>
                <h1>AVIRAL</h1>
                <p>CODE MEETS CONSCIOUSNESS</p>
                <button onClick={handleEnter} id="enter-btn">[ ENTER OS ]</button>
            </div>
        </>
    );
};

export default BootScreen;
