/* eslint-disable @typescript-eslint/no-explicit-any */


import React from 'react';
import {
    Autocomplete,
    TextField,
    FormControl
} from '@mui/material';
import type { TextFieldProps } from '@mui/material';
import { Controller } from 'react-hook-form';
import type { Control } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

export interface AutocompleteOption {
    label: string;
    value: string;
}

interface AutocompleteControlProps {
    name: string;
    control: Control<any>;
    placeholder?: string;
    options: AutocompleteOption[];
    defaultValue?: AutocompleteOption | AutocompleteOption[] | null;
    multiple?: boolean;
    disabled?: boolean;
    size?: TextFieldProps['size'];
}

const AutocompleteControl: React.FC<AutocompleteControlProps> = ({
    name,
    control,
    placeholder,
    options,
    defaultValue = null,
    multiple = false,
    disabled = false,
    size = 'small'
}) => {
    return (
        <FormControl>
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                render={({ field, fieldState: { error } }) => (
                    <>
                        <Autocomplete
                            {...field}
                            multiple={multiple}
                            options={options}
                            disabled={disabled}
                            value={field.value}
                            onChange={(_, value) => field.onChange(value)}
                            getOptionLabel={(option) =>
                                typeof option === 'string' ? option : option.label
                            }
                            isOptionEqualToValue={(opt, val) =>
                                opt.value === val.value
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    variant="outlined"
                                    size={size}
                                    placeholder={placeholder}
                                    autoComplete="off"
                                    error={!!error}
                                />
                            )}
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

export default AutocompleteControl;
