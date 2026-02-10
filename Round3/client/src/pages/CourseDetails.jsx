import { useEffect, useState } from "react";
import { fetchCourseDetails } from "../services/api";
import { useParams } from "react-router-dom";

const CourseDetails = () => {
  const { id } = useParams();
  const [details, setDetails] = useState([]);

  useEffect(() => {
    fetchCourseDetails(id)
      .then((res) => setDetails(res.data.data))
      .catch(console.error);
  }, [id]);

  if (!details.length) return <p>Loading...</p>;

  const course = details[0];

  return (
    <div>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <p><b>Duration:</b> {course.duration}</p>
      <p><b>Eligibility:</b> {course.eligibility}</p>
      <p><b>Average Salary:</b> {course.average_salary}</p>

      <h3>Colleges</h3>
      {details.map((d, i) => (
        <div key={i}>
          <p>{d.college_name}</p>
          <p>Fees: {d.fees}</p>
          <p>Exam: {d.entrance_exam}</p>
        </div>
      ))}
    </div>
  );
};

export default CourseDetails;
