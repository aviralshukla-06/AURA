import React, { useRef, useState } from "react";
import "./Cube.css";
import type { CubeFace } from "./types";
import { useNavigate } from "react-router-dom";



const Cube: React.FC = () => {

    // start face 

    const navigate = useNavigate();

    const faces: CubeFace[] = [
        {
            label: "RESUME",
            icon: "📝",
            description: "Creative Full-Stack Developer",
            onClick: () => navigate("/resume"),
        },
        {
            label: "ABOUT",
            icon: "🧑",
            description: "Engineering Immersive Experiences",
            onClick: () => navigate("/about"),
        },
        {
            label: "CONTACT",
            icon: "🔗",
            description: "Let's Build Together",
            onClick: () => navigate("/contact"),
        },
        {
            label: "AURA AI",
            icon: "🧠",
            description: "Your Digital Consciousness",
            onClick: () => navigate("/contact"),
        },
        {
            label: "PROJECTS",
            icon: "⚡",
            description: "Featured Work & Innovations",
            onClick: () => navigate("/projects"),
        },
        {
            label: "SKILLS",
            icon: "🎯",
            description: "Tech Stack & Expertise",
            onClick: () => navigate("/skills"),
        },
    ];



    // ens of it 



    const cubeRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const previousMouse = useRef({ x: 0, y: 0 });
    const [rotation, setRotation] = useState({ x: 0, y: 0 });

    const startDrag = (e: React.MouseEvent) => {
        setIsDragging(true);
        previousMouse.current = { x: e.clientX, y: e.clientY };
        cubeRef.current?.classList.add("dragging");
    };

    const stopDrag = () => {
        setIsDragging(false);
        cubeRef.current?.classList.remove("dragging");
    };

    const onDrag = (e: React.MouseEvent) => {
        if (!isDragging) return;
        const deltaX = e.clientX - previousMouse.current.x;
        const deltaY = e.clientY - previousMouse.current.y;

        setRotation((prev) => {
            const newRotation = {
                x: prev.x - deltaY * 0.5,
                y: prev.y + deltaX * 0.5,
            };

            if (cubeRef.current) {
                cubeRef.current.style.transform = `rotateX(${newRotation.x}deg) rotateY(${newRotation.y}deg)`;
            }

            return newRotation;
        });

        previousMouse.current = { x: e.clientX, y: e.clientY };
    };

    const faceClasses = ["face-front", "face-back", "face-top", "face-bottom", "face-right", "face-left"];

    return (
        <div
            className="scene-container"
            onMouseDown={startDrag}
            onMouseMove={onDrag}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
        >
            <div className="cube-wrapper" style={{ width: "400px", height: "400px" }}>
                <div className="cube" ref={cubeRef}>
                    {faces.map((face, idx) => (
                        <a key={face.label} href={face.href} className={`cube-face ${faceClasses[idx]}`}>
                            <div className="face-label">{face.label}</div>
                            {face.icon && <div className="face-icon">{face.icon}</div>}

                            <p className="face-description">{face.description}</p>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Cube;
