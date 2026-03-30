import { useRef, useState } from "react";
import { Controller } from "react-hook-form";
import { Box, TextField, Typography } from "@mui/material";

export default function OTPInput({ name, control }) {
    const inputsRef = useRef([]);
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);

    const updateOtp = (newOtp, onChange) => {
        setOtp(newOtp);
        onChange(newOtp.join(""));
    };

    const handleChange = (value, index, onChange) => {
        if (!/^[0-9]?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;

        updateOtp(newOtp, onChange);

        if (value && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e, onChange) => {
        const paste = e.clipboardData.getData("text").trim();

        if (!/^\d+$/.test(paste)) return;

        e.preventDefault();

        const digits = paste.slice(0, 6).split("");

        const newOtp = ["", "", "", "", "", ""];
        digits.forEach((d, i) => {
            newOtp[i] = d;
        });

        updateOtp(newOtp, onChange);

        const focusIndex = digits.length >= 6 ? 5 : digits.length;
        inputsRef.current[focusIndex]?.focus();
    };

    return (
        <Controller
            name={name}
            control={control}
            rules={{
                required: "OTP is required",
                pattern: {
                    value: /^[0-9]{6}$/,
                    message: "Enter a valid 6 digit OTP",
                },
            }}
            render={({ field, fieldState }) => (
                <Box display="flex" flexDirection="column" alignItems="center">

                    <Box display="flex" gap={1}>
                        {otp.map((digit, index) => (
                            <TextField
                                key={index}
                                value={digit}
                                inputRef={(el) => (inputsRef.current[index] = el)}
                                size="small"
                                error={!!fieldState.error}
                                sx={{
                                    width: 50,
                                    "& input": {
                                        textAlign: "center",
                                        fontSize: "18px",
                                        fontWeight: "bold",
                                    },
                                }}
                                inputProps={{
                                    maxLength: 1,
                                    inputMode: "numeric",
                                    pattern: "[0-9]*",
                                }}
                                onPaste={(e) => handlePaste(e, field.onChange)}
                                onChange={(e) =>
                                    handleChange(e.target.value, index, field.onChange)
                                }
                                onKeyDown={(e) => handleKeyDown(e, index)}
                            />
                        ))}
                    </Box>

                    {fieldState.error && (
                        <Typography
                            variant="caption"
                            color="error"
                            sx={{ mt: 1 }}
                        >
                            {fieldState.error.message}
                        </Typography>
                    )}

                </Box>
            )}
        />
    );
}