function ProjectCard({ project }) {
  const { title, description, image, link } = project;

  function handleViewProject() {
    if (link) {
      window.open(link, "_blank");
    }
  }

  return (
    <div className="card">
      <img
        src={image}
        alt={title}
        className="project-image"
        onClick={handleViewProject}
        style={{ cursor: "pointer" }}
      />

      <h3>{title}</h3>
      <p>{description}</p>

      <button className="view-btn" onClick={handleViewProject}>
        View Project
      </button>
    </div>
  );
}

export default ProjectCard;