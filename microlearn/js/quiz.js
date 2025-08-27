// Quiz engine: render MCQ and handle scoring
function renderSidebar(course, currentLessonId){
  const sidebar = document.getElementById('lessonSidebar');
  if(!sidebar) return;
  sidebar.innerHTML = '';
  course.lessons.forEach(lesson =>{
    const a = document.createElement('a');
    a.className = `item ${lesson.id===currentLessonId ? 'active':''}`;
    a.href = `/workspace/microlearn/lesson.html?course=${course.id}&lesson=${lesson.id}`;
    a.innerHTML = `<div>▶</div><div>${lesson.title}<div class="muted">${lesson.minutes} min</div></div>`;
    sidebar.appendChild(a);
  })
}

function renderLesson(){
  const params = new URLSearchParams(location.search);
  const courseId = params.get('course');
  const lessonId = params.get('lesson');
  const course = getCourseById(courseId);
  const lesson = getLesson(courseId, lessonId) || (course?.lessons?.[0]);
  if(!course || !lesson){
    document.body.innerHTML = '<div class="container" style="padding:40px">Lesson not found</div>';
    return;
  }

  renderSidebar(course, lesson.id);
  document.getElementById('lessonTitle').textContent = lesson.title;
  document.getElementById('lessonDescription').textContent = lesson.description;
  const video = document.getElementById('lessonVideo');
  if(video){ video.src = lesson.videoUrl; video.poster = ''; }

  renderQuiz(lesson);
  setupEditor(lesson);
}

function renderQuiz(lesson){
  const mount = document.getElementById('quizContainer');
  if(!mount) return;
  mount.innerHTML = '';

  const stateKey = `ml_quiz_${lesson.id}`;
  const saved = storage.get(stateKey, null);

  lesson.quiz.forEach((q, idx) =>{
    const form = document.createElement('form');
    form.className = 'card';
    form.style.marginBottom = '10px';
    form.innerHTML = `
      <div class="card-body">
        <div class="muted" style="margin-bottom:6px">Question ${idx+1}</div>
        <div style="font-weight:600;margin-bottom:8px">${q.prompt}</div>
        ${q.options.map((opt,i)=>`
          <label style="display:flex;gap:8px;align-items:center;margin:6px 0">
            <input type="radio" name="q-${q.id}" value="${i}" ${saved?.answers?.[q.id]===i?'checked':''} />
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
      <div class="card-footer">
        <button type="submit" class="btn btn-primary">Check</button>
        <div class="muted" data-feedback></div>
      </div>`;

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = new FormData(form);
      const chosen = Number(data.get(`q-${q.id}`));
      const correct = chosen === q.answerIndex;
      const feedback = form.querySelector('[data-feedback]');
      feedback.textContent = correct ? 'Correct!' : `Not quite. ${q.explain ?? ''}`;
      feedback.style.color = correct ? 'var(--brand-alt)' : 'var(--danger)';
      const st = storage.get(stateKey, {answers:{}, score:0});
      st.answers[q.id] = chosen;
      st.score = (st.score ?? 0) + (correct ? 1 : 0);
      storage.set(stateKey, st);

      // mark lesson progress
      const progress = getProgress();
      progress[lesson.id] = progress[lesson.id] || {};
      progress[lesson.id].quiz = true;
      setProgress(progress);
    })

    mount.appendChild(form);
  })
}

document.addEventListener('DOMContentLoaded', renderLesson);
