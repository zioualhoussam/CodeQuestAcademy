import React from 'react';
import {
  Typography,
  Box,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import {
  School,
  EmojiEvents,
  Star,
  CheckCircle,
  Timeline
} from '@mui/icons-material';
import { useGame } from '../context/GameContext';

const Dashboard: React.FC = () => {
  const { state } = useGame();

  const progressPercentage = Math.min((state.user.experiencePoints / 100) * 100, 100);
  const nextLevelXP = ((state.user.currentLevel + 1) * 100) - state.user.experiencePoints;

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3 }}>
        <Box>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Progress Overview
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Level {state.user.currentLevel}</Typography>
                  <Typography variant="body2">{nextLevelXP} XP to next level</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={progressPercentage}
                  sx={{ height: 10, borderRadius: 5 }}
                />
              </Box>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Chip
                  icon={<School />}
                  label={`${state.user.totalLessonsCompleted} Lessons`}
                  color="primary"
                />
                <Chip
                  icon={<CheckCircle />}
                  label={`${state.user.totalChallengesCompleted} Challenges`}
                  color="success"
                />
                <Chip
                  icon={<Star />}
                  label={`${state.user.experiencePoints} XP`}
                  color="secondary"
                />
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                <EmojiEvents sx={{ mr: 1 }} />
                Achievements
              </Typography>
              {state.user.achievements.length > 0 ? (
                <List>
                  {state.user.achievements.map((achievement) => (
                    <ListItem key={achievement.id}>
                      <ListItemIcon>
                        <Typography variant="h4">{achievement.icon}</Typography>
                      </ListItemIcon>
                      <ListItemText
                        primary={achievement.title}
                        secondary={achievement.description}
                      />
                      {achievement.unlockedAt && (
                        <Chip
                          label="Unlocked"
                          color="success"
                          size="small"
                        />
                      )}
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography color="text.secondary">
                  Complete challenges to unlock achievements!
                </Typography>
              )}
            </CardContent>
          </Card>
        </Box>

        <Box>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                <Timeline sx={{ mr: 1 }} />
                Statistics
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Current Level
                  </Typography>
                  <Typography variant="h4" color="primary">
                    {state.user.currentLevel}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Experience
                  </Typography>
                  <Typography variant="h4" color="secondary">
                    {state.user.experiencePoints}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Lessons Completed
                  </Typography>
                  <Typography variant="h4" color="success.main">
                    {state.user.totalLessonsCompleted}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Challenges Completed
                  </Typography>
                  <Typography variant="h4" color="warning.main">
                    {state.user.totalChallengesCompleted}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
