
import { Controller } from "react-hook-form";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";

export default function DateInput({
    name,
    control,
    label,
    rules = {},
    className = "",
    ...props
}) {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field, fieldState }) => (
                    <DatePicker
                        {...props}
                        label={label}
                        value={field?.value ? dayjs(field.value) : null}
                        onChange={(date) => field.onChange(date)}

                        slotProps={{
                            textField: {
                                fullWidth: true,
                                size: "small",
                                error: !!fieldState.error,
                                helperText: fieldState.error?.message,
                                InputProps: {
                                    sx: {
                                        borderRadius: "12px",
                                        backgroundColor: "#f8fafc",
                                        transition: "all 0.2s ease-in-out",

                                        "& .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#e2e8f0",
                                        },

                                        "&:hover .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#cbd5e1",
                                        },
                                    },
                                },
                            },
                        }}
                    />
                )}
            />
        </LocalizationProvider>
    );
}