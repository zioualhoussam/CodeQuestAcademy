import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  LinearProgress
} from '@mui/material';
import { motion } from 'framer-motion';
import { Lesson } from '../data/mockData';
import { useGame } from '../context/GameContext';

interface LessonCardProps {
  lesson: Lesson;
  onStartLesson: (lesson: Lesson) => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onStartLesson }) => {
  const { state } = useGame();
  const isCompleted = state.user.completedLessons.includes(lesson.id);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'success';
      case 'intermediate':
        return 'warning';
      case 'advanced':
        return 'error';
      default:
        return 'default';
    }
  };

  const getProgress = () => {
    const completedChallenges = lesson.challenges.filter(challenge =>
      state.user.completedChallenges.includes(challenge.id)
    ).length;
    return (completedChallenges / lesson.challenges.length) * 100;
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'visible'
        }}
      >
        {isCompleted && (
          <Box
            sx={{
              position: 'absolute',
              top: -10,
              right: -10,
              bgcolor: 'success.main',
              color: 'white',
              borderRadius: '50%',
              width: 40,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              zIndex: 1
            }}
          >
            ✓
          </Box>
        )}
        
        <CardContent sx={{ flexGrow: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography variant="h6" component="h2" gutterBottom>
              {lesson.title}
            </Typography>
            <Chip
              label={lesson.difficulty}
              color={getDifficultyColor(lesson.difficulty) as any}
              size="small"
            />
          </Box>
          
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {lesson.description}
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="text.secondary">
              Category: {lesson.category}
            </Typography>
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="text.secondary">
              ⏱️ {lesson.estimatedTime} minutes • 📝 {lesson.challenges.length} challenges
            </Typography>
          </Box>
          
          {getProgress() > 0 && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="caption" color="text.secondary">
                Progress
              </Typography>
              <LinearProgress
                variant="determinate"
                value={getProgress()}
                sx={{ mt: 1 }}
              />
            </Box>
          )}
        </CardContent>
        
        <CardActions>
          <Button
            size="small"
            variant={isCompleted ? "outlined" : "contained"}
            onClick={() => onStartLesson(lesson)}
            fullWidth
          >
            {isCompleted ? 'Review' : 'Start Lesson'}
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );
};

export default LessonCard;
