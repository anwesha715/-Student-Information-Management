import StudentCard from './StudentCard.jsx';

export default function StudentList({
  students,
  sortOrder,
  onSortChange,
  searchText,
  onSearchChange,
  totalStudents
}) {
  return (
    <section className="list-section">
      <div className="section-heading">
        <div>
          <h3>Student Directory</h3>
          <p>All registered student profiles</p>
        </div>
        <div className="controls">
          <label className="search-control">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={searchText}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search name, roll no. or department"
              aria-label="Search students"
            />
          </label>
          <label className="sort-control">
            <span>Sort by CGPA</span>
            <select value={sortOrder} onChange={(event) => onSortChange(event.target.value)}>
              <option value="desc">Highest to Lowest</option>
              <option value="asc">Lowest to Highest</option>
            </select>
          </label>
        </div>
      </div>

      {students.length > 0 ? (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">⌕</div>
          <h4>No students found</h4>
          <p>Try searching with another name, roll number or department.</p>
        </div>
      )}

      <div className="list-footer">
        Showing <strong>{students.length}</strong> of <strong>{totalStudents}</strong> students
      </div>
    </section>
  );
}