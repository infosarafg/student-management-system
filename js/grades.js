// US03 add grades, US04 view grades
(() => {
  const form = document.getElementById('grade-form');
  const filter = document.getElementById('grade-filter');

  function fill(select, placeholder, items, label) {
    const current = select.value;
    select.replaceChildren(new Option(placeholder, ''), ...items.map(i => new Option(label(i), i.id)));
    select.value = items.some(i => i.id === current) ? current : '';
  }

  function render() {
    const students = DB.get('students');
    const courses = DB.get('courses');
    const label = s => `${s.matricule} - ${s.name}`;
    fill(form.elements.studentId, 'Select student', students, label);
    fill(form.elements.courseId, 'Select course', courses, c => `${c.code} - ${c.title}`);
    fill(filter, 'All students', students, label);

    let total = 0, coefs = 0;
    const rows = DB.get('grades')
      .filter(g => !filter.value || g.studentId === filter.value)
      .map(g => {
        const student = students.find(s => s.id === g.studentId);
        const course = courses.find(c => c.id === g.courseId);
        if (!student || !course) return null;
        total += g.value * course.coefficient;
        coefs += Number(course.coefficient);
        const row = makeRow([student.name, course.title, g.value], [
          ['Delete', () => { DB.remove('grades', g.id); renderAll(); }, 'danger']
        ]);
        const cell = row.cells[2];
        cell.textContent = `${g.value} / 20`;
        cell.className = `grade ${g.value >= 10 ? 'pass' : 'fail'}`;
        return row;
      })
      .filter(Boolean);
    document.getElementById('grade-list').replaceChildren(...rows);
    document.getElementById('average').textContent =
      filter.value && coefs ? `Weighted average: ${(total / coefs).toFixed(2)} / 20` : '';
  }

  
form.addEventListener('submit', e => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form));
    data.value = Number(data.value);

    // Validate student and course selection
    if (!DB.get('students').some(s => s.id === data.studentId))
        return showMessage('Please select a valid student.');

    if (!DB.get('courses').some(c => c.id === data.courseId))
        return showMessage('Please select a valid course.');

    // Validate grade range
    if (!Number.isFinite(data.value) || data.value < 0 || data.value > 20)
        return showMessage('Grade must be between 0 and 20.');

    // One grade per student and course
    // Saving again updates the existing grade
    const old = DB.get('grades').find(
        g => g.studentId === data.studentId &&
             g.courseId === data.courseId
    );

    DB.save('grades', { ...data, id: old?.id });

    form.elements.value.value = '';
    showMessage('Grade saved successfully.', true);
    renderAll();
});

  filter.addEventListener('change', render);
  renderers.push(render);
})();
