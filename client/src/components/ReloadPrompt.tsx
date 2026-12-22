import { Button, Snackbar, Alert } from '@mui/material';
import { useRegisterSW } from 'virtual:pwa-register/react';

const ReloadPrompt = () => {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  return (
    <Snackbar
      open={offlineReady || needRefresh}
      onClose={(_, reason) => reason !== 'clickaway' && close()}
      autoHideDuration={needRefresh ? null : 4000}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        severity='info'
        variant='filled'
        onClose={close}
        sx={{ borderRadius: 3, alignItems: 'center' }}
        action={needRefresh && (
          <Button color='inherit' size='small' onClick={() => updateServiceWorker(true)}>
            רענון
          </Button>
        )}
      >
        {needRefresh ? 'גרסה חדשה של האפליקציה זמינה' : 'האפליקציה מוכנה לעבודה גם ללא חיבור'}
      </Alert>
    </Snackbar>
  );
};

export default ReloadPrompt;
