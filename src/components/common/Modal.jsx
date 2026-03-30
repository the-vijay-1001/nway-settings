
import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import { FiX } from "react-icons/fi";

const Modal = ({ isOpen, onClose, title, children, maxWidth = "max-w-md" }) => {

    useEffect(() => {
        if (isOpen) {
            // Calculate scrollbar width
            const scrollBarWidth =
                window.innerWidth - document.documentElement.clientWidth;

            document.body.style.overflow = "hidden";
            document.body.style.paddingRight = `${scrollBarWidth}px`;
        } else {
            document.body.style.overflow = "auto";
            document.body.style.paddingRight = "0px";
        }

        return () => {
            document.body.style.overflow = "auto";
            document.body.style.paddingRight = "0px";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 overflow-y-auto backdrop-blur-sm bg-black/20 z-50">

            {/* Overlay */}
            <div
                className="fixed inset-0"
                onClick={onClose}
            />

            {/* Centering Wrapper */}
            <div className="min-h-full flex items-start sm:items-center justify-center p-4 sm:p-6">

                {/* Modal */}
                <div
                    className={`relative bg-white rounded-xl shadow-lg w-full ${maxWidth} p-5 sm:p-6 z-10`}
                >

                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-gray-800">
                            {title}
                        </h2>

                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            <FiX size={20} />
                        </button>
                    </div>

                    {/* Body */}
                    <div>{children}</div>

                </div>
            </div>
        </div>,
        document.body
    );
};

export default Modal;