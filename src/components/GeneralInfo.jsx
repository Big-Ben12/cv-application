import { useState, useEffect } from "react";

function GeneralInfo({ isEditing, onDataChange }) {
  const [info, setInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (onDataChange) onDataChange(info);
  }, [info]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  };

  return (
    <section className="section">
      <h2>General Information</h2>
      {isEditing ? (
        <form className="form">
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={info.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={info.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Phone:
            <input
              type="tel"
              name="phone"
              value={info.phone}
              onChange={handleChange}
              required
            />
          </label>
        </form>
      ) : (
        <div className="display">
          <p>
            <strong>Name:</strong> {info.name}
          </p>
          <p>
            <strong>Email:</strong> {info.email}
          </p>
          <p>
            <strong>Phone:</strong> {info.phone}
          </p>
        </div>
      )}
    </section>
  );
}

export default GeneralInfo;
