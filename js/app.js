// Navigation between tabs and first render
document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('nav button, .tab').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    showMessage('');
    renderAll();
  });
});
// Record counters in the sidebar
renderers.push(() => ['students', 'courses', 'grades'].forEach(key => {
  document.getElementById(`count-${key}`).textContent = DB.get(key).length;
}));
renderAll();
