import * as React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Button,
    Divider,
    Box,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

type BaseDialogProps = {
    open: boolean;
    title: string;
    onClose: () => void;
    onConfirm?: () => void;

    confirmText?: string;
    cancelText?: string;
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg';
    fullWidth?: boolean;

    /** 🔒 Prevent accidental close */
    disableBackdropClick?: boolean;
    disableEscapeKeyDown?: boolean;

    children: React.ReactNode;
};

function BaseDialog({
    open,
    title,
    onClose,
    onConfirm,
    confirmText = 'Save',
    cancelText = 'Cancel',
    maxWidth = 'sm',
    fullWidth = true,

    disableBackdropClick = true,
    disableEscapeKeyDown = true,

    children,
}: BaseDialogProps) {
    return (
        <Dialog
            open={open}
            fullWidth={fullWidth}
            maxWidth={maxWidth}
            disableEscapeKeyDown={disableEscapeKeyDown}
            onClose={(_event, reason) => {
                if (disableBackdropClick && reason === 'backdropClick') return;
                onClose();
            }}
        >
            {/* ===== Header ===== */}
            <DialogTitle sx={{ p: 2 }}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                    {title}
                    <IconButton size="small" onClick={onClose}>
                        <CloseIcon fontSize="small" />
                    </IconButton>
                </Box>
            </DialogTitle>

            <Divider />

            {/* ===== Content ===== */}
            <DialogContent sx={{ p: 2 }}>
                {children}
            </DialogContent>

            <Divider />

            {/* ===== Actions ===== */}
            <DialogActions sx={{ p: 2 }}>
                <Button size="small" onClick={onClose}>
                    {cancelText}
                </Button>

                {onConfirm && (
                    <Button
                        size="small"
                        variant="contained"
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}

export default BaseDialog;