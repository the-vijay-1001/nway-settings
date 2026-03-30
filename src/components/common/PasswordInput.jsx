import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export const CommonPasswordInput = ({
    label,
    name,
    value,
    onChange,
    placeholder
}) => {
    const [show, setShow] = useState(false);

    return (
        <div className="mb-3 w-full">
            {label && (
                <label className="block text-sm font-medium mb-1">
                    {label}
                </label>
            )}

            <div className="relative">
                <input
                    type={show ? "text" : "password"}
                    name={name}
                    value={value || ""}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full border rounded-md px-3 py-2 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-2.5 text-gray-500"
                >
                    {show ? <FaEyeSlash /> : <FaEye />}
                </button>
            </div>
        </div>
    );
};