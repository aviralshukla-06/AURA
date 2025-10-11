interface CardProps {
    title: string;
    img: string;
    gitLink?: string;
    // aiLink?: string;
    textToView?: string;
    pdfLink?: string;
    bgColor?: string;
    view?: string;
}

export function Card({
    title,
    img,
    gitLink,
    // aiLink,
    textToView,
    pdfLink,
    view,
    bgColor = "bg-white/5", // fallback if none provided
}: CardProps) {
    // check if user passed a Tailwind class or raw color value
    const isTailwindClass = bgColor.startsWith("bg-") || bgColor.includes("from-");

    return (
        <div
            className={`relative backdrop-blur-xl border border-cyan-400/20 rounded-2xl p-4 
            min-h-[360px] flex flex-col justify-between transition-all duration-500 
            hover:border-cyan-400/50 hover:-translate-y-2 hover:scale-[1.03] 
            hover:shadow-2xl hover:shadow-cyan-500/20 group overflow-hidden`}
            style={{
                background: isTailwindClass ? undefined : bgColor, // apply inline bg if not Tailwind
            }}
        >
            {/* If Tailwind gradient or class-based color */}
            {isTailwindClass && (
                <div className={`${bgColor} absolute inset-0 -z-10 rounded-2xl`} />
            )}

            {/* Corner Accents */}
            {[
                "top-3 left-3 border-t border-l",
                "top-3 right-3 border-t border-r",
                "bottom-3 left-3 border-b border-l",
                "bottom-3 right-3 border-b border-r",
            ].map((pos, i) => (
                <div
                    key={i}
                    className={`absolute ${pos} w-4 h-4 border-cyan-400/30 group-hover:border-cyan-400/70 transition-colors`}
                />
            ))}

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
                {/* Title */}
                <div className="flex items-center justify-center h-[15%] text-lg font-bold text-cyan-300 tracking-wide text-center">
                    {title}
                </div>

                {/* Image */}
                <div className="flex items-center justify-center h-[50%]">
                    <img
                        src={img}
                        alt={title}
                        className="rounded-lg object-cover w-full h-full border border-cyan-400/30 shadow-md hover:scale-105 transition-transform duration-300"
                    />
                </div>

                {/* Actions */}
                {gitLink ? (
                    <div className="flex flex-col gap-3 mt-6 h-[20%] justify-center">
                        <a
                            href={gitLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-sora text-sm text-cyan-300 hover:text-cyan-100 border border-cyan-400/30 px-3 py-2 rounded-lg text-center transition-colors duration-300 hover:bg-cyan-400/10"
                        >
                            {/* Visit GitHub Repo → */}
                            {textToView}
                        </a>

                        {/* to be done later  */}
                        {/* <a
                            href={aiLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-sora text-sm text-gray-300 hover:text-cyan-100 border border-cyan-400/30 px-3 py-2 rounded-lg text-center transition-colors duration-300 hover:bg-cyan-400/10"
                        >
                            Summarize with AI ⚡
                        </a> */}
                    </div>
                ) : (
                    pdfLink && (
                        <div className="flex items-center w-full justify-center mt-6 h-[20%]">
                            <a
                                href={pdfLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-sora text-lg w-full text-center text-cyan-200 hover:text-black border border-cyan-400/50 rounded-xl px-6 py-2 bg-cyan-400/10 hover:bg-cyan-400/50 transition-all duration-300"
                            >
                                {view}
                            </a>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}
