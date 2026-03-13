const CourseCard = ({ title, description, instructor }) => {
  return (
    <div className="card">
      <h3>{title || "Course Title"}</h3>
      <p>{description || "Course description goes here."}</p>
      <div className="instructor">Instructor: {instructor || "John Doe"}</div>
      <button>Enroll Now</button>
    </div>
  );
};

export default CourseCard;
