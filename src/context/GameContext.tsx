import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { UserProgress, Lesson, Challenge, Achievement } from '../data/mockData';

interface GameState {
  user: UserProgress;
  currentLesson: Lesson | null;
  currentChallenge: Challenge | null;
  isLoading: boolean;
  error: string | null;
}

type GameAction =
  | { type: 'SET_USER'; payload: UserProgress }
  | { type: 'SET_CURRENT_LESSON'; payload: Lesson | null }
  | { type: 'SET_CURRENT_CHALLENGE'; payload: Challenge | null }
  | { type: 'COMPLETE_CHALLENGE'; payload: string }
  | { type: 'COMPLETE_LESSON'; payload: string }
  | { type: 'ADD_ACHIEVEMENT'; payload: Achievement }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ADD_EXPERIENCE'; payload: number };

const initialState: GameState = {
  user: {
    userId: 'user-1',
    username: 'student123',
    totalLessonsCompleted: 0,
    totalChallengesCompleted: 0,
    currentLevel: 1,
    experiencePoints: 0,
    achievements: [],
    completedLessons: [],
    completedChallenges: []
  },
  currentLesson: null,
  currentChallenge: null,
  isLoading: false,
  error: null
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'SET_CURRENT_LESSON':
      return { ...state, currentLesson: action.payload };
    
    case 'SET_CURRENT_CHALLENGE':
      return { ...state, currentChallenge: action.payload };
    
    case 'COMPLETE_CHALLENGE':
      const newCompletedChallenges = [...state.user.completedChallenges, action.payload];
      const newChallengeCount = state.user.totalChallengesCompleted + 1;
      return {
        ...state,
        user: {
          ...state.user,
          completedChallenges: newCompletedChallenges,
          totalChallengesCompleted: newChallengeCount
        }
      };
    
    case 'COMPLETE_LESSON':
      const newCompletedLessons = [...state.user.completedLessons, action.payload];
      const newLessonCount = state.user.totalLessonsCompleted + 1;
      return {
        ...state,
        user: {
          ...state.user,
          completedLessons: newCompletedLessons,
          totalLessonsCompleted: newLessonCount
        }
      };
    
    case 'ADD_ACHIEVEMENT':
      const existingAchievement = state.user.achievements.find(a => a.id === action.payload.id);
      if (existingAchievement) return state;
      
      return {
        ...state,
        user: {
          ...state.user,
          achievements: [...state.user.achievements, { ...action.payload, unlockedAt: new Date() }]
        }
      };
    
    case 'ADD_EXPERIENCE':
      const newExp = state.user.experiencePoints + action.payload;
      const newLevel = Math.floor(newExp / 100) + 1;
      return {
        ...state,
        user: {
          ...state.user,
          experiencePoints: newExp,
          currentLevel: newLevel
        }
      };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    default:
      return state;
  }
};

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  completeChallenge: (challengeId: string) => void;
  completeLesson: (lessonId: string) => void;
  addExperience: (points: number) => void;
  setCurrentLesson: (lesson: Lesson | null) => void;
  setCurrentChallenge: (challenge: Challenge | null) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const completeChallenge = (challengeId: string) => {
    dispatch({ type: 'COMPLETE_CHALLENGE', payload: challengeId });
    addExperience(10);
    
    // Check for achievements
    if (state.user.totalChallengesCompleted + 1 === 1) {
      dispatch({
        type: 'ADD_ACHIEVEMENT',
        payload: {
          id: 'first-steps',
          title: 'First Steps',
          description: 'Complete your first challenge',
          icon: '🎯'
        }
      });
    }
    
    if (state.user.totalChallengesCompleted + 1 === 5) {
      dispatch({
        type: 'ADD_ACHIEVEMENT',
        payload: {
          id: 'quick-learner',
          title: 'Quick Learner',
          description: 'Complete 5 challenges',
          icon: '⚡'
        }
      });
    }
  };

  const completeLesson = (lessonId: string) => {
    dispatch({ type: 'COMPLETE_LESSON', payload: lessonId });
    addExperience(50);
  };

  const addExperience = (points: number) => {
    dispatch({ type: 'ADD_EXPERIENCE', payload: points });
  };

  const setCurrentLesson = (lesson: Lesson | null) => {
    dispatch({ type: 'SET_CURRENT_LESSON', payload: lesson });
  };

  const setCurrentChallenge = (challenge: Challenge | null) => {
    dispatch({ type: 'SET_CURRENT_CHALLENGE', payload: challenge });
  };

  return (
    <GameContext.Provider
      value={{
        state,
        dispatch,
        completeChallenge,
        completeLesson,
        addExperience,
        setCurrentLesson,
        setCurrentChallenge
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
