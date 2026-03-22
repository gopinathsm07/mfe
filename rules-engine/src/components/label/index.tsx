import { FormLabel } from '@mui/material';
import type { SxProps } from '@mui/material';
import React from 'react';

interface LabeledFieldProps {
  label: string;
  required?: boolean;
  sx?: SxProps;
}

const LabelControl: React.FC<LabeledFieldProps> = ({ label, required = false, sx }) => (
  <FormLabel sx={{ mb: 1, ...sx }}>
    {label}
    {required && <span style={{ color: 'var(--clr-error)', marginLeft: 4 }}>*</span>}
  </FormLabel>
);

export default LabelControl;
