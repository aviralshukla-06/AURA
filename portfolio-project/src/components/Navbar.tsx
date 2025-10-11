import { useState, useEffect } from "react";

export default function StickyNavbar() {
    const [openNav, setOpenNav] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 960) setOpenNav(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const navList = (
        <ul className="mt-2 mb-4 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
            {["Pages", "Account", "Blocks", "Docs"].map((item) => (
                <li key={item} className="p-1 font-normal text-blue-gray-700">
                    <a href="#" className="flex items-center hover:text-blue-600 transition-colors">
                        {item}
                    </a>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="-m-6 max-h-[768px] w-[calc(100%+48px)] overflow-scroll">
            <nav className="sticky top-0 z-10 h-max w-full bg-white shadow-md rounded-none px-4 py-2 lg:px-8 lg:py-4">
                <div className="flex items-center justify-between text-blue-gray-900">
                    <a href="#" className="mr-4 cursor-pointer py-1.5 font-medium text-gray-800">
                        Material Tailwind
                    </a>

                    <div className="flex items-center gap-4">
                        {/* Desktop Navigation */}
                        <div className="mr-4 hidden lg:block">{navList}</div>

                        {/* Buttons */}
                        <div className="flex items-center gap-x-1">
                            <button className="hidden lg:inline-block text-sm font-medium px-4 py-2 text-gray-700 hover:text-blue-600 transition">
                                Log In
                            </button>
                            <button className="hidden lg:inline-block bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-md hover:opacity-90 transition">
                                Sign In
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setOpenNav(!openNav)}
                            className="ml-auto h-6 w-6 text-gray-800 hover:bg-transparent focus:outline-none active:bg-transparent lg:hidden"
                        >
                            {openNav ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    className="h-6 w-6"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {openNav && (
                    <div className="lg:hidden mt-2">
                        {navList}
                        <div className="flex flex-col gap-2">
                            <button className="w-full text-sm font-medium text-gray-700 py-2 hover:text-blue-600 transition">
                                Log In
                            </button>
                            <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-medium py-2 rounded-md hover:opacity-90 transition">
                                Sign In
                            </button>
                        </div>
                    </div>
                )}
            </nav>

            <div className="mx-auto max-w-screen-md py-12">
                <div className="mb-12 overflow-hidden rounded-lg shadow-md">
                    <img
                        alt="nature"
                        className="h-[32rem] w-full object-cover object-center"
                        src="https://images.unsplash.com/photo-1485470733090-0aae1788d5af?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2717&q=80"
                    />
                </div>
            </div>
        </div>
    );
}
