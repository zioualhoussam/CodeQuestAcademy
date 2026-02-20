import React from 'react';
import {
  Typography,
  Box,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Slider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useGame } from '../context/GameContext';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useLocalStorage('notifications', true);
  const [soundEffects, setSoundEffects] = useLocalStorage('soundEffects', true);
  const [animations, setAnimations] = useLocalStorage('animations', true);
  const [difficulty, setDifficulty] = useLocalStorage('difficulty', 'intermediate');
  const [dailyGoal, setDailyGoal] = useLocalStorage('dailyGoal', 30);
  const [showResetDialog, setShowResetDialog] = React.useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);

  const { dispatch } = useGame();

  const handleSaveSettings = () => {
    alert('Settings saved successfully!');
  };

  const handleResetProgress = () => {
    dispatch({
      type: 'SET_USER',
      payload: {
        userId: 'user-1',
        username: 'student123',
        totalLessonsCompleted: 0,
        totalChallengesCompleted: 0,
        currentLevel: 1,
        experiencePoints: 0,
        achievements: [],
        completedLessons: [],
        completedChallenges: []
      }
    });
    setShowResetDialog(false);
    alert('Progress has been reset!');
  };

  const handleResetToDefaults = () => {
    setNotifications(true);
    setSoundEffects(true);
    setAnimations(true);
    setDifficulty('intermediate');
    setDailyGoal(30);
    alert('Settings reset to defaults!');
  };

  const handleDeleteAccount = () => {
    // In a real app, this would make API calls to delete the account
    alert('Account deletion requested. You will be logged out.');
    setShowDeleteDialog(false);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Settings
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Preferences
          </Typography>
          
          <FormControlLabel
            control={
              <Switch
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />
            }
            label="Enable Notifications"
            sx={{ mb: 2 }}
          />
          
          <FormControlLabel
            control={
              <Switch
                checked={soundEffects}
                onChange={(e) => setSoundEffects(e.target.checked)}
              />
            }
            label="Sound Effects"
            sx={{ mb: 2 }}
          />
          
          <FormControlLabel
            control={
              <Switch
                checked={animations}
                onChange={(e) => setAnimations(e.target.checked)}
              />
            }
            label="Animations"
            sx={{ mb: 2 }}
          />
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Learning Settings
          </Typography>
          
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Default Difficulty</InputLabel>
            <Select
              value={difficulty}
              label="Default Difficulty"
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <MenuItem value="beginner">Beginner</MenuItem>
              <MenuItem value="intermediate">Intermediate</MenuItem>
              <MenuItem value="advanced">Advanced</MenuItem>
            </Select>
          </FormControl>
          
          <Box sx={{ mb: 2 }}>
            <Typography gutterBottom>
              Daily Goal (minutes): {dailyGoal}
            </Typography>
            <Slider
              value={dailyGoal}
              onChange={(_, value) => setDailyGoal(value as number)}
              min={10}
              max={120}
              step={10}
              marks={[
                { value: 10, label: '10m' },
                { value: 30, label: '30m' },
                { value: 60, label: '1h' },
                { value: 120, label: '2h' }
              ]}
            />
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Account
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button variant="outlined" fullWidth>
              Export Progress Data
            </Button>
            <Button 
              variant="outlined" 
              color="warning" 
              fullWidth
              onClick={() => setShowResetDialog(true)}
            >
              Reset Progress
            </Button>
            <Divider />
            <Button 
              variant="outlined" 
              color="error" 
              fullWidth
              onClick={() => setShowDeleteDialog(true)}
            >
              Delete Account
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button variant="outlined" onClick={handleResetToDefaults}>
          Reset to Defaults
        </Button>
        <Button variant="contained" onClick={handleSaveSettings}>
          Save Settings
        </Button>
      </Box>

      {/* Reset Progress Dialog */}
      <Dialog open={showResetDialog} onClose={() => setShowResetDialog(false)}>
        <DialogTitle>Reset Progress</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to reset all your progress? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowResetDialog(false)}>Cancel</Button>
          <Button onClick={handleResetProgress} color="warning" variant="contained">
            Reset Progress
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Account Dialog */}
      <Dialog open={showDeleteDialog} onClose={() => setShowDeleteDialog(false)}>
        <DialogTitle>Delete Account</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete your account? This action is permanent and cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteAccount} color="error" variant="contained">
            Delete Account
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Settings;
