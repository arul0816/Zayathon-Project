import { useEffect, useState } from "react";
import { fetchCoursesByCareer } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

const Courses = () => {
  const { careerId } = useParams();
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCoursesByCareer(careerId)
      .then((res) => setCourses(res.data.data))
      .catch(console.error);
  }, [careerId]);

  return (
    <div>
      <h2>Courses</h2>

      {courses.map((course) => (
        <div
          key={course.id}
          onClick={() => navigate(`/course/${course.id}`)}
          style={{ cursor: "pointer", margin: "10px 0" }}
        >
          <h3>{course.title}</h3>
          <p>{course.duration}</p>
        </div>
      ))}
    </div>
  );
};

export default Courses;
