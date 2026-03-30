import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";

export default function TextAreaInput({
    name,
    control,
    label,
    rules = {},
    rows = 4,
    ...props
}) {
    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            defaultValue=""
            render={({ field, fieldState }) => (
                <TextField
                    {...field}
                    {...props}
                    label={label}
                    multiline
                    rows={rows}
                    fullWidth
                    size="small"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                />
            )}
        />
    );
}