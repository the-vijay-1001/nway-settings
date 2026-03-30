import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { FiLogOut, FiChevronRight } from "react-icons/fi";
import { FaHome, FaUserCircle, FaHospitalUser, FaFileInvoiceDollar } from "react-icons/fa";
import ConfirmModal from "../common/ConfimrModal";
import { Tooltip } from "@mui/material";
import { IoMdSettings } from "react-icons/io";
import { IoMdSunny } from "react-icons/io";
import { FaMoon } from "react-icons/fa";

export default function Sidebar({ isOpen }) {
    const router = useRouter();
    const pathname = router.pathname;
    const [openMenu, setOpenMenu] = useState(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [theme, setTheme] = useState("dark");

    const menuItems = [
        { name: "Dashboard", path: "/dashboard", icon: FaHome },

        // {
        //     name: "Client Master",
        //     icon: FaHospitalUser,
        //     children: [
        //         { name: "Clients", path: "/client" },
        //     ],
        // },
        // {
        //     name: "E-Way Bill",
        //     icon: FaFileInvoiceDollar,
        //     children: [
        //         { name: "Generate Setting", path: "/ewaybill/generate" },
        //         { name: "Setting History", path: "/ewaybill/history" },
        //     ],
        // },
        { name: "Profile", path: "/profile", icon: FaUserCircle },
    ];

    // Automatically open parent menu if a child is active
    useEffect(() => {
        menuItems.forEach(item => {
            if (item.children) {
                const isChildActive = item.children.some(child => pathname.startsWith(child.path));
                if (isChildActive && openMenu !== item.name) {
                    setOpenMenu(item.name);
                }
            }
        });
    }, [pathname]);

    const toggleMenu = (name) => {
        setOpenMenu(openMenu === name ? null : name);
    };

    const handleLogout = () => {
        setLoading(true);
        if (typeof window !== "undefined") {
            localStorage.removeItem("userdata");
        }
        router.replace("/login");
        setLoading(false);
    };

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        if (typeof window !== "undefined") {
            localStorage.setItem("theme", newTheme);
        }
        if (typeof window !== "undefined") {
            document.documentElement.classList.toggle("dark", newTheme === "dark");
        }
    };

    useEffect(() => {
        if (typeof window !== "undefined") {
            const savedTheme = localStorage.getItem("theme") || "dark";
            setTheme(savedTheme);
            if (typeof window !== "undefined") {
                document.documentElement.classList.toggle("dark", savedTheme === "dark");
            }
        }
    }, []);

    // useEffect(() => {
    //     const savedTheme = localStorage.getItem("theme") || "dark";
    //     setTheme(savedTheme);
    //     document.documentElement.classList.toggle("dark", savedTheme === "dark");
    // }, []);

    return (
        <aside
            className={`bg-slate-900 border-r border-slate-800 text-slate-300 h-screen w-56 flex flex-col fixed top-0 left-0 z-40 transform transition-transform duration-300 shadow-2xl ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
            {/* Header / Logo Area */}
            <div className="flex items-center justify-center h-16 border-b border-slate-800 px-6 shrink-0">
                <div className="flex items-center gap-2 w-full">
                    {/* Abstract Logo Icon */}
                    <div className="w-8 h-8 rounded-lg bg-red-700 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <span className="text-white font-bold text-sm tracking-wider">N</span>
                    </div>
                    <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-wide">
                        Nway Setting
                    </h2>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 overflow-y-auto overflow-x-hidden py-5 px-3 custom-scrollbar">
                <ul className="space-y-1.5">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const hasChildren = !!item.children;

                        const isChildActive = hasChildren && item.children.some((child) => pathname.startsWith(child.path));
                        const isMenuActive = openMenu === item.name || isChildActive;
                        const isExactActive = pathname === item.path;

                        // Main item style logic
                        const itemClass = `group relative flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${isExactActive || isChildActive
                            ? "bg-blue-500/10 text-blue-400"
                            : "hover:bg-slate-800/50 hover:text-white"
                            }`;

                        return (
                            <li key={item.name} className="flex flex-col">
                                {hasChildren ? (
                                    <>
                                        {/* Parent */}
                                        <div onClick={() => toggleMenu(item.name)} className={itemClass}>
                                            <div className="flex items-center gap-3">
                                                <Icon className={`text-lg transition-colors ${isChildActive ? 'text-blue-500' : 'text-slate-400 group-hover:text-white'}`} />
                                                <span className="font-medium text-sm tracking-wide">{item.name}</span>
                                            </div>
                                            <FiChevronRight
                                                className={`text-slate-500 text-sm transition-transform duration-300 ${isMenuActive ? "rotate-90 text-blue-400" : "group-hover:text-slate-300"}`}
                                            />
                                            {/* Active Indicator Line */}
                                            {isChildActive && (
                                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-500 rounded-r-full" />
                                            )}
                                        </div>

                                        {/* Animated Submenu */}
                                        <div
                                            className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isMenuActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                                }`}
                                        >
                                            <ul className="overflow-hidden">
                                                <div className="ml-[1.15rem] pl-4 mt-1 mb-1 border-l border-slate-700/60 space-y-1 my-1">
                                                    {item.children.map((child) => {
                                                        const isSubActive = pathname === child.path;
                                                        return (
                                                            <li key={child.path}>
                                                                <Link
                                                                    href={child.path}
                                                                    className={`flex items-center px-3 py-2 text-sm rounded-md transition-all duration-200 ${isSubActive
                                                                        ? "bg-blue-500 text-white shadow-md shadow-blue-500/20 font-medium"
                                                                        : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                                                                        }`}
                                                                >
                                                                    <div className={`w-1.5 h-1.5 rounded-full mr-2.5 ${isSubActive ? 'bg-white' : 'bg-slate-600'}`} />
                                                                    {child.name}
                                                                </Link>
                                                            </li>
                                                        );
                                                    })}
                                                </div>
                                            </ul>
                                        </div>
                                    </>
                                ) : (
                                    /* Single Item Link */
                                    <Link href={item.path} className={itemClass}>
                                        <div className="flex items-center gap-3">
                                            <Icon className={`text-lg transition-colors ${isExactActive ? 'text-blue-500' : 'text-slate-400 group-hover:text-white'}`} />
                                            <span className="font-medium text-sm tracking-wide">{item.name}</span>
                                        </div>
                                        {/* Active Indicator Line */}
                                        {isExactActive && (
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-500 rounded-r-full" />
                                        )}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer / Logout */}
            <div className="p-4 border-t border-slate-800 bg-slate-900 shrink-0 flex gap-2">
                <Tooltip title="Mode" placement="top" arrow>
                    <button
                        onClick={toggleTheme}
                        className="group flex items-center justify-center w-[25%] gap-2 bg-slate-800/40 hover:bg-yellow-500/10 border border-slate-700 hover:border-yellow-500/30 text-slate-300 hover:text-yellow-400 px-4 py-2.5 rounded-lg transition-all duration-200"
                    >
                        {theme === "dark" ? (
                            <IoMdSunny className="text-lg group-hover:rotate-90 transition-transform duration-300" />
                        ) : (
                            <FaMoon className="text-lg group-hover:rotate-90 transition-transform duration-300" />
                        )}
                    </button>
                </Tooltip>
                <Tooltip title="Logout" placement="right" arrow>
                    <button
                        onClick={() => setOpen(true)}
                        className="group flex items-center justify-center w-full gap-2 bg-slate-800/40 hover:bg-red-500/10 border border-slate-700 hover:border-red-500/30 text-slate-300 hover:text-red-400 px-4 py-2.5 rounded-lg transition-all duration-200"
                    >
                        <FiLogOut className="text-lg group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-medium tracking-wide">Logout</span>
                    </button>
                </Tooltip>
            </div>

            <ConfirmModal
                open={open}
                loading={loading}
                onCancel={() => setOpen(false)}
                onConfirm={handleLogout}
                message="Are you sure you want to logout?"
                confirmText="Yes, Logout"
            />
        </aside>
    );
}