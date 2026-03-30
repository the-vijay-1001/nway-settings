import { Grid, Button, Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Checkbox } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiLock, FiSave, FiSettings, FiShield, FiX } from "react-icons/fi";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import { ApiCall } from "@/utills/apiCall";

export default function SettingsModal({ isOpen, onClose }) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [settingsArray, setSettingsArray] = useState([]);

    const {
        control,
        handleSubmit,
        watch,
        reset
    } = useForm({
        defaultValues: {
            settings: settingsArray?.map(item => ({
                id: item.id,
                title: item.title,
                email_otp_req: item.email_otp_req || 0,
                mobile_otp_req: item.mobile_otp_req || 0
            }))
        }
    });

    const onSubmit = (data) => {
        const finalData = data.settings.map((item, index) => ({
            id: settingsArray[index].id,
            title: settingsArray[index].title,
            email_otp_req: item.email_otp_req ?? 0,
            mobile_otp_req: item.mobile_otp_req ?? 0
        }));

        UpdateSettings(finalData);
    };

    const UpdateSettings = async (data) => {
        try {
            const res = await ApiCall({
                url: "/otpsetting/update", method: "POST", data: {
                    form_json_data: data
                }
            });
            if (res?.status == "success") {
                toast.success(res?.msg || "Success");
                reset();
                onClose();
            } else {
                toast.error(res?.msg || "Something went wrong!");
            }
        } catch (error) {
            console.log('✌️error --->', error);
        }
    }

    const getOnlonad = async () => {
        try {
            setLoading(true);
            const res = await ApiCall({
                url: "/otpsetting/onload",
                method: "GET",
            });

            if (res?.status === "success") {
                setSettingsArray(res?.data);
            } else if (res?.status === 'failed') {
                toast.error(res?.msg);
                router.replace("/login");
                localStorage.clear();
            } else if (res?.status === 'warning' || res?.status === "error") {
                setLoading(false);
                toast.error(res?.msg || "Something went wrong!");
                router.push("/dashboard");
            }
        } catch (error) {
            console.log(error);
            localStorage.clear();
            router.replace("/login");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen)
            getOnlonad();
    }, [isOpen])

    useEffect(() => {
        if (settingsArray?.length) {
            reset({
                settings: settingsArray.map(item => ({
                    id: item.id,
                    title: item.title,
                    email_otp_req: item.email_otp_req ?? 0,
                    mobile_otp_req: item.mobile_otp_req ?? 0
                }))
            });
        }
    }, [settingsArray, reset]);

    return (
        <Modal
            isOpen={isOpen}
            maxWidth="max-w-2xl"
            onClose={() => {
                reset();
                onClose();
            }}
            title="Update OTP Settings"
        >
            {/* Info Section */}
            <div className="mb-3 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 flex items-start gap-4">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg shrink-0 mt-0.5">
                    <FiSettings className="text-xl" />
                </div>
                <div>
                    <h4 className="text-[15px] font-semibold text-slate-800 mb-1">
                        Manage your settings
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                        Customize how each module behaves. Enable or disable email and mobile OTP as needed.
                    </p>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="max-w-6xl mx-auto space-y-4">
                    <div className="rounded-2xl p-4 sm:p-6 border border-indigo-100">

                        <div className="w-full overflow-x-auto">
                            <Table className="min-w-[500px]">

                                <TableHead>
                                    <TableRow>
                                        <TableCell>FORM NAME</TableCell>
                                        <TableCell align="right">Email</TableCell>
                                        <TableCell align="right">Mobile</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {settingsArray?.length > 0 &&
                                        settingsArray.map((data, index) => (
                                            <TableRow key={data.id}>

                                                {/* Form Name */}
                                                <TableCell className="whitespace-nowrap text-sm">
                                                    {data.title}
                                                </TableCell>

                                                {/* Email */}
                                                <TableCell align="right">
                                                    <Controller
                                                        name={`settings.${index}.email_otp_req`}
                                                        control={control}
                                                        defaultValue={data.email_otp_req ?? 0}
                                                        render={({ field }) => (
                                                            <Checkbox
                                                                checked={!!field.value}
                                                                onChange={(e) =>
                                                                    field.onChange(e.target.checked)
                                                                }
                                                                sx={{
                                                                    padding: "4px",
                                                                    color: "#64748b",
                                                                    "& .MuiSvgIcon-root": {
                                                                        fontSize: 18,
                                                                    },
                                                                }}
                                                            />
                                                        )}
                                                    />
                                                </TableCell>

                                                {/* Mobile */}
                                                <TableCell align="right">
                                                    <Controller
                                                        name={`settings.${index}.mobile_otp_req`}
                                                        control={control}
                                                        defaultValue={data.mobile_otp_req ?? 0}
                                                        render={({ field }) => (
                                                            <Checkbox
                                                                checked={!!field.value}
                                                                onChange={(e) =>
                                                                    field.onChange(e.target.checked)
                                                                }
                                                                sx={{
                                                                    padding: "4px",
                                                                    color: "#64748b",
                                                                    "& .MuiSvgIcon-root": {
                                                                        fontSize: 18,
                                                                    },
                                                                }}
                                                            />
                                                        )}
                                                    />
                                                </TableCell>

                                            </TableRow>
                                        ))}
                                </TableBody>

                            </Table>
                        </div>

                    </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-3 border-t border-slate-100 pt-4">

                    <button
                        type="button"
                        onClick={() => {
                            reset();
                            onClose();
                        }}
                        className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl flex justify-center items-center gap-2"
                    >
                        <FiX />
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-white bg-slate-800 hover:bg-slate-900 rounded-xl flex justify-center items-center gap-2"
                    >
                        <FiSave className="text-slate-300" />
                        Update Settings
                    </button>

                </div>
            </form>
        </Modal>
    );
}