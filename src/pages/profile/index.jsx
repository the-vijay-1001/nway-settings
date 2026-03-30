import dynamic from "next/dynamic";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import { FiUser, FiBriefcase, FiHash, FiShield, FiInfo, FiKey, FiSettings, FiSliders } from "react-icons/fi";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import Loader from "../../components/common/Loader";
import ChangePasswordModal from "../../components/common/ChangePasswordModal";
import SettingsModal from "../../components/common/SettingsModal";
import { ApiCall } from "../../utills/apiCall";

function ProfilePage() {
    const [openModal, setOpenModal] = useState(false);
    const [openSettingModal, setOpenSettingModal] = useState(false);
    const [user, setUser] = useState(null);
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    const getProfile = async () => {
        try {
            setLoading(true);
            const res = await ApiCall({
                url: "/user/profile",
                method: "GET",
            });

            if (res?.status === "success") {
                setUser(res?.data);
            } else if (res?.status === 'failed') {
                toast.error(res?.msg);
                router.replace("/login");
                if (typeof window !== "undefined") {
                    localStorage.clear();
                }
            } else if (res?.status === 'warning' || res?.status === "error") {
                setLoading(false);
                toast.error(res?.msg || "Something went wrong!");
                router.push("/dashboard");
            }
        } catch (error) {
            console.log(error);
            if (typeof window !== "undefined") {
                localStorage.clear();
            }
            router.replace("/login");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (typeof window !== "undefined") {
            getProfile();
        }
    }, []);

    return (
        <DashboardLayout>
            {
                loading ? <Loader /> : <div className="max-w-6xl mx-auto space-y-4 animate-fade-in-up">

                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 border border-slate-200 rounded-2xl p-6 shadow-sm">

                        <div className="flex items-center gap-4">

                            <img
                                src="https://pagedone.io/asset/uploads/1705471668.png"
                                className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"
                            />

                            <div className="flex-1">
                                <h2 className="text-xl font-semibold text-slate-800">
                                    {user?.employee_name}
                                </h2>
                                <p className="text-sm text-slate-500">@{user?.user_name}</p>
                            </div>

                            <span className="px-4 py-1.5 text-sm rounded-full bg-white border border-slate-200 shadow-sm flex items-center gap-1">
                                <FiShield className="text-indigo-500" />
                                {user?.user_type}
                            </span>

                        </div>

                    </div>

                    {/* QUICK INFO CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                        {/* User ID Card */}
                        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200/60 hover:shadow-md hover:border-blue-200 transition-all duration-300 group">
                            <div className="flex items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shrink-0">
                                    <FiHash className="text-lg sm:text-xl" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-slate-500 text-xs sm:text-sm font-medium truncate">User ID</p>
                                    <h3 className="text-sm sm:text-md font-bold text-slate-800 mt-0.5 truncate">{user?.user_id}</h3>
                                </div>
                            </div>
                        </div>

                        {/* Employee Code Card */}
                        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200/60 hover:shadow-md hover:border-indigo-200 transition-all duration-300 group">
                            <div className="flex items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 shrink-0">
                                    <FiBriefcase className="text-lg sm:text-xl" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-slate-500 text-xs sm:text-sm font-medium truncate">Employee Code</p>
                                    <h3 className="text-sm sm:text-md font-bold text-slate-800 mt-0.5 truncate">{user?.employee_code}</h3>
                                </div>
                            </div>
                        </div>

                        {/* User Role Card */}
                        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200/60 hover:shadow-md hover:border-violet-200 transition-all duration-300 group">
                            <div className="flex items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-violet-50 text-violet-500 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-violet-500 group-hover:text-white transition-all duration-300 shrink-0">
                                    <FiUser className="text-lg sm:text-xl" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-slate-500 text-xs sm:text-sm font-medium truncate">User Role</p>
                                    <h3 className="text-sm sm:text-md font-bold text-violet-600 mt-0.5 capitalize truncate">{user?.user_type}</h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* DETAILS & SECURITY SECTION */}
                    <div className="grid md:grid-cols-2 gap-4 sm:gap-6">

                        {/* ACCOUNT INFO */}
                        {/* <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300">
                            <div className="p-4 sm:p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2 sm:gap-3">
                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0">
                                    <FiInfo className="text-base sm:text-lg" />
                                </div>
                                <h3 className="text-base sm:text-lg font-bold text-slate-800">Account Information</h3>
                            </div>

                            <div className="p-4 sm:p-5 flex-1">
                                <ul className="space-y-1 sm:space-y-2">
                                    <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-slate-50 border-dashed gap-1 sm:gap-0">
                                        <span className="text-slate-500 font-medium text-sm sm:text-base">Employee Name</span>
                                        <span className="font-semibold text-slate-800 break-words text-sm sm:text-base">{user?.employee_name}</span>
                                    </li>
                                    <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-slate-50 border-dashed gap-1 sm:gap-0">
                                        <span className="text-slate-500 font-medium text-sm sm:text-base">Username</span>
                                        <span className="font-semibold text-slate-800 break-all text-sm sm:text-base">@{user?.user_name}</span>
                                    </li>
                                    <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-slate-50 border-dashed gap-1 sm:gap-0">
                                        <span className="text-slate-500 font-medium text-sm sm:text-base">Employee Code</span>
                                        <span className="font-semibold text-slate-800 break-all text-sm sm:text-base">{user?.employee_code}</span>
                                    </li>
                                </ul>
                            </div>
                        </div> */}

                        {/* SECURITY */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300">
                            <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2 sm:gap-3">
                                <div className="p-2 bg-amber-100 text-amber-600 rounded-lg shrink-0">
                                    <FiKey className="text-base sm:text-lg" />
                                </div>
                                <h3 className="text-base sm:text-lg font-bold text-slate-800">Security</h3>
                            </div>

                            <div className="p-4 sm:p-5 flex flex-col justify-center flex-1">
                                <p className="text-slate-500 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                                    Keep your account secure by regularly updating your password. Make sure to use a strong and unique password.
                                </p>
                                <button
                                    onClick={() => setOpenModal(true)}
                                    className="group relative w-full sm:w-auto flex justify-center items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 text-sm sm:text-base"
                                >
                                    <FiShield className="text-slate-400 group-hover:text-white transition-colors" />
                                    <span>Change Password</span>
                                </button>
                            </div>
                        </div>

                        {/* Settings */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300">
                            <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2 sm:gap-3">

                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0">
                                    <FiSettings className="text-base sm:text-lg" />
                                </div>

                                <h3 className="text-base sm:text-lg font-bold text-slate-800">
                                    Email & Mobile OTP Settings
                                </h3>
                            </div>

                            <div className="p-4 sm:p-5 flex flex-col justify-center flex-1">
                                <p className="text-slate-500 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                                    Manage your application preferences and customize how things work for you.
                                    Update your settings to enhance your experience.
                                </p>

                                <button
                                    onClick={() => setOpenSettingModal(true)}
                                    className="group flex items-center justify-center w-full gap-2 border border-slate-300 hover:border-slate-500  hover:text-black-400 px-4 py-2.5 rounded-lg transition-all duration-200"
                                >
                                    <FiSliders className="text-lg group-hover:scale-110 transition-transform text-slate-500 group-hover:text-slate-700" />
                                    <span className="text-sm tracking-wide font-semibold">Update OTP Settings</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ROLE INFO */}
                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-5 sm:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-5 border border-indigo-100">
                        <div className="w-10 h-10 sm:min-w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-indigo-500 text-lg sm:text-xl border border-indigo-100 shrink-0 sm:mt-1">
                            <FiShield />
                        </div>
                        <div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-1.5 sm:mb-2">Role Information</h3>
                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                Your current system role is <span className="font-bold text-indigo-600 uppercase tracking-wide px-1.5 py-0.5 bg-indigo-100 text-[10px] sm:text-xs rounded-md mx-1">{user?.user_type}</span>.
                                This role determines the permissions and access you have inside the secure dashboard environment.
                                If you believe your permissions are incorrect, please contact your system administrator.
                            </p>
                        </div>
                    </div>

                </div>
            }

            <ChangePasswordModal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
            />

            <SettingsModal
                isOpen={openSettingModal}
                onClose={() => setOpenSettingModal(false)}
            />



        </DashboardLayout>
    );
}

export default dynamic(() => Promise.resolve(ProfilePage), {
    ssr: false,
});