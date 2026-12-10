
function SkillCard(props) {
  return (
    <div className="skill-card">
      <h3>{props.name}</h3>
      <p>{props.level}</p>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>

      <div className="skills-container">
        <SkillCard name="HTML" level="Advanced" />
        <SkillCard name="CSS" level="Advanced" />
        <SkillCard name="JavaScript" level="Intermediate" />
        <SkillCard name="React" level="Intermediate" />
        <SkillCard name="Python" level="Intermediate" />
      </div>
    </section>
  );
}

export default Skills;
