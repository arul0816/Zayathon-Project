import { useEffect, useState } from "react";
import { fetchCareers } from "../services/api";
import { useNavigate } from "react-router-dom";

const Careers = ({ entry }) => {
  const [careers, setCareers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCareers(entry)
      .then((res) => setCareers(res.data.data))
      .catch(console.error);
  }, [entry]);

  return (
    <div>
      <h2>Careers after {entry}</h2>

      {careers.map((career) => (
        <div
          key={career.id}
          onClick={() => navigate(`/courses/${career.id}`)}
          style={{ cursor: "pointer", margin: "10px 0" }}
        >
          <h3>{career.title}</h3>
          <p>{career.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Careers;
