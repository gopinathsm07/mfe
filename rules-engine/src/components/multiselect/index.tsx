/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useRef } from 'react';
import {
    FormControl,
    Select,
    MenuItem,
    Checkbox,
    ListItemText,
    Typography,
    Box
} from '@mui/material';
import type { Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

export interface MultiSelectOption {
    label: string;
    value: string | number;
}

interface MultiSelectControlProps {
    name: string;
    control: Control<any>;
    options: MultiSelectOption[];
    label?: string;
    placeholder?: string;
    defaultValue?: Array<string | number>;
    disabled?: boolean;
}

const MultiSelectControl: React.FC<MultiSelectControlProps> = ({
    name,
    control,
    options,
    label,
    placeholder = 'Select',
    defaultValue = [],
    disabled = false
}) => {
    const measureRef = useRef<HTMLSpanElement>(null);

    const getDisplayText = (
        selected: Array<string | number>,
        containerWidth: number
    ) => {
        const labels = selected
            .map(v => options.find(o => o.value === v)?.label)
            .filter(Boolean)
            .join(', ');

        if (!measureRef.current) return labels;

        measureRef.current.innerText = labels;
        measureRef.current.style.width = `${containerWidth}px`;

        return measureRef.current.scrollWidth > measureRef.current.clientWidth
            ? `${selected.length} selected`
            : labels;
    };

    return (
        <FormControl fullWidth>
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                render={({ field, fieldState: { error } }) => (
                    <>
                        {label && (
                            <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
                                {label}
                            </Typography>
                        )}

                        <Select
                            {...field}
                            multiple
                            displayEmpty
                            disabled={disabled}
                            value={field.value || []}
                            renderValue={(selected) => {
                                const selectedArray = selected as Array<string | number>;

                                if (selectedArray.length === 0) {
                                    return (
                                        <Typography>
                                            {placeholder}
                                        </Typography>
                                    );
                                }

                                const width =
                                    document.querySelector('.MuiSelect-select')?.clientWidth ||
                                    200;

                                return (
                                    <Typography noWrap>
                                        {getDisplayText(selectedArray, width)}
                                    </Typography>
                                );
                            }}
                        >
                            {options.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    <Checkbox
                                        checked={(field.value || []).includes(option.value)}
                                    />
                                    <ListItemText primary={option.label} />
                                </MenuItem>
                            ))}
                        </Select>

                        {/* Hidden text measurer */}
                        <Box
                            ref={measureRef}
                            sx={{
                                position: 'absolute',
                                visibility: 'hidden',
                                whiteSpace: 'nowrap',
                                fontSize: '0.875rem',
                                fontFamily: 'Roboto'
                            }}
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

export default MultiSelectControl;
