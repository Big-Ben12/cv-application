import { useState } from "react";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import "./App.css";

function App() {
  const [isEditing, setIsEditing] = useState(true);
  const [general, setGeneral] = useState({});
  const [education, setEducation] = useState({});
  const [experience, setExperience] = useState({});
  const [showSummary, setShowSummary] = useState(false);

  const handleSubmitAll = () => {
    setIsEditing(false);
    setShowSummary(true);
  };

  const handleEditAll = () => {
    setIsEditing(true);
    setShowSummary(false);
  };

  return (
    <div className="App">
      <header>
        <h1>CV Builder</h1>
      </header>

      <main>
        <GeneralInfo isEditing={isEditing} onDataChange={setGeneral} />
        <Education isEditing={isEditing} onDataChange={setEducation} />
        <Experience isEditing={isEditing} onDataChange={setExperience} />
      </main>

      <div className="global-buttons">
        {isEditing ? (
          <button onClick={handleSubmitAll} className="btn btn-submit">
            Submit
          </button>
        ) : (
          <>
            <button onClick={handleEditAll} className="btn btn-edit">
              Edit
            </button>
            {/* allow reopening the summary modal if it was closed */}
            {!showSummary && (
              <button
                onClick={() => setShowSummary(true)}
                className="btn btn-submit"
                style={{ marginLeft: "0.5rem" }}
              >
                View Summary
              </button>
            )}
          </>
        )}
      </div>

      {/* Render summary as modal when not editing and showSummary is true */}
      {!isEditing && showSummary && (
        <div
          className="modal-backdrop"
          onClick={() => setShowSummary(false)}
          role="presentation"
        >
          <section
            className="summary modal"
            role="dialog"
            aria-modal="true"
            aria-label="CV Summary"
            onClick={(e) => e.stopPropagation()} // prevent backdrop click from closing when clicking inside
          >
            <button
              className="modal-close"
              aria-label="Close summary"
              onClick={() => setShowSummary(false)}
            >
              ×
            </button>

            <h2>CV Summary</h2>
            <h3>General Info</h3>
            <p>
              <strong>Name:</strong> {general.name}
            </p>
            <p>
              <strong>Email:</strong> {general.email}
            </p>
            <p>
              <strong>Phone:</strong> {general.phone}
            </p>

            <h3>Education</h3>
            <p>
              <strong>School:</strong> {education.school}
            </p>
            <p>
              <strong>Study:</strong> {education.study}
            </p>
            <p>
              <strong>Date:</strong> {education.date}
            </p>

            <h3>Experience</h3>
            <p>
              <strong>Company:</strong> {experience.company}
            </p>
            <p>
              <strong>Position:</strong> {experience.position}
            </p>
            <p>
              <strong>Responsibilities:</strong> {experience.responsibilities}
            </p>
            <p>
              <strong>From:</strong> {experience.from}
            </p>
            <p>
              <strong>Until:</strong> {experience.until}
            </p>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
