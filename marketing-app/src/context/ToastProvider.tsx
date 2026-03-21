import { Alert, Snackbar } from '@mui/material';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { NotificationContext } from './NotificationContext';

type NotificationType = 'success' | 'error';

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [message, setMessage] = useState<string | null>(null);
  const [type, setType] = useState<NotificationType>('success');
  const [open, setOpen] = useState(false);

  const showSuccess = (msg: string) => {
    setMessage(msg);
    setType('success');
    setOpen(true);
  };

  const showError = (msg: string) => {
    setMessage(msg);
    setType('error');
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setMessage(null);
  };

  return (
    <NotificationContext.Provider value={{ showSuccess, showError }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity={type} sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
    </NotificationContext.Provider>
  );
};
