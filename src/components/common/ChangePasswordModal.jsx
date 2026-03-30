import { Grid, Button, Box, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiLock, FiShield, FiX } from "react-icons/fi";
import Modal from "./Modal";
import TextInput from "./TextInput";
import { ApiCall } from "@/utills/apiCall";

export default function ChangePasswordModal({ isOpen, onClose }) {

    const {
        control,
        handleSubmit,
        watch,
        reset
    } = useForm({
        defaultValues: {
            oldPassword: "",
            newPassword: "",
            confirmPassword: ""
        }
    });

    const newPassword = watch("newPassword");

    const onSubmit = (data) => {
        ChangePassword(data);
    };

    const ChangePassword = async (data) => {
        try {
            const res = await ApiCall({ url: "/user/changepassword", method: "POST", data: data });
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


    return (
        <Modal
            isOpen={isOpen}
            onClose={() => {
                reset();
                onClose();
            }}
            title="Change Password"
        >
            <div className="mb-6 bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex items-start gap-4">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0 mt-0.5">
                    <FiLock className="text-xl" />
                </div>
                <div>
                    <h4 className="text-[15px] font-semibold text-slate-800 mb-1">Secure your account</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                        Update your account password to maintain security. Choose a password that is unique and at least 6 characters long.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={2}>

                    <Grid item size={{ xs: 12, md: 12 }}>
                        <TextInput
                            name="oldPassword"
                            label="Old Password"
                            type="password"
                            control={control}
                            rules={{ required: "Old password is required" }}
                        />
                    </Grid>

                    <Grid item size={{ xs: 12, md: 12 }}>
                        <TextInput
                            name="newPassword"
                            label="New Password"
                            type="password"
                            control={control}
                            rules={{
                                required: "New password is required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                }
                            }}
                        />
                    </Grid>

                    <Grid item size={{ xs: 12, md: 12 }}>
                        <TextInput
                            name="confirmPassword"
                            label="Confirm Password"
                            type="password"
                            control={control}
                            rules={{
                                required: "Confirm password is required",
                                validate: (value) =>
                                    value === newPassword || "Passwords do not match"
                            }}
                        />
                    </Grid>

                    <Grid item xs={12} className="flex justify-center gap-3 mt-0 pt-0 w-full">
                        <Grid item xs={12} >
                            <button

                                type="button"
                                onClick={() => {
                                    reset();
                                    onClose();
                                }}
                                className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors duration-200 flex justify-center items-center gap-2"
                            >
                                <FiX />
                                Cancel
                            </button>
                        </Grid>

                        <Grid item xs={12} >
                            <button
                                type="submit"
                                className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-white bg-slate-800 hover:bg-slate-900 shadow hover:shadow-lg rounded-xl transition-all duration-200 flex justify-center items-center gap-2 active:scale-[0.98]"
                            >
                                <FiShield className="text-slate-300" />
                                Update Password
                            </button>
                        </Grid>

                    </Grid>

                </Grid>
            </form>
        </Modal>
    );
}