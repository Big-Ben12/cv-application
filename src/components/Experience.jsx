import { useState, useEffect } from "react";

function Experience({ isEditing, onDataChange }) {
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: "",
  });

  useEffect(() => {
    if (onDataChange) onDataChange(exp);
  }, [exp]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExp({ ...exp, [name]: value });
  };

  return (
    <section className="section">
      <h2>Practical Experience</h2>
      {isEditing ? (
        <form className="form">
          <label>
            Company Name:
            <input
              type="text"
              name="company"
              value={exp.company}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Position Title:
            <input
              type="text"
              name="position"
              value={exp.position}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Main Responsibilities:
            <textarea
              name="responsibilities"
              value={exp.responsibilities}
              onChange={handleChange}
              rows="3"
              placeholder="Describe your role"
              required
            />
          </label>
          <div className="date-fields">
            <label>
              From:
              <input
                type="month"
                name="from"
                value={exp.from}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Until:
              <input
                type="month"
                name="until"
                value={exp.until}
                onChange={handleChange}
                required
              />
            </label>
          </div>
        </form>
      ) : (
        <div className="display">
          <p>
            <strong>Company:</strong> {exp.company}
          </p>
          <p>
            <strong>Position:</strong> {exp.position}
          </p>
          <p>
            <strong>Responsibilities:</strong> {exp.responsibilities}
          </p>
          <p>
            <strong>From:</strong> {exp.from}
          </p>
          <p>
            <strong>Until:</strong> {exp.until}
          </p>
        </div>
      )}
    </section>
  );
}

export default Experience;
