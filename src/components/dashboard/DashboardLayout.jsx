import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import dynamic from "next/dynamic";

function DashboardLayout({ children }) {
    const [isOpen, setIsOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsMobile(true);
                setIsOpen(false);
            } else {
                setIsMobile(false);
                setIsOpen(true);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // useEffect(() => {
    //     const handleResize = () => {
    //         if (window.innerWidth < 768) {
    //             setIsMobile(true);
    //             setIsOpen(false);
    //         } else {
    //             setIsMobile(false);
    //             setIsOpen(true);
    //         }
    //     };

    //     handleResize();
    //     window.addEventListener("resize", handleResize);

    //     return () => window.removeEventListener("resize", handleResize);
    // }, []);

    if (typeof window === "undefined") return;

    return (
        <div className="flex">

            {/* Mobile Overlay */}
            {isMobile && isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <Sidebar isOpen={isOpen} />

            {/* Main Content */}
            <div
                className={`flex-1 min-w-0 transition-all duration-300
                      ${!isMobile && isOpen ? "ml-56" : "ml-0"}`}
            >
                <Topbar toggleSidebar={toggleSidebar} />

                <div className="p-6 bg-gray-100 min-h-screen">
                    {children}
                </div>
            </div>

        </div>
    );
}

export default dynamic(() => Promise.resolve(DashboardLayout), {
    ssr: false,
});