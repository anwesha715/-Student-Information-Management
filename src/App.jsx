import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import StudentList from './components/StudentList.jsx';
import Footer from './components/Footer.jsx';
import students from './data/students.js';

export default function App() {
  const [sortOrder, setSortOrder] = useState('desc');
  const [searchText, setSearchText] = useState('');

  // Search and sort a copy of the student data; original data stays unchanged.
  const displayedStudents = useMemo(() => {
    const filtered = students.filter((student) => {
      const searchValue = searchText.trim().toLowerCase();
      return (
        student.name.toLowerCase().includes(searchValue) ||
        student.rollNumber.toLowerCase().includes(searchValue) ||
        student.department.toLowerCase().includes(searchValue)
      );
    });

    return [...filtered].sort((a, b) =>
      sortOrder === 'desc' ? b.cgpa - a.cgpa : a.cgpa - b.cgpa
    );
  }, [searchText, sortOrder]);

  return (
    <div className="app">
      <Header />
      <main className="container">
        <section className="intro">
          <div>
            <p className="overline">STUDENT MANAGEMENT SYSTEM</p>
            <h2>Student Information Portal</h2>
            <p className="intro-text">
              View student details and manage academic information in one place.
            </p>
          </div>
          <div className="summary-box">
            <span className="summary-number">{students.length}</span>
            <span className="summary-label">Total Students</span>
          </div>
        </section>

        <StudentList
          students={displayedStudents}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          searchText={searchText}
          onSearchChange={setSearchText}
          totalStudents={students.length}
        />
      </main>
      <Footer />
    </div>
  );
}