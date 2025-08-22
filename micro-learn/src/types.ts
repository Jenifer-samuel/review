export type Choice = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: Choice[];
  correctChoiceId: string;
  explanation?: string;
};

export type CodeExercise = {
  id: string;
  title: string;
  instructions: string;
  starterCode: string;
  tests: string[]; // Each string is a JS test snippet to run against user code
  language: 'javascript';
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  quiz: QuizQuestion[];
  exercise?: CodeExercise;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  category: string; // e.g., Programming, DSA, Systems
  lessons: Lesson[];
};

export type Catalog = Course[];