/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useRef } from 'react';
import { FormControl, TextField, IconButton } from '@mui/material';
import type { TextFieldProps } from '@mui/material';
import type { Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { FieldErrorComponent } from '../error';

interface FileUploadControlProps {
    label?: string;
    control: Control<any>;
    name: string;
    accept?: string;
    disabled?: boolean;
    size?: TextFieldProps['size'];
}

const FileUploadControl: React.FC<FileUploadControlProps> = ({
    label,
    name,
    control,
    accept,
    disabled = false,
    size = 'small'
}) => {
    const inputRef = useRef<HTMLInputElement | null>(null);

    return (
        <FormControl>
            <Controller
                name={name}
                control={control}
                defaultValue={null}
                render={({ field, fieldState: { error } }) => (
                    <>
                        {/* Hidden file input */}
                        <input
                            ref={inputRef}
                            type="file"
                            accept={accept}
                            hidden
                            disabled={disabled}
                            onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                field.onChange(file);
                            }}
                        />

                        {/* TextField acting like a textbox */}
                        <TextField
                            value={field.value?.name || ''}
                            label={label}
                            size={size}
                            variant="outlined"
                            disabled={disabled}
                            placeholder="Select a file"
                            InputProps={{
                                readOnly: true,
                                endAdornment: (
                                    <IconButton
                                        edge="end"
                                        disabled={disabled}
                                        onClick={() => inputRef.current?.click()}
                                    >
                                        <AttachFileIcon />
                                    </IconButton>
                                )
                            }}
                            error={!!error}
                        />

                        {error?.message && (
                            <FieldErrorComponent message={error.message} />
                        )}
                    </>
                )}
            />
        </FormControl>
    );
};

export default FileUploadControl;
