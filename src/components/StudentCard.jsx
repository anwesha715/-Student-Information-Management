export default function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="card-top">
        <img
          className="student-photo"
          src={student.photo}
          alt={`${student.name} profile`}
          onError={(event) => {
            event.currentTarget.src = '/images/default-student.svg';
          }}
        />
        <span className="profile-label">STUDENT</span>
      </div>

      <h4 className="student-name">{student.name}</h4>
      <p className="roll-number">Roll No: {student.rollNumber}</p>

      <div className="details">
        <div className="detail-line">
          <span>Department</span>
          <strong>{student.department}</strong>
        </div>
        <div className="detail-line">
          <span>Semester</span>
          <strong>{student.semester}</strong>
        </div>
      </div>

      <div className="cgpa-box">
        <div>
          <span className="cgpa-caption">CURRENT CGPA</span>
          <strong className="cgpa-number">{Number(student.cgpa).toFixed(2)}<small> / 10</small></strong>
        </div>
        <span className="cgpa-symbol">↗</span>
      </div>
    </article>
  );
}