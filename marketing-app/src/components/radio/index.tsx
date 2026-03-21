/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import {
    FormControl,
    FormControlLabel,
    Radio,
    RadioGroup,
    Typography
} from '@mui/material';
import type { Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

export interface RadioOption {
    label: string;
    value: string | number;
}

interface RadioButtonControlProps {
    name: string;
    control: Control<any>;
    options: RadioOption[];
    label?: string;
    defaultValue?: string | number;
    row?: boolean;
    disabled?: boolean;
}

const RadioButtonControl: React.FC<RadioButtonControlProps> = ({
    name,
    control,
    options,
    label,
    defaultValue = '',
    row = true,
    disabled = false
}) => {
    return (
        <FormControl>
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                render={({ field, fieldState: { error } }) => (
                    <>
                        {label && (
                            <Typography
                                component="label"
                                variant="subtitle1"
                                sx={{ marginBottom: '0.5rem', fontWeight: 500 }}
                            >
                                {label}
                            </Typography>
                        )}

                        <RadioGroup
                            {...field}
                            row={row}
                            onChange={(e) => field.onChange(e.target.value)}
                        >
                            {options.map((option) => (
                                <FormControlLabel
                                    key={option.value}
                                    value={option.value}
                                    control={<Radio disabled={disabled} />}
                                    label={option.label}
                                />
                            ))}
                        </RadioGroup>

                        {error?.message && (
                            <FieldErrorComponent message={error.message} />
                        )}
                    </>
                )}
            />
        </FormControl>
    );
};

export default RadioButtonControl;
