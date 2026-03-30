import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";

export default function TextInput({
    name,
    control,
    label,
    rules = {},
    type = "text",
    ...props
}) {
    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field, fieldState }) => (
                <TextField
                    {...field}
                    {...props}
                    label={label}
                    value={field?.value ?? ""}
                    type={type}
                    fullWidth
                    size="small"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            backgroundColor: '#f8fafc',
                            borderRadius: '12px',
                            transition: 'all 0.2s ease-in-out',
                            '& fieldset': {
                                borderColor: '#e2e8f0',
                            },
                            // '&:hover fieldset': {
                            //     borderColor: '#cbd5e1',
                            // },
                            // '&.Mui-focused fieldset': {
                            //     borderColor: '#818cf8',
                            //     borderWidth: '1.5px',
                            // },
                            // '&.Mui-focused': {
                            //     backgroundColor: '#ffffff',
                            //     boxShadow: '0 0 0 4px rgba(129, 140, 248, 0.1)',
                            // }
                        },
                        // '& .MuiInputLabel-root': {
                        //     color: '#64748b',
                        //     fontSize: '0.9rem',
                        //     '&.Mui-focused': {
                        //         color: '#4f46e5',
                        //     }
                        // }
                    }}
                />
            )}
        />
    );
}