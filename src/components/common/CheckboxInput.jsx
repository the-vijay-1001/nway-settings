import { Controller } from "react-hook-form";
import { Checkbox, FormControlLabel, FormHelperText, Box } from "@mui/material";

export default function CheckboxInput({
    name,
    control,
    label,
    rules = {},
    defaultValue = 0
}) {
    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            defaultValue={defaultValue}
            render={({ field, fieldState }) => (
                <>
                    <Box
                        sx={{
                            padding: "2px 2px",
                            transition: "all 0.2s ease-in-out",

                            "&:hover": {
                                borderColor: "#cbd5e1",
                            },

                            "&:focus-within": {
                                borderColor: "#818cf8",
                                backgroundColor: "#ffffff",
                                boxShadow: "0 0 0 4px rgba(129, 140, 248, 0.1)",
                            },
                        }}
                    >
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={field.value || 0}
                                    onChange={(e) => field.onChange(e.target.checked ? 1 : 0)}
                                    sx={{
                                        padding: "4px",
                                        color: "#64748b",

                                        // "&.Mui-checked": {
                                        //     color: "#4f46e5",
                                        // },

                                        "& .MuiSvgIcon-root": {
                                            fontSize: 18,
                                        },
                                    }}
                                />
                            }
                            label={label}
                            sx={{
                                margin: 0,
                                "& .MuiFormControlLabel-label": {
                                    fontSize: "0.9rem",
                                    color: "#475569",
                                },
                            }}
                        />
                    </Box>

                    {fieldState.error && (
                        <FormHelperText
                            error
                            sx={{ marginLeft: "12px", fontSize: "0.75rem" }}
                        >
                            {fieldState.error.message}
                        </FormHelperText>
                    )}
                </>
            )}
        />
    );
}