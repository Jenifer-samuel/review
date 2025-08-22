import { Link, useParams } from 'react-router-dom';
import { catalog } from '../data';
import { Quiz } from '../components/Quiz';
import { CodeRunner } from '../components/CodeRunner';

export function LessonPage() {
	const { courseId, lessonId } = useParams();
	const course = catalog.find((c) => c.id === courseId);
	const lesson = course?.lessons.find((l) => l.id === lessonId);
	if (!course || !lesson) {
		return <div style={{ padding: 24 }}>Lesson not found.</div>;
	}
	return (
		<div style={{ padding: 24, display: 'grid', gap: 16 }}>
			<p>
				<Link to={`/course/${course.id}`}>← Back to {course.title}</Link>
			</p>
			<h2>{lesson.title}</h2>
			<p>{lesson.description}</p>
			<video key={lesson.videoUrl} src={lesson.videoUrl} controls style={{ width: '100%', maxWidth: 900 }} />
			<div>
				<Quiz questions={lesson.quiz} />
			</div>
			{lesson.exercise && (
				<CodeRunner
					title={lesson.exercise.title}
					instructions={lesson.exercise.instructions}
					starterCode={lesson.exercise.starterCode}
					tests={lesson.exercise.tests}
				/>
			)}
		</div>
	);
}