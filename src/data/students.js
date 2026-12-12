// Sample data for Week 2 dashboard UI
// Later (Week 3) this will come from SQL database instead.

export const subjects = ["Mathematics", "Data Science", "Computer Science", "Statistics", "English"];

export const students = [
  { id: 1, name: "Ayesha Khan", Math: 88, DataScience: 91, CS: 85, Statistics: 82, English: 90, attendance: 96 },
  { id: 2, name: "Ahmed Raza", Math: 72, DataScience: 78, CS: 80, Statistics: 70, English: 74, attendance: 88 },
  { id: 3, name: "Fatima Noor", Math: 94, DataScience: 89, CS: 92, Statistics: 90, English: 95, attendance: 98 },
  { id: 4, name: "Ali Hassan", Math: 65, DataScience: 70, CS: 68, Statistics: 62, English: 71, attendance: 81 },
  { id: 5, name: "Zara Malik", Math: 81, DataScience: 84, CS: 79, Statistics: 83, English: 87, attendance: 92 },
  { id: 6, name: "Usman Tariq", Math: 76, DataScience: 73, CS: 88, Statistics: 75, English: 69, attendance: 85 },
  { id: 7, name: "Maryam Shah", Math: 90, DataScience: 93, CS: 87, Statistics: 88, English: 92, attendance: 97 },
  { id: 8, name: "Bilal Iqbal", Math: 58, DataScience: 64, CS: 61, Statistics: 59, English: 66, attendance: 78 },
  { id: 9, name: "Hira Aslam", Math: 83, DataScience: 86, CS: 90, Statistics: 80, English: 84, attendance: 93 },
  { id: 10, name: "Hamza Sheikh", Math: 69, DataScience: 75, CS: 72, Statistics: 68, English: 77, attendance: 86 },
];

export function getStudentAverage(student) {
  const scores = [student.Math, student.DataScience, student.CS, student.Statistics, student.English];
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10;
}

export function getGradeLabel(avg) {
  if (avg >= 85) return "Excellent";
  if (avg >= 70) return "Good";
  if (avg >= 55) return "Average";
  return "Needs Support";
}

export const subjectPerformance = [
  { subject: "Math", average: 78 },
  { subject: "Data Science", average: 81 },
  { subject: "Comp. Sci", average: 80 },
  { subject: "Statistics", average: 76 },
  { subject: "English", average: 82 },
];

export const semesterTrend = [
  { semester: "Sem 1", average: 72 },
  { semester: "Sem 2", average: 75 },
  { semester: "Sem 3", average: 78 },
  { semester: "Sem 4", average: 80 },
];
