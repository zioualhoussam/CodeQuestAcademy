import React from 'react';
import {
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { mockLessons } from '../data/mockData';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useGame();

  const featuredLessons = mockLessons.slice(0, 3);

  return (
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2
          }}
        >
          Welcome to CodeQuest Academy
        </Typography>
        
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
          Master programming through interactive challenges and gamified learning
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 4 }}>
          <Chip
            label={`Level ${state.user.currentLevel}`}
            color="primary"
            sx={{ fontSize: '1.1rem', py: 1, px: 2 }}
          />
          <Chip
            label={`${state.user.experiencePoints} XP`}
            color="secondary"
            sx={{ fontSize: '1.1rem', py: 1, px: 2 }}
          />
          <Chip
            label={`${state.user.totalChallengesCompleted} Challenges`}
            sx={{ fontSize: '1.1rem', py: 1, px: 2 }}
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/lessons')}
            sx={{ px: 4, py: 1.5 }}
          >
            Start Learning
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/dashboard')}
            sx={{ px: 4, py: 1.5 }}
          >
            View Progress
          </Button>
        </Box>
      </Box>

      <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3 }}>
        Featured Lessons
      </Typography>

      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, 
        gap: 3 
      }}>
        {featuredLessons.map((lesson) => (
          <Card 
            key={lesson.id} 
            sx={{ 
              height: '100%', 
              cursor: 'pointer',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)'
              }
            }}
          >
            <CardContent>
              <Typography variant="h6" component="h3" gutterBottom>
                {lesson.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {lesson.description}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                <Chip
                  label={lesson.difficulty}
                  size="small"
                  color={
                    lesson.difficulty === 'beginner' ? 'success' :
                    lesson.difficulty === 'intermediate' ? 'warning' : 'error'
                  }
                />
                <Chip
                  label={`${lesson.estimatedTime} min`}
                  size="small"
                  variant="outlined"
                />
              </Box>
              <Button
                variant="contained"
                size="small"
                onClick={() => navigate('/lessons')}
              >
                Start Lesson
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Card sx={{ bgcolor: 'primary.main', color: 'white', mt: 6 }}>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h5" gutterBottom>
            🏆 Ready to level up your skills?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Join thousands of learners mastering programming concepts
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/dashboard')}
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'grey.100'
              }
            }}
          >
            View Your Progress
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Home;
