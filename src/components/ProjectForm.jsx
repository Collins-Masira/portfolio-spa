import { useState } from "react";

function ProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !description) {
      setError("Title and description are required!");
      return;
    }

    const newProject = {
      title,
      description,
      image:
        image ||
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
      link: "https://example.com"
    };

    addProject(newProject);

    setTitle("");
    setDescription("");
    setImage("");
    setError("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Project</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        placeholder="Image URL (optional)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default ProjectForm;