
import { motion } from "framer-motion";

interface SmallAuraCardType {
    photo: string;
    link?: string;
    text?: string;
    nameText?: string;
}

export default function SmallAuraCard({ photo, link, text, nameText }: SmallAuraCardType) {
    return (
        <motion.div
            whileHover={{ scale: 1.03, boxShadow: "0 0 15px rgba(0,255,255,0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="flex flex-col items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-3 w-36 shadow-lg shadow-cyan-500/10 transition-all duration-300"
        >
            {/* Photo */}
            <div className="w-24 h-24 rounded-xl overflow-hidden mb-3 border border-white/20">
                <img src={photo} alt="Card Image" className="w-full h-full object-cover" />
            </div>

            {/* Either show button (if link exists) OR name text */}
            {link ? (
                <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto px-3 py-1 w-[80%] text-center text-xs md:text-sm font-sora text-cyan-300 bg-white/10 rounded-lg border border-white/20 hover:bg-cyan-400/10 hover:text-cyan-100 transition-colors duration-300"
                >
                    {text}
                </a>
            ) : (
                nameText && (
                    <div className="mt-auto px-3 py-1 w-[80%] font-bold text-center text-sm md:text-sm font-sora text-cyan-300 bg-white/10 rounded-lg border border-white/20 hover:bg-cyan-400/10 hover:text-cyan-100 transition-colors duration-300">
                        {nameText}
                    </div>
                )
            )}
        </motion.div>
    );
}
