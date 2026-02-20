export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  estimatedTime: number;
  challenges: Challenge[];
  completed: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  instructions: string;
  starterCode: string;
  solution: string;
  hint: string;
  testCases: TestCase[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

export interface UserProgress {
  userId: string;
  username: string;
  totalLessonsCompleted: number;
  totalChallengesCompleted: number;
  currentLevel: number;
  experiencePoints: number;
  achievements: Achievement[];
  completedLessons: string[];
  completedChallenges: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
}

export const mockLessons: Lesson[] = [
  {
    id: '1',
    title: 'Introduction to Variables',
    description: 'Learn the basics of variables in JavaScript',
    difficulty: 'beginner',
    category: 'JavaScript Fundamentals',
    estimatedTime: 15,
    completed: false,
    challenges: [
      {
        id: '1-1',
        title: 'Declare Your First Variable',
        description: 'Create a variable and assign it a value',
        instructions: 'Declare a variable called `name` and assign it your name as a string.',
        starterCode: '// Declare your variable here\n',
        solution: 'const name = "Your Name";',
        hint: 'Use the `const` keyword to declare a variable that won\'t change.',
        testCases: [
          {
            input: '',
            expectedOutput: 'name should be a string',
            description: 'Variable should be declared'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Functions in JavaScript',
    description: 'Understand how to create and use functions',
    difficulty: 'beginner',
    category: 'JavaScript Fundamentals',
    estimatedTime: 20,
    completed: false,
    challenges: [
      {
        id: '2-1',
        title: 'Create a Simple Function',
        description: 'Write a function that returns a greeting',
        instructions: 'Create a function called `greet` that takes a name parameter and returns "Hello, name!"',
        starterCode: '// Write your function here\n',
        solution: 'function greet(name) {\n  return "Hello, " + name + "!";\n}',
        hint: 'Functions are declared with the `function` keyword and can take parameters.',
        testCases: [
          {
            input: 'greet("Alice")',
            expectedOutput: 'Hello, Alice!',
            description: 'Function should return correct greeting'
          }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'React Components Basics',
    description: 'Learn the fundamentals of React components',
    difficulty: 'intermediate',
    category: 'React',
    estimatedTime: 25,
    completed: false,
    challenges: [
      {
        id: '3-1',
        title: 'Create a Simple Component',
        description: 'Build your first React component',
        instructions: 'Create a functional component called `Welcome` that displays a welcome message.',
        starterCode: '// Create your React component here\n',
        solution: 'function Welcome() {\n  return <h1>Welcome to React!</h1>;\n}',
        hint: 'React functional components return JSX elements.',
        testCases: [
          {
            input: '',
            expectedOutput: 'Component should render h1 element',
            description: 'Component should render correctly'
          }
        ]
      }
    ]
  }
];

export const mockUserProgress: UserProgress = {
  userId: 'user-1',
  username: 'student123',
  totalLessonsCompleted: 0,
  totalChallengesCompleted: 0,
  currentLevel: 1,
  experiencePoints: 0,
  achievements: [
    {
      id: 'first-steps',
      title: 'First Steps',
      description: 'Complete your first challenge',
      icon: '🎯'
    },
    {
      id: 'quick-learner',
      title: 'Quick Learner',
      description: 'Complete 5 challenges',
      icon: '⚡'
    }
  ],
  completedLessons: [],
  completedChallenges: []
};

export const categories = [
  'JavaScript Fundamentals',
  'React',
  'HTML & CSS',
  'Problem Solving',
  'Data Structures'
];
