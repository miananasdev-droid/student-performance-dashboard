// Student Performance Dashboard — Week 2
// Features: sidebar, stats cards, student table, Recharts charts

"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Dot,
} from "recharts";
import {
  students,
  subjectPerformance,
  semesterTrend,
  getStudentAverage,
  getGradeLabel,
} from "@/data/students";

export default function Home() {
  const [search, setSearch] = useState("");

  const searchStudents = (q) =>
    q
      ? students.filter(
          (s) =>
            s.name.toLowerCase().includes(q.toLowerCase()) ||
            s.Math.toString().includes(q) ||
            s.DataScience.toString().includes(q) ||
            s.English.toString().includes(q)
        )
      : students;

  const computeStats = () => {
    const total = students.length;
    const avgGrade =
      Math.round(
        (students.reduce((sum, s) => sum + getStudentAverage(s), 0) /
          total /
          10) *
          10
      ) / 10;
    const avgAttendance =
      Math.round(
        (students.reduce((sum, s) => sum + s.attendance, 0) / total * 10) /
          10
      );
    return { total, avgGrade, avgAttendance };
  };

  const { total, avgGrade, avgAttendance } = computeStats();

  const chartData = subjectPerformance.map((item, i) => ({
    name: item.subject,
    average: item.average,
    color: `hsl(${180 + (i % 6) * 30}, 70%, 55%)`,
  }));

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-900/60 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">
            Student Performance Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded border px-3 py-1.5 text-sm focus:border-primary-600"
            />
            <Image
              src="/next.svg"
              alt="Dashboard"
              width={32}
              height={32}
              className="dark:invert"
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto p-6 pb-12">
        {/* Stats cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="text-3xl font-bold text-foreground">{total}</div>
            <div className="text-sm text-muted-foreground">Total Students</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="text-3xl font-bold text-foreground">{avgGrade}</div>
            <div className="text-sm text-muted-foreground">Average Grade</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="text-3xl font-bold text-foreground">{avgAttendance}%</div>
            <div className="text-sm text-muted-foreground">Avg Attendance</div>
          </div>
        </div>

        {/* Student table */}
        <section className="bg-card rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Student Records
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left font-medium text-foreground px-6 py-3">Name</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">Math</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">Data Science</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">CS</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">Statistics</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">English</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">Attendance</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">Avg Grade</th>
                  <th className="text-left font-medium text-foreground px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {searchStudents(search).map((student) => (
                  <tr key={student.id} className="border-b border-border hover:bg-card/50">
                    <td className="font-medium text-foreground px-6 py-3">
                      {student.name}
                    </td>
                    <td className="px-6 py-3">{student.Math}</td>
                    <td className="px-6 py-3">{student.DataScience}</td>
                    <td className="px-6 py-3">{student.CS}</td>
                    <td className="px-6 py-3">{student.Statistics}</td>
                    <td className="px-6 py-3">{student.English}</td>
                    <td className="px-6 py-3">
                      {student.attendance}%
                    </td>
                    <td className="px-6 py-3 font-medium text-foreground">
                      {getStudentAverage(student)}
                    </td>
                    <td className="px-6 py-3">
                      {getGradeLabel(getStudentAverage(student))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recharts charts */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            Subject Performance
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#8884d8" />
                <YAxis stroke="#8884d8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="average" stroke="#8884d8" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart data={chartData}>
                <Pie dataKey="average" data={chartData} labelRadius={80}
                  fill="#8884d8" />
                <Cell stroke="#fff" strokeWidth={2} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Line chart for semester trend */}
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={semesterTrend}>
              <XAxis dataKey="semester" stroke="#8884d8" />
              <YAxis stroke="#8884d8" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="average" stroke="#8884d8" activeDot={{ r: 8 }} />
              <Dot dataKey="average" fill="#8884d8" r={5} />
            </LineChart>
          </ResponsiveContainer>
        </section>
      </main>
    </div>
  );
}

// Keep globally.css Tailwind config as-is for dark mode etc.