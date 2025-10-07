import React, { useEffect, useRef } from "react";

interface ParticlesProps { count: number }

const Particles: React.FC<ParticlesProps> = ({ count }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement("div");
            particle.className = "particle absolute w-[2px] h-[2px] rounded-full bg-[#00F5FF] shadow-[0_0_4px_#00F5FF]";
            const startX = Math.random() * window.innerWidth;
            const startY = Math.random() * window.innerHeight;
            const tx = (Math.random() - 0.5) * 200;
            const ty = (Math.random() - 0.5) * 200;
            const duration = 10 + Math.random() * 20;
            const delay = Math.random() * 5;

            particle.style.left = `${startX}px`;
            particle.style.top = `${startY}px`;
            particle.style.setProperty("--tx", `${tx}px`);
            particle.style.setProperty("--ty", `${ty}px`);
            particle.style.animation = `float ${duration}s linear ${delay}s infinite`;

            containerRef.current.appendChild(particle);
        }
    }, [count]);

    return <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden" />;
};

export default Particles;
