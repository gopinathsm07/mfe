import { styled, Typography } from '@mui/material';
import * as React from 'react';

const TextWrap = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
  margin: '0.3rem 0 0',
  textAlign: 'left'
}));

export const FieldErrorComponent: React.FC<{ message: string }> = ({ message }) => {
  return <TextWrap>{message}</TextWrap>;
};
