import React from "react";
import javaImg from "../assets/javaimg.png";
import springImg from "../assets/springboot img.jpg";
import reactImg from "../assets/reactjs img.png";
import sqlImg from "../assets/sql img.png";

export default function Skills() {
  const skills = [
    { id: 1, name: "Java", image: javaImg },
    { id: 2, name: "Spring Boot", image: springImg },
    { id: 3, name: "React.js", image: reactImg },
    { id: 4, name: "SQL", image: sqlImg }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-header">
        <h1 className="class">Skills</h1>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <img src={skill.image} alt={skill.name} className="skill-icon" />
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
