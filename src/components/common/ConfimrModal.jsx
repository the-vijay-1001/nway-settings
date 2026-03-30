
import React, { useEffect, useRef } from "react";
import { Modal, Box, Button, CircularProgress } from "@mui/material";
import { FiShield, FiX } from "react-icons/fi";

export default function ConfirmModal({
    open,
    onCancel,
    onConfirm,
    loading = false,
    title = "Confirmation",
    message = "Are you sure?",
    confirmText = "Yes, Proceed",
    cancelText = "No",
    icon = "/info.gif"
}) {
    const confirmRef = useRef(null);

    useEffect(() => {
        if (open && confirmRef.current && !loading) {
            confirmRef.current.focus();
        }
    }, [open, loading]);

    return (
        <Modal open={open} onClose={!loading ? onCancel : undefined}>
            <Box
                className="absolute top-1/2 left-1/2 
        -translate-x-1/2 -translate-y-1/2
        bg-white rounded-xl shadow-xl w-[320px] p-6 text-center"
            >
                {/* Icon */}
                <div className="flex justify-center mb-2 ">
                    <img src={icon} alt="icon" className="h-8 info-icon-wrapper pulse" />
                </div>

                {/* Title */}
                <h2 className="text-lg font-semibold mb-1">{title}</h2>

                {/* Message */}
                <p className="text-sm text-gray-500 mb-5">{message}</p>

                {/* Buttons */}
                <div className="flex flex-col gap-2">
                    <button
                        type="submit"
                        disabled={loading}
                        ref={confirmRef}
                        onClick={onConfirm}
                        className="w-full cursor-pointer sm:w-auto px-6 py-2.5 text-sm font-medium text-white bg-slate-800 hover:bg-slate-900 shadow hover:shadow-lg rounded-xl transition-all duration-200 flex justify-center items-center gap-2 active:scale-[0.98]"
                    >
                        {loading ? (
                            <>
                                <CircularProgress size={18} />
                                Please wait...
                            </>
                        ) : <>
                            {/* <FiShield className="text-slate-300" /> */}
                            {confirmText}
                        </>}
                    </button>

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                        className="w-full sm:w-auto px-5 cursor-pointer py-2 text-sm font-medium text-slate-600 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors duration-200 flex justify-center items-center gap-2"
                    >
                        <FiX />
                        Cancel
                    </button>
                </div>
            </Box>
        </Modal>
    );
}