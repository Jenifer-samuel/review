import { Link } from 'react-router-dom';
import { catalog } from '../data';

export function CoursesPage() {
	return (
		<div style={{ padding: 24 }}>
			<h1>Micro Learn</h1>
			<p>Short technical courses with bite-sized videos, quizzes, and code practice.</p>
			<ul>
				{catalog.map((course) => (
					<li key={course.id} style={{ marginBottom: 12 }}>
						<h3 style={{ margin: 0 }}>
							<Link to={`/course/${course.id}`}>{course.title}</Link>
						</h3>
						<p style={{ marginTop: 4 }}>{course.description}</p>
					</li>
				))}
			</ul>
		</div>
	);
}