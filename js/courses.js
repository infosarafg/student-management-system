// US05 manage courses
(() => {
  const form = document.getElementById('course-form');

  function edit(course) {
    for (const key of ['id', 'code', 'title', 'coefficient']) form.elements[key].value = course[key];
  }

  function remove(id) {
    if (!confirm('Delete this course and its grades?')) return;
    DB.remove('courses', id);
    DB.set('grades', DB.get('grades').filter(g => g.courseId !== id));
    form.reset();
    renderAll();
  }

  function render() {
    const rows = DB.get('courses').map(c => makeRow([c.code, c.title, c.coefficient], [
      ['Edit', () => edit(c), 'secondary'],
      ['Delete', () => remove(c.id), 'danger']
    ]));
    document.getElementById('course-list').replaceChildren(...rows);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.code = data.code.trim().toUpperCase();
    data.title = data.title.trim();
    if (!data.code || !data.title) return showMessage('Fill in all fields.');
    if (DB.get('courses').some(c => c.code === data.code && c.id !== data.id))
      return showMessage('This course code already exists.');
    DB.save('courses', data);
    showMessage('Course saved.', true);
    form.reset();
    renderAll();
  });
  form.addEventListener('reset', () => { form.elements.id.value = ''; });
  renderers.push(render);
})();
