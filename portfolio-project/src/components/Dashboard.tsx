import React, { useEffect, useRef, useState } from "react";
import Cube from "./Cube";
import Cursor from "./Cursor";
import Particles from "./Particles";
import Navbar from "./navbar/Navbar";

const Dashboard: React.FC = () => {
    return (
        <div className="relative w-screen h-screen bg-[#050510] overflow-hidden font-inter text-[#E0F7FA]">
            <Navbar />
            <Cursor />
            <Particles count={50} />


            <div className="absolute inset-0">
                <div
                    className="absolute inset-0 bg-grid bg-[linear-gradient(to_right,rgba(0,245,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,245,255,0.05)_1px,transparent_1px)] bg-[length:40px_40px]"


                />
                <div className="flex items-center justify-center h-full">
                    <Cube />
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center font-['IBM Plex Mono'] text-sm text-[#80DEEA]">
                <p>Click and drag to rotate • Hover faces to explore</p>
            </div>
        </div>
    );
};

export default Dashboard;
