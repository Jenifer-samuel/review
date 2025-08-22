import Editor from '@monaco-editor/react';
import { useState } from 'react';

function runUserCodeWithTests(userCode: string, tests: string[]): { passed: number; failed: number; messages: string[] } {
	const results: string[] = [];
	let passed = 0;
	let failed = 0;
	try {
		const moduleMap: Record<string, unknown> = {};
		// Create a function to simulate ESM-like export/import within a closure
		const runner = new Function('moduleMap', `
		  const exports = {};
		  const module = { exports };
		  ${userCode}
		  moduleMap['user'] = module.exports || exports;
		`);
		runner(moduleMap);
		for (const code of tests) {
			try {
				const testFn = new Function('require', code);
				testFn((name: string) => moduleMap[name]);
				passed++;
				results.push('✓ Test passed');
			} catch (err: any) {
				failed++;
				results.push(`✗ ${err?.message || String(err)}`);
			}
		}
	} catch (e: any) {
		failed = tests.length;
		results.push(`Runtime error: ${e?.message || String(e)}`);
	}
	return { passed, failed, messages: results };
}

type Props = {
	title: string;
	instructions: string;
	starterCode: string;
	tests: string[];
};

export function CodeRunner({ title, instructions, starterCode, tests }: Props) {
	const [code, setCode] = useState(starterCode);
	const [output, setOutput] = useState<string[]>([]);
	const [summary, setSummary] = useState<string>('');

	const handleRun = () => {
		const { passed, failed, messages } = runUserCodeWithTests(code, tests);
		setOutput(messages);
		setSummary(`${passed} passed, ${failed} failed`);
	};

	return (
		<div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
			<h4>{title}</h4>
			<p style={{ whiteSpace: 'pre-wrap' }}>{instructions}</p>
			<div style={{ height: 320, border: '1px solid #eee' }}>
				<Editor
					height="100%"
					defaultLanguage="javascript"
					value={code}
					onChange={(v) => setCode(v ?? '')}
					options={{ fontSize: 14, minimap: { enabled: false } }}
				/>
			</div>
			<button style={{ marginTop: 8 }} onClick={handleRun}>Run Tests</button>
			{summary && <div style={{ marginTop: 8 }}><strong>{summary}</strong></div>}
			<ul style={{ marginTop: 8 }}>
				{output.map((line, idx) => (
					<li key={idx}>{line}</li>
				))}
			</ul>
		</div>
	);
}