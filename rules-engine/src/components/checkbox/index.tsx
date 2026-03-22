/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import { FormControl, Checkbox, FormControlLabel } from '@mui/material';
import type { Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

interface CheckboxControlProps {
    name: string;
    control: Control<any>;
    label?: string;
    defaultValue?: boolean;
    disabled?: boolean;
}

const CheckboxControl: React.FC<CheckboxControlProps> = ({
    name,
    control,
    label,
    defaultValue = false,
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
                        <FormControlLabel
                            label={label}
                            control={
                                <Checkbox
                                    checked={!!field.value}
                                    onChange={(_e, checked) => field.onChange(checked)}
                                    disabled={disabled}
                                />
                            }
                        />
                        {error?.message && <FieldErrorComponent message={error.message} />}
                    </>
                )}
            />
        </FormControl>
    );
};

export default CheckboxControl;
