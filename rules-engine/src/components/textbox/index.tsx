/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import { FormControl, TextField } from '@mui/material';
import type { TextFieldProps } from '@mui/material';
import type { Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { FieldErrorComponent } from '../error';
import styles from './index.module.css';

interface TextBoxControlProps {
  label?: string;
  placeholder?: string;
  control: Control<any>;
  name?: string;
  type?: 'text' | 'email' | 'number' | 'color' | 'password';
  defaultValue?: string | number;
  endAdornment?: React.ReactNode;
  insetLabel?: boolean;
  disabled?: boolean;
  size?: TextFieldProps['size'];
}

const TextBoxControl: React.FC<TextBoxControlProps> = ({
  label,
  name = '',
  placeholder,
  control,
  type = 'text',
  defaultValue = '',
  endAdornment = null,
  disabled = false,
  size = 'small'
}) => {
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const invalidKeys = ['ArrowUp', 'ArrowDown'];
    if (invalidKeys.includes(e.key)) {
      e.preventDefault();
    }

    if (type === 'number' && (e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
    }
  };

  return (
    <FormControl>
      <Controller
        name={name}
        defaultValue={defaultValue}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <TextField
              onKeyDown={onKeyDown}
              {...field}
              type={type}
              disabled={disabled}
              variant="outlined"
              label={label}
              size={size}
              autoComplete="off"
              className={styles.textField}
              slotProps={{
                input: {
                  endAdornment: endAdornment,
                  error: !!error
                }
              }}
              placeholder={placeholder ? placeholder : ''}
            />
            {error?.message && <FieldErrorComponent message={error.message} />}
          </>
        )}
      />
    </FormControl>
  );
};

export default TextBoxControl;