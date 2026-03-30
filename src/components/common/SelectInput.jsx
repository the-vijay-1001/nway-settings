import { Controller } from "react-hook-form";
import { TextField, MenuItem } from "@mui/material";

export default function SelectInput({
    name,
    control,
    label,
    options = [],
    rules = {},
    menuWidth, // optional fixed dropdown width
    ...props
}) {
    const selectProps = {
        MenuProps: {
            PaperProps: {
                style: {
                    width: menuWidth || 200,   // fixed width for dropdown
                    overflowX: "auto",         // horizontal scroll
                    whiteSpace: "nowrap",      // prevent text from wrapping
                },
            },
        },
    };

    return (
        <Controller
            name={name}
            control={control}
            defaultValue=""
            rules={rules}
            render={({ field, fieldState }) => (
                <TextField
                    {...field}
                    select
                    label={label}
                    size="small"
                    fullWidth
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    SelectProps={selectProps}
                    {...props}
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
                >
                    {options.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
            )}
        />
    );
}