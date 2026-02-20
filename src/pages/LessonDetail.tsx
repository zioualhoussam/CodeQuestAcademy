import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  TextField,
  Alert,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import {
  ArrowBack,
  PlayArrow,
  CheckCircle,
  Help
} from '@mui/icons-material';
import { useGame } from '../context/GameContext';
import { mockLessons } from '../data/mockData';

const LessonDetail: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { state, completeChallenge } = useGame();
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [userCode, setUserCode] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const lesson = mockLessons.find(l => l.id === lessonId);

  if (!lesson) {
    return (
      <Box>
        <Typography variant="h4">Lesson not found</Typography>
        <Button onClick={() => navigate('/lessons')} sx={{ mt: 2 }}>
          Back to Lessons
        </Button>
      </Box>
    );
  }

  const currentChallenge = lesson.challenges[currentChallengeIndex];
  const isLessonCompleted = state.user.completedLessons.includes(lesson.id);
  const isChallengeCompleted = state.user.completedChallenges.includes(currentChallenge?.id || '');

  const handleRunCode = () => {
    // Simple validation - in a real app, this would execute the code
    if (userCode.trim() === currentChallenge.solution.trim()) {
      setFeedback({ type: 'success', message: 'Correct! Well done!' });
      if (!isChallengeCompleted) {
        completeChallenge(currentChallenge.id);
      }
      setTimeout(() => {
        if (currentChallengeIndex < lesson.challenges.length - 1) {
          setCurrentChallengeIndex(currentChallengeIndex + 1);
          setUserCode('');
          setShowHint(false);
          setFeedback({ type: null, message: '' });
        } else {
          // Lesson completed
          navigate('/dashboard');
        }
      }, 2000);
    } else {
      setFeedback({ type: 'error', message: 'Not quite right. Try again!' });
    }
  };

  const handleNextChallenge = () => {
    if (currentChallengeIndex < lesson.challenges.length - 1) {
      setCurrentChallengeIndex(currentChallengeIndex + 1);
      setUserCode('');
      setShowHint(false);
      setFeedback({ type: null, message: '' });
    }
  };

  const handlePreviousChallenge = () => {
    if (currentChallengeIndex > 0) {
      setCurrentChallengeIndex(currentChallengeIndex - 1);
      setUserCode('');
      setShowHint(false);
      setFeedback({ type: null, message: '' });
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/lessons')}
          sx={{ mr: 2 }}
        >
          Back to Lessons
        </Button>
        <Typography variant="h4" component="h1">
          {lesson.title}
        </Typography>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography variant="h6">{lesson.description}</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip
                label={lesson.difficulty}
                color={
                  lesson.difficulty === 'beginner' ? 'success' :
                  lesson.difficulty === 'intermediate' ? 'warning' : 'error'
                }
              />
              <Chip
                label={`${lesson.estimatedTime} min`}
                variant="outlined"
              />
              {isLessonCompleted && (
                <Chip
                  icon={<CheckCircle />}
                  label="Completed"
                  color="success"
                />
              )}
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Category: {lesson.category} • Challenge {currentChallengeIndex + 1} of {lesson.challenges.length}
          </Typography>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {currentChallenge.title}
          </Typography>
          <Typography variant="body1" paragraph>
            {currentChallenge.description}
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            <strong>Instructions:</strong> {currentChallenge.instructions}
          </Typography>

          {showHint && (
            <Alert severity="info" sx={{ mb: 2 }}>
              <strong>Hint:</strong> {currentChallenge.hint}
            </Alert>
          )}

          <TextField
            fullWidth
            multiline
            rows={6}
            label="Your Code"
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            placeholder={currentChallenge.starterCode}
            variant="outlined"
            sx={{ mb: 2, fontFamily: 'monospace' }}
          />

          {feedback.type && (
            <Alert 
              severity={feedback.type} 
              sx={{ mb: 2 }}
            >
              {feedback.message}
            </Alert>
          )}

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              startIcon={<PlayArrow />}
              onClick={handleRunCode}
              disabled={isChallengeCompleted}
            >
              {isChallengeCompleted ? 'Already Completed' : 'Run Code'}
            </Button>
            <Button
              variant="outlined"
              startIcon={<Help />}
              onClick={() => setShowHint(!showHint)}
            >
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Test Cases
          </Typography>
          <List>
            {currentChallenge.testCases.map((testCase, index) => (
              <React.Fragment key={index}>
                <ListItem>
                  <ListItemText
                    primary={`Input: ${testCase.input || 'N/A'}`}
                    secondary={`Expected Output: ${testCase.expectedOutput}`}
                  />
                </ListItem>
                {index < currentChallenge.testCases.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button
          onClick={handlePreviousChallenge}
          disabled={currentChallengeIndex === 0}
        >
          Previous Challenge
        </Button>
        <Button
          onClick={handleNextChallenge}
          disabled={currentChallengeIndex === lesson.challenges.length - 1}
        >
          Next Challenge
        </Button>
      </Box>
    </Box>
  );
};

export default LessonDetail;
