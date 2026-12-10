
function ProjectCard({ title, description }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <button>View Project</button>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>

      <div className="projects-container">
        <ProjectCard
          title="Portfolio Website"
          description="Personal portfolio using React."
        />

        <ProjectCard
          title="Student Management"
          description="Manage student records using React."
        />

        <ProjectCard
          title="Weather Application"
          description="Weather application using API."
        />
      </div>
    </section>
  );
}

export default Projects;
