function StudentCard({ name, course, year }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Year: {year}</p>
    </div>
  );
}

export default StudentCard;