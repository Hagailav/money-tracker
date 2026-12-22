import { Snackbar, Alert, AlertColor } from '@mui/material';

interface SnackBarProps {
  opened: boolean;
  handleClose: () => void;
  message: string;
  severity?: AlertColor;
}

export const SnackBar = ({
  opened,
  handleClose,
  message,
  severity = 'success'
}: SnackBarProps) => (
  <Snackbar
    open={opened}
    onClose={handleClose}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'center'
    }}
    autoHideDuration={4000}
    sx={{ bottom: { xs: 'calc(96px + env(safe-area-inset-bottom))', md: 24 } }}
  >
    <Alert onClose={handleClose} severity={severity} variant='filled' sx={{ borderRadius: 3, width: '100%' }}>
      {message}
    </Alert>
  </Snackbar>
);