import React, { useEffect, useRef } from "react";

const Cursor: React.FC = () => {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            if (cursorRef.current) {
                cursorRef.current.style.left = e.clientX - 6 + "px";
                cursorRef.current.style.top = e.clientY - 6 + "px";
            }
        };
        document.addEventListener("mousemove", moveCursor);
        return () => document.removeEventListener("mousemove", moveCursor);
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed w-3 h-3 bg-[#00F5FF] rounded-full pointer-events-none z-[10000] shadow-[0_0_10px_#00F5FF,0_0_20px_#00F5FF80] transition-transform duration-100"
        />
    );
};

export default Cursor;
