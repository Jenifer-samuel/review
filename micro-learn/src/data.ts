import type { Catalog } from './types';

export const catalog: Catalog = [
	{
		id: 'js-fundamentals',
		title: 'JavaScript Fundamentals',
		description: 'Learn JS one concept per short video with quizzes and coding.',
		category: 'Programming',
		lessons: [
			{
				id: 'variables',
				title: 'Variables and Types',
				description: 'let vs const, primitive types',
				videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
				quiz: [
					{
						id: 'q1',
						prompt: 'Which keyword creates a block-scoped variable?',
						choices: [
							{ id: 'a', text: 'var' },
							{ id: 'b', text: 'let' },
							{ id: 'c', text: 'function' },
						],
						correctChoiceId: 'b',
						explanation: '`let` and `const` are block-scoped; `var` is function-scoped.'
					},
					{
						id: 'q2',
						prompt: 'What is typeof null?',
						choices: [
							{ id: 'a', text: 'null' },
							{ id: 'b', text: 'object' },
							{ id: 'c', text: 'undefined' },
						],
						correctChoiceId: 'b',
						explanation: 'This is a historical bug in JS (typeof null === "object").'
					}
				],
				exercise: {
					id: 'sum-array',
					title: 'Sum an array',
					instructions: 'Write a function sum(arr) that returns the sum of numbers in arr.',
					starterCode: 'export function sum(arr) {\n  // your code here\n}\n',
					tests: [
						"import { sum } from 'user'; if (sum([1,2,3]) !== 6) throw new Error('sum([1,2,3]) should be 6');",
						"import { sum } from 'user'; if (sum([]) !== 0) throw new Error('sum([]) should be 0');",
						"import { sum } from 'user'; if (sum([-1,1,5]) !== 5) throw new Error('sum([-1,1,5]) should be 5');",
					],
					language: 'javascript'
				}
			},
			{
				id: 'functions',
				title: 'Functions',
				description: 'declarations, expressions, arrow functions',
				videoUrl: 'https://www.w3schools.com/html/movie.mp4',
				quiz: [
					{
						id: 'q1',
						prompt: 'Which defines an arrow function?',
						choices: [
							{ id: 'a', text: 'function() {}' },
							{ id: 'b', text: '() => {}' },
							{ id: 'c', text: 'def func()' },
						],
						correctChoiceId: 'b'
					}
				]
			}
		]
	},
	{
		id: 'dsa-basics',
		title: 'DSA Basics',
		description: 'Short lessons on data structures and algorithms.',
		category: 'DSA',
		lessons: [
			{
				id: 'arrays',
				title: 'Arrays',
				description: 'Indexing and iteration',
				videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
				quiz: [
					{
						id: 'q1',
						prompt: 'What is the index of the first element?',
						choices: [
							{ id: 'a', text: '0' },
							{ id: 'b', text: '1' },
							{ id: 'c', text: '-1' },
						],
						correctChoiceId: 'a'
					}
				]
			}
		]
	}
];