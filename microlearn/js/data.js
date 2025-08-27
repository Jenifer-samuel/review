// Basic in-memory catalog. Replace with API later.
const microlearnCatalog = {
  courses: [
    {
      id: 'js-essentials',
      title: 'JavaScript Essentials',
      description: 'Fundamentals of JS in micro-lessons',
      category: 'Programming',
      level: 'Beginner',
      thumbnail: '',
      lessons: [
        {
          id: 'variables',
          title: 'Variables and Types',
          minutes: 2,
          videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          description: 'Understand let/const, primitives, and dynamic typing.',
          quiz: [
            {
              id: 'q1',
              type: 'single',
              prompt: 'Which declares a block-scoped variable?',
              options: ['var', 'let', 'function', 'class'],
              answerIndex: 1,
              explain: 'let (and const) are block-scoped, var is function-scoped.'
            },
            {
              id: 'q2',
              type: 'single',
              prompt: 'const variables can be:',
              options: [
                'Reassigned',
                'Declared without initialization',
                'Objects whose properties can change',
                'Function-scoped'
              ],
              answerIndex: 2,
              explain: 'Binding is immutable, but object contents can change.'
            }
          ],
          starterCode: `// Return the sum of a and b\nfunction add(a, b){\n  // your code\n}\n\nconsole.log(add(2,3)) // -> 5`,
          solution: `function add(a,b){return a+b}`,
          tests: [
            { input: [2,3], output: 5 },
            { input: [0,0], output: 0 },
            { input: [-2,5], output: 3 }
          ]
        },
        {
          id: 'control-flow',
          title: 'Control Flow Basics',
          minutes: 3,
          videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          description: 'if/else and loops in practice.',
          quiz: [
            {
              id: 'q1', type: 'single',
              prompt: 'Which loop is best for iterating arrays with index?',
              options: ['for/of', 'forEach', 'classic for', 'while'],
              answerIndex: 2,
              explain: 'classic for gives index control and performance.'
            }
          ],
          starterCode: `// Return sum of array numbers\nfunction sum(arr){\n  // your code\n}\nconsole.log(sum([1,2,3])) // 6`,
          solution: `function sum(arr){let s=0; for(let i=0;i<arr.length;i++){s+=arr[i]} return s}`,
          tests: [
            { input: [[1,2,3]], output: 6 },
            { input: [[0]], output: 0 }
          ]
        }
      ]
    },
    {
      id: 'dsa',
      title: 'Data Structures & Algorithms',
      description: 'Core concepts with bite-sized explanations',
      category: 'DSA',
      level: 'Intermediate',
      thumbnail: '',
      lessons: [
        {
          id: 'big-o',
          title: 'Big-O Notation',
          minutes: 2,
          videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          description: 'Time and space complexity basics.',
          quiz: [
            { id: 'q1', type: 'single', prompt: 'Binary search complexity?', options: ['O(n)', 'O(log n)', 'O(1)'], answerIndex: 1, explain: 'Halves search space each step.' }
          ],
          starterCode: `// Implement binary search index or -1\nfunction bsearch(arr, target){\n  // your code\n}`,
          solution: `function bsearch(a,t){let l=0,r=a.length-1;while(l<=r){const m=(l+r>>1);if(a[m]===t)return m; if(a[m]<t)l=m+1; else r=m-1}return -1}`,
          tests: [ { input: [[1,3,5,7],5], output: 2 }, { input: [[1,2,3],4], output: -1 } ]
        }
      ]
    },
    {
      id: 'industry4',
      title: 'Industry 4.0 Essentials',
      description: 'IoT, AI, cloud and automation overview',
      category: 'Industry 4.0',
      level: 'Overview',
      thumbnail: '',
      lessons: [
        {
          id: 'iot-intro',
          title: 'What is IoT?',
          minutes: 2,
          videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
          description: 'Edge devices, sensors, and connectivity primer.',
          quiz: [
            { id: 'q1', type: 'single', prompt: 'An IoT device is…', options: ['Any smartphone', 'A sensor-enabled device connected to a network', 'A desktop PC'], answerIndex: 1, explain: 'IoT devices sense/actuate and connect.' }
          ],
          starterCode: `// No coding for this lesson`,
          solution: ``,
          tests: []
        }
      ]
    }
  ]
};

function getCourseById(courseId){
  return microlearnCatalog.courses.find(c=>c.id===courseId);
}
function getLesson(courseId, lessonId){
  const course = getCourseById(courseId);
  if(!course) return null;
  return course.lessons.find(l=>l.id===lessonId) || null;
}

// Simple persistence for progress
const storage = {
  get(key, fallback){
    try{ return JSON.parse(localStorage.getItem(key)) ?? fallback }catch{ return fallback }
  },
  set(key, value){ localStorage.setItem(key, JSON.stringify(value)) }
};

function getProgress(){ return storage.get('ml_progress', {}) }
function setProgress(p){ storage.set('ml_progress', p) }
