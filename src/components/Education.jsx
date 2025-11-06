import { useState, useEffect } from "react";

function Education({ isEditing, onDataChange }) {
  const [edu, setEdu] = useState({
    school: "",
    study: "",
    date: "",
  });

  useEffect(() => {
    if (onDataChange) onDataChange(edu);
  }, [edu]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEdu({ ...edu, [name]: value });
  };

  return (
    <section className="section">
      <h2>Educational Experience</h2>
      {isEditing ? (
        <form className="form">
          <label>
            School Name:
            <input
              type="text"
              name="school"
              value={edu.school}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Title of Study:
            <input
              type="text"
              name="study"
              value={edu.study}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Date of Study:
            <input
              type="month"
              name="date"
              value={edu.date}
              onChange={handleChange}
              required
            />
          </label>
        </form>
      ) : (
        <div className="display">
          <p>
            <strong>School:</strong> {edu.school}
          </p>
          <p>
            <strong>Title of Study:</strong> {edu.study}
          </p>
          <p>
            <strong>Date of Study:</strong> {edu.date}
          </p>
        </div>
      )}
    </section>
  );
}

export default Education;
