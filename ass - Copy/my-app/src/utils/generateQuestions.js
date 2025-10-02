// utils/generateQuestions.js

export const questions = [
  {
    level: 'Easy',
    text: 'Which statement is true about state and props in React?',
    options: [
      'State is immutable, props are mutable',
      'Props are passed from parent, state is managed within component',
      'Both state and props are immutable',
      'Props are private, state is public'
    ],
    correctAnswer: 'Props are passed from parent, state is managed within component'
  },
  {
    level: 'Easy',
    text: 'What is the key difference between let and var in JavaScript?',
    options: [
      'let is function-scoped, var is block-scoped',
      'let is block-scoped, var is function-scoped',
      'Both are block-scoped',
      'Both are function-scoped'
    ],
    correctAnswer: 'let is block-scoped, var is function-scoped'
  },
  {
    level: 'Medium',
    text: 'Which best describes Redux data flow?',
    options: [
      'View → Store → Action → Reducer',
      'Action → Reducer → Store → View',
      'Reducer → Store → Action → View',
      'Store → Action → View → Reducer'
    ],
    correctAnswer: 'Action → Reducer → Store → View'
  },
  {
    level: 'Medium',
    text: 'Which of the following is true about SQL vs NoSQL?',
    options: [
      'SQL databases are schema-less, NoSQL has strict schema',
      'SQL is best for structured data, NoSQL is better for unstructured data',
      'Both SQL and NoSQL are relational',
      'SQL databases are faster than NoSQL in all cases'
    ],
    correctAnswer: 'SQL is best for structured data, NoSQL is better for unstructured data'
  },
  {
    level: 'Hard',
    text: 'Which of the following is NOT a recommended React performance optimization?',
    options: [
      'Using React.memo to prevent unnecessary re-renders',
      'Lazy loading components',
      'Minimizing state in parent components',
      'Using setInterval for re-rendering frequently'
    ],
    correctAnswer: 'Using setInterval for re-rendering frequently'
  },
  {
    level: 'Hard',
    text: 'Which is a common way to handle authentication in a full-stack app?',
    options: [
      'Storing passwords directly in localStorage',
      'Using JWT tokens stored in HttpOnly cookies',
      'Hardcoding user credentials in frontend',
      'Exposing database credentials in client code'
    ],
    correctAnswer: 'Using JWT tokens stored in HttpOnly cookies'
  }
];

export const getTimerForLevel = (level) => {
  if (level === 'Easy') return 20;
  if (level === 'Medium') return 60;
  if (level === 'Hard') return 120;
  return 30;
};
