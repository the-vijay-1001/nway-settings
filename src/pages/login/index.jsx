import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import { ApiCall } from "../../utills/apiCall";
import { getLocalStorageData } from "../../utills/getLocalStorageData";

function LoginForm() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleFieldChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        login();
    };

    const login = async () => {
        try {
            const res = await ApiCall({ url: "/auth/signin", method: "POST", data: formData });
            if (res?.status == "success") {
                setLoading(false);
                localStorage.setItem("userdata", JSON.stringify(res?.data));
                toast.success(res?.msg || "Login Success");
                router.push("/dashboard");
            } else {
                setLoading(false);
                toast.error(res?.msg || "Something went wrong!");
            }
        } catch (error) {
            console.log('✌️error --->', error);
        }
    }

    // useEffect(() => {
    //     const token = getLocalStorageData();

    //     if (token) {
    //         router.replace("/dashboard");
    //     }
    // }, [router]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = getLocalStorageData();

            if (token) {
                router.replace("/dashboard");
            }
        }
    }, [router]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center ">
            <div className="py-6 px-4">
                <div className="grid lg:grid-cols-2 items-center gap-6 max-w-6xl w-full">

                    {/* Login Form */}
                    <div className="border border-slate-300 rounded-lg p-6 max-w-md shadow-[0_2px_22px_-4px_rgba(93,96,127,0.2)] max-lg:mx-auto">

                        <form className="space-y-6" onSubmit={handleSubmit}>

                            <div className="mb-12">
                                <h1 className="text-slate-900 text-3xl font-semibold">
                                    Sign in
                                </h1>

                                <p className="text-slate-600 text-[15px] mt-6 leading-relaxed">
                                    Sign in to your account and explore a world of possibilities. Your journey begins here.
                                </p>
                            </div>

                            {/* Username */}
                            <div>
                                <label className="text-slate-900 text-sm font-medium mb-2 block">
                                    User name
                                </label>

                                <div className="relative flex items-center">

                                    <input
                                        name="username"
                                        type="text"
                                        required
                                        value={formData.username}
                                        onChange={handleFieldChange}
                                        className="w-full text-sm text-slate-900 border border-slate-300 pl-4 pr-10 py-3 rounded-lg outline-blue-600"
                                        placeholder="Enter user name"
                                    />

                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="text-slate-900 text-sm font-medium mb-2 block">
                                    Password
                                </label>

                                <div className="relative flex items-center">

                                    <input
                                        name="password"
                                        type="password"
                                        required
                                        value={formData.password}
                                        onChange={handleFieldChange}
                                        className="w-full text-sm text-slate-900 border border-slate-300 pl-4 pr-10 py-3 rounded-lg outline-blue-600"
                                        placeholder="Enter password"
                                    />

                                </div>
                            </div>


                            {/* Submit */}
                            <div className="mt-12">

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full shadow-xl py-2.5 px-4 text-[15px] font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                            Please wait...
                                        </>
                                    ) : (
                                        "Sign in"
                                    )}
                                </button>

                            </div>

                        </form>

                    </div>

                    {/* Image Section */}
                    <div className="max-lg:mt-8">

                        <img
                            src="https://readymadeui.com/login-image.webp"
                            className="w-full aspect-[71/50] max-lg:w-4/5 mx-auto block object-cover"
                            alt="login img"
                        />

                    </div>

                </div>
            </div>
        </div>
    );
}

export default dynamic(() => Promise.resolve(LoginForm), {
    ssr: false,
});