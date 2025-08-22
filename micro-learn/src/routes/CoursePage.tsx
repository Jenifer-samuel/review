import { Link, useParams } from 'react-router-dom';
import { catalog } from '../data';

export function CoursePage() {
	const { courseId } = useParams();
	const course = catalog.find((c) => c.id === courseId);
	if (!course) {
		return <div style={{ padding: 24 }}>Course not found.</div>;
	}
	return (
		<div style={{ padding: 24 }}>
			<h2>{course.title}</h2>
			<p>{course.description}</p>
			<h3>Lessons</h3>
			<ol>
				{course.lessons.map((lesson) => (
					<li key={lesson.id} style={{ marginBottom: 8 }}>
						<Link to={`/course/${course.id}/lesson/${lesson.id}`}>{lesson.title}</Link>
					</li>
				))}
			</ol>
			<p>
				<Link to="/">← Back to courses</Link>
			</p>
		</div>
	);
}