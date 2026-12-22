import { Button, Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Grid
      container
      direction='column'
      sx={{
        alignItems: 'center',
        justifyContent: 'space-around'
      }}
    >
      <Typography sx={{ fontSize: { xs: '120px', md: '216px' }, fontWeight: 700 }} color='primary'>
        404
      </Typography>
      <Typography variant='h5' textAlign='center' sx={{ mb: 3 }}>
        {' אופס! הדף שביקשת אינו נמצא, אנא חזור לדף הבית ונסה שנית  '}
      </Typography>
      <Button variant='contained' onClick={() => navigate('/')}>
        לדף הבית
      </Button>
    </Grid>
  );
};

export default NotFound;