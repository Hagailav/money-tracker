import { IconButton, Tooltip } from '@mui/material';
import LogoutRounded from '@mui/icons-material/LogoutRounded';
import { useNavigate } from 'react-router-dom';
import EventBus from '../../common/EventBus';

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    EventBus.dispatch('logout');
    navigate('/');
  };

  return (
    <Tooltip title='התנתקות'>
      <IconButton onClick={handleLogout} aria-label='התנתקות'>
        <LogoutRounded />
      </IconButton>
    </Tooltip>
  );
};

export default LogoutButton;
