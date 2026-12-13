// US01 add student, US02 modify student, US06 search student
(() => {
  const form = document.getElementById('student-form');
  const search = document.getElementById('search');

  function edit(student) {
    for (const key of ['id', 'matricule', 'name', 'email']) form.elements[key].value = student[key];
  }

  function remove(id) {
    if (!confirm('Delete this student and their grades?')) return;
    DB.remove('students', id);
    DB.set('grades', DB.get('grades').filter(g => g.studentId !== id));
    form.reset();
    renderAll();
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    const rows = DB.get('students')
      .filter(s => [s.matricule, s.name, s.email].some(v => v.toLowerCase().includes(q)))
      .map(s => makeRow([s.matricule, s.name, s.email], [
        ['Edit', () => edit(s), 'secondary'],
        ['Delete', () => remove(s.id), 'danger']
      ]));
    document.getElementById('student-list').replaceChildren(...rows);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.matricule = data.matricule.trim();
    data.name = data.name.trim();
    if (!data.matricule || !data.name) return showMessage('Fill in all fields.');
    const students = DB.get('students');

if (students.some(s => s.matricule === data.matricule && s.id !== data.id))
  return showMessage('This registration number already exists.');

if (students.some(s => s.email.toLowerCase() === data.email.toLowerCase() && s.id !== data.id))
  return showMessage('This email already exists.');
    DB.save('students', data);
    showMessage('Student saved.', true);
    form.reset();
    renderAll();
  });
  // A native reset does not clear hidden fields
  form.addEventListener('reset', () => { form.elements.id.value = ''; });
  search.addEventListener('input', render);
  renderers.push(render);
})();
