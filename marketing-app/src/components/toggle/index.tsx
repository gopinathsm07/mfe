/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import {
    FormControl,
    FormControlLabel,
    Switch,
    Typography
} from '@mui/material';
import { Controller } from 'react-hook-form';
import type { Control } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

interface ToggleControlProps {
    name: string;
    control: Control<any>;
    label?: string;
    disabled?: boolean;
    defaultValue?: boolean;
}

const ToggleControl: React.FC<ToggleControlProps> = ({
    name,
    control,
    label,
    disabled = false,
    defaultValue = false
}) => {
    return (
        <FormControl>
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                render={({ field, fieldState: { error } }) => (
                    <>
                        <FormControlLabel
                            control={
                                <Switch
                                    {...field}
                                    checked={!!field.value}
                                    onChange={(e) => field.onChange(e.target.checked)}
                                    disabled={disabled}
                                />
                            }
                            label={
                                label ? (
                                    <Typography variant="body1">
                                        {label}
                                    </Typography>
                                ) : null
                            }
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

export default ToggleControl;
