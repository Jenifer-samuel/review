import { useMemo, useState } from 'react';
import type { QuizQuestion } from '../types';

type Props = {
	questions: QuizQuestion[];
};

export function Quiz({ questions }: Props) {
	const [currentIdx, setCurrentIdx] = useState(0);
	const [selected, setSelected] = useState<Record<string, string>>({});
	const [submitted, setSubmitted] = useState(false);
	const total = questions.length;
	const current = questions[currentIdx];
	const score = useMemo(() => {
		return questions.reduce((acc, q) => (selected[q.id] === q.correctChoiceId ? acc + 1 : acc), 0);
	}, [questions, selected]);

	if (total === 0) return <div>No quiz questions.</div>;

	return (
		<div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
			<h4>Quiz</h4>
			<p>
				Question {currentIdx + 1} of {total}
			</p>
			<div style={{ marginBottom: 8 }}>{current.prompt}</div>
			<div>
				{current.choices.map((choice) => (
					<label key={choice.id} style={{ display: 'block', marginBottom: 6 }}>
						<input
							type="radio"
							name={current.id}
							checked={selected[current.id] === choice.id}
							onChange={() => setSelected({ ...selected, [current.id]: choice.id })}
						/>
						<span style={{ marginLeft: 8 }}>{choice.text}</span>
					</label>
				))}
			</div>
			<div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
				<button disabled={currentIdx === 0} onClick={() => setCurrentIdx((v) => v - 1)}>
					Prev
				</button>
				{currentIdx < total - 1 ? (
					<button onClick={() => setCurrentIdx((v) => v + 1)}>Next</button>
				) : (
					<button onClick={() => setSubmitted(true)}>Submit</button>
				)}
			</div>
			{submitted && (
				<div style={{ marginTop: 12 }}>
					<strong>Score: {score} / {total}</strong>
					{questions.map((q) => (
						<div key={q.id} style={{ marginTop: 8 }}>
							<div style={{ fontWeight: 'bold' }}>{q.prompt}</div>
							<div>Correct answer: {q.choices.find((c) => c.id === q.correctChoiceId)?.text}</div>
							{q.explanation && <div>Why: {q.explanation}</div>}
						</div>
					))}
				</div>
			)}
		</div>
	);
}