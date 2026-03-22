/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import {
    FormControl,
    FormGroup,
    FormControlLabel,
    Checkbox,
    FormLabel
} from '@mui/material';
import { Controller } from 'react-hook-form';
import type { Path } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

/* -------------------------------- Types -------------------------------- */

export interface CheckboxOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export type CheckboxOrientation = 'vertical' | 'horizontal';

interface CheckboxGroupControlProps {
    name: Path<any>;
    control: any;                     // ✅ intentionally using any
    label?: string;
    options: CheckboxOption[];
    disabled?: boolean;
    orientation?: CheckboxOrientation;
}

/* ------------------------------ Component ------------------------------- */

const CheckboxGroupControl: React.FC<CheckboxGroupControlProps> = ({
    name,
    control,
    label,
    options,
    disabled = false,
    orientation = 'vertical'
}) => {
    return (
        <FormControl component="fieldset" fullWidth>
            {label && <FormLabel component="legend">{label}</FormLabel>}

            <Controller
                name={name}
                control={control}
                render={({ field, fieldState: { error } }) => {
                    const value: string[] = Array.isArray(field.value)
                        ? field.value
                        : [];

                    return (
                        <>
                            <FormGroup row={orientation === 'horizontal'}>
                                {options.map(option => (
                                    <FormControlLabel
                                        key={option.value}
                                        label={option.label}
                                        control={
                                            <Checkbox
                                                checked={value.includes(option.value)}
                                                disabled={disabled || option.disabled}
                                                onChange={(_, checked) => {
                                                    field.onChange(
                                                        checked
                                                            ? [...value, option.value]
                                                            : value.filter(
                                                                v => v !== option.value
                                                            )
                                                    );
                                                }}
                                            />
                                        }
                                    />
                                ))}
                            </FormGroup>

                            {error?.message && (
                                <FieldErrorComponent message={error.message} />
                            )}
                        </>
                    );
                }}
            />
        </FormControl>
    );
};

export default CheckboxGroupControl;
