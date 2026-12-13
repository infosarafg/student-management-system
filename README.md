# Student Management System

HTML, CSS and JavaScript only. Data is kept in the browser (localStorage).
Run: open `index.html` in a browser.

## Git workflow (copy these files into the cloned repository)

```bash
# Base project on main
git add index.html style.css js/storage.js js/app.js README.md
git commit -m "Add project structure"
git branch -M main
git push -u origin main

git switch -c feature-student
git add js/students.js
git commit -m "Add student registration"
git push -u origin feature-student
# Open a Pull Request on GitHub, get a review, merge

git switch main
git pull
git switch -c feature-courses
git add js/courses.js
git commit -m "Add course management"
git push -u origin feature-courses
# Pull Request, review, merge

git switch main
git pull
git switch -c feature-grades
git add js/grades.js
git commit -m "Add grade management"
git push -u origin feature-grades
# Pull Request, review, merge
```

Each team member should run the commands of their own feature from their own account.
