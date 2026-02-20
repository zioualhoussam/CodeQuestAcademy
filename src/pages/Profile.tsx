import React, { useState } from 'react';
import {
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';
import {
  Person,
  Email,
  School,
  EmojiEvents,
  Timeline,
  Edit
} from '@mui/icons-material';
import { useGame } from '../context/GameContext';

const Profile: React.FC = () => {
  const { state, dispatch } = useGame();
  const [username, setUsername] = useState(state.user.username);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleSaveProfile = () => {
    dispatch({
      type: 'SET_USER',
      payload: {
        ...state.user,
        username: username
      }
    });
    setShowEditDialog(false);
  };

  const handleExportProgress = () => {
    const progressData = {
      user: state.user,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    const dataStr = JSON.stringify(progressData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `codequest-progress-${Date.now()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Profile
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: 3 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center' }}>
            <Avatar
              sx={{ 
                width: 80, 
                height: 80, 
                mx: 'auto', 
                mb: 2,
                bgcolor: 'primary.main',
                fontSize: '2rem'
              }}
            >
              {state.user.username.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="h6" gutterBottom>
              {state.user.username}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Student ID: {state.user.userId}
            </Typography>
            <Button
              variant="outlined"
              startIcon={<Edit />}
              onClick={() => {
                setUsername(state.user.username);
                setShowEditDialog(true);
              }}
              sx={{ mt: 2 }}
            >
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        <Box>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Account Information
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Person />
                  </ListItemIcon>
                  <ListItemText
                    primary="Username"
                    secondary={state.user.username}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Email />
                  </ListItemIcon>
                  <ListItemText
                    primary="Email"
                    secondary={`${state.user.username}@example.com`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <School />
                  </ListItemIcon>
                  <ListItemText
                    primary="Member Since"
                    secondary="January 2024"
                  />
                </ListItem>
              </List>
              <Button
                variant="outlined"
                onClick={handleExportProgress}
                sx={{ mt: 2 }}
              >
                Export Progress Data
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Learning Progress
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                <Chip
                  icon={<Timeline />}
                  label={`Level ${state.user.currentLevel}`}
                  color="primary"
                />
                <Chip
                  icon={<School />}
                  label={`${state.user.totalLessonsCompleted} Lessons`}
                  color="success"
                />
                <Chip
                  icon={<EmojiEvents />}
                  label={`${state.user.achievements.length} Achievements`}
                  color="secondary"
                />
              </Box>
              
              <Typography variant="body2" color="text.secondary">
                Total Experience Points: {state.user.experiencePoints} XP
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Edit Profile Dialog */}
      <Dialog open={showEditDialog} onClose={() => setShowEditDialog(false)}>
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Username"
            fullWidth
            variant="outlined"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowEditDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveProfile} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Profile;
