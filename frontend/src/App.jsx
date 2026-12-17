import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  
  const [page, setPage] = useState("dashboard");
  const [faculty, setFaculty] = useState([]);

  const [subjects, setSubjects] = useState([
  {
    name: "",
    code: "",
    faculty: "",
    lectures: 4
  },
  {
    name: "",
    code: "",
    faculty: "",
    lectures: 3
  }
]);

const [constraints, setConstraints] = useState({
  facultyConflicts: true,
  classroomConflicts: true,
  subjectDistribution: true,
  facultyAvailability: true
});

  if (page === "timetable") {
  return (
    <TimetablePage
      onBack={() => setPage("constraints")}
      subjects={subjects}
    />
  );
}

  if (page === "constraints") {
  return (
    <ConstraintsPage
      onBack={() => setPage("subjects")}
      onGenerate={() => setPage("timetable")}
      constraints={constraints}
      setConstraints={setConstraints}
    />
  );
}

  if (page === "subjects") {
    return (
      <SubjectsPage
        onBack={() => setPage("generate")}
        onNext={() => setPage("constraints")}
        subjects={subjects}
        setSubjects={setSubjects}
        faculty={faculty}
        setFaculty={setFaculty}
      />
    );
  }

  if (page === "faculty") {
  return (
    <FacultyPage
      onBack={() => setPage("dashboard")}
    />
  );
}

  if (page === "generate") {
    return (
      <GeneratePage
        onBack={() => setPage("dashboard")}
        onNext={() => setPage("subjects")}
      />
    );
  }

  
   return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">S</div>
          <div>
            <h2>Schedula</h2>
            <span>Smart Scheduling</span>
          </div>
        </div>

        <nav>
          <a className="active">Dashboard</a>
          <a onClick={() => setPage("generate")}>Generate</a>
          <a onClick={() => setPage("faculty")}>Faculty</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="algorithm-card">
            <span className="status-dot"></span>
            <div>
              <strong>Genetic Engine</strong>
              <small>Ready to optimize</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">SMART TIMETABLE SYSTEM</span>
            <h1>Welcome to Schedula 👋</h1>
            <p>Create weekly timetables using a genetic algorithm.</p>
          </div>
        </header>

        <section className="hero">
          <div>
            <span className="hero-label">GENETIC ALGORITHM</span>

            <h2>Build your timetable.</h2>

            <p>
              Add your faculty and subjects, and let the algorithm
              arrange lectures across the week.
            </p>

            <button
              className="primary-btn"
              onClick={() => setPage("generate")}
            >
              <span>✦</span>
              Generate New Timetable
            </button>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="core">✦</div>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span className="stat-icon blue">♙</span>
            <div>
              <span>Step 1</span>
              <strong>Add faculty</strong>
              <small>Add teachers from the Faculty page</small>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">◫</span>
            <div>
              <span>Step 2</span>
              <strong>Add subjects</strong>
              <small>Choose faculty and lectures per week</small>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon orange">⚡</span>
            <div>
              <span>Step 3</span>
              <strong>Generate</strong>
              <small>The algorithm builds the schedule</small>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <div>
              <span>Step 4</span>
              <strong>Save</strong>
              <small>Review and save the timetable</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
function GeneratePage({ onBack,onNext }) {
  return (
    <div className="generate-page">
      <div className="generate-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <span className="eyebrow">TIMETABLE GENERATOR</span>

        <h1>Create a new timetable</h1>

        <p>
          Configure your academic structure and let the Genetic Algorithm
          create an optimized schedule.
        </p>
      </div>

      <div className="generate-card">
        <div className="form-title">
          <div>
            <span className="section-label">STEP 01</span>
            <h2>Academic details</h2>
            <p>Tell us about the timetable you want to generate.</p>
          </div>

          <div className="progress">
            <span className="active"></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <div className="generator-form">
          <label>
            Department
            <select>
              <option>Electronics & Telecommunication</option>
              <option>Computer Engineering</option>
              <option>Information Technology</option>
            </select>
          </label>

          <label>
            Semester
            <select>
              <option>Semester 7</option>
              <option>Semester 8</option>
            </select>
          </label>

          <label>
            Academic Year
            <select>
              <option>2026 - 2027</option>
              <option>2025 - 2026</option>
            </select>
          </label>

          <label>
            Division
            <select>
              <option>Division A</option>
              <option>Division B</option>
              <option>Division C</option>
            </select>
          </label>

          <label>
            Working Days
            <select>
              <option>Monday - Friday</option>
              <option>Monday - Saturday</option>
            </select>
          </label>

          <label>
            Daily Time Slots
            <select>
              <option>8:00 AM - 5:00 PM</option>
              <option>9:00 AM - 4:00 PM</option>
            </select>
          </label>
        </div>

        <div className="generator-info">
          <div className="info-icon">✦</div>

          <div>
            <strong>Genetic Algorithm optimization</strong>
            <p>
              The system will automatically minimize faculty conflicts,
              classroom conflicts and subject scheduling violations.
            </p>
          </div>
        </div>

        <div className="generator-actions">
  <button className="secondary-btn" onClick={onBack}>
    Cancel
  </button>
  

  <button
    className="primary-btn"
    onClick={onNext}
  >
    Continue to Subjects →
  </button>
      </div>
        </div>
      </div>
    
  );
}

function SubjectsPage({ onBack, onNext, subjects, setSubjects, faculty,setFaculty }) {

    const updateSubject = (index, field, value) => {
    setSubjects((currentSubjects) => {
      const updatedSubjects = [...currentSubjects];

      updatedSubjects[index] = {
        ...updatedSubjects[index],
        [field]: value
      };

      return updatedSubjects;
    });
  };

    useEffect(() => {
    fetch("http://localhost:8080/api/faculty")
      .then((response) => response.json())
      .then((data) => {
        setFaculty(data);
      })
      .catch((error) => {
        console.error("Error loading faculty:", error);
      });
  }, []);

  const addSubject = () => {
    setSubjects([
      ...subjects,
      {
        name: "",
        code: "",
        faculty: "",
        lectures: 3
      }
    ]);
  };

    const saveSubjects = async () => {
  try {
    await fetch("http://localhost:8080/api/subjects", {
      method: "DELETE"
    });

    for (const subject of subjects) {
      if (!subject.name || !subject.code || !subject.faculty) {
        continue;
      }

      const response = await fetch("http://localhost:8080/api/subjects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: subject.name,
          code: subject.code,
          faculty: subject.faculty,
          lecturesPerWeek: Number(subject.lectures)
        })
      });

      if (!response.ok) {
        throw new Error("Failed to save subject");
      }
    }

    alert("Subjects saved successfully!");
    onNext();

  } catch (error) {
    console.error(error);
    alert("Could not save subjects. Please check the backend.");
  }
};
  return (
    <div className="generate-page">
      <div className="generate-header">

        <button className="back-btn" onClick={onBack}>
          ← Back to Academic Details
        </button>

        <span className="eyebrow">TIMETABLE GENERATOR</span>

        <h1>Subjects & Faculty</h1>

        <p>
          Add the subjects and faculty members that should be included
          in your timetable.
        </p>

      </div>

      <div className="generate-card">

        <div className="form-title">
          <div>
            <span className="section-label">STEP 02</span>
            <h2>Subject details</h2>
            <p>Define the subjects and teaching requirements.</p>
          </div>

          <div className="progress">
            <span></span>
            <span className="active"></span>
            <span></span>
          </div>
        </div>

        <div className="subject-row header-row">
          <span>Subject</span>
          <span>Code</span>
          <span>Faculty</span>
          <span>Lectures / Week</span>
        </div>

        {subjects.map((subject, index) => (
          <div className="subject-row" key={index}>

            <input
              placeholder="e.g. Computer Networks"
              value={subject.name}
              onChange={(e) =>
                updateSubject(index, "name", e.target.value)
              }
            />

            <input
              placeholder="CN"
              value={subject.code}
              onChange={(e) =>
                updateSubject(index, "code", e.target.value)
              }
            />

            <select
  value={subject.faculty || ""}
  onChange={(e) => {
    console.log("Selected faculty:", e.target.value);
    updateSubject(index, "faculty", e.target.value);
  }}
>
  <option value="">Select Faculty</option>

  {faculty.map((member) => (
    <option key={member.id} value={member.name}>
      {member.name}
    </option>
  ))}
</select>

            <input
              type="number"
              min="1"
              max="10"
              value={subject.lectures}
              onChange={(e) =>
                updateSubject(index, "lectures", e.target.value)
              }
            />

          </div>
        ))}

        <button
          className="add-subject-btn"
          onClick={addSubject}
        >
          + Add another subject
        </button>

        <div className="generator-actions">

          <button
            className="secondary-btn"
            onClick={onBack}
          >
            ← Previous
          </button>

          <button
          className="primary-btn"
          onClick={saveSubjects}
         >
         Continue to Constraints →
         </button>

        </div>

      </div>
    </div>
  );
}

 function ConstraintsPage({ onBack, onGenerate,  constraints,
  setConstraints }) {

    const toggleConstraint = (name) => {
  setConstraints({
    ...constraints,
    [name]: !constraints[name]
   });
   };

   
  return (
    <div className="generate-page">
      <div className="generate-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Subjects
        </button>

        <span className="eyebrow">TIMETABLE GENERATOR</span>

        <h1>Constraints & Preferences</h1>

        <p>
          Configure the rules that the Genetic Algorithm should follow
          while creating your timetable.
        </p>
      </div>

      <div className="generate-card">
        <div className="form-title">
          <div>
            <span className="section-label">STEP 03</span>
            <h2>Optimization constraints</h2>
            <p>Choose the rules you want the algorithm to respect.</p>
          </div>

          <div className="progress">
            <span></span>
            <span></span>
            <span className="active"></span>
          </div>
        </div>

        <div className="constraints-list">

          <div className="constraint-item">
            <div>
              <strong>Faculty conflicts</strong>
              <p>A faculty member cannot teach two classes at the same time.</p>
            </div>
            <span
           className={`toggle ${constraints.facultyConflicts ? "active" : ""}`}
           onClick={() => toggleConstraint("facultyConflicts")}
           >
          {constraints.facultyConflicts ? "✓" : ""}
          </span>
          </div>

          <div className="constraint-item">
            <div>
              <strong>Classroom conflicts</strong>
              <p>A classroom cannot be assigned to multiple classes at once.</p>
            </div>
            <span
            className={`toggle ${constraints.classroomConflicts ? "active" : ""}`}
            onClick={() => toggleConstraint("classroomConflicts")}
            >
           {constraints.classroomConflicts ? "✓" : ""}
           </span>
          </div>

          <div className="constraint-item">
            <div>
              <strong>Subject distribution</strong>
              <p>Distribute lectures across the week for a balanced schedule.</p>
            </div>
            <span
            className={`toggle ${constraints.subjectDistribution ? "active" : ""}`}
            onClick={() => toggleConstraint("subjectDistribution")}
            >
            {constraints.subjectDistribution ? "✓" : ""}
           </span>
          </div>

          <div className="constraint-item">
            <div>
              <strong>Faculty availability</strong>
              <p>Respect the available teaching hours of each faculty member.</p>
            </div>
            <span
            className={`toggle ${constraints.facultyAvailability ? "active" : ""}`}
            onClick={() => toggleConstraint("facultyAvailability")}
            >
            {constraints.facultyAvailability ? "✓" : ""}
            </span>
          </div>

        </div>

        <div className="generator-info">
          <div className="info-icon">✦</div>

          <div>
            <strong>Ready for optimization</strong>
            <p>
              The Genetic Algorithm will use these constraints to search
              for the best possible timetable.
            </p>
          </div>
        </div>

        <div className="generator-actions">
          <button className="secondary-btn" onClick={onBack}>
            ← Previous
          </button>

          <button
          className="primary-btn"
          onClick={onGenerate}
          >
          Generate Timetable ✦
          </button>
        </div>
      </div>
    </div>
  );
}

function TimetablePage({ onBack, subjects }) {

  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/algorithm/run")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to generate timetable");
        }
        return response.json();
      })
      .then((data) => {
        setTimetable(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error generating timetable:", error);
        setLoading(false);
      });
  }, []);

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
  ];

  const timeSlots = [
    "9:00 - 10:00",
    "10:00 - 11:00",
    "11:15 - 12:15",
    "12:15 - 1:15",
    "2:00 - 3:00",
    "3:00 - 4:00"
  ];

  const getEntry = (day, timeSlot) => {
    return timetable.find(
      (entry) =>
        entry.day === day &&
        entry.timeSlot === timeSlot
    );
  };
     
  const saveTimetable = async () => {
  try {
    const response = await fetch("http://localhost:8080/api/timetable", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(timetable)
    });

    if (!response.ok) {
      throw new Error("Failed to save timetable");
    }

    alert("Timetable saved successfully!");
  } catch (error) {
    console.error(error);
    alert("Could not save timetable. Please check the backend.");
  }
   };

  return (
    <div className="generate-page">

      <div className="generate-header">

        <button className="back-btn" onClick={onBack}>
          ← Back to Constraints
        </button>

        <span className="eyebrow">TIMETABLE GENERATED</span>

        <h1>Your timetable is ready</h1>

        <p>
          Here is the optimized academic schedule generated by ClassFlow.
        </p>

      </div>

      <div className="generate-card">

        <div className="form-title">

          <div>
            <span className="section-label">STEP 04</span>
            <h2>Generated Timetable</h2>
            <p>Review your weekly academic schedule.</p>
          </div>

          <div className="progress">
            <span className="active"></span>
            <span className="active"></span>
            <span className="active"></span>
          </div>

        </div>

        {loading ? (

          <div className="generator-info">
            <div className="info-icon">✦</div>

            <div>
              <strong>Generating timetable...</strong>
              <p>
                The Genetic Algorithm is creating your schedule.
              </p>
            </div>
          </div>

        ) : (

          <div className="timetable-grid">

            <div className="time-cell">Time</div>

            {days.map((day) => (
              <div className="day-cell" key={day}>
                {day}
              </div>
            ))}

            {timeSlots.map((timeSlot) => (
              <React.Fragment key={timeSlot}>

                <div className="time-cell">
                  {timeSlot}
                </div>

                {days.map((day) => {

                  const entry = getEntry(day, timeSlot);

                  return (
                    <div className="class-cell" key={day}>

                      {entry ? (
                        <div className="class-content">

                          <div className="subject-name">
                            {entry.subject}
                          </div>

                          <div className="faculty-name">
                            {entry.faculty}
                          </div>

                        </div>
                      ) : (
                        <span className="free-slot">
                          Free
                        </span>
                      )}

                    </div>
                  );

                })}

              </React.Fragment>
            ))}

          </div>

        )}

        <div className="generator-info">

          <div className="info-icon">✦</div>

          <div>
            <strong>Schedule generated successfully</strong>

            <p>
              The timetable is generated using subjects and faculty
              information stored in the database.
            </p>
          </div>

        </div>

        <div className="generator-actions">

          <button
            className="secondary-btn"
            onClick={onBack}
          >
            ← Modify Constraints
          </button>

          <button className="primary-btn" onClick={saveTimetable}>
        Save Timetable
         </button>
        </div>

      </div>

    </div>
  );
}

function FacultyPage({ onBack }) {
  const [name, setName] = useState("");
  const [facultyList, setFacultyList] = useState([]);

    useEffect(() => {
    fetch("http://localhost:8080/api/faculty")
      .then((response) => response.json())
      .then((data) => {
        setFacultyList(data);
      })
      .catch((error) => {
        console.error("Error loading faculty:", error);
      });
      }, []);

  const addFaculty = async () => {
    if (!name.trim()) {
      alert("Please enter faculty name");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/faculty", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name
        })
      });

      if (!response.ok) {
        throw new Error("Failed to add faculty");
      }

      alert("Faculty added successfully!");
      setName("");

    } catch (error) {
      console.error(error);
      alert("Could not add faculty. Please check the backend.");
    }
  };

  return (
    <div className="generate-page">

      <div className="generate-header">

        <button className="back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <span className="eyebrow">CLASSFLOW</span>

        <h1>Faculty Management</h1>

        <p>
          Add faculty members who will be assigned to subjects.
        </p>

      </div>

      <div className="generate-card">

        <div className="form-title">
          <div>
            <span className="section-label">FACULTY</span>
            <h2>Add Faculty Member</h2>
            <p>Enter the faculty member's name.</p>
          </div>
        </div>

        <div className="generator-form">

          <label>
            Faculty Name

            <input
              type="text"
              placeholder="e.g. Dr. Rahul Patil"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </label>

        </div>

        <div className="faculty-list">

       <h3>Saved Faculty</h3>

       {facultyList.length === 0 ? (
       <p>No faculty members added yet.</p>
       ) : (
       facultyList.map((member) => (
      <div className="faculty-item" key={member.id}>
        <span>{member.name}</span>
       </div>
       ))
       )}

       </div>

        <div className="generator-actions">

          <button
            className="secondary-btn"
            onClick={onBack}
          >
            ← Back
          </button>

          <button
            className="primary-btn"
            onClick={addFaculty}
          >
            Add Faculty
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;