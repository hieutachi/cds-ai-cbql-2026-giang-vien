/* Standalone classroom lab demo runner — invokes window.openLab(root, sessionId, levelCode). */
(() => {
  'use strict';
  const sessionSel = document.getElementById('demo-session');
  const levelSel = document.getElementById('demo-level');
  const root = document.getElementById('demo-root');
  const sessions = window.COURSE?.sessions || [];

  if (!sessions.length || typeof window.openLab !== 'function') {
    root.textContent = 'Không nạp được dữ liệu khóa học hoặc mô-đun phòng thực hành (course.js / labs.js).';
    return;
  }

  sessions.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `Buổi ${s.session}: ${s.title}`;
    sessionSel.appendChild(opt);
  });

  const initial = location.hash.slice(1);
  if (sessions.some(s => s.id === initial)) sessionSel.value = initial;

  function render() {
    window.openLab(root, sessionSel.value, levelSel.value);
    location.hash = '#' + sessionSel.value;
  }

  sessionSel.onchange = render;
  levelSel.onchange = render;
  render();
})();
