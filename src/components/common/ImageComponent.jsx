import React, { useMemo } from "react";
import { FaCamera } from "react-icons/fa";
import user from "../../../../public/user.png"

const ImageComponent = ({
    imagePath,
    alt = "profile",
    size = 44,
    className = "",
    editMode = false,
    previewImage = null,
    onImageChange = () => { },
    label = "" // ✅ new prop
}) => {

    const imageSrc = useMemo(() => {
        if (previewImage) return previewImage;
        if (!imagePath || imagePath.trim() === "") return user?.src;
        if (imagePath.startsWith("http")) return imagePath;
        return imagePath; // fallback
    }, [previewImage, imagePath]);

    return (
        <div className="flex flex-col items-center gap-1">

            {/* 🔹 Image Wrapper */}
            <div
                className="relative"
                style={{ width: size, height: size }}
            >
                <img
                    src={imageSrc}
                    alt={alt}
                    className={`w-full h-full rounded-full object-cover ${className}`}
                    style={{
                        border: editMode ? "2px solid #dee2e6" : "none"
                    }}
                />

                {editMode && (
                    <label
                        className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 
                                   rounded-full flex items-center justify-center cursor-pointer 
                                   border-2 border-white shadow-md transition-all duration-200"
                        style={{
                            width: size * 0.35,
                            height: size * 0.35
                        }}
                    >
                        <FaCamera
                            className="text-white"
                            style={{ fontSize: size * 0.18 }}
                        />
                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={onImageChange}
                        />
                    </label>
                )}
            </div>

            {/* 🔹 Label */}
            {label && (
                <span className="text-xs text-slate-600 font-medium text-center">
                    {label}
                </span>
            )}
        </div>
    );
};

export default ImageComponent;