
/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import type { Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

export interface SelectMenuOptions {
    value: string | number;
    label: string | number;
}

interface SelectControlProps {
    name: string;
    control: Control<any>;
    menuValues: SelectMenuOptions[];
    placeholder?: string;
    width?: number | string | null;
    label?: string;
    hint?: boolean;
    defaultValue?: string | number;
    insetLabel?: boolean;
    disabled?: boolean;
    handleChange?: (value: string) => void;
    disabledMenu?: Array<string | number>;
}

const SelectControl: React.FC<SelectControlProps> = ({
    placeholder,
    menuValues,
    name,
    control,
    defaultValue = '',
    disabled = false,
    handleChange = () => { },
    disabledMenu = []
}) => {
    return (
        <FormControl>
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                render={({ field, fieldState: { error } }) => (
                    <>
                        <Select
                            {...field}
                            onChange={(e) => {
                                handleChange(e.target.value);
                                field.onChange(e.target.value);
                            }}
                            displayEmpty
                            IconComponent={ExpandMoreIcon}
                            disabled={disabled}>
                            {placeholder && (
                                <MenuItem disabled value="">
                                    {placeholder}
                                </MenuItem>
                            )}
                            {menuValues.map((item) => (
                                <MenuItem key={item.value} value={item.value} disabled={disabledMenu.includes(item.value)}>
                                    {item.label}
                                </MenuItem>
                            ))}
                        </Select>
                        {error?.message && <FieldErrorComponent message={error.message} />}
                    </>
                )}
            />
        </FormControl>
    );
};

export default SelectControl;
