import { IconButton, Tooltip } from '@mui/material';
import DarkModeRounded from '@mui/icons-material/DarkModeRounded';
import LightModeRounded from '@mui/icons-material/LightModeRounded';
import { useColorMode } from '../../../providers/ThemeProvider';

const ColorModeButton = () => {
  const { isDarkMode, toggleColorMode } = useColorMode();
  const label = isDarkMode ? 'מצב בהיר' : 'מצב כהה';

  return (
    <Tooltip title={label}>
      <IconButton onClick={toggleColorMode} aria-label={label}>
        {isDarkMode ? <LightModeRounded /> : <DarkModeRounded />}
      </IconButton>
    </Tooltip>
  );
};

export default ColorModeButton;
