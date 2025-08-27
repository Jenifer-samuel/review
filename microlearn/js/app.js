// Home page script: render courses and search
(function(){
  const grid = document.getElementById('courseGrid');
  const searchInput = document.getElementById('searchInput');
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  function renderCourses(list){
    if(!grid) return;
    grid.innerHTML = '';
    list.forEach(course => {
      const card = document.createElement('a');
      card.className = 'card';
      card.href = `/workspace/microlearn/lesson.html?course=${encodeURIComponent(course.id)}&lesson=${encodeURIComponent(course.lessons[0].id)}`;
      card.innerHTML = `
        <div class="card-media">16:9</div>
        <div class="card-body">
          <h3>${course.title}</h3>
          <p>${course.description}</p>
        </div>
        <div class="card-footer">
          <span class="chip">${course.level}</span>
          <span>${course.lessons.length} lessons</span>
        </div>`;
      grid.appendChild(card);
    })
  }

  function handleSearch(){
    const q = (searchInput?.value || '').toLowerCase();
    const all = microlearnCatalog.courses;
    const filtered = all.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
    renderCourses(filtered);
  }

  if(searchInput){
    searchInput.addEventListener('input', handleSearch);
  }

  renderCourses(microlearnCatalog.courses);
  // PWA install prompt (placeholder hook)
  const installBtn = document.getElementById('installPwa');
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e)=>{ e.preventDefault(); deferredPrompt = e; if(installBtn) installBtn.style.display = 'inline' });
  if(installBtn){ installBtn.addEventListener('click', async (e)=>{ e.preventDefault(); if(!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; installBtn.style.display='none'; }) }
})();
