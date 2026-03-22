import React from "react";
import moment from "moment";
import { FormControl, FormLabel } from "@mui/material";
import type { TextFieldProps } from "@mui/material";
import type { Control } from "react-hook-form";
import { Controller } from "react-hook-form";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import type { DatePickerProps } from "@mui/x-date-pickers/DatePicker";
import { FieldErrorComponent } from "../error";

interface DatePickerControlProps extends Partial<DatePickerProps<any>> {
  label?: string;
  placeholder?: string;
  control: Control<any>;
  name: string;
  width?: number | string;
  disabled?: boolean;
  readOnly?: boolean;
  size?: TextFieldProps["size"];
}

const DatePickerControl: React.FC<DatePickerControlProps> = ({
  label,
  placeholder,
  control,
  name,
  width,
  disabled = false,
  readOnly = false,
  size = "small",
  ...props
}) => {
  return (
    <FormControl sx={{ width: width ?? "100%" }} fullWidth={!width}>
      {label && <FormLabel sx={{ mb: 1 }}>{label}</FormLabel>}

      <Controller
        name={name}
        control={control}
        defaultValue={null}
        render={({ field, fieldState }) => {
          const { error } = fieldState;

          return (
            <>
              <DatePicker
                {...props}
                value={field.value ? moment(field.value) : null}
                disabled={disabled}
                onChange={(date) =>
                  field.onChange(
                    date ? moment(date) : null
                  )
                }
                slotProps={{
                  textField: {
                    placeholder,
                    error: !!error,
                    size,
                    inputProps: { readOnly }
                  }
                }}
                enableAccessibleFieldDOMStructure={false}
              />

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

export default DatePickerControl;