import { createBrowserRouter } from 'react-router-dom';
import { CoursesPage } from './routes/CoursesPage';
import { CoursePage } from './routes/CoursePage';
import { LessonPage } from './routes/LessonPage';

export const router = createBrowserRouter([
	{ path: '/', element: <CoursesPage /> },
	{ path: '/course/:courseId', element: <CoursePage /> },
	{ path: '/course/:courseId/lesson/:lessonId', element: <LessonPage /> },
]);