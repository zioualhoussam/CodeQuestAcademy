import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  BottomNavigation,
  BottomNavigationAction,
  Paper
} from '@mui/material';
import {
  Home,
  Dashboard,
  School,
  Person,
  Settings
} from '@mui/icons-material';

const Navigation: React.FC = () => {
  const location = useLocation();
  const [value, setValue] = React.useState(0);

  const navigationItems = React.useMemo(() => [
    { label: 'Home', icon: <Home />, path: '/' },
    { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
    { label: 'Lessons', icon: <School />, path: '/lessons' },
    { label: 'Profile', icon: <Person />, path: '/profile' },
    { label: 'Settings', icon: <Settings />, path: '/settings' }
  ], []);

  React.useEffect(() => {
    const currentIndex = navigationItems.findIndex(item => item.path === location.pathname);
    if (currentIndex !== -1) {
      setValue(currentIndex);
    }
  }, [location.pathname, navigationItems]);

  return (
    <Paper
      sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }}
      elevation={3}
    >
      <BottomNavigation
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
        sx={{ bgcolor: 'background.paper' }}
      >
        {navigationItems.map((item, index) => (
          <BottomNavigationAction
            key={item.path}
            component={Link}
            to={item.path}
            label={item.label}
            icon={item.icon}
            sx={{
              color: location.pathname === item.path ? 'primary.main' : 'inherit',
              '&.Mui-selected': {
                color: 'primary.main'
              }
            }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default Navigation;
