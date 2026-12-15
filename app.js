// Student Performance Dashboard
// All data persisted in localStorage
// Fixed: search input ID is "studentSearch", tab buttons use .nav-btn / .tab-panel classes,
// average computed inline (no s.average / s.calculateAverage references)

const STUDENTS_KEY = 'student_dashboard_students';
const ATTENDANCE_KEY = 'student_dashboard_attendance';

function initSampleData() {
  if (localStorage.getItem(STUDENTS_KEY)) return;

  const sampleStudents = [
    { id: 1, name: 'Aria Mitchell', class: '10A', age: 16, math: 85, science: 92, english: 78 },
    { id: 2, name: 'Jayden Cole', class: '10A', age: 17, math: 72, science: 68, english: 81 },
    { id: 3, name: 'Sofia Ramos', class: '10B', age: 15, math: 94, science: 88, english: 91 },
    { id: 4, name: 'Liam Thompson', class: '11A', age: 17, math: 56, science: 49, english: 62 },
    { id: 5, name: 'Emma Wright', class: '11B', age: 16, math: 88, science: 95, english: 83 },
    { id: 6, name: 'Noah Brooks', class: '11B', age: 17, math: 63, science: 71, english: 58 }
  ];

  localStorage.setItem(STUDENTS_KEY, JSON.stringify(sampleStudents));

  // Sample attendance records: last 5 weekdays (Mon-Fri) per student
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const attRecords = [];
  sampleStudents.forEach(s => {
    for (let i = 0; i < 5; i++) {
      attRecords.push({
        id: `${s.id}-${i}`,
        studentId: s.id,
        day: dayNames[i],
        date: new Date(),
        status: Math.random() > 0.2 ? 'Present' : 'Absent'
      });
    }
  });
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attRecords));
}

class StudentDashboard {
  constructor() {
    this.students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
    this.init();
  }

  init() {
    initSampleData();
    this.students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
    this.bindEvents();
    this.renderAll();
  }

  bindEvents() {
    // Tab navigation — new HTML uses .nav-btn with data-tab, panels are .tab-panel with matching id
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(c => c.classList.remove('active'));
        e.target.classList.add('active');
        const tabId = e.target.dataset.tab;
        document.getElementById(tabId).classList.add('active');
      });
    });

    // Search — FIXED: ID is "studentSearch" not "searchInput"
    const searchInput = document.getElementById('studentSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.filterStudents(e.target.value));
    }

    // Modal
    const addBtn = document.getElementById('addStudentBtn');
    if (addBtn) addBtn.addEventListener('click', () => this.openModal());

    const closeBtn = document.getElementById('closeModal');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeModal());

    const modalOverlay = document.getElementById('studentModal');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) this.closeModal();
      });
    }

    const form = document.getElementById('studentForm');
    if (form) form.addEventListener('submit', (e) => this.handleSubmit(e));

    // Attendance filters — wire up change events so filtering actually re-renders
    const studentFilter = document.getElementById('studentFilter');
    if (studentFilter) studentFilter.addEventListener('change', () => this.renderAttendance());

    const dayFilter = document.getElementById('dayFilter');
    if (dayFilter) dayFilter.addEventListener('change', () => this.renderAttendance());

    const refreshBtn = document.getElementById('refreshAttendance');
    if (refreshBtn) refreshBtn.addEventListener('click', () => this.renderAttendance());
  }

  filterStudents(query) {
    const normalized = query.toLowerCase().trim();
    document.querySelectorAll('#studentsTable tbody tr').forEach(row => {
      const name = row.dataset.name.toLowerCase();
      const id = row.dataset.id.toLowerCase();
      const className = row.dataset.class.toLowerCase();
      row.style.display = (name.includes(normalized) || id.includes(normalized) || className.includes(normalized)) ? '' : 'none';
    });
  }

  averageOf(student) {
    return ((student.math + student.science + student.english) / 3).toFixed(1);
  }

  renderAll() {
    this.renderOverview();
    this.renderStudents();
    this.renderAttendance();
    this.renderCharts();
  }

  renderOverview() {
    const students = this.students;

    document.getElementById('totalStudents').textContent = students.length;

    if (students.length === 0) {
      document.getElementById('avgPerformance').textContent = '0%';
      document.getElementById('avgAttendance').textContent = '0%';
      document.getElementById('lowPerformance').textContent = '0';
      return;
    }

    const totalScores = students.reduce((sum, s) => sum + s.math + s.science + s.english, 0);
    const overallAvg = (totalScores / (students.length * 3 * 100) * 100).toFixed(1);
    document.getElementById('avgPerformance').textContent = overallAvg + '%';

    const lowPerformance = students.filter(s => this.averageOf(s) < 60).length;
    document.getElementById('lowPerformance').textContent = lowPerformance;

    // Average attendance across all students
    let presentDays = 0;
    let totalDays = 0;
    const attRecords = JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]');
    students.forEach(s => {
      const studentAtt = attRecords.filter(r => r.studentId === s.id);
      totalDays += studentAtt.length;
      presentDays += studentAtt.filter(r => r.status === 'Present').length;
    });
    const avgAtt = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;
    document.getElementById('avgAttendance').textContent = avgAtt + '%';

    // Recent students table
    const recentTable = document.getElementById('recentTable');
    recentTable.innerHTML = students.slice(-5).reverse().map(s => `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.class}</td>
        <td>${this.averageOf(s)}</td>
      </tr>
    `).join('');
  }

  renderStudents() {
    const students = this.students;
    const tbody = document.querySelector('#studentsTable tbody');
    const emptyState = document.getElementById('emptyState');

    if (students.length === 0) {
      if (emptyState) emptyState.style.display = 'block';
      if (tbody) tbody.innerHTML = '';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    tbody.innerHTML = students.map(s => `
      <tr data-id="${s.id}" data-name="${s.name}" data-class="${s.class}">
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.class}</td>
        <td>${s.age}</td>
        <td><input type="number" class="score-input" value="${s.math}" min="0" max="100" data-subject="math"></td>
        <td><input type="number" class="score-input" value="${s.science}" min="0" max="100" data-subject="science"></td>
        <td><input type="number" class="score-input" value="${s.english}" min="0" max="100" data-subject="english"></td>
        <td>${this.averageOf(s)}</td>
        <td>
          <button class="btn-action edit" data-id="${s.id}">Edit</button>
          <button class="btn-action delete" data-id="${s.id}">Delete</button>
        </td>
      </tr>
    `).join('');

    document.querySelectorAll('#studentsTable .edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const student = students.find(s => s.id === id);
        if (student) this.openModal(student.id);
      });
    });

    document.querySelectorAll('#studentsTable .delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        this.deleteStudent(id);
      });
    });

    document.querySelectorAll('#studentsTable .score-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = parseInt(input.closest('tr').dataset.id);
        const subject = e.target.dataset.subject;
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= 0 && value <= 100) {
          const student = this.students.find(s => s.id === id);
          if (student) {
            student[subject] = value;
            localStorage.setItem(STUDENTS_KEY, JSON.stringify(this.students));
            this.renderAll();
          }
        }
      });
    });
  }

  deleteStudent(id) {
    if (confirm('Delete this student record?')) {
      this.students = this.students.filter(s => s.id !== id);
      localStorage.setItem(STUDENTS_KEY, JSON.stringify(this.students));
      this.renderAll();
    }
  }

  openModal(studentId = null) {
    const modal = document.getElementById('studentModal');
    const title = document.getElementById('modalTitle');
    const form = document.getElementById('studentForm');
    const idInput = document.getElementById('studentId');
    const submitBtn = form.querySelector('button[type="submit"]');

    if (studentId) {
      title.textContent = 'Edit Student';
      submitBtn.textContent = 'Update Student';
      const student = this.students.find(s => s.id === studentId);
      if (student) {
        document.getElementById('studentName').value = student.name;
        document.getElementById('studentClass').value = student.class;
        document.getElementById('studentAge').value = student.age;
        document.getElementById('mathScore').value = student.math;
        document.getElementById('scienceScore').value = student.science;
        document.getElementById('englishScore').value = student.english;
        idInput.value = student.id;
      }
    } else {
      title.textContent = 'Add Student';
      submitBtn.textContent = 'Save Student';
      form.reset();
      idInput.value = '';
    }

    modal.classList.add('active');
  }

  closeModal() {
    document.getElementById('studentModal').classList.remove('active');
  }

  handleSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('studentId').value;
    const name = document.getElementById('studentName').value.trim();
    const className = document.getElementById('studentClass').value.trim();
    const age = parseInt(document.getElementById('studentAge').value);
    const math = parseInt(document.getElementById('mathScore').value);
    const science = parseInt(document.getElementById('scienceScore').value);
    const english = parseInt(document.getElementById('englishScore').value);

    if (!name || !className || isNaN(age) || age < 10 || age > 20 || isNaN(math) || math < 0 || math > 100 || isNaN(science) || science < 0 || science > 100 || isNaN(english) || english < 0 || english > 100) {
      alert('Please fill in all fields with valid values.');
      return;
    }

    const existingIdx = this.students.findIndex(s => s.id === parseInt(id));

    if (existingIdx >= 0) {
      this.students[existingIdx] = { id: parseInt(id), name, class: className, age, math, science, english };
    } else {
      const newId = this.students.length > 0 ? Math.max(...this.students.map(s => s.id)) + 1 : 1;
      this.students.push({ id: newId, name, class: className, age, math, science, english });
    }

    localStorage.setItem(STUDENTS_KEY, JSON.stringify(this.students));
    this.closeModal();
    this.renderAll();
  }

  renderAttendance() {
    const tbody = document.querySelector('#attendanceTable tbody');
    const emptyState = document.getElementById('emptyAttendance');

    const records = JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]');
    if (records.length === 0) {
      if (emptyState) emptyState.style.display = 'block';
      if (tbody) tbody.innerHTML = '';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    const studentLookup = {};
    this.students.forEach(s => { studentLookup[s.id] = s.name; });

    // Populate the student filter dropdown with all students (preserve selection)
    const studentFilterEl = document.getElementById('studentFilter');
    const currentVal = studentFilterEl.value;
    studentFilterEl.innerHTML = '<option value="">All Students</option>' +
      this.students.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    if (currentVal) studentFilterEl.value = currentVal;

    const studentFilter = studentFilterEl.value;
    const dayFilter = document.getElementById('dayFilter').value;

    const filtered = records.filter(r => {
      if (studentFilter && parseInt(studentFilter) !== r.studentId) return false;
      if (dayFilter !== 'all' && !r.day.includes(dayFilter)) return false;
      return true;
    });

    tbody.innerHTML = filtered.map(r => `
      <tr>
        <td>${r.day}</td>
        <td>${r.day}</td>
        <td>${studentLookup[r.studentId] || `ID ${r.studentId}`}</td>
        <td><span class="status-${r.status.toLowerCase()}">${r.status}</span></td>
      </tr>
    `).join('');
  }

  renderCharts() {
    const students = this.students;
    if (students.length === 0) return;

    // Subject averages
    const mathAvg = (students.reduce((sum, s) => sum + s.math, 0) / students.length).toFixed(1);
    const scienceAvg = (students.reduce((sum, s) => sum + s.science, 0) / students.length).toFixed(1);
    const englishAvg = (students.reduce((sum, s) => sum + s.english, 0) / students.length).toFixed(1);

    const subjectCanvas = document.getElementById('subjectChart');
    if (subjectCanvas && subjectCanvas.parentNode) {
      new Chart(subjectCanvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: ['Math', 'Science', 'English'],
          datasets: [{
            label: 'Average Score',
            data: [parseFloat(mathAvg), parseFloat(scienceAvg), parseFloat(englishAvg)],
            backgroundColor: ['#a855f7', '#7c3aed', '#c084fc'],
            borderColor: ['#a855f7', '#7c3aed', '#c084fc'],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { enabled: true } },
          scales: { y: { beginAtZero: true, max: 100, ticks: { stepSize: 10 } } }
        }
      });
    }

    // Class comparison radar chart
    const classData = {};
    students.forEach(s => {
      if (!classData[s.class]) classData[s.class] = { math: 0, science: 0, english: 0, count: 0 };
      classData[s.class].math += s.math;
      classData[s.class].science += s.science;
      classData[s.class].english += s.english;
      classData[s.class].count++;
    });

    const classNames = Object.keys(classData).sort();
    const classMathAvgs = classNames.map(c => ((classData[c].math / classData[c].count) || 0).toFixed(1));
    const classScienceAvgs = classNames.map(c => ((classData[c].science / classData[c].count) || 0).toFixed(1));
    const classEnglishAvgs = classNames.map(c => ((classData[c].english / classData[c].count) || 0).toFixed(1));

    const classCanvas = document.getElementById('classChart');
    if (classCanvas && classCanvas.parentNode) {
      new Chart(classCanvas.getContext('2d'), {
        type: 'radar',
        data: {
          labels: classNames,
          datasets: [
            { label: 'Math', data: classMathAvgs, borderColor: '#a855f7', backgroundColor: 'rgba(168, 85, 247, 0.25)' },
            { label: 'Science', data: classScienceAvgs, borderColor: '#7c3aed', backgroundColor: 'rgba(124, 58, 237, 0.25)' },
            { label: 'English', data: classEnglishAvgs, borderColor: '#c084fc', backgroundColor: 'rgba(192, 132, 252, 0.25)' }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: { r: { min: 0, max: 100, ticks: { stepSize: 20 } } }
        }
      });
    }

    // Attendance trend line chart
    const trendCanvas = document.getElementById('trendChart');
    if (trendCanvas && trendCanvas.parentNode) {
      const sampleStudents = students.slice(0, 3);
      const sampleIds = sampleStudents.map(s => s.id);
      const attRecords = JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]');
      const studentRecords = attRecords.filter(r => sampleIds.includes(r.studentId));

      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      const datasets = sampleStudents.map((s, i) => {
        const records = studentRecords.filter(r => r.studentId === s.id);
        const presentCounts = days.map(day => {
          const dayRecords = records.filter(r => r.day.includes(day));
          return dayRecords.filter(r => r.status === 'Present').length;
        });
        return {
          label: s.name,
          data: presentCounts,
          borderColor: ['#a855f7', '#7c3aed', '#c084fc'][i],
          backgroundColor: ['rgba(168, 85, 247, 0.2)', 'rgba(124, 58, 237, 0.2)', 'rgba(192, 132, 252, 0.2)'][i],
          fill: true,
          tension: 0.2
        };
      });

      new Chart(trendCanvas.getContext('2d'), {
        type: 'line',
        data: { labels: days, datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' }, tooltip: { enabled: true } },
          scales: { y: { beginAtZero: true, max: 10, ticks: { stepSize: 2 } } }
        }
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.dashboard = new StudentDashboard();
});